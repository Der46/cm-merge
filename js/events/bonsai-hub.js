// Bonsai Base start screen, drawn after the in-game one: a tatami room with a game console and four cartridges.
// Bonsai Blitz and the console (fish bar) open a reward sheet; the rest are pictures only.

import { coin, gamepad, cartridge, consoleArt, picture, opener, hubFrame, DAILY, GAMER } from "./hub-kit.js?v=20261222e";

const petal = (x, y, turn) =>
    `<path d="M0 0c4-5 10-4 12 0-3 4-9 5-12 0z" transform="translate(${x} ${y}) rotate(${turn})" fill="#e58fa6"/>`;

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

const CAT = `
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
    <path d="M111 35h7M112 39h6" stroke="#f2a7a3" stroke-width="2" stroke-linecap="round"/>`;

const PIG = `<path d="M-17-10l-1-11 12 5zM17-10l1-11-12 5z" fill="#3d9b73"/><circle r="19" fill="#57b98d"/><path d="M-9-6h5M4-6h5" stroke="#1f5f45" stroke-width="3.500" stroke-linecap="round"/><path d="M-13 6q13 13 26 0-2-4-13-4T-13 6z" fill="#1f5f45"/><ellipse cy="1" rx="8" ry="5.500" fill="#8fdcb8"/><circle cx="-3" cy="1" r="1.500" fill="#1f5f45"/><circle cx="3" cy="1" r="1.500" fill="#1f5f45"/><path d="M-8 8h16" stroke="#e9fff5" stroke-width="2"/>`;

const CONSOLE = consoleArt({
    picture: CAT,
    badge: PIG,
    sky: ["#4fb6d6", "#bfeef0"],
    color: {
        shell: "#fffdf5", shellLow: "#e9e1cd", side: "#a99f87", line: "#c8bda3", slot: "#7d745f", inset: "#d5cbb3", screen: "#f8f3e4",
        button: "#57b98d", buttonLow: "#2f7f5d", shine: "#a9e8cc", round: "#fffef9", dash: "#57b98d"
    }
});

export const bonsaiHub = ({ strings, openBlitz, openFish }) => hubFrame("bonsai", SCENE, [
    opener("tl", BLITZ, strings.blitzTitle, strings.hubOpen, openBlitz),
    picture("tr", GARDEN, strings.hubGarden),
    opener("center", CONSOLE, strings.fishTitle, strings.hubOpen, openFish),
    picture("bl", DAILY, strings.hubDaily),
    picture("br", GAMER, strings.hubGamer)
]);
