// Bonsai Base (盆栽基地): the event's start screen. Bonsai Blitz (top left) and the console in the middle
// (Merge Mates fish bar) open their reward lists in a sheet; the other cartridges are pictures only.

import { loadJson, milestoneList, mountEvent, makeEl } from "./reward-kit.js?v=20261222c";
import { hubScene, rewardSheet, openSheet } from "./bonsai-hub.js?v=20261222c";

let cache = null;

const load = async () => {
    if (!cache) {
        const [data, text] = await Promise.all([
            loadJson("./data/events/bonsai.json"),
            loadJson("./i18n/events/bonsai.json")
        ]);
        cache = { data, text };
    }
    return cache;
};

export async function mount(slot, core) {
    const { data, text } = await load();

    const build = (strings) => {
        const sheet = rewardSheet();
        const show = (id, currency, isShared) => () => openSheet(sheet, {
            currency,
            title: strings[`${id}Title`],
            desc: strings[`${id}Desc`],
            closeLabel: core.closeLabel(),
            content: milestoneList({ milestones: data[id].milestones, strings, core, isShared })
        });

        const panel = makeEl("section", "panel hub-panel");
        panel.setAttribute("aria-label", core.t("eventBonsai"));
        panel.appendChild(hubScene({
            strings,
            openBlitz: show("blitz", "lotus", false),
            openFish: show("fish", "fish", true)
        }));

        return [panel, sheet];
    };

    return mountEvent({ slot, core, text, build });
}
