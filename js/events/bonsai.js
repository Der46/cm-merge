// Bonsai Base (盆栽基地): the event's start screen. Bonsai Blitz (top left) and the console in the middle
// (Merge Mates fish bar) open their reward lists in a sheet; the other cartridges are pictures only.

import { loadJson, milestoneList, mountEvent } from "./reward-kit.js?v=20261222e";
import { rewardSheet, openSheet, hubPanel } from "./hub-kit.js?v=20261222e";
import { bonsaiHub } from "./bonsai-hub.js?v=20261222e";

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

        const hub = bonsaiHub({
            strings,
            openBlitz: show("blitz", "lotus", false),
            openFish: show("fish", "fish", true)
        });
        return [hubPanel(core.t("eventBonsai"), hub), sheet];
    };

    return mountEvent({ slot, core, text, build });
}
