// Event shell: picks the active merge event from the URL hash (#island, #bonsai, ...).
// The merge calculator belongs to the island page only (hidden by CSS elsewhere) and keeps its board while
// another event is open; the other events are reward look-ups.
// The ?v= on module imports matches index.html, so a release never mixes old and new cached modules.
// To add an event: add an entry here, a module in js/events/, its data and its i18n file.

const EVENTS = {
    island: { module: null },
    bonsai: { module: "./events/bonsai.js?v=20261222h" },
    "game-center": { module: "./events/game-center.js?v=20261222h" }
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

// Shown while an event's module and data load: the start screen's own size, so nothing jumps when it arrives.
// The page is in the browser's cache after the first visit, so CSS waits a moment before showing it.
const CARTRIDGE = `<svg class="hub-loading-art" viewBox="0 0 100 84" aria-hidden="true" focusable="false">
    <ellipse cx="50" cy="78" rx="38" ry="5" fill="#2b1608" opacity=".35"/>
    <rect x="4" y="22" width="92" height="56" rx="10" fill="#1564a0"/>
    <rect x="4" y="14" width="92" height="57" rx="10" fill="#2f9fe0"/>
    <path d="M8 34h7M8 42h7M8 50h7M85 34h7M85 42h7M85 50h7" stroke="#1564a0" stroke-width="3.500" stroke-linecap="round"/>
    <rect x="18" y="1" width="64" height="55" rx="8" fill="#fffaf0"/>
    <rect x="24" y="7" width="52" height="43" rx="5" fill="#ffd45c"/>
    <path d="M53 12 40 31h9l-3 14 14-20h-9z" fill="#fff6d6" stroke="#c98a00" stroke-width="2" stroke-linejoin="round"/></svg>`;

const loadingPanel = (core) => {
    const panel = document.createElement("div");
    const box = document.createElement("div");
    const spinner = document.createElement("progress");
    const label = document.createElement("p");

    panel.className = "panel hub-panel";
    box.className = "hub hub-loading";
    spinner.className = "loading-spinner";
    label.className = "hub-loading-text";
    label.id = "eventLoadingText";
    label.textContent = core.t("loading");
    spinner.setAttribute("aria-labelledby", label.id);

    box.innerHTML = CARTRIDGE;
    box.append(spinner, label);
    panel.appendChild(box);
    return panel;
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

    slot.replaceChildren(loadingPanel(core));
    slot.hidden = false;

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
