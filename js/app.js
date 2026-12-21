// Event shell: picks the active merge event from the URL hash (#island, #bonsai, ...).
// The merge calculator in merge-core.js is shared by every event and is never reset by switching.
// To add an event: add an entry here, a module in js/events/, its data and its i18n file.

const EVENTS = {
    island: { module: null },
    bonsai: { module: "./events/bonsai.js" },
    "game-center": { module: "./events/game-center.js" }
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

const markNav = (id) => {
    nav.querySelectorAll("a[data-event]").forEach((link) => {
        if (link.dataset.event === id) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
};

const activate = async (id, { scroll }) => {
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

        if (scroll) {
            slot.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
        }
    } catch (error) {
        console.error(`Event "${id}" failed to load`, error);
    }
};

const syncNavLabel = () => {
    nav.setAttribute("aria-label", window.MergeCore.t("eventNavLabel"));
};

const start = () => {
    syncNavLabel();
    activate(eventFromHash(), { scroll: false });

    window.addEventListener("merge:lang", syncNavLabel);
    window.addEventListener("hashchange", () => {
        activate(eventFromHash(), { scroll: true });
    });
};

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Once the calculator (and its sticky summary) has scrolled away, the fixed title bar takes the top edge
// and the floating guide button appears. Both are outside the page flow, so toggling them never moves content.
const calc = document.getElementById("calc");

new IntersectionObserver(([entry]) => {
    document.body.classList.toggle("past-calc", !entry.isIntersecting && entry.boundingClientRect.top < 0);
}, { rootMargin: "-52px 0px 0px 0px" }).observe(calc);

document.getElementById("topbarMissing").addEventListener("click", () => {
    calc.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
});

if (window.MergeCore && window.MergeCore.ready) {
    start();
} else {
    window.addEventListener("merge:lang", start, { once: true });
}
