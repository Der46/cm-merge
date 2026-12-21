// Shared building blocks for event reward lists: SVG reward art, labels and the milestone grid.
// Icons are static markup drawn after the in-game art (no user data goes into them).

const SVG_NS = "http://www.w3.org/2000/svg";
const SPRITE_ID = "reward-icon-sprite";

const COIN = `
    <circle cx="24" cy="24" r="20" fill="#f5b82e" stroke="#b97f00" stroke-width="3"/>
    <circle cx="24" cy="24" r="14.5" fill="#ffd862"/>
    <path d="M12 17a14 14 0 0 1 9-7" fill="none" stroke="#fff6c7" stroke-width="3" stroke-linecap="round"/>`;

const chest = (lid, body, band, stroke, center) => `
    <path d="M7 22c0-8 7-12 17-12s17 4 17 12z" fill="${lid}" stroke="${stroke}" stroke-width="2"/>
    <rect x="7" y="22" width="34" height="18" rx="3" fill="${body}" stroke="${stroke}" stroke-width="2"/>
    <path d="M7 22h34" stroke="${band}" stroke-width="4"/>
    <path d="M13 11v29M35 11v29" stroke="${band}" stroke-width="3"/>
    ${center}`;

const LOCK = `<rect x="20" y="19" width="8" height="10" rx="2" fill="#ffd45c" stroke="#a96f00" stroke-width="1.5"/>
    <circle cx="24" cy="24" r="1.6" fill="#6b4300"/>`;

const GEM = (color) => `<path d="M24 18l5 5-5 6-5-6z" fill="${color}" stroke="#fff" stroke-width="1.2"/>`;

