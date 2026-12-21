// Daily Pass (每日通行證): one week of missions. Each day has its attack or raid mission and, on some days,
// a timed event. The data holds wall-clock times in the pass's own time zone; every mission is turned into a real
// moment and shown in the chosen zone, where it can fall on another day. Clock changes are handled per mission.

import { makeEl, fill, icon } from "./reward-kit.js?v=20261222g";
import {
    MINUTE_MS, DAY_MS, toLocal, toInstant, mondayOf, seasonOf, changesBetween, deviceZone, savedZone, saveZone, zoneOptions
} from "./time-zone.js?v=20261222g";

const MONDAY = Date.UTC(2024, 0, 1);

// The three languages whose full day names are short; the others use abbreviations in the narrow day column
const FULL_NAME_LANGS = new Set(["zh-Hant", "ja", "ko"]);

const dayName = (day, lang, weekday) =>
    new Intl.DateTimeFormat(lang, { weekday, timeZone: "UTC" }).format(MONDAY + (day - 1) * DAY_MS);

const inThousands = (amount) => `${amount / 1000}K`;

const step = (iconName, text, hiddenLabel) => {
    const node = makeEl("li", "pass-step");
    node.appendChild(icon(iconName, "pass-step-icon"));
    if (hiddenLabel) node.appendChild(makeEl("span", "sr-only", hiddenLabel));
    node.append(text);
    return node;
};

const eventSteps = (task, strings) => {
    const steps = makeEl("ol", "pass-steps");
    if (task.raid) steps.appendChild(step("pig", `${strings.raid} ${inThousands(task.raid)}`));
    steps.appendChild(step("bolt", task.lightning.join(" + "), strings.lightning));
    steps.appendChild(step("clock", fill(task.mustFinish ? strings.finish : strings.timer, { h: task.hours })));
    return steps;
};

const TASK_ICONS = { attack: "hammer", raid: "pig", twinFlames: "flame", rapids: "wave", trio: "sparkle" };

const taskRow = ({ task, local }, strings) => {
    const row = makeEl("li", `pass-task is-${task.type}`);
    const text = makeEl("span", "pass-text");
    const isEvent = Boolean(task.lightning);

    text.append(
        makeEl("span", "pass-name", isEvent ? strings.events[task.type] : strings[task.type]),
        makeEl("span", "pass-time", fill(isEvent ? strings.appears : strings.updates, { t: new Date(local).toISOString().slice(11, 16) }))
    );
    row.append(icon(TASK_ICONS[task.type], "pass-icon"), text);
    row.appendChild(isEvent ? eventSteps(task, strings) : makeEl("span", "pass-amount", inThousands(task.amount)));
    return row;
};

// This week's missions in the chosen zone, as seven lists. The weeks around it are included first, because a mission
// can cross into this week from the pass's previous or next one.
const weekIn = (pass, zone, monday) => {
    const passMonday = mondayOf(toLocal(Date.now(), pass.timeZone));
    const week = Array.from({ length: 7 }, () => []);

    for (const shift of [-7, 0, 7]) {
        pass.days.forEach((tasks, index) => tasks.forEach((task) => {
            const [hours, minutes] = task.time.split(":").map(Number);
            const wall = passMonday + (shift + index) * DAY_MS + (hours * 60 + minutes) * MINUTE_MS;
            const local = toLocal(toInstant(wall, pass.timeZone), zone);
            week[Math.floor((local - monday) / DAY_MS)]?.push({ task, local });
        }));
    }

    week.forEach((day) => day.sort((a, b) => a.local - b.local));
    return week;
};

const weekList = (week, today, strings, lang) => {
    const list = makeEl("ol", "pass-week");

    week.forEach((tasks, index) => {
        const day = index + 1;
        const card = makeEl("li", "pass-day");
        const date = makeEl("div", "pass-date");
        const name = makeEl("h3", "pass-day-name", dayName(day, lang, FULL_NAME_LANGS.has(lang) ? "long" : "short"));
        name.setAttribute("aria-label", dayName(day, lang, "long"));
        date.appendChild(name);

        if (day === today) {
            card.classList.add("is-today");
            card.setAttribute("aria-current", "date");
            date.appendChild(makeEl("span", "pass-today", strings.today));
        }

        const rows = makeEl("ul", "pass-tasks");
        rows.append(...tasks.map((entry) => taskRow(entry, strings)));
        card.append(date, tasks.length ? rows : makeEl("p", "pass-none", strings.none));
        list.appendChild(card);
    });

    return list;
};

const zoneGroup = (label, options) => {
    const group = document.createElement("optgroup");
    group.label = label;
    group.append(...options.map(({ zone, label: text }) => new Option(text, zone)));
    return group;
};

// The zone picker (stays above the scrolling list) and the week it controls
export const dailyPass = (pass, strings, lang) => {
    const device = deviceZone(pass.timeZone);
    const start = savedZone() ?? device;

    const tools = makeEl("div", "pass-zone");
    const label = makeEl("label", "sr-only", strings.zone);
    const select = makeEl("select", "pass-zone-select");
    const season = makeEl("output", "pass-season");
    select.id = "passZone";
    label.htmlFor = select.id;
    season.htmlFor = select.id;

    const options = zoneOptions([device, start], strings.cities ?? {}, Date.now());
    select.append(
        zoneGroup(strings.device, options.filter(({ zone }) => zone === device)),
        zoneGroup(strings.others, options.filter(({ zone }) => zone !== device))
    );
    select.value = start;
    tools.append(icon("clock", "pass-zone-icon"), label, select, season);

    const content = makeEl("div", "pass-content");

    const render = () => {
        const zone = select.value;
        const now = Date.now();
        const local = toLocal(now, zone);
        const monday = mondayOf(local);
        const today = Math.floor((local - monday) / DAY_MS) + 1;
        const current = seasonOf(now, zone);

        season.textContent = current ? strings[current] : "";
        season.className = `pass-season${current ? ` is-${current}` : ""}`;
        content.replaceChildren(weekList(weekIn(pass, zone, monday), today, strings, lang));
        if (changesBetween(toInstant(monday, zone), toInstant(monday + 7 * DAY_MS, zone), zone)) {
            content.prepend(makeEl("p", "split-note", strings.change));
        }
    };

    select.addEventListener("change", () => {
        saveZone(select.value, device);
        render();
        content.querySelector("[aria-current]").scrollIntoView({ block: "nearest" });
    });

    render();
    return { tools, content };
};
