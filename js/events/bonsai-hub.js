// Bonsai Base start screen, drawn as SVG after the in-game one: a tatami room with a game console and four
// cartridges. Two of them open a reward sheet (Bonsai Blitz and the fish bar); the rest are pictures only.
// All artwork is static markup (no user data goes into it). Labels are HTML, so they translate and wrap.

import { makeEl, icon } from "./reward-kit.js?v=20261222c";

const svg = (viewBox, className, body) =>
    `<svg class="${className}" viewBox="${viewBox}" aria-hidden="true" focusable="false">${body}</svg>`;

const petal = (x, y, turn) =>
    `<path d="M0 0c4-5 10-4 12 0-3 4-9 5-12 0z" transform="translate(${x} ${y}) rotate(${turn})" fill="#e58fa6"/>`;

const coin = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">
    <ellipse cx="1" cy="5" rx="17" ry="13" fill="#4b5a1f" opacity=".35"/>
    <ellipse cy="2" rx="17" ry="13" fill="#b87807"/><ellipse rx="17" ry="13" fill="#f7b92c"/>
    <ellipse rx="12" ry="8.6" fill="#ffd75e" stroke="#d99313" stroke-width="1.5"/>
    <path d="M0-5v10M-4-2h8M-4 2h8" stroke="#c98208" stroke-width="2" stroke-linecap="round"/></g>`;

const gamepad = (x, y, turn) => `<g transform="translate(${x} ${y}) rotate(${turn})">
    <path d="M-23-16h46a19 19 0 0 1 4 38q-8 1-13-6h-28q-5 7-13 6a19 19 0 0 1 4-38z" transform="translate(0 5)" fill="#47541f" opacity=".4"/>
    <path d="M-23-16h46a19 19 0 0 1 4 38q-8 1-13-6h-28q-5 7-13 6a19 19 0 0 1 4-38z" transform="translate(0 3)" fill="#b9b09b"/>
    <path d="M-23-18h46a19 19 0 0 1 4 38q-8 1-13-6h-28q-5 7-13 6a19 19 0 0 1 4-38z" fill="#f6f1e3" stroke="#cfc5ae" stroke-width="1.2"/>
    <circle cx="-22" r="13" fill="#e4dcc8"/>
    <path d="M-25-9h6v6h6v6h-6v6h-6v-6h-6v-6h6z" fill="#4c545c"/>
    <circle cx="23" r="14" fill="#e4dcc8"/>
    <circle cx="23" cy="-7" r="4.6" fill="#57b3e6"/><circle cx="30" cy="0" r="4.6" fill="#f2c033"/>
    <circle cx="16" cy="0" r="4.6" fill="#5cb98a"/><circle cx="23" cy="7" r="4.6" fill="#e8765f"/>
    <path d="M-5 5h4M3 5h4" stroke="#8f8875" stroke-width="3" stroke-linecap="round"/></g>`;

const SCENE = `
    <defs>
        <linearGradient id="hub-water" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#4fa9bd"/><stop offset="1" stop-color="#8fd6d6"/></linearGradient>
        <linearGradient id="hub-deck" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e0a565"/><stop offset="1" stop-color="#c17f43"/></linearGradient>
        <radialGradient id="hub-lamp"><stop stop-color="#fff6cf"/><stop offset="1" stop-color="#fff6cf" stop-opacity="0"/></radialGradient>
        <pattern id="hub-straw" width="6" height="4" patternUnits="userSpaceOnUse"><path d="M0 1h6M0 3h6" stroke="#8f9c4e" stroke-width=".7" opacity=".55"/></pattern>
    </defs>
    <rect width="390" height="452" fill="#aab565"/>
    <rect width="390" height="60" fill="url(#hub-water)"/>
    <g fill="none" stroke="#c9f1ee" stroke-width="2" stroke-linecap="round" opacity=".75">
        <path d="M128 12q10-5 20 0t20 0M214 22q10-5 20 0t20 0M150 34q10-5 20 0t20 0M250 9q8-4 16 0"/></g>
    <!-- deck -->
    <path d="M92 44h206l22 62H70z" fill="url(#hub-deck)"/>
    <path d="M118 44l-13 62M144 44l-8 62M170 44l-3 62M220 44l3 62M246 44l8 62M272 44l13 62" stroke="#a86a34" stroke-width="1.4" opacity=".7"/>
    <path d="M92 44h206l1.500 5H90.500z" fill="#f3c88d"/>
    <!-- side walls and posts -->
    <path d="M0 0h84L62 116H0z" fill="#7a4a2a"/><path d="M390 0h-84l22 116h62z" fill="#7a4a2a"/>
    <path d="M70 0h14L62 116H48z" fill="#a9683a"/><path d="M320 0h-14l22 116h14z" fill="#a9683a"/>
    <path d="M0 40h60M0 78h54M330 40h60M336 78h54" stroke="#5f371d" stroke-width="3"/>
    <!-- bonsai -->
    <path d="M10 58q14-14 8-34" stroke="#6b3f1f" stroke-width="7" fill="none" stroke-linecap="round"/>
    <g fill="#3f8a3e"><ellipse cx="14" cy="16" rx="26" ry="13"/><ellipse cx="40" cy="32" rx="18" ry="9"/><ellipse cx="0" cy="38" rx="18" ry="10"/></g>
    <g fill="#6db653"><ellipse cx="11" cy="11" rx="19" ry="7"/><ellipse cx="38" cy="29" rx="12" ry="4.500"/><ellipse cx="-2" cy="34" rx="12" ry="5"/></g>
    <!-- lamp -->
    <circle cx="372" cy="24" r="56" fill="url(#hub-lamp)" opacity=".8"/>
    <path d="M350 0h42v44h-34z" fill="#ffe9a6" stroke="#8a5429" stroke-width="3"/><path d="M371 0v44M352 21h40" stroke="#8a5429" stroke-width="2"/>
    <!-- tatami -->
    <rect y="104" width="390" height="348" fill="#aab565"/><rect y="104" width="390" height="348" fill="url(#hub-straw)"/>
    <path d="M0 104h390v6H0z" fill="#6f7c33"/>
    <g fill="#5d7434"><path d="M0 214h390v8H0zM190 104h9v110h-9zM118 222h8v150h-8zM264 222h8v150h-8zM0 372h390v8H0zM190 380h9v72h-9z"/></g>
    <g stroke="#8ba04e" stroke-width="1" stroke-dasharray="5 4"><path d="M0 218h390M194.500 110v104M122 222v150M268 222v150M0 376h390M194.500 380v60"/></g>
    <path d="M0 438h390v14H0z" fill="#b8733c"/><path d="M0 438h390v3H0z" fill="#dba063"/>
    ${petal(118, 118, 10)}${petal(262, 112, -20)}${petal(284, 196, 30)}${petal(96, 186, 60)}${petal(150, 424, -12)}${petal(232, 418, 24)}
    <!-- tea tray -->
    <g transform="translate(6 300) rotate(-14)"><rect x="-44" y="-38" width="74" height="84" rx="8" fill="#5f371d"/><rect x="-44" y="-42" width="74" height="84" rx="8" fill="#a9683a"/><rect x="-38" y="-36" width="62" height="72" rx="5" fill="#8a5029"/>
        <ellipse cx="6" cy="18" rx="15" ry="12" fill="#dfe9e2"/><ellipse cx="6" cy="16" rx="11" ry="8" fill="#6aa35a"/>
        <path d="M-32-20q0-14 16-14t16 14v8q0 12-16 12t-16-12z" fill="#7fb0a5"/><path d="M0-20q12-2 12-10" stroke="#7fb0a5" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="-16" cy="-32" rx="9" ry="3.500" fill="#5b8e84"/><circle cx="-16" cy="-36" r="3" fill="#5b8e84"/></g>
    <!-- sushi tray -->
    <g transform="translate(386 302) rotate(12)"><rect x="-28" y="-36" width="74" height="84" rx="8" fill="#5f371d"/><rect x="-28" y="-40" width="74" height="84" rx="8" fill="#a9683a"/><rect x="-22" y="-34" width="62" height="72" rx="5" fill="#8a5029"/>
        <g><rect x="-17" y="-24" width="34" height="15" rx="7" fill="#fff8ea"/><path d="M-19-22q18-12 38 0v6q-19-7-38 0z" fill="#f0713f"/><path d="M-10-26l4 6M0-28l3 7M10-26l2 6" stroke="#ffc09c" stroke-width="2"/></g>
        <g transform="translate(0 26)"><rect x="-17" y="-24" width="34" height="15" rx="7" fill="#fff8ea"/><path d="M-19-22q18-12 38 0v6q-19-7-38 0z" fill="#e8504a"/><path d="M-10-26l4 6M0-28l3 7M10-26l2 6" stroke="#ffb0a4" stroke-width="2"/></g></g>
    ${coin(112, 62, 0.8)}${coin(20, 226, 1)}${coin(306, 404, 0.7)}
    <!-- cables -->
    <g fill="none" stroke-linecap="round"><path d="M132 176c-34-6-42 18-32 34 8 12-18 20-26 34M258 176c34-6 44 16 36 34-6 14 12 22 22 34" stroke="#3b4148" stroke-width="5"/>
        <path d="M132 175c-34-6-42 18-32 34M258 175c34-6 44 16 36 34" stroke="#6b747d" stroke-width="1.500"/></g>
    ${gamepad(70, 268, -18)}${gamepad(320, 268, 18)}`;

// A cartridge seen slightly from above; the picture area is 56 × 46 units
const cartridge = (body, dark, light, picture) => svg("0 0 100 84", "hub-art", `
    <ellipse cx="50" cy="76" rx="45" ry="7" fill="#33401a" opacity=".35"/>
    <rect x="4" y="22" width="92" height="56" rx="10" fill="${dark}"/>
    <rect x="4" y="14" width="92" height="57" rx="10" fill="${body}" stroke="${dark}" stroke-width="1.500"/>
    <path d="M12 18h76" stroke="${light}" stroke-width="3" stroke-linecap="round"/>
    <path d="M8 34h7M8 42h7M8 50h7M85 34h7M85 42h7M85 50h7" stroke="${dark}" stroke-width="3.500" stroke-linecap="round"/>
    <path d="M30 63h40" stroke="${dark}" stroke-width="5" stroke-linecap="round" opacity=".55"/>
    <rect x="18" y="3" width="64" height="55" rx="8" fill="${dark}"/>
    <rect x="18" y="1" width="64" height="55" rx="8" fill="#fffaf0" stroke="${light}" stroke-width="1.500"/>
    <svg x="22" y="5" width="56" height="47" viewBox="0 0 56 47">${picture}</svg>`);

const gem = (x, y, color, shine) =>
    `<rect x="${x}" y="${y}" width="11" height="9" rx="2.500" fill="${color}"/><path d="M${x + 2} ${y + 2.5}h5" stroke="${shine}" stroke-width="1.500" stroke-linecap="round"/>`;

const BLITZ = cartridge("#2fb98a", "#157a5c", "#7fe3bd", `
    <rect width="56" height="47" rx="5" fill="#3d2f9c"/>
    ${gem(3, 4, "#4ccf62", "#b8f7b9")}${gem(16, 3, "#3cc3e8", "#c5f3ff")}${gem(30, 3, "#4ccf62", "#b8f7b9")}${gem(42, 5, "#3cc3e8", "#c5f3ff")}
    ${gem(2, 17, "#3cc3e8", "#c5f3ff")}${gem(43, 18, "#4ccf62", "#b8f7b9")}
    ${gem(3, 33, "#4ccf62", "#b8f7b9")}${gem(42, 33, "#3cc3e8", "#c5f3ff")}
    <circle cx="28" cy="26" r="15.500" fill="#ffd9ec" stroke="#f07fb6" stroke-width="2"/>
    <path d="M28 33q-3-6 1-12" stroke="#7a4a24" stroke-width="3.500" fill="none" stroke-linecap="round"/>
    <g fill="#2f8f3f"><ellipse cx="28" cy="18" rx="8.500" ry="4.500"/><ellipse cx="21" cy="24" rx="5" ry="3"/><ellipse cx="35.500" cy="23.500" rx="5" ry="3"/></g>
    <path d="M20 33h16l-2.500 6h-11z" fill="#d9603f"/>`);

const GARDEN = cartridge("#f0713c", "#a83f16", "#ffb48c", `
    <rect width="56" height="47" rx="5" fill="#3f9a4f"/><path d="M0 34q14-10 28-4t28-6v23H0z" fill="#2f7d40"/>
    <path d="M9 25l14-5 11 4 13-5v18l-13 5-11-4-14 5z" fill="#fff0cd" stroke="#d6b272" stroke-width="1.200"/>
    <path d="M23 20v18M34 24v18" stroke="#d6b272" stroke-width="1.200"/>
    <path d="M28 31c-8-9-11-12-11-17a11 11 0 0 1 22 0c0 5-3 8-11 17z" fill="#dd3a32" stroke="#9e1f1b" stroke-width="1.200"/>
    <circle cx="28" cy="14" r="7" fill="#fff6df"/><path d="M28 18v-5M28 14q-5 0-5-4 5 0 5 4zM28 13q5 0 5-4-5 0-5 4z" fill="#3f9a4f" stroke="#2f7d40" stroke-width="1"/>`);

const DAILY = cartridge("#2f9fe0", "#1564a0", "#93d8ff", `
    <rect width="56" height="47" rx="5" fill="#ffe9bd"/>
    <path d="M36 15h14M36 25h14M36 35h14" stroke="#c98a52" stroke-width="5" stroke-linecap="round"/>
    <path d="M7 25l9 10L33 9" fill="none" stroke="#1c7a2c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M7 24l9 10L33 8" fill="none" stroke="#52c93f" stroke-width="6.500" stroke-linecap="round" stroke-linejoin="round"/>`);

const GAMER = cartridge("#74c52c", "#3f7f10", "#c4f083", `
    <rect width="56" height="47" rx="5" fill="#fff3cf"/>
    <g id="hub-arrow" fill="none" stroke-linejoin="round"><path d="M12 22q2-14 17-14 6 0 10 4" stroke="#b86e00" stroke-width="9"/><path d="M36 3l11 15-18 2z" fill="#b86e00" stroke="#b86e00" stroke-width="3"/>
        <path d="M12 21q2-13 17-13 6 0 10 4" stroke="#ffb91f" stroke-width="6"/><path d="M37 5l8 12-13 1z" fill="#ffb91f"/></g>
    <use href="#hub-arrow" transform="rotate(180 28 23.500)"/>`);

const CONSOLE = svg("0 0 170 190", "hub-art", `
    <defs>
        <linearGradient id="hub-shell" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fffdf5"/><stop offset="1" stop-color="#e9e1cd"/></linearGradient>
        <linearGradient id="hub-sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#4fb6d6"/><stop offset="1" stop-color="#bfeef0"/></linearGradient>
    </defs>
    <ellipse cx="85" cy="180" rx="80" ry="9" fill="#33401a" opacity=".35"/>
    <!-- cartridge in the slot -->
    <rect x="28" y="14" width="114" height="84" rx="12" fill="#b87008"/><rect x="28" y="9" width="114" height="84" rx="12" fill="#f7ae22" stroke="#b87008" stroke-width="1.500"/>
    <path d="M38 13h94" stroke="#ffe08a" stroke-width="3.500" stroke-linecap="round"/>
    <path d="M33 34h7M33 44h7M33 54h7M130 34h7M130 44h7M130 54h7" stroke="#b87008" stroke-width="4" stroke-linecap="round"/>
    <rect x="45" y="16" width="80" height="66" rx="9" fill="url(#hub-sky)" stroke="#fffaf0" stroke-width="4"/>
    <!-- lucky cat -->
    <g stroke="#b9ab9a" stroke-width="1.200" stroke-linejoin="round">
        <path d="M55 82q-2-26 30-26t30 26z" fill="#fffdf8"/>
        <path d="M108 60q14-4 13-22 0-8-7-8t-8 8q0 10-8 14z" fill="#fffdf8"/>
        <path d="M62 34l-1-24 18 12zM108 34l1-24-18 12z" fill="#fffdf8"/>
        <ellipse cx="85" cy="39" rx="27" ry="22" fill="#fffdf8"/></g>
    <path d="M64.500 26l-.5-10 9 6zM105.500 26l.5-10-9 6z" fill="#e8504a"/>
    <path d="M70 38q4-6 8 0M92 38q4-6 8 0" fill="none" stroke="#3a2b25" stroke-width="2.600" stroke-linecap="round"/>
    <path d="M82.500 43h5l-2.500 3z" fill="#e8504a"/><path d="M85 46q-3.500 5-7 1.500M85 46q3.500 5 7 1.500" fill="none" stroke="#3a2b25" stroke-width="1.800" stroke-linecap="round"/>
    <path d="M57 41l9 1.500M57 48l9-1M113 41l-9 1.500M113 48l-9-1" stroke="#a89686" stroke-width="1.400" stroke-linecap="round"/>
    <circle cx="68" cy="45" r="3.600" fill="#f9b4b0" opacity=".8"/><circle cx="102" cy="45" r="3.600" fill="#f9b4b0" opacity=".8"/>
    <path d="M66 59q19 9 38 0" fill="none" stroke="#d8332f" stroke-width="5.500" stroke-linecap="round"/><circle cx="85" cy="66" r="5.500" fill="#ffd24a" stroke="#b87008" stroke-width="1.300"/><path d="M85 66v4" stroke="#8a5200" stroke-width="1.500"/>
    <ellipse cx="66" cy="76" rx="8" ry="6" fill="#fffdf8" stroke="#b9ab9a"/>
    <path d="M111 35h7M112 39h6" stroke="#f2a7a3" stroke-width="2" stroke-linecap="round"/>
    <!-- shell -->
    <path d="M26 84h118q8 0 10 9l12 66q2 18-16 18H20q-18 0-16-18l12-66q2-9 10-9z" transform="translate(0 6)" fill="#a99f87"/>
    <path d="M26 84h118q8 0 10 9l12 62q2 16-16 16H20q-18 0-16-16l12-62q2-9 10-9z" fill="url(#hub-shell)" stroke="#c8bda3" stroke-width="1.500"/>
    <path d="M36 86h98l3 7H33z" fill="#7d745f"/>
    <rect x="54" y="101" width="62" height="54" rx="8" fill="#d5cbb3"/><rect x="54" y="99" width="62" height="54" rx="8" fill="#f8f3e4" stroke="#c8bda3"/>
    <g transform="translate(85 127)"><path d="M-17-10l-1-11 12 5zM17-10l1-11-12 5z" fill="#3d9b73"/><circle r="19" fill="#57b98d"/><path d="M-9-6h5M4-6h5" stroke="#1f5f45" stroke-width="3.500" stroke-linecap="round"/><path d="M-13 6q13 13 26 0-2-4-13-4T-13 6z" fill="#1f5f45"/><ellipse cy="1" rx="8" ry="5.500" fill="#8fdcb8"/><circle cx="-3" cy="1" r="1.500" fill="#1f5f45"/><circle cx="3" cy="1" r="1.500" fill="#1f5f45"/><path d="M-8 8h16" stroke="#e9fff5" stroke-width="2"/></g>
    <g><circle cx="35" cy="116" r="12" fill="#2f7f5d"/><circle cx="35" cy="113" r="12" fill="#57b98d"/><ellipse cx="32" cy="109" rx="5" ry="3" fill="#a9e8cc"/>
        <circle cx="31" cy="145" r="9" fill="#a99f87"/><circle cx="31" cy="143" r="9" fill="#fffef9" stroke="#c8bda3"/>
        <circle cx="134" cy="112" r="6" fill="#2f7f5d"/><circle cx="134" cy="110" r="6" fill="#57b98d"/><circle cx="137" cy="131" r="8.500" fill="#2f7f5d"/><circle cx="137" cy="129" r="8.500" fill="#57b98d"/><ellipse cx="135" cy="126" rx="3.500" ry="2" fill="#a9e8cc"/>
        <path d="M133 150l12-3" stroke="#57b98d" stroke-width="6" stroke-linecap="round"/><path d="M45 163l10 1M125 163l-10 1" stroke="#57b98d" stroke-width="5" stroke-linecap="round"/></g>
    <rect x="62" y="162" width="46" height="17" rx="4" fill="#5a5f66"/><rect x="67" y="166" width="36" height="13" rx="2" fill="#2d3136"/><path d="M85 166v13" stroke="#5a5f66" stroke-width="3"/>`);

const art = (markup) => {
    const holder = document.createElement("template");
    holder.innerHTML = markup.trim();
    return holder.content.firstElementChild;
};

// Picture only: no button, no pointer, nothing to focus
const picture = (place, markup, label) => {
    const spot = makeEl("div", `hub-spot hub-${place}`);
    const plate = makeEl("span", "hub-plate");
    plate.appendChild(makeEl("span", "hub-name", label));
    spot.append(art(markup), plate);
    return spot;
};

const opener = (place, markup, label, action, onOpen) => {
    const spot = makeEl("button", `hub-spot hub-open hub-${place}`);
    const plate = makeEl("span", "hub-plate");
    spot.type = "button";
    spot.setAttribute("aria-haspopup", "dialog");
    plate.append(makeEl("span", "hub-action", action), makeEl("span", "hub-name", label));
    spot.append(art(markup), plate);
    spot.addEventListener("click", onOpen);
    return spot;
};

export const hubScene = ({ strings, openBlitz, openFish }) => {
    const hub = makeEl("div", "hub");
    hub.append(
        art(svg("0 0 390 452", "hub-scene", SCENE)),
        opener("blitz", BLITZ, strings.blitzTitle, strings.hubOpen, openBlitz),
        picture("garden", GARDEN, strings.hubGarden),
        opener("center", CONSOLE, strings.fishTitle, strings.hubOpen, openFish),
        picture("daily", DAILY, strings.hubDaily),
        picture("gamer", GAMER, strings.hubGamer)
    );
    return hub;
};

// ---------- Reward sheet ----------
const SHEET_ID = "rewardSheet";

export const rewardSheet = () => {
    const sheet = makeEl("dialog", "guide reward-sheet");
    sheet.id = SHEET_ID;
    sheet.setAttribute("closedby", "any");
    sheet.setAttribute("aria-labelledby", "rewardSheetTitle");

    // The phone's back button closes the sheet instead of leaving the page (same as the guide).
    // "close" fires a frame late: if the sheet is already open again, that event is stale.
    sheet.addEventListener("close", () => {
        if (sheet.open) return;
        if (history.state && history.state.sheet) history.back();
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

export const openSheet = (sheet, { currency, title, desc, closeLabel, content }) => {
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
    sheet.replaceChildren(head, body);
    sheet.showModal();
    body.scrollTop = 0;

    try {
        if (!history.state?.sheet) history.pushState({ sheet: true }, "");
    } catch {
        // history unavailable (e.g. sandboxed frame): the close button and Esc still work
    }
};

window.addEventListener("popstate", () => {
    const sheet = document.getElementById(SHEET_ID);
    if (sheet?.open) sheet.close();
});