const ICONS = {
    bamboo: `${COIN}
        <rect x="21" y="12" width="6" height="25" rx="3" fill="#3f9e4b"/>
        <path d="M21 20h6M21 29h6" stroke="#25703a" stroke-width="2"/>
        <path d="M27 17c5-5 10-4 11-1-4 3-8 3-11 1z" fill="#62c46e"/>
        <path d="M21 25c-5-4-9-3-10 0 4 2 7 2 10 0z" fill="#62c46e"/>`,
    spins: `
        <g transform="rotate(14 24 24)">
            <rect x="14" y="11" width="20" height="26" rx="3" fill="#33c3e6" stroke="#167aa3" stroke-width="2"/>
            <rect x="17" y="13" width="4" height="22" rx="2" fill="#bff3ff" opacity="0.85"/>
            <rect x="29" y="13" width="2.5" height="22" rx="1.25" fill="#1d97c4" opacity="0.6"/>
            <path d="M26.5 14.5 19.5 25h5l-2 9 7.5-11.5h-5.2z" fill="#fff" stroke="#9be7fb" stroke-width="0.8" stroke-linejoin="round"/>
            <rect x="11.5" y="4" width="25" height="10" rx="4.5" fill="#a8622c" stroke="#5e3215" stroke-width="2"/>
            <rect x="14" y="5.8" width="17" height="2.6" rx="1.3" fill="#d89356"/>
            <path d="M11.5 11.5h25" stroke="#7a4219" stroke-width="2"/>
            <rect x="11.5" y="34" width="25" height="10" rx="4.5" fill="#a8622c" stroke="#5e3215" stroke-width="2"/>
            <rect x="14" y="38.6" width="17" height="2.6" rx="1.3" fill="#d89356"/>
            <path d="M11.5 36.5h25" stroke="#7a4219" stroke-width="2"/>
        </g>`,
    thor: `
        <circle cx="24" cy="24" r="20" fill="#c45fd8" stroke="#7d2a99" stroke-width="3"/>
        <circle cx="24" cy="24" r="14.5" fill="#e08ef0"/>
        <path d="M12 17a14 14 0 0 1 9-7" fill="none" stroke="#f6d4ff" stroke-width="3" stroke-linecap="round"/>
        <path d="M26.5 10 16 26h7l-2.5 12L32 21h-7.2z" fill="#ffd23f" stroke="#c98a00" stroke-width="1.6" stroke-linejoin="round"/>`,
    monsterChest: chest("#8d4fd0", "#7a3cc0", "#f2b53a", "#4e2380", LOCK),
    halloweenChest: chest("#6a2c91", "#5b2380", "#f28c28", "#3a1257", `
        <circle cx="24" cy="25" r="5.5" fill="#ff9a2e" stroke="#b85a00" stroke-width="1.5"/>
        <path d="M24 19.5v-2.5" stroke="#3f8c2f" stroke-width="2" stroke-linecap="round"/>
        <path d="M21.5 24.5l1.2-1.4 1.3 1.4M24 24.5l1.3-1.4 1.2 1.4M21.8 27.2h4.4" fill="none" stroke="#5a2a00" stroke-width="1.1"/>`),
    rangeChest: chest("#f2b53a", "#e09a1c", "#8a3fc9", "#8a5600", `${GEM("#e2338f")}
        <circle cx="13" cy="31" r="2" fill="#35c3e6"/><circle cx="35" cy="31" r="2" fill="#35c3e6"/>`),
    seasonSmall: chest("#4fb3ea", "#2f8fd0", "#ff7cc6", "#1d5f96", `${GEM("#ffd23f")}`),
    seasonLarge: chest("#7a6be0", "#5b4cc9", "#ffd23f", "#33278f", `${GEM("#ff7cc6")}
        <path d="M16 15l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4zM32 15l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z" fill="#fff6c7"/>`),
    seasonGold: chest("#ffd04a", "#f2b53a", "#c2389a", "#946000", `${GEM("#8a3fc9")}`),
    smallThorBox: `
        <path d="M8 18l16-7 16 7-16 7z" fill="#7da2c8" stroke="#3d5f86" stroke-width="2" stroke-linejoin="round"/>
        <path d="M8 18v16l16 8V25z" fill="#5b80a8" stroke="#3d5f86" stroke-width="2" stroke-linejoin="round"/>
        <path d="M40 18v16l-16 8V25z" fill="#4a6d93" stroke="#3d5f86" stroke-width="2" stroke-linejoin="round"/>
        <path d="M8 18l16 7 16-7" fill="none" stroke="#f2b53a" stroke-width="2.5"/>
        <path d="M24 25v17" stroke="#f2b53a" stroke-width="2.5"/>
        <circle cx="31" cy="31" r="4.5" fill="#c45fd8" stroke="#f2b53a" stroke-width="1.5"/>
        <path d="M31.8 27.6 29 31.6h2l-.7 3.2 3-4.4h-2z" fill="#ffd23f"/>`,
    largeThorBox: `
        <path d="M5 17l19-8 19 8-19 8z" fill="#ffd04a" stroke="#946000" stroke-width="2" stroke-linejoin="round"/>
        <path d="M5 17v18l19 9V25z" fill="#f2b53a" stroke="#946000" stroke-width="2" stroke-linejoin="round"/>
        <path d="M43 17v18l-19 9V25z" fill="#d99100" stroke="#946000" stroke-width="2" stroke-linejoin="round"/>
        <path d="M5 17l19 8 19-8M24 25v19" fill="none" stroke="#c2389a" stroke-width="2.5"/>
        <circle cx="33" cy="32" r="5.5" fill="#c45fd8" stroke="#fff" stroke-width="1.5"/>
        <path d="M34 28l-3.6 5h2.5l-.9 4 3.8-5.4h-2.5z" fill="#ffd23f"/>
        <circle cx="14" cy="32" r="4" fill="#c45fd8" stroke="#fff" stroke-width="1.2"/>
        <path d="M14.7 29.2l-2.6 3.6h1.8l-.6 2.8 2.7-3.9h-1.8z" fill="#ffd23f"/>`,
    flowerBox: `
        <rect x="8" y="22" width="32" height="18" rx="3" fill="#d6405f" stroke="#8f1f3a" stroke-width="2"/>
        <rect x="6" y="18" width="36" height="7" rx="2.5" fill="#e85a77" stroke="#8f1f3a" stroke-width="2"/>
        <path d="M24 18v22" stroke="#ffd45c" stroke-width="3"/>
        <g fill="#ffb3cd" stroke="#e46a95" stroke-width="1">
            <circle cx="14" cy="15" r="4.5"/><circle cx="24" cy="12" r="5"/><circle cx="34" cy="15" r="4.5"/>
            <circle cx="19" cy="17" r="3.5"/><circle cx="29" cy="17" r="3.5"/>
        </g>
        <g fill="#ffe17a"><circle cx="14" cy="15" r="1.5"/><circle cx="24" cy="12" r="1.7"/><circle cx="34" cy="15" r="1.5"/></g>`,
    tetris: `
        <rect x="9" y="9" width="30" height="30" rx="7" transform="rotate(45 24 24)" fill="#4e7ff0" stroke="#e8f0ff" stroke-width="3"/>
        <rect x="11.5" y="11.5" width="25" height="25" rx="5" transform="rotate(45 24 24)" fill="#3a62d6"/>
        <g fill="#7ff0ff" stroke="#1d9bc4" stroke-width="0.8">
            <rect x="17" y="20" width="5" height="5" rx="1"/><rect x="22" y="20" width="5" height="5" rx="1"/>
            <rect x="27" y="20" width="5" height="5" rx="1"/><rect x="22" y="25" width="5" height="5" rx="1"/>
        </g>`,
    coinFrenzy: `
        <path d="M19 6h10v9c7 2.5 11 8 11 14 0 8.5-7 14-16 14S8 37.5 8 29c0-6 4-11.5 11-14z" fill="#d8f3ff" stroke="#7aaecb" stroke-width="2" opacity="0.95"/>
        <rect x="18" y="4" width="12" height="5" rx="2" fill="#a8622c" stroke="#5e3215" stroke-width="1.5"/>
        <path d="M10.5 28c3 2 7 3 13.5 3s10.5-1 13.5-3c.3 7-5.6 12.5-13.5 12.5S10.2 35 10.5 28z" fill="#ffc83d"/>
        <circle cx="24" cy="30" r="7" fill="#f5b82e" stroke="#b97f00" stroke-width="2"/>
        <path d="M24 26v8M21.5 27.5h4a1.6 1.6 0 0 1 0 3.2h-3a1.6 1.6 0 0 0 0 3.2h4" fill="none" stroke="#8a5600" stroke-width="1.4" stroke-linecap="round"/>`,
    goldCard: `
        <rect x="11" y="6" width="26" height="36" rx="4" fill="#ffd04a" stroke="#946000" stroke-width="2.5"/>
        <rect x="15" y="10" width="18" height="28" rx="2.5" fill="#ffe791"/>
        <path d="M24 15l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill="#f2a500" stroke="#946000" stroke-width="1"/>`,
    diamondCard: `
        <rect x="11" y="6" width="26" height="36" rx="4" fill="#7fd8ff" stroke="#1d6fa8" stroke-width="2.5"/>
        <rect x="15" y="10" width="18" height="28" rx="2.5" fill="#d9f5ff"/>
        <path d="M18 20l3-4h6l3 4-6 9z" fill="#4fb3ea" stroke="#1d6fa8" stroke-width="1.2" stroke-linejoin="round"/>
        <path d="M18 20h12M21 16l3 13 3-13" fill="none" stroke="#1d6fa8" stroke-width="0.9"/>`,
    lotus: `
        <path d="M24 3l13 5 7 12-2 14-11 10H17L6 34 4 20l7-12z" fill="#b82f86" stroke="#e6a93a" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M24 12c4 5 4 13 0 20-4-7-4-15 0-20z" fill="#ff9fd6"/>
        <path d="M24 32c-6 0-11-4-12-11 6 0 10 4 12 11zM24 32c6 0 11-4 12-11-6 0-10 4-12 11z" fill="#ff7cc6"/>
        <path d="M24 33c-7 1-12-1-14-5 5-2 10-1 14 5zM24 33c7 1 12-1 14-5-5-2-10-1-14 5z" fill="#f45bb2"/>`,
    fish: `
        <circle cx="24" cy="24" r="20" fill="#4fb3ea" stroke="#1d78b3" stroke-width="2.5"/>
        <path d="M36 24l7-6v12z" fill="#f08a1c" stroke="#b85a00" stroke-width="1.5" stroke-linejoin="round"/>
        <ellipse cx="24" cy="24" rx="13" ry="9" fill="#ffa62b" stroke="#b85a00" stroke-width="1.5"/>
        <path d="M22 15c3-3 7-3 9 0z" fill="#f08a1c"/>
        <path d="M27 20c2 2 2 6 0 8" fill="none" stroke="#d9740f" stroke-width="1.5"/>
        <circle cx="17" cy="22" r="2.6" fill="#fff"/><circle cx="16.6" cy="22" r="1.4" fill="#1d2b3a"/>`,
    slotMachine: `
        <rect x="7" y="9" width="30" height="34" rx="5" fill="#2f3f86" stroke="#f2b53a" stroke-width="2.5"/>
        <rect x="10" y="5" width="24" height="7" rx="3" fill="#f2b53a" stroke="#946000" stroke-width="1.5"/>
        <rect x="11" y="16" width="22" height="13" rx="2" fill="#fff"/>
        <path d="M18.3 16v13M25.6 16v13" stroke="#c9d3ea" stroke-width="1"/>
        <g fill="#e2335a" font-family="Arial, sans-serif" font-weight="900" font-size="9" text-anchor="middle">
            <text x="14.7" y="26">7</text><text x="22" y="26">7</text><text x="29.3" y="26">7</text>
        </g>
        <rect x="12" y="33" width="20" height="5" rx="2" fill="#1d2a5e"/>
        <path d="M40 14v14" stroke="#9aa9bd" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="40" cy="12" r="3.2" fill="#e2335a" stroke="#8f1f3a" stroke-width="1.2"/>`,
    dailyPass: `
        <rect x="6" y="9" width="36" height="34" rx="7" fill="#1564a0"/>
        <rect x="6" y="7" width="36" height="33" rx="7" fill="#fff6e2" stroke="#1564a0" stroke-width="2"/>
        <path d="M6 17v-3a7 7 0 0 1 7-7h22a7 7 0 0 1 7 7v3z" fill="#2f9fe0" stroke="#1564a0" stroke-width="2"/>
        <path d="M15 4v7M33 4v7" stroke="#ffd45c" stroke-width="4" stroke-linecap="round"/>
        <path d="M14 27l7 7 13-14" fill="none" stroke="#1c7a2c" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M14 26.500l7 7 13-14" fill="none" stroke="#52c93f" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>`,
    pig: `
        <path d="M8 6c6-2 12 1 14 7l-9 8C8 17 6 11 8 6zM40 6c-6-2-12 1-14 7l9 8c5-4 7-10 5-15z" fill="#f48fae" stroke="#a83a60" stroke-width="2" stroke-linejoin="round"/>
        <path d="M11 9.500c3 0 6 2 7 5l-4 3.500c-2-2-3.500-5-3-8.500zM37 9.500c-3 0-6 2-7 5l4 3.500c2-2 3.500-5 3-8.500z" fill="#d9628a"/>
        <ellipse cx="24" cy="27" rx="19" ry="17" fill="#ffb3c8" stroke="#a83a60" stroke-width="2"/>
        <path d="M11 19c3-4 7-6 12-6" fill="none" stroke="#ffe0ea" stroke-width="3" stroke-linecap="round"/>
        <circle cx="15" cy="23" r="3" fill="#3b1a28"/><circle cx="33" cy="23" r="3" fill="#3b1a28"/><circle cx="16" cy="22" r="1" fill="#fff"/><circle cx="34" cy="22" r="1" fill="#fff"/>
        <ellipse cx="10.500" cy="30" rx="3.500" ry="2.500" fill="#ff8aa9"/><ellipse cx="37.500" cy="30" rx="3.500" ry="2.500" fill="#ff8aa9"/>
        <ellipse cx="24" cy="31" rx="9" ry="6.500" fill="#f77f9f" stroke="#a83a60" stroke-width="1.800"/>
        <ellipse cx="20.500" cy="31" rx="1.800" ry="2.600" fill="#8c2a4c"/><ellipse cx="27.500" cy="31" rx="1.800" ry="2.600" fill="#8c2a4c"/>
        <path d="M20 40.500q4 2 8 0" fill="none" stroke="#a83a60" stroke-width="1.800" stroke-linecap="round"/>`,
    hammer: `
        <g transform="translate(25 25) rotate(38) scale(.84) translate(-24 -23)">
            <rect x="20.500" y="17" width="7" height="29" rx="3.500" fill="#c67a3a" stroke="#6b3a15" stroke-width="2"/>
            <path d="M23 22v19" stroke="#eab27a" stroke-width="1.800" stroke-linecap="round"/>
            <path d="M20.500 37h7M20.500 41h7" stroke="#6b3a15" stroke-width="1.500"/>
            <rect x="11" y="6" width="26" height="13" rx="2" fill="#8fa3b8" stroke="#3a4a5e" stroke-width="2"/>
            <rect x="5" y="3.500" width="9" height="18" rx="3" fill="#b9c8d8" stroke="#3a4a5e" stroke-width="2"/>
            <rect x="34" y="3.500" width="9" height="18" rx="3" fill="#b9c8d8" stroke="#3a4a5e" stroke-width="2"/>
            <path d="M8 7v7M37 7v7M17 9.500h14" stroke="#eef4fa" stroke-width="2" stroke-linecap="round"/>
        </g>`,
    bolt: `<path d="M28 3 9 27h12l-4 18 22-27H26z" fill="#ffc83d" stroke="#a86a00" stroke-width="3" stroke-linejoin="round"/>
        <path d="M25 11 16 23.500h8" fill="none" stroke="#fff3bd" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/>`,
    clock: `<circle cx="24" cy="24" r="19" fill="#fff" stroke="#0f8b8d" stroke-width="5"/>
        <path d="M24 13v11l7 5" fill="none" stroke="#083f4a" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>`,
    flame: `
        <path d="M17 44C7 43 3 35 6 27c2-5 6-8 6-15 6 3 9 8 9 13 2-2 3-4 3-6 6 5 8 11 5 17-2 5-6 8-12 8z" fill="#ff7a2f" stroke="#b83a0a" stroke-width="2" stroke-linejoin="round"/>
        <path d="M33 44c9-1 12-9 9-16-2-5-6-7-6-15-6 3-9 9-8 14 1 4 2 8 0 12-1 3 1 5 5 5z" fill="#ff5230" stroke="#b83a0a" stroke-width="2" stroke-linejoin="round"/>
        <path d="M17 41c-5 0-7-4-6-8 1-3 4-4 4-8 5 4 8 8 7 12-1 3-3 4-5 4zM35 41c4-1 5-5 3-9-1-2-2-3-2-5-4 3-5 7-4 10 0 3 1 4 3 4z" fill="#ffd45c"/>`,
    wave: `
        <circle cx="24" cy="24" r="20" fill="#d8f5ff" stroke="#1d78b3" stroke-width="2.500"/>
        <path d="M5 28C8 15 18 9 28 12c7 2 9 9 5 13-3 2-7 1-7-3-5 2-5 9 1 11 6 1 12-1 16-4-2 9-10 15-19 15C14 44 6 37 5 28z" fill="#2fa6e0" stroke="#1d78b3" stroke-width="1.500" stroke-linejoin="round"/>
        <path d="M10 28c3-8 9-12 16-12M13 35c5 4 13 6 21 3" fill="none" stroke="#bdeaff" stroke-width="2.500" stroke-linecap="round"/>`,
    sparkle: `<g stroke="#b06a00" stroke-width="1.800" stroke-linejoin="round">
        <path d="M20 8c2 10 5 13 15 15-10 2-13 5-15 15-2-10-5-13-15-15 10-2 13-5 15-15z" fill="#ffd23f"/>
        <path d="M37 3c1 5 2 6 7 7-5 1-6 2-7 7-1-5-2-6-7-7 5-1 6-2 7-7z" fill="#ff9fd6"/>
        <path d="M37 30c1 5.500 2 6.500 7 7.500-5 1-6 2-7 7-1-5-2-6-7-7 5-1 6-2 7-7.500z" fill="#7fe0ff"/></g>`
};

