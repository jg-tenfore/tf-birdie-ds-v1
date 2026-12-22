import type { SeatOrientation, TableShape } from "@/components/screens/restaurant/floor-plan";
import { thresholds, type TableState } from "./tables-tokens";

/**
 * The room and the lunch the Dec 22 mockups are drawn from.
 *
 * ## The room
 *
 * `Main Dining` is V1's `bigroom` (the seed in `floor-plan.tsx`): the bar and
 * its twelve stools, four-tops at the front, rounds in the middle, the group
 * tables at the back and the window side behind its half wall. Same tables,
 * same numbers, same shapes. Two things differ, both on purpose:
 *
 * - **It is packed tighter and the tables are a little bigger.** `bigroom` was
 *   laid out for an editor that draws nothing on a table but its number. A live
 *   floor has to fit a server, a seat count and a timer on a four-top at
 *   1280×800 with a 320px panel open, and at `bigroom`'s spacing that table's
 *   body is 52px wide.
 * - **Table 19 is new, and a diamond.** Diamond is one of the five shapes the
 *   builder offers, and `bigroom` has none.
 *
 * The seed itself is not edited: `Prototypes/Tablet/Table Chart/Laid out` draws
 * it and must keep drawing it exactly as it does.
 *
 * ## The lunch
 *
 * Invented, like everything here. Party names are `bigroom`'s, with two swapped
 * out so no diner shares a name with someone quoted in the review. It is 12:40
 * on a weekday and the room is about two thirds full.
 */

export interface LiveTable {
    id: string;
    num: string;
    shape: TableShape;
    /** Capacity: how many chairs the builder gave it. */
    seats: number;
    x: number;
    y: number;
    w: number;
    h: number;
    seatOrientation?: SeatOrientation;
    state: TableState;
    /** The name on the order. */
    party?: string;
    /** Seats active on the order. May be over `seats` when a chair was pulled up. */
    guests?: number;
    /** Initials of whoever holds the order. */
    server?: string;
    /** Minutes since the order was opened. */
    seatedMin?: number;
    items?: number;
    total?: number;
    /** Seats that were opened and then closed: a guest who left early. */
    closedSeats?: number;
    /** Separate checks on the one order. */
    checks?: number;
    /** Lines on the order that no seat owns. */
    unseatedItems?: number;
    /** Out of service, or bussing: why, in a few words. */
    note?: string;
    /** Reserved only. Needs data V1 does not have. */
    hold?: { time: string; name: string; size: number };
    /** Two tables pushed together: the numbers it was made from. */
    mergedFrom?: [string, string];
    /** Which server's section the table is in. Needs data V1 does not have. */
    section?: string;
}

export interface Furniture {
    id: string;
    kind: "barrier" | "label" | "region";
    x: number;
    y: number;
    w: number;
    h: number;
    text?: string;
    tint?: string;
}

export interface DetachedOrder {
    id: string;
    party: string;
    guests: number;
    server: string;
    minutes: number;
    items: number;
    total: number;
    /** Why it has no table: waiting for one, or never needed one. */
    why: string;
}

/** The clock every mockup reads. */
export const NOW = { hour: 12, minute: 40, label: "12:40 PM" } as const;

export const servers: Record<string, { name: string; tint: string; ink: string }> = {
    SC: { name: "Sienna Cole", tint: "rgba(37,99,235,0.10)", ink: "#1d4ed8" },
    MR: { name: "Mateo Ruiz", tint: "rgba(124,58,237,0.10)", ink: "#6d28d9" },
    JL: { name: "Jada Lin", tint: "rgba(217,119,6,0.12)", ink: "#b45309" },
    AK: { name: "Arjun Kapoor", tint: "rgba(13,148,136,0.12)", ink: "#0f766e" },
    BT: { name: "Bea Thorne", tint: "rgba(75,85,99,0.10)", ink: "#374151" },
};

/** The server signed in on this terminal, for "my tables". */
export const ME = "MR";

/* ------------------------------------------------------------------ room */

export const ROOM = { w: 1240, h: 660, name: "Main Dining" } as const;

