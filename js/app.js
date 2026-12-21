// Event shell: picks the active merge event from the URL hash (#island, #bonsai, ...).
// The merge calculator belongs to the island page only (hidden by CSS elsewhere) and keeps its board while
// another event is open; the other events are reward look-ups.
// The ?v= on module imports matches index.html, so a release never mixes old and new cached modules.
// To add an event: add an entry here, a module in js/events/, its data and its i18n file.

const EVENTS = {
    island: { module: null },
    bonsai: { module: "./events/bonsai.js?v=20261222c" },
    "game-center": { module: "./events/game-center.js?v=20261222c" }
};
const DEFAULT_EVENT = "island";

const nav = document.getElementById("eventNav");
const slot = document.getElementById("eventSlot");

let currentId = null;
let currentUnmount = null;
let switchToken = 0;

const eventFromHash = () => {
    const id = location.hash.replace(/^#/, "");
    return Object.hasOwn(EVENTS, id) ? id : DEFAULT_EVENT;
};

// Set before the texts load, so an event link never flashes the calculator first
document.body.dataset.event = eventFromHash();

const markNav = (id) => {
    nav.querySelectorAll("a[data-event]").forEach((link) => {
        if (link.dataset.event === id) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
};

const activate = async (id) => {
    if (currentId === id) return;

    const token = ++switchToken;
    const core = window.MergeCore;

    if (currentUnmount) currentUnmount();
    currentUnmount = null;
    currentId = id;

    slot.replaceChildren();
    slot.hidden = true;
    document.body.dataset.event = id;
    markNav(id);

    const entry = EVENTS[id];

    if (!entry.module) {
        core.setGuideExtra(null);
        return;
    }

    try {
        const mod = await import(entry.module);
        if (token !== switchToken) return;

        const unmount = await mod.mount(slot, core);

        if (token !== switchToken) {
            if (unmount) unmount();
            return;
        }

        currentUnmount = unmount;
        slot.hidden = false;
    } catch (error) {
        console.error(`Event "${id}" failed to load`, error);
        if (token !== switchToken) return;

        // Nothing else is on this page, so say so instead of leaving it blank
        const notice = document.createElement("p");
        notice.className = "panel event-error";
        notice.textContent = core.t("eventLoadFailed");
        slot.replaceChildren(notice);
        slot.hidden = false;
    }
};

const syncNavLabel = () => {
    nav.setAttribute("aria-label", window.MergeCore.t("eventNavLabel"));
};

const start = () => {
    syncNavLabel();
    activate(eventFromHash());

    window.addEventListener("merge:lang", syncNavLabel);
    window.addEventListener("hashchange", () => {
        activate(eventFromHash());
        window.scrollTo(0, 0);
    });
};

// Compact title bar for the long reward pages: shown while the hero is scrolled out of view. It is fixed
// (outside the page flow), so toggling it never moves content. The calculator has its own sticky summary.
new IntersectionObserver(([entry]) => {
    document.body.classList.toggle("past-hero", !entry.isIntersecting);
}).observe(document.getElementById("hero"));

if (window.MergeCore && window.MergeCore.ready) {
    start();
} else {
    window.addEventListener("merge:lang", start, { once: true });
}