export const makeEl = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
};

export const fill = (template, vars) => String(template).replace(/\{(\w+)\}/g, (match, key) => (key in vars ? vars[key] : match));

export const loadJson = async (url) => {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) throw new Error(`Unable to load ${url}`);
    return response.json();
};

export const ensureSprite = () => {
    if (document.getElementById(SPRITE_ID)) return;

    const sprite = document.createElementNS(SVG_NS, "svg");
    sprite.id = SPRITE_ID;
    sprite.setAttribute("aria-hidden", "true");
    sprite.style.display = "none";
    sprite.innerHTML = Object.entries(ICONS)
        .map(([name, body]) => `<symbol id="reward-ico-${name}" viewBox="0 0 48 48">${body}</symbol>`)
        .join("");
    document.body.appendChild(sprite);
};

export const icon = (name, className) => {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", className);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const use = document.createElementNS(SVG_NS, "use");
    use.setAttribute("href", `#reward-ico-${ICONS[name] ? name : "spins"}`);
    svg.appendChild(use);
    return svg;
};

// Thor tokens show one icon per token (as in the game charts), capped at 4
export const prizeArt = (prize) => {
    const art = makeEl("span", "ms-art");
    const copies = prize.type === "thor" ? Math.min(Math.max(prize.n || 1, 1), 4) : 1;
    if (copies > 1) art.classList.add(`is-x${copies}`);
    for (let i = 0; i < copies; i++) art.appendChild(icon(prize.type, "ms-icon"));
    return art;
};