const sq = (num: string, x: number, y: number, seats = 4, size = 124): LiveTable => ({
    id: `t${num}`,
    num,
    shape: "square",
    seats,
    x,
    y,
    w: size,
    h: size,
    state: "free",
});

const rd = (num: string, x: number, y: number, seats = 4, size = 130): LiveTable => ({ ...sq(num, x, y, seats, size), shape: "circle" });

const rect = (num: string, x: number, y: number, w: number, h: number, seats: number): LiveTable => ({
    ...sq(num, x, y, seats),
    shape: "rectangle",
    w,
    h,
});

const stool = (i: number): LiveTable => ({
    id: `b${i + 1}`,
    num: `B${i + 1}`,
    shape: "circle",
    seats: 1,
    x: 32 + i * 99,
    y: 44,
    w: 72,
    h: 72,
    state: "free",
});

export const furniture: Furniture[] = [
    { id: "bar", kind: "barrier", x: 20, y: 18, w: 1200, h: 14 },
    { id: "bar-label", kind: "label", x: 590, y: 120, w: 56, h: 22, text: "Bar" },
    { id: "wall-window", kind: "barrier", x: 838, y: 150, w: 12, h: 500 },
    { id: "window-label", kind: "label", x: 985, y: 634, w: 80, h: 22, text: "Window" },
];

/** Every table in the room, free. Scenarios seat people on top of this. */
export const emptyRoom: LiveTable[] = [
    ...Array.from({ length: 12 }, (_, i) => stool(i)),

    // Front row: four-tops, and the diamond.
    sq("1", 30, 150),
    sq("2", 184, 150),
    sq("3", 338, 150),
    sq("4", 492, 150),
    { ...sq("19", 664, 142, 4, 140), shape: "diamond" },

    // Middle row: rounds, and the oval.
    rd("5", 27, 316),
    rd("6", 181, 316),
    rd("7", 335, 316),
    rd("8", 489, 316),
    { ...rect("12", 644, 318, 176, 126, 6), shape: "oval" },

    // Back row: the group tables.
    rect("9", 30, 492, 196, 126, 6),
    rect("10", 252, 492, 196, 126, 6),
    rect("11", 474, 492, 250, 126, 8),

    // The window side, behind the half wall.
    { ...sq("13", 880, 150, 2, 104), seatOrientation: "vertical" },
    { ...sq("14", 880, 292, 2, 104), seatOrientation: "vertical" },
    rd("15", 1036, 150, 6, 150),
    { ...sq("16", 1060, 322, 2, 104), seatOrientation: "vertical" },
    { ...rect("17", 880, 452, 124, 176, 4), seatOrientation: "vertical" },
    { ...rect("18", 1050, 452, 124, 176, 4), seatOrientation: "vertical" },
];

/* ------------------------------------------------------------- scenarios */

type Patch = Partial<LiveTable>;

/** Lay a set of changes over a room, by table number. */
export const withTables = (base: LiveTable[], patches: Record<string, Patch>): LiveTable[] =>
    base.map((t) => (patches[t.num] ? { ...t, ...patches[t.num] } : t));

const seat = (party: string, guests: number, server: string, seatedMin: number, items: number, total: number): Patch => ({
    state: "seated",
    party,
    guests,
    server,
    seatedMin,
    items,
    total,
});

/** Weekday lunch at 12:40. Everything on it is something an open order already carries. */
const lunchPatches: Record<string, Patch> = {
    B1: seat("Fiona Doyle", 1, "BT", 18, 2, 24),
    B2: seat("Jonah Hamlet", 1, "BT", 18, 2, 18.5),
    B4: seat("Rosa Ito", 1, "BT", 44, 4, 42),
    B5: seat("Teo Achebe", 1, "BT", 31, 3, 31),
    B7: seat("Ursula Kaur", 1, "BT", 9, 1, 12),
    B8: seat("Viggo Osei", 1, "BT", 66, 5, 56.5),
    B11: seat("Wren Baptiste", 1, "BT", 22, 2, 28),

    "1": seat("Imogen Vance", 3, "SC", 52, 7, 143.5),
    "3": seat("Marissa Chen", 4, "MR", 24, 5, 67.25),
    "19": seat("Hollis Grey", 2, "SC", 12, 0, 0),
    "5": seat("Caleb Delgado", 2, "SC", 38, 3, 38),
    "6": seat("Tobias Finch", 4, "MR", 71, 9, 287),
    "8": seat("Simone Okafor", 3, "JL", 33, 5, 112.5),
    "12": seat("Dermot Nguyen", 5, "MR", 94, 11, 245),
    "9": seat("Priya Raman", 6, "JL", 47, 12, 412.75),
    "10": seat("Anders Marchetti", 5, "AK", 19, 6, 198),
    "13": seat("Quinn Zeller", 2, "AK", 28, 4, 54.25),
    "15": seat("Amara Nakamura", 6, "AK", 41, 10, 318.4),
    "17": seat("Callum Halloran", 4, "JL", 15, 4, 96.8),
};

