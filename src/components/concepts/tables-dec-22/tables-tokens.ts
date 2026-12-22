/**
 * Colours and thresholds for the Dec 22 tables review.
 *
 * ## Where the colours come from
 *
 * `v2Status` is Birdie V2's floor palette, copied by value from
 * `tf-birdie-ds-v2/src/pos/components/restaurant/floor-style.ts`
 * (`TABLE_STATUS_STYLE`, where `md3.primary` is `#17a34a` and `md3.onSurface`
 * is `#191d19`). Nothing is imported from V2: that repo is a reference, and
 * this one must build without it.
 *
 * `floorStatus` is what the mockups draw. It is V2's palette with two fills
 * taken one step darker, because the table carries 11.5px white text and V2's
 * green and orange do not hold it: white on `#17a34a` is 3.3:1 and white on
 * `#ea580c` is 3.6:1, both under the 4.5:1 that small text needs. The darker
 * steps are 5.0:1 and 5.2:1. Borders and the free table are V2's, untouched.
 * The ratios are computed by `contrast()` below and printed on the token's
 * colour sheet, so nobody has to take these numbers on trust.
 *
 * `v1Greens` is the same floor in colours Birdie V1 already ships (the tee
 * sheet's paid green, its orange and its blocked grey), for the one comparison
 * story Justin and Matt can choose from.
 *
 * ## What is not from V2
 *
 * V2 has five statuses. `paid`, `bussing`, the long-seated pill and the
 * no-order pill are drawn fresh here, in the same family, and each is marked
 * with the data it would need.
 */

export type TableState = "free" | "seated" | "check" | "paid" | "bussing" | "out" | "reserved";

export interface StatusTone {
    fill: string;
    border: string;
    text: string;
    label: string;
    /** Dashed outline: a state a person sets, or one that is waiting on someone. */
    dashed?: boolean;
    /** Diagonal hatch over the fill, as V2 draws a table that is out of service. */
    hatched?: boolean;
}

export type FloorPalette = Record<TableState, StatusTone> & {
    /** A chair nobody is sitting in. */
    chair: string;
    /** A chair with a guest on it, on tables whose fill is light. */
    chairTaken: string;
};

/** V2, verbatim. Kept so the colour sheet can show what was changed and why. */
export const v2Status: Record<"free" | "reserved" | "seated" | "check" | "out", StatusTone> = {
    free: { fill: "#ffffff", border: "#17a34a", text: "#191d19", label: "Free" },
    reserved: { fill: "#fef3c7", border: "#d97706", text: "#78350f", label: "Reserved" },
    seated: { fill: "#17a34a", border: "#17a34a", text: "#ffffff", label: "Seated" },
    check: { fill: "#ea580c", border: "#c2410c", text: "#ffffff", label: "Check" },
    out: { fill: "#e5e7eb", border: "#9ca3af", text: "#4b5563", label: "Out of service", hatched: true },
};

/** V2's chair greys, from `FloorPlan.tsx`. */
export const v2Chair = { free: "#c0c9c1", out: "#d1d5db" } as const;

/** What the mockups draw: V2's palette, with the two fills that carry white text darkened one step. */
export const floorStatus: FloorPalette = {
    free: v2Status.free,
    reserved: v2Status.reserved,
    seated: { fill: "#15803d", border: "#15803d", text: "#ffffff", label: "Seated" },
    check: { fill: "#c2410c", border: "#9a3412", text: "#ffffff", label: "Check" },
    out: v2Status.out,
    // Not in V2. Paid is the seated green let go of: outline only, so it reads as "nearly free".
    paid: { fill: "#dcfce7", border: "#15803d", text: "#14532d", label: "Paid" },
    // Not in V2. Bussing borrows out-of-service's grey, dashed because someone is on the way to it.
    bussing: { fill: "#f3f4f6", border: "#6b7280", text: "#374151", label: "Needs bussing", dashed: true },
    chair: v2Chair.free,
    chairTaken: "#15803d",
};

/**
 * The same statuses in colours V1 already ships: `greenTee` (a paid tee time),
 * `orange` (the tee sheet's date bar), `blocked` (a blocked slot) and `purple`
 * (a booked tee time). Values are copied from `app-replica-tokens.ts` rather
 * than imported so this file stays plain data.
 */