export const prizeLabel = (prize, strings, core) => {
    const vars = { ...prize, n: core.formatNumber(prize.n || 0) };
    let label = fill(strings.prizes[prize.type] || prize.type, vars);
    if (prize.cards && strings.cardsSuffix) label += fill(strings.cardsSuffix, vars);
    return label;
};

// The levels of a milestone bar: per-level cost, prize art and running total; the last level is the grand prize.
// isShared: two partners fill the bar together, so each one's half of the total is shown above the levels
export const milestoneList = ({ milestones, strings, core, isShared = false }) => {
    const grid = makeEl("ol", "ms-grid");
    let total = 0;

    milestones.forEach((item, index) => {
        total += item.cost;
        const isGrand = index === milestones.length - 1;
        const cell = makeEl("li", isGrand ? "ms is-grand" : "ms");

        const top = makeEl("span", "ms-top");
        top.appendChild(makeEl("span", "ms-n", String(index + 1)));
        if (isGrand) top.appendChild(makeEl("span", "ms-tag", strings.grand));

        cell.append(
            top,
            prizeArt(item.prize),
            makeEl("span", "ms-prize", prizeLabel(item.prize, strings, core)),
            makeEl("span", "ms-cost", fill(strings.needs, { n: core.formatNumber(item.cost) })),
            makeEl("span", "ms-total", fill(strings.total, { n: core.formatNumber(total) }))
        );
        grid.appendChild(cell);
    });

    if (!isShared) return [grid];

    const note = makeEl("p", "split-note", fill(strings.split, {
        total: core.formatNumber(total),
        half: core.formatNumber(Math.ceil(total / 2))
    }));
    return [note, grid];
};

// Mount helper shared by events: renders on load and on language change, adds the event's guide sections
export const mountEvent = ({ slot, core, text, build }) => {
    ensureSprite();

    const strings = () => text[core.getLang()] || text["zh-Hant"];
    const render = () => slot.replaceChildren(...build(strings()));
    const onLang = () => render();

    core.setGuideExtra((lang) => (text[lang] || text["zh-Hant"]).guide);
    window.addEventListener("merge:lang", onLang);
    render();

    return () => {
        window.removeEventListener("merge:lang", onLang);
        core.setGuideExtra(null);
        slot.replaceChildren();
    };
};
