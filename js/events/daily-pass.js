// Daily Pass (每日通行證): one week of missions. Each day has its attack or raid mission and, on some days,
// a timed event. Times in the data are wall-clock times in the pass's own time zone, which also decides "today".

import { makeEl, fill, icon } from "./reward-kit.js?v=20261222e";

const DAY_MS = 86400000;
const MONDAY = Date.UTC(2024, 0, 1);

// The three languages whose full day names are short; the others use abbreviations in the narrow day column
const FULL_NAME_LANGS = new Set(["zh-Hant", "ja", "ko"]);

const dayName = (day, lang, weekday) =>
    new Intl.DateTimeFormat(lang, { weekday, timeZone: "UTC" }).format(MONDAY + (day - 1) * DAY_MS);

// 1 = Monday … 7 = Sunday, in the given time zone
const todayIn = (timeZone) => {
    const name = new Intl.DateTimeFormat("en", { weekday: "short", timeZone }).format(Date.now());
    return ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(name) + 1;
};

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

const taskRow = (task, strings) => {
    const row = makeEl("li", `pass-task is-${task.type}`);
    const text = makeEl("span", "pass-text");
    const isEvent = Boolean(task.lightning);

    text.append(
        makeEl("span", "pass-name", isEvent ? strings.events[task.type] : strings[task.type]),
        makeEl("span", "pass-time", fill(isEvent ? strings.appears : strings.updates, { t: task.time }))
    );
    row.append(icon(TASK_ICONS[task.type], "pass-icon"), text);
    row.appendChild(isEvent ? eventSteps(task, strings) : makeEl("span", "pass-amount", inThousands(task.amount)));
    return row;
};

export const passWeek = (pass, strings, lang) => {
    const week = makeEl("ol", "pass-week");
    const today = todayIn(pass.timeZone);

    pass.days.forEach((tasks, index) => {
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

        const list = makeEl("ul", "pass-tasks");
        list.append(...tasks.map((task) => taskRow(task, strings)));
        card.append(date, list);
        week.appendChild(card);
    });

    return week;
};
