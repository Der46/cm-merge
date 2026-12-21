// Game Center start screen, drawn after the in-game one: a purple console on a round rug with four cartridges.
// Daily Pass (top left), Play Zone (bottom left) and Gamer Madness (bottom right) open a sheet; the rest are pictures only.

import { coin, gamepad, cartridge, consoleArt, picture, opener, hubFrame, DAILY, GAMER } from "./hub-kit.js?v=20261222e";

const book = (x, width, height, color, band) =>
    `<rect x="${x}" y="${43 - height}" width="${width}" height="${height}" rx="1.5" fill="${color}"/><path d="M${x} ${49 - height}h${width}M${x} 38h${width}" stroke="${band}" stroke-width="2"/>`;

const DARK_PAD = { body: "#4d4a63", line: "#6d6a88", side: "#2b293a", dish: "#3a384c", cross: "#1c1b27", dash: "#8d8aa8" };

const SCENE = `
    <defs>
        <pattern id="hub-parquet" width="48" height="48" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="48" height="48" fill="#b9732f"/>
            <path d="M0 0h24v24H0zM24 24h24v24H24z" fill="#c78340"/>
            <path d="M8 0v24M16 0v24M32 24v24M40 24v24M24 8h24M24 16h24M0 32h24M0 40h24" stroke="#955820" stroke-width="1"/>
            <path d="M0 0h48M0 24h48M0 0v48M24 0v48" stroke="#84491a" stroke-width="1.5"/>
        </pattern>
        <radialGradient id="hub-rug"><stop stop-color="#27b79c"/><stop offset=".75" stop-color="#1a9c87"/><stop offset="1" stop-color="#128070"/></radialGradient>
        <radialGradient id="hub-glow"><stop stop-color="#ffe7a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffe7a8" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="390" height="452" fill="url(#hub-parquet)"/>
    <!-- shelf -->
    <path d="M0 0h390v52H0z" fill="#5a2f1c"/><path d="M0 0h390v6H0z" fill="#3f1f12"/>
    <path d="M0 43h390v9H0z" fill="#8a4c2a"/><path d="M0 43h390v2.500H0z" fill="#b56d40"/><path d="M0 52h390v7H0z" fill="#3a1c0c" opacity=".35"/>
    <path d="M92 0h8v43h-8zM196 0h8v43h-8zM296 0h8v43h-8z" fill="#8a4c2a"/>
    ${book(106, 11, 33, "#d8443c", "#ffcf6b")}${book(118, 9, 28, "#3f7fd0", "#cfe4ff")}${book(128, 12, 35, "#4aa564", "#d8f5c8")}${book(141, 8, 30, "#8a5ac4", "#e6d4ff")}
    ${book(210, 10, 30, "#e89a2c", "#fff0c2")}${book(221, 12, 34, "#2f8fa8", "#c8f3f5")}${book(234, 9, 27, "#d8443c", "#ffcf6b")}
    <g transform="translate(172 43)"><path d="M-7 0h14l-3-6h-8z" fill="#8a5a10"/><path d="M-10-28h20q0 18-10 22-10-4-10-22z" fill="#ffc93c" stroke="#b87807" stroke-width="1.500"/><path d="M-10-24q-8 0-5 8 2 4 7 4M10-24q8 0 5 8-2 4-7 4" fill="none" stroke="#b87807" stroke-width="2"/></g>
    <g transform="translate(270 43)"><path d="M-9 0q-7-14 2-20h14q9 6 2 20z" fill="#5fb7c9"/><path d="M-7-12h14" stroke="#c8f3f5" stroke-width="2.500"/><path d="M0-20q-2-10-10-14M0-20q1-10 9-13M0-20v-15" stroke="#3f8a3e" stroke-width="2.500" fill="none" stroke-linecap="round"/><circle cx="-10" cy="-35" r="4" fill="#ff8fb3"/><circle cx="10" cy="-34" r="4" fill="#ffd45c"/></g>
    <!-- arcade cabinet and lamp in the corners -->
    <path d="M10 0h66v62q0 6-6 6H16q-6 0-6-6z" fill="#4b3aa8"/><path d="M18 0h50v28H18z" fill="#1d1f4a"/><path d="M24 20l8-9 7 6 9-11 12 14" fill="none" stroke="#5fe0ff" stroke-width="2.500" stroke-linejoin="round"/>
    <path d="M14 34h58l4 14H10z" fill="#6d5ad6"/><circle cx="28" cy="41" r="4" fill="#ff5f7e"/><path d="M28 41v-9" stroke="#e8e4ff" stroke-width="2.500"/><circle cx="50" cy="42" r="3" fill="#ffd45c"/><circle cx="60" cy="42" r="3" fill="#5cdc8a"/>
    <circle cx="346" cy="22" r="58" fill="url(#hub-glow)"/><path d="M326 0h40l10 24h-60z" fill="#ffe3a0" stroke="#c98a3a" stroke-width="2"/><path d="M346 24v36" stroke="#7a4a2a" stroke-width="5"/><ellipse cx="346" cy="62" rx="18" ry="5" fill="#7a4a2a"/>
    <!-- rug -->
    <ellipse cx="195" cy="252" rx="192" ry="180" fill="#3a1c0c" opacity=".3"/>
    <ellipse cx="195" cy="246" rx="190" ry="178" fill="#e0a83a"/><ellipse cx="195" cy="246" rx="183" ry="171" fill="none" stroke="#f8d879" stroke-width="3" stroke-dasharray="7 6"/>
    <ellipse cx="195" cy="246" rx="175" ry="163" fill="url(#hub-rug)"/><ellipse cx="195" cy="246" rx="160" ry="149" fill="none" stroke="#5fd6bd" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round" opacity=".7"/>
    ${coin(20, 106, 0.8)}${coin(370, 404, 0.8)}${coin(195, 432, 0.7)}
    <!-- cables -->
    <g fill="none" stroke-linecap="round"><path d="M130 176c-34-10-50 6-42 24 6 14-14 18-20 32M260 176c34-10 50 6 42 24-6 14 14 18 20 32M156 236c-34 30-52 64-22 76 30 10 34-22 60-10 22 10 40 6 52-6" stroke="#2b2a45" stroke-width="5"/>
        <path d="M130 175c-34-10-50 6-42 24M260 175c34-10 50 6 42 24M156 235c-34 30-52 64-22 76" stroke="#66638c" stroke-width="1.500"/></g>
    ${gamepad(66, 250, -18, DARK_PAD)}${gamepad(324, 250, 18, DARK_PAD)}`;