export const lunch = (): LiveTable[] => withTables(emptyRoom, lunchPatches);

/** The same lunch at its peak: three free tables left, and they are the small ones. */
export const busyLunch = (): LiveTable[] =>
    withTables(lunch(), {
        B3: seat("Odette Marsh", 1, "BT", 4, 1, 9),
        B6: seat("Nico Varga", 1, "BT", 27, 3, 33.5),
        B9: seat("Lena Brandt", 1, "BT", 13, 2, 21),
        B12: seat("Pascal Ortiz", 1, "BT", 49, 4, 47),
        "2": seat("Renata Silva", 4, "SC", 8, 2, 22),
        "4": seat("Gideon Park", 4, "MR", 36, 8, 164.25),
        "7": seat("Maeve Sorensen", 3, "SC", 17, 4, 71.5),
        "11": seat("Ostrander Group", 8, "JL", 29, 14, 486),
        "18": seat("Dalia Haddad", 3, "AK", 55, 6, 133),
    });

/**
 * The floor with every status on it, including the ones that wait for new data.
 * This is where the phased path ends, not what ships on Jan 22.
 */
export const everyStatus = (): LiveTable[] =>
    withTables(lunch(), {
        "12": { ...seat("Dermot Nguyen", 5, "MR", 94, 11, 245), state: "check" },
        "4": { state: "reserved", hold: { time: "1:00", name: "Okonkwo", size: 4 } },
        "7": { state: "bussing", note: "Left at 12:36" },
        "11": { state: "out", note: "Held for the 2:00 event" },
        "8": { ...seat("Simone Okafor", 3, "JL", 58, 5, 112.5), state: "paid" },
    });

export const detachedOrders: DetachedOrder[] = [
    { id: "d1", party: "Kyler Brooksby", guests: 2, server: "BT", minutes: 8, items: 2, total: 11.94, why: "Waiting for a table" },
    { id: "d2", party: "Noor Salvatore", guests: 5, server: "SC", minutes: 3, items: 0, total: 0, why: "Waiting for a table" },
    { id: "d3", party: "Idris Wren", guests: 1, server: "BT", minutes: 21, items: 3, total: 26, why: "Standing at the bar" },
];

/* --------------------------------------------------------------- rooms */

export interface RoomTab {
    name: string;
    open: number;
    tables: number;
    guests: number;
}

/** Other rooms, for the tab strip. The counts are invented. */
export const otherRooms: RoomTab[] = [
    { name: "Lounge", open: 2, tables: 11, guests: 3 },
    { name: "Private Hall", open: 0, tables: 7, guests: 0 },
    { name: "Banquet", open: 2, tables: 10, guests: 14 },
    { name: "Big Bar", open: 3, tables: 16, guests: 6 },
];

/** Rooms that exist in V1's picker and would not fit on a strip of tabs. */
export const overflowRooms = ["smallroom", "Trivia Pub/Bar", "Astor Creek Test Room", "Open Tabs", "New Table Designer Room"];

/* -------------------------------------------------------------- derived */

export const isOpen = (t: LiveTable) => t.state === "seated" || t.state === "check" || t.state === "paid";

export const isStool = (t: LiveTable) => t.seats === 1;

/** Seated, and the order has been empty for longer than the threshold. */
export const hasNoOrder = (t: LiveTable) => t.state === "seated" && (t.items ?? 0) === 0 && (t.seatedMin ?? 0) >= thresholds.noOrder;

