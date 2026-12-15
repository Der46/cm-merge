// 大佬群 logo dialog: opened from the title credit, the compact title bar and the footer.
// The logo doubles as a menu (hotspots over the four team badges); the tab row below does the same.

const LOGO = { src: "./mark.webp", alt: "大佬群" };
const TEAMS = [
    { src: "./team-cm.webp", alt: "CM大佬群" },
    { src: "./team-sof.webp", alt: "SOF大佬群" },
    { src: "./team-gangster.webp", alt: "Gangster大佬群" },
    { src: "./team-cmb.webp", alt: "CM.B大佬群" }
];

const dialog = document.getElementById("crewDialog");
const image = document.getElementById("mkImg");
const tabs = [...dialog.querySelectorAll("[role='tab']")];
const closeBtn = document.getElementById("crewClose");

// -1 = logo, 0–3 = team screenshot
const showTeam = (index) => {
    const view = TEAMS[index] || LOGO;

    image.src = view.src;
    image.alt = view.alt;
    dialog.classList.toggle("is-team", view !== LOGO);

    tabs.forEach((tab) => {
        const selected = Number(tab.dataset.team) === index;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        if (selected) document.getElementById("crewPanel").setAttribute("aria-labelledby", tab.id);
    });
};

document.querySelectorAll("[data-crew-open]").forEach((button) => {
    button.addEventListener("click", () => dialog.showModal());
});

closeBtn.addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => showTeam(-1));

dialog.querySelectorAll(".crew-spot").forEach((spot) => {
    spot.addEventListener("click", () => {
        const index = Number(spot.dataset.team);
        showTeam(index);
        // The hotspot is hidden now, so hand keyboard focus to the matching tab
        tabs.find((tab) => Number(tab.dataset.team) === index).focus();
    });
});

tabs.forEach((tab, position) => {
    tab.addEventListener("click", () => showTeam(Number(tab.dataset.team)));
    tab.addEventListener("keydown", (event) => {
        const last = tabs.length - 1;
        const target = {
            ArrowRight: position === last ? 0 : position + 1,
            ArrowLeft: position === 0 ? last : position - 1,
            Home: 0,
            End: last
        }[event.key];

        if (target === undefined) return;
        event.preventDefault();
        tabs[target].focus();
        tabs[target].click();
    });
});

// Light dismiss comes from closedby="any"; this fallback covers browsers without it (Safari)
if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (event) => {
        const rect = dialog.getBoundingClientRect();
        return event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom;
    };

    dialog.addEventListener("click", (event) => {
        if (event.target === dialog && isOutside(event)) dialog.close();
    });
}

document.getElementById("footerYear").textContent = String(new Date().getFullYear());

// Fetch the screenshots in the background so switching is instant
window.addEventListener("load", () => {
    TEAMS.forEach((team) => {
        new Image().src = team.src;
    });
});