export const v1Greens: FloorPalette = {
    free: { fill: "#ffffff", border: "#3D7A4D", text: "#1F2328", label: "Free" },
    reserved: { fill: "#ECE6FB", border: "#5B2FD6", text: "#3B1E8C", label: "Reserved" },
    seated: { fill: "#3D7A4D", border: "#3D7A4D", text: "#ffffff", label: "Seated" },
    check: { fill: "#ED9A4E", border: "#B86A22", text: "#1F2328", label: "Check" },
    out: { fill: "#E0E0E0", border: "#9E9E9E", text: "#5F6771", label: "Out of service", hatched: true },
    paid: { fill: "#E3F1E6", border: "#3D7A4D", text: "#1B5E20", label: "Paid" },
    bussing: { fill: "#EEEEEE", border: "#5F6771", text: "#1F2328", label: "Needs bussing", dashed: true },
    chair: "#C4C4C4",
    chairTaken: "#3D7A4D",
};

/**
 * Step 1 changes no colour at all: an open table keeps the teal Restaurant
 * Tables fills it with today (`appColors.tableOpen`), on its real shape.
 */
export const todayTeal: FloorPalette = {
    free: { fill: "#ffffff", border: "#2E6076", text: "#1F2328", label: "Free" },
    reserved: { fill: "#ffffff", border: "#2E6076", text: "#1F2328", label: "Free" },
    seated: { fill: "#2E6076", border: "#2E6076", text: "#ffffff", label: "Open order" },
    check: { fill: "#2E6076", border: "#2E6076", text: "#ffffff", label: "Open order" },
    out: { fill: "#ffffff", border: "#2E6076", text: "#1F2328", label: "Free" },
    paid: { fill: "#ffffff", border: "#2E6076", text: "#1F2328", label: "Free" },
    bussing: { fill: "#ffffff", border: "#2E6076", text: "#1F2328", label: "Free" },
    chair: "#C4C4C4",
    chairTaken: "#C4C4C4",
};

/** The pills a table wears when time is the problem. Amber is V2's reserved pair; red is new. */
export const pillTone = {
    warn: { bg: "#fef3c7", text: "#78350f" },
    alert: { bg: "#b91c1c", text: "#ffffff" },
} as const;

/** Furniture and canvas. The canvas is V1's (`floorColors.canvas`); the barrier is V2's slate. */
export const floorInk = {
    canvas: "#F4F4F3",
    grid: "rgba(0,0,0,0.06)",
    barrier: "#374151",
    label: "#4b5563",
    regionFill: "rgba(23,163,74,0.07)",
    regionLine: "rgba(23,163,74,0.45)",
    selection: "#191d19",
    fit: "#17a34a",
    /** The editor has no status: V2 draws a white body with this outline. */
    editorBody: "#ffffff",
    editorLine: "#707973",
} as const;

/**
 * Minutes. None of these came from the Dec 22 call: Weston asked for a seated
 * timer and gave "it's been 30 minutes" as the feeling, not a rule. They are
 * placeholders for Justin and Weston to set.
 */
export const thresholds = {
    /** Seated this long with nothing on the order: the server has missed them. */
    noOrder: 10,
    /** A long table: amber. */
    long: 60,
    /** A very long table: red. */
    veryLong: 90,
} as const;

/** The smallest a tappable thing may be, from V1's CLAUDE.md. */
export const TOUCH_FLOOR = 48;

/* -------------------------------------------------------------- contrast */

const channel = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

const luminance = (hex: string) => {
    const h = hex.replace("#", "");
    const n = h.length === 3 ? [...h].map((c) => c + c).join("") : h;
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16));
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};

/** WCAG contrast ratio between two solid hex colours. */
export const contrast = (a: string, b: string) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
};

/** 4.5:1 is the AA floor for text under 18.66px bold; everything on a table is smaller than that. */
export const passesSmallText = (a: string, b: string) => contrast(a, b) >= 4.5;

/* ------------------------------------------------------- data availability */

/**
 * Whether a thing can be drawn from what Birdie V1 stores today.
 *
 * `have` is what Matt said exists on Dec 22: the table's shape, size and seat
 * count, the open order on a table, and how many seats are active on that order.
 * `confirm` is something that looks like it is already on the order (who opened
 * it, when) but that nobody confirmed on the call. `new` needs something V1 does
 * not store: Matt was explicit that there is no reservation or seating data.
 */
export type DataNeed = "have" | "confirm" | "new";

export const dataNeed: Record<DataNeed, { label: string; long: string; bg: string; text: string }> = {
    have: { label: "Have today", long: "Have today, per Matt on Dec 22", bg: "#dcfce7", text: "#14532d" },
    confirm: { label: "Matt to confirm", long: "Probably on the order already. Matt to confirm", bg: "#e0e7ff", text: "#3730a3" },
    new: { label: "Needs new data", long: "Needs data V1 does not store today", bg: "#fef3c7", text: "#78350f" },
};
