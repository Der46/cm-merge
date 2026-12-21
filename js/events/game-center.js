// Game Center (遊戲中心): the event's start screen. Daily Pass (top left) opens the week's missions, Play Zone
// (bottom left) the token shop (4 stands × 4 items bought in order, plus a bonus for buying all 16) and
// Gamer Madness (bottom right) the main bar (24 levels); the rest are pictures only.

import { loadJson, milestoneList, mountEvent, makeEl, fill, icon, prizeArt, prizeLabel } from "./reward-kit.js?v=20261222f";
import { rewardSheet, openSheet, hubPanel } from "./hub-kit.js?v=20261222f";
import { gameCenterHub } from "./game-center-hub.js?v=20261222f";
import { dailyPass } from "./daily-pass.js?v=20261222f";

let cache = null;

const load = async () => {
    if (!cache) {
        const [data, text] = await Promise.all([
            loadJson("./data/events/game-center.json"),
            loadJson("./i18n/events/game-center.json")
        ]);
        cache = { data, text };
    }
    return cache;
};

const shopList = (shop, strings, core) => {
    const grid = makeEl("div", "shop-grid");

    shop.stands.forEach((items, standIndex) => {
        const stand = makeEl("section", "shop-stand");
        const heading = makeEl("h3", "shop-stand-title");
        heading.append(makeEl("span", "ms-n", String(standIndex + 1)), document.createTextNode(fill(strings.stand, { n: standIndex + 1 })));
        stand.appendChild(heading);

        const list = makeEl("ol", "shop-items");
        items.forEach((item) => {
            const row = makeEl("li", "shop-item");
            const cost = makeEl("span", "shop-cost");
            cost.append(icon("tetris", "shop-cost-icon"), document.createTextNode(core.formatNumber(item.cost)));
            row.append(prizeArt(item.prize), makeEl("span", "shop-prize", prizeLabel(item.prize, strings, core)), cost);
            list.appendChild(row);
        });

        stand.appendChild(list);
        grid.appendChild(stand);
    });

    const bonus = makeEl("div", "shop-bonus");
    bonus.append(prizeArt(shop.bonus), makeEl("span", "", `${strings.bonus} ${prizeLabel(shop.bonus, strings, core)}`));

    return [grid, bonus];
};

export async function mount(slot, core) {
    const { data, text } = await load();

    const build = (strings) => {
        const sheet = rewardSheet();
        const show = (id, currency, list) => () => openSheet(sheet, {
            currency,
            title: strings[`${id}Title`],
            desc: strings[`${id}Desc`],
            closeLabel: core.closeLabel(),
            content: list()
        });

        const hub = gameCenterHub({
            strings,
            openDaily: () => {
                const { tools, content } = dailyPass(data.dailyPass, strings.pass, core.getLang());
                openSheet(sheet, {
                    currency: "dailyPass",
                    title: strings.hubDaily,
                    desc: strings.pass.desc,
                    closeLabel: core.closeLabel(),
                    tools: [tools],
                    content: [content]
                });
            },
            openShop: show("shop", "tetris", () => shopList(data.shop, strings, core)),
            openFrenzy: show("bar", "slotMachine", () => milestoneList({ milestones: data.frenzy.milestones, strings, core }))
        });
        return [hubPanel(core.t("eventGameCenter"), hub), sheet];
    };

    return mountEvent({ slot, core, text, build });
}