export const longLevel = (t: LiveTable): "ok" | "warn" | "alert" => {
    if (!isOpen(t) || t.state === "paid") return "ok";
    const m = t.seatedMin ?? 0;
    return m >= thresholds.veryLong ? "alert" : m >= thresholds.long ? "warn" : "ok";
};

/** "38m", "1h 11". */
export const formatSeated = (min: number) => (min < 60 ? `${min}m` : `${Math.floor(min / 60)}h ${String(min % 60).padStart(2, "0")}`);

/** "38 min", "1 hr 11 min". */
export const formatSeatedLong = (min: number) => (min < 60 ? `${min} min` : `${Math.floor(min / 60)} hr ${min % 60} min`);

/** The clock time `min` minutes before now. */
export const sinceLabel = (min: number) => {
    const total = NOW.hour * 60 + NOW.minute - min;
    const h = Math.floor(total / 60);
    const m = total % 60;
    return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
};

export const money = (n: number) => `$${n.toFixed(2)}`;

/** A whole-dollar total, for the table itself, where there is no room for cents. */
export const moneyShort = (n: number) => `$${Math.round(n)}`;

export const surname = (party: string) => party.split(" ").slice(-1)[0];

export const tableName = (t: LiveTable) =>
    isStool(t) ? `Bar ${t.num}` : t.mergedFrom ? `Tables ${t.mergedFrom.join(" + ")}` : `Table ${t.num}`;

export const roomCounts = (tables: LiveTable[]) => {
    const open = tables.filter(isOpen);
    return {
        tables: tables.length,
        open: open.length,
        free: tables.filter((t) => t.state === "free").length,
        guests: open.reduce((n, t) => n + (t.guests ?? 0), 0),
        seats: tables.filter((t) => t.state !== "out").reduce((n, t) => n + t.seats, 0),
        total: open.reduce((n, t) => n + (t.total ?? 0), 0),
    };
};

/** How many tables are in each state, for the legend. */
export const statusCounts = (tables: LiveTable[]) => {
    const counts: Record<TableState, number> = { free: 0, seated: 0, check: 0, paid: 0, bussing: 0, out: 0, reserved: 0 };
    for (const t of tables) counts[t.state] += 1;
    return counts;
};

/**
 * Which free tables suit a party.
 *
 * `best` is the smallest table that seats them all; `fits` seats them with
 * chairs to spare; everything else is too small or not free. A stool never
 * suits a party of two or more.
 */
export const fitFor = (tables: LiveTable[], party: number): Record<string, "best" | "fits"> => {
    const free = tables.filter((t) => t.state === "free" && t.seats >= party && (party === 1 || !isStool(t)));
    const smallest = Math.min(...free.map((t) => t.seats));
    return Object.fromEntries(free.map((t) => [t.id, t.seats === smallest ? "best" : "fits"]));
};

/* ------------------------------------------------------------ case helpers */

/** The same floor with some tables emptied, by number. */
export const freeUp = (tables: LiveTable[], nums: string[]): LiveTable[] =>
    tables.map((t) => (nums.includes(t.num) ? (emptyRoom.find((e) => e.id === t.id) ?? t) : t));

/**
 * Two neighbouring tables drawn as one: the first keeps its place and number,
 * grows to cover both, and remembers what it was made from. The second is gone
 * from the floor until they are split.
 */
export const joinTables = (tables: LiveTable[], a: string, b: string, patch: Partial<LiveTable> = {}): LiveTable[] => {
    const first = tables.find((t) => t.num === a);
    const second = tables.find((t) => t.num === b);
    if (!first || !second) return tables;
    const x = Math.min(first.x, second.x);
    const y = Math.min(first.y, second.y);
    const joined: LiveTable = {
        ...first,
        x,
        y,
        w: Math.max(first.x + first.w, second.x + second.w) - x,
        h: Math.max(first.y + first.h, second.y + second.h) - y,
        seats: first.seats + second.seats,
        mergedFrom: [a, b],
        ...patch,
    };
    return tables.filter((t) => t.num !== b).map((t) => (t.num === a ? joined : t));
};