const ZONE = cartridge("#a45be0", "#6428a0", "#e2b8ff", `
    <rect width="56" height="47" rx="5" fill="#16205c"/><rect x="3" y="3" width="50" height="41" rx="4" fill="#22348c"/>
    <path d="M6 12h44M6 20h44M6 28h44M6 36h44" stroke="#2f47b0" stroke-width="1"/>
    <circle cx="18" cy="19" r="5" fill="#6ff2ff"/><path d="M34 22q5-7 10-2" fill="none" stroke="#6ff2ff" stroke-width="4" stroke-linecap="round"/>
    <path d="M17 31q11 10 22 0" fill="none" stroke="#6ff2ff" stroke-width="4" stroke-linecap="round"/>`);

const MADNESS = cartridge("#f5659f", "#ab2560", "#ffbdd8", `
    <rect width="56" height="47" rx="5" fill="#35206e"/><g fill="#ffe58a"><circle cx="7" cy="8" r="1.500"/><circle cx="49" cy="9" r="1.500"/><circle cx="50" cy="26" r="1"/><circle cx="6" cy="25" r="1"/></g>
    <g stroke="#17607a" stroke-width="1"><path d="M28 44Q6 42 2 27q14 0 26 17zM28 44q22-2 26-17-14 0-26 17z" fill="#2fa6c4"/><path d="M28 44Q11 36 11 20q13 6 17 24zM28 44q17-8 17-24-13 6-17 24z" fill="#5fd08a"/></g>
    <g transform="translate(28 20)"><rect x="-11" y="-13" width="22" height="22" rx="6" transform="rotate(45 0 -2)" fill="#2b2f63" stroke="#8fa0ff" stroke-width="1.500"/>
        <circle cy="-10" r="3.600" fill="#ffd23f"/><circle cx="8" cy="-2" r="3.600" fill="#ff5f6d"/><circle cx="-8" cy="-2" r="3.600" fill="#4fb8ff"/><circle cy="6" r="3.600" fill="#5cdc7a"/></g>
    <path d="M28 45q-13-4-13-15 9 2 13 15zM28 45q13-4 13-15-9 2-13 15z" fill="#ffd45c" stroke="#b87807" stroke-width="1"/>`);

