// Shared parts of the events' start screens (Bonsai Base, Game Center): cartridges, console, gamepads,
// the buttons and pictures placed on the scene, and the sheet that shows a reward list.
// All artwork is static markup (no user data goes into it). Labels are HTML, so they translate and wrap.
// Places: "tl", "tr", "center", "bl", "br".

import { makeEl, icon } from "./reward-kit.js?v=20261222g";

export const svg = (viewBox, className, body) =>
    `<svg class="${className}" viewBox="${viewBox}" aria-hidden="true" focusable="false">${body}</svg>`;

export const coin = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">
    <ellipse cx="1" cy="5" rx="17" ry="13" fill="#4b5a1f" opacity=".35"/>
    <ellipse cy="2" rx="17" ry="13" fill="#b87807"/><ellipse rx="17" ry="13" fill="#f7b92c"/>
    <ellipse rx="12" ry="8.6" fill="#ffd75e" stroke="#d99313" stroke-width="1.5"/>
    <path d="M0-5v10M-4-2h8M-4 2h8" stroke="#c98208" stroke-width="2" stroke-linecap="round"/></g>`;

const LIGHT_PAD = { body: "#f6f1e3", line: "#cfc5ae", side: "#b9b09b", dish: "#e4dcc8", cross: "#4c545c", dash: "#8f8875" };

export const gamepad = (x, y, turn, color = LIGHT_PAD) => `<g transform="translate(${x} ${y}) rotate(${turn})">
    <path d="M-23-16h46a19 19 0 0 1 4 38q-8 1-13-6h-28q-5 7-13 6a19 19 0 0 1 4-38z" transform="translate(0 5)" fill="#47541f" opacity=".4"/>
    <path d="M-23-16h46a19 19 0 0 1 4 38q-8 1-13-6h-28q-5 7-13 6a19 19 0 0 1 4-38z" transform="translate(0 3)" fill="${color.side}"/>
    <path d="M-23-18h46a19 19 0 0 1 4 38q-8 1-13-6h-28q-5 7-13 6a19 19 0 0 1 4-38z" fill="${color.body}" stroke="${color.line}" stroke-width="1.2"/>
    <circle cx="-22" r="13" fill="${color.dish}"/>
    <path d="M-25-9h6v6h6v6h-6v6h-6v-6h-6v-6h6z" fill="${color.cross}"/>
    <circle cx="23" r="14" fill="${color.dish}"/>
    <circle cx="23" cy="-7" r="4.6" fill="#57b3e6"/><circle cx="30" cy="0" r="4.6" fill="#f2c033"/>
    <circle cx="16" cy="0" r="4.6" fill="#5cb98a"/><circle cx="23" cy="7" r="4.6" fill="#e8765f"/>
    <path d="M-5 5h4M3 5h4" stroke="${color.dash}" stroke-width="3" stroke-linecap="round"/></g>`;

// A cartridge seen slightly from above; the picture area is 56 × 46 units
export const cartridge = (body, dark, light, picture) => svg("0 0 100 84", "hub-art", `
    <ellipse cx="50" cy="76" rx="45" ry="7" fill="#33401a" opacity=".35"/>
    <rect x="4" y="22" width="92" height="56" rx="10" fill="${dark}"/>
    <rect x="4" y="14" width="92" height="57" rx="10" fill="${body}" stroke="${dark}" stroke-width="1.500"/>
    <path d="M12 18h76" stroke="${light}" stroke-width="3" stroke-linecap="round"/>
    <path d="M8 34h7M8 42h7M8 50h7M85 34h7M85 42h7M85 50h7" stroke="${dark}" stroke-width="3.500" stroke-linecap="round"/>
    <path d="M30 63h40" stroke="${dark}" stroke-width="5" stroke-linecap="round" opacity=".55"/>
    <rect x="18" y="3" width="64" height="55" rx="8" fill="${dark}"/>
    <rect x="18" y="1" width="64" height="55" rx="8" fill="#fffaf0" stroke="${light}" stroke-width="1.500"/>
    <svg x="22" y="5" width="56" height="47" viewBox="0 0 56 47">${picture}</svg>`);

// Both start screens have these two passes (pictures only)
export const DAILY = cartridge("#2f9fe0", "#1564a0", "#93d8ff", `
    <rect width="56" height="47" rx="5" fill="#ffe9bd"/>
    <path d="M36 15h14M36 25h14M36 35h14" stroke="#c98a52" stroke-width="5" stroke-linecap="round"/>
    <path d="M7 25l9 10L33 9" fill="none" stroke="#1c7a2c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M7 24l9 10L33 8" fill="none" stroke="#52c93f" stroke-width="6.500" stroke-linecap="round" stroke-linejoin="round"/>`);

export const GAMER = cartridge("#74c52c", "#3f7f10", "#c4f083", `
    <rect width="56" height="47" rx="5" fill="#fff3cf"/>
    <g id="hub-arrow" fill="none" stroke-linejoin="round"><path d="M12 22q2-14 17-14 6 0 10 4" stroke="#b86e00" stroke-width="9"/><path d="M36 3l11 15-18 2z" fill="#b86e00" stroke="#b86e00" stroke-width="3"/>
        <path d="M12 21q2-13 17-13 6 0 10 4" stroke="#ffb91f" stroke-width="6"/><path d="M37 5l8 12-13 1z" fill="#ffb91f"/></g>
    <use href="#hub-arrow" transform="rotate(180 28 23.500)"/>`);

// The console with a cartridge in its slot. picture is drawn over the cartridge's screen (45 16, 80 × 66),
// badge around the middle of the console's own screen.
export const consoleArt = ({ picture, badge, sky, color }) => svg("0 0 170 190", "hub-art", `
    <defs>
        <linearGradient id="hub-shell" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${color.shell}"/><stop offset="1" stop-color="${color.shellLow}"/></linearGradient>
        <linearGradient id="hub-sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>
    </defs>
    <ellipse cx="85" cy="180" rx="80" ry="9" fill="#33401a" opacity=".35"/>
    <!-- cartridge in the slot -->
    <rect x="28" y="14" width="114" height="84" rx="12" fill="#b87008"/><rect x="28" y="9" width="114" height="84" rx="12" fill="#f7ae22" stroke="#b87008" stroke-width="1.500"/>
    <path d="M38 13h94" stroke="#ffe08a" stroke-width="3.500" stroke-linecap="round"/>
    <path d="M33 34h7M33 44h7M33 54h7M130 34h7M130 44h7M130 54h7" stroke="#b87008" stroke-width="4" stroke-linecap="round"/>
    <rect x="45" y="16" width="80" height="66" rx="9" fill="url(#hub-sky)" stroke="#fffaf0" stroke-width="4"/>
    ${picture}
    <!-- shell -->
    <path d="M26 84h118q8 0 10 9l12 66q2 18-16 18H20q-18 0-16-18l12-66q2-9 10-9z" transform="translate(0 6)" fill="${color.side}"/>
    <path d="M26 84h118q8 0 10 9l12 62q2 16-16 16H20q-18 0-16-16l12-62q2-9 10-9z" fill="url(#hub-shell)" stroke="${color.line}" stroke-width="1.500"/>
    <path d="M36 86h98l3 7H33z" fill="${color.slot}"/>
    <rect x="54" y="101" width="62" height="54" rx="8" fill="${color.inset}"/><rect x="54" y="99" width="62" height="54" rx="8" fill="${color.screen}" stroke="${color.line}"/>
    <g transform="translate(85 127)">${badge}</g>
    <g><circle cx="35" cy="116" r="12" fill="${color.buttonLow}"/><circle cx="35" cy="113" r="12" fill="${color.button}"/><ellipse cx="32" cy="109" rx="5" ry="3" fill="${color.shine}"/>
        <circle cx="31" cy="145" r="9" fill="${color.side}"/><circle cx="31" cy="143" r="9" fill="${color.round}" stroke="${color.line}"/>
        <circle cx="134" cy="112" r="6" fill="${color.buttonLow}"/><circle cx="134" cy="110" r="6" fill="${color.button}"/><circle cx="137" cy="131" r="8.500" fill="${color.buttonLow}"/><circle cx="137" cy="129" r="8.500" fill="${color.button}"/><ellipse cx="135" cy="126" rx="3.500" ry="2" fill="${color.shine}"/>
        <path d="M133 150l12-3" stroke="${color.dash}" stroke-width="6" stroke-linecap="round"/><path d="M45 163l10 1M125 163l-10 1" stroke="${color.dash}" stroke-width="5" stroke-linecap="round"/></g>
    <rect x="62" y="162" width="46" height="17" rx="4" fill="#5a5f66"/><rect x="67" y="166" width="36" height="13" rx="2" fill="#2d3136"/><path d="M85 166v13" stroke="#5a5f66" stroke-width="3"/>`);

export const art = (markup) => {
    const holder = document.createElement("template");
    holder.innerHTML = markup.trim();
    return holder.content.firstElementChild;
};

// Picture only: no button, no pointer, nothing to focus
export const picture = (place, markup, label) => {
    const spot = makeEl("div", `hub-spot hub-${place}`);
    const plate = makeEl("span", "hub-plate");
    plate.appendChild(makeEl("span", "hub-name", label));
    spot.append(art(markup), plate);
    return spot;
};

export const opener = (place, markup, label, action, onOpen) => {
    const spot = makeEl("button", `hub-spot hub-open hub-${place}`);
    const plate = makeEl("span", "hub-plate");
    spot.type = "button";
    spot.setAttribute("aria-haspopup", "dialog");
    plate.append(makeEl("span", "hub-action", action), makeEl("span", "hub-name", label));
    spot.append(art(markup), plate);
    spot.addEventListener("click", onOpen);
    return spot;
};

export const hubFrame = (name, scene, spots) => {
    const hub = makeEl("div", `hub hub-${name}`);
    hub.append(art(svg("0 0 390 452", "hub-scene", scene)), ...spots);
    return hub;
};

export const hubPanel = (label, hub) => {
    const panel = makeEl("section", "panel hub-panel");
    panel.setAttribute("aria-label", label);
    panel.appendChild(hub);
    return panel;
};

// ---------- Reward sheet ----------
const SHEET_ID = "rewardSheet";

// True while our own history.back() is on its way, so quick closes never go back twice and leave the page
let isGoingBack = false;

export const rewardSheet = () => {
    const sheet = makeEl("dialog", "guide reward-sheet");
    sheet.id = SHEET_ID;
    sheet.setAttribute("closedby", "any");
    sheet.setAttribute("aria-labelledby", "rewardSheetTitle");

    // The phone's back button closes the sheet instead of leaving the page (same as the guide).
    // "close" fires a frame late: if the sheet is already open again, that event is stale.
    sheet.addEventListener("close", () => {
        if (sheet.open || isGoingBack || !history.state?.sheet) return;
        isGoingBack = true;
        history.back();
    });

    // Tapping outside, for browsers without closedby="any" (Safari)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
        sheet.addEventListener("click", (event) => {
            if (event.target !== sheet) return;
            const box = sheet.getBoundingClientRect();
            const isInside = box.top <= event.clientY && event.clientY <= box.bottom &&
                box.left <= event.clientX && event.clientX <= box.right;
            if (!isInside) sheet.close();
        });
    }

    return sheet;
};

// tools stay in place between the heading and the scrolling content
export const openSheet = (sheet, { currency, title, desc, closeLabel, tools = [], content }) => {
    if (sheet.open) return;

    const head = makeEl("div", "guide-head sheet-head");
    const text = makeEl("div");
    const heading = makeEl("h2", "", title);
    const close = makeEl("button", "guide-close");
    heading.id = "rewardSheetTitle";
    close.type = "button";
    close.setAttribute("aria-label", closeLabel);
    close.appendChild(art(svg("0 0 24 24", "", `<path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M6 6l12 12M18 6 6 18"/>`)));
    close.addEventListener("click", () => sheet.close());
    text.append(heading, makeEl("p", "guide-sub", desc));
    head.append(icon(currency, "event-currency"), text, close);

    const body = makeEl("div", "guide-body");
    body.append(...content);
    sheet.replaceChildren(head, ...tools, body);
    sheet.showModal();
    body.scrollTop = 0;
    body.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest" });

    try {
        if (!history.state?.sheet) history.pushState({ sheet: true }, "");
    } catch {
        // history unavailable (e.g. sandboxed frame): the close button and Esc still work
    }
};

window.addEventListener("popstate", () => {
    isGoingBack = false;
    const sheet = document.getElementById(SHEET_ID);
    if (sheet?.open) sheet.close();
});
