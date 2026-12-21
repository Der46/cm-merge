// Time zone helpers built on Intl, which carries every zone's daylight saving rules (Temporal is not in Safari yet).
// A "local" value is a zone's wall clock stored as if it were UTC, so getUTC* reads its day and time.

export const MINUTE_MS = 60000;
export const DAY_MS = 86400000;

const STORAGE_KEY = "mergeIslandPassZone";

// One entry per region and daylight saving rule; the device's own zone is added when it is not here
const ZONES = [
    "Pacific/Honolulu", "America/Anchorage", "America/Los_Angeles", "America/Denver", "America/Phoenix",
    "America/Chicago", "America/Mexico_City", "America/New_York", "America/Bogota", "America/Lima",
    "America/Halifax", "America/Caracas", "America/Santiago", "America/Sao_Paulo", "America/Argentina/Buenos_Aires",
    "Europe/London", "Europe/Lisbon", "Europe/Paris", "Europe/Madrid", "Africa/Lagos", "Europe/Athens",
    "Africa/Cairo", "Africa/Johannesburg", "Asia/Jerusalem", "Europe/Moscow", "Europe/Istanbul", "Asia/Riyadh",
    "Asia/Dubai", "Asia/Kolkata", "Asia/Yangon", "Asia/Bangkok", "Asia/Ho_Chi_Minh", "Asia/Jakarta",
    "Asia/Taipei", "Asia/Shanghai", "Asia/Hong_Kong", "Asia/Singapore", "Asia/Kuala_Lumpur", "Asia/Manila",
    "Australia/Perth", "Asia/Tokyo", "Asia/Seoul", "Australia/Adelaide", "Australia/Brisbane", "Australia/Sydney",
    "Pacific/Auckland"
];

// Some browsers still report these older names
const RENAMED = { "Asia/Calcutta": "Asia/Kolkata", "Asia/Saigon": "Asia/Ho_Chi_Minh", "Asia/Rangoon": "Asia/Yangon" };

const clocks = new Map();

const clockOf = (zone) => {
    if (!clocks.has(zone)) {
        clocks.set(zone, new Intl.DateTimeFormat("en-US", {
            timeZone: zone, hourCycle: "h23",
            year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric"
        }));
    }
    return clocks.get(zone);
};

export const toLocal = (instant, zone) => {
    const part = Object.fromEntries(clockOf(zone).formatToParts(instant).map(({ type, value }) => [type, Number(value)]));
    return Date.UTC(part.year, part.month - 1, part.day, part.hour, part.minute, part.second);
};

const offsetAt = (instant, zone) => {
    const whole = Math.floor(instant / 1000) * 1000;
    return toLocal(whole, zone) - whole;
};

// The second pass corrects a first guess that fell on the other side of a clock change
export const toInstant = (local, zone) => {
    const guess = local - offsetAt(local, zone);
    return local - offsetAt(guess, zone);
};

// Midnight on the Monday of that local week
export const mondayOf = (local) => {
    const midnight = Math.floor(local / DAY_MS) * DAY_MS;
    return midnight - ((new Date(midnight).getUTCDay() + 6) % 7) * DAY_MS;
};

// "summer", "winter", or null for a zone that keeps one offset all year
export const seasonOf = (instant, zone) => {
    const year = new Date(instant).getUTCFullYear();
    const january = offsetAt(Date.UTC(year, 0, 1), zone);
    const july = offsetAt(Date.UTC(year, 6, 1), zone);
    if (january === july) return null;
    return offsetAt(instant, zone) === Math.max(january, july) ? "summer" : "winter";
};

export const changesBetween = (start, end, zone) => offsetAt(start, zone) !== offsetAt(end, zone);

const isUsable = (zone) => {
    try {
        return Boolean(zone && clockOf(zone));
    } catch {
        return false;
    }
};

export const deviceZone = (fallback) => {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return isUsable(zone) ? RENAMED[zone] ?? zone : fallback;
};

// Only a zone picked by hand is stored, so a travelling phone keeps following its own clock
export const savedZone = () => {
    try {
        const zone = localStorage.getItem(STORAGE_KEY);
        return isUsable(zone) ? zone : null;
    } catch {
        return null;
    }
};

export const saveZone = (zone, device) => {
    try {
        if (zone === device) localStorage.removeItem(STORAGE_KEY);
        else localStorage.setItem(STORAGE_KEY, zone);
    } catch {
        // storage unavailable: the choice lasts until the sheet closes
    }
};

const offsetText = (offset) => {
    const minutes = Math.abs(offset / MINUTE_MS);
    const rest = minutes % 60;
    return `UTC${offset < 0 ? "−" : "+"}${Math.floor(minutes / 60)}${rest ? `:${String(rest).padStart(2, "0")}` : ""}`;
};

// "UTC−5 New York · Eastern Time": the city comes first because narrow phones cut the end.
// The zone's name comes translated from the browser.
const zoneLabel = (zone, lang, instant) => {
    const city = zone.split("/").pop().replaceAll("_", " ");
    let name = "";
    try {
        name = new Intl.DateTimeFormat(lang, { timeZone: zone, timeZoneName: "longGeneric" })
            .formatToParts(instant).find(({ type }) => type === "timeZoneName").value;
    } catch {
        // older browsers do not know longGeneric: offset and city are enough
    }
    return [offsetText(offsetAt(instant, zone)), city, name && `· ${name}`].filter(Boolean).join(" ");
};

// West to east, each { zone, label }
export const zoneOptions = (extra, lang, instant) =>
    [...new Set([...extra, ...ZONES])]
        .map((zone) => ({ zone, label: zoneLabel(zone, lang, instant), offset: offsetAt(instant, zone) }))
        .sort((a, b) => a.offset - b.offset);