// Two toy mallets with blue caps
const mallet = (x, turn) => `<g transform="translate(${x} 50) rotate(${turn})">
    <circle cy="17" r="10" fill="#b8652a"/><circle cx="-3" cy="14" r="3.500" fill="#e39a5c"/>
    <path d="M-13-18q13-7 26 0l-2 26h-22z" fill="#3f8fe0" stroke="#1f5aa0" stroke-width="1.300"/><path d="M-8-15l1.500 20" stroke="#a6d4ff" stroke-width="3" stroke-linecap="round"/>
    <path d="M-13 3h26l-1 8h-24z" fill="#ffc93c" stroke="#b87807" stroke-width="1.300"/><ellipse cy="-19" rx="13" ry="4" fill="#7dbcf5" stroke="#1f5aa0" stroke-width="1.300"/></g>`;

const CONSOLE = consoleArt({
    picture: `<path d="M85 20l4 19 15-13-8 18 25-1-22 9 17 14-22-6 1 18-10-15-10 15 1-18-22 6 17-14-22-9 25 1-8-18 15 13z" fill="#f2ffff" opacity=".85"/>
    ${mallet(69, 14)}${mallet(101, -14)}`,
    badge: `<path d="M-17-10l-1-11 12 5zM17-10l1-11-12 5z" fill="#8d8ab0"/><circle r="19" fill="#bab7d6"/><path d="M-19-9q19-6 38 0v7q-9 4-14-1-5-3-10 0-5 5-14 1z" fill="#22213a"/><path d="M-12-5h6M6-5h6" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M-13 7q13 13 26 0-2-3-13-3T-13 7z" fill="#22213a"/><ellipse cy="2" rx="7" ry="4.500" fill="#e3e1f5"/><circle cx="-2.500" cy="2" r="1.300" fill="#22213a"/><circle cx="2.500" cy="2" r="1.300" fill="#22213a"/><path d="M-9 9h18" stroke="#fff" stroke-width="2.500"/>`,
    sky: ["#35b9ea", "#b4f3ff"],
    color: {
        shell: "#6a6be0", shellLow: "#4a45b4", side: "#2c2878", line: "#8587f0", slot: "#262259", inset: "#2c2878", screen: "#37346f",
        button: "#ee4f86", buttonLow: "#9c2450", shine: "#ffb3cd", round: "#403c9c", dash: "#5cdc8a"
    }
});

export const gameCenterHub = ({ strings, openDaily, openShop, openFrenzy }) => hubFrame("game-center", SCENE, [
    opener("tl", DAILY, strings.hubDaily, strings.hubTasks, openDaily),
    picture("tr", GAMER, strings.hubGamer),
    picture("center", CONSOLE, strings.hubHaven),
    opener("bl", ZONE, strings.shopTitle, strings.hubOpen, openShop),
    opener("br", MADNESS, strings.barTitle, strings.hubOpen, openFrenzy)
]);
