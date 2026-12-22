/**
 * Feature by feature: what Birdie V2's tables do, what Birdie V1 does today, what Matt said on
 * Dec 22, and where that leaves each one in the V1 step that ships with the side panel.
 *
 * The V2 column is read from tf-birdie-ds-v2's source (file named on each row). The Matt column
 * holds his own words in quotation marks, copied from the call transcript, or says he did not
 * cover it. The last column is the design's reading of scope, for Matt to correct.
 */
import type { ReactNode } from "react";

import { DOC, DocLink, DocTable, StatusPill } from "../../docs-kit/docs-kit";
import type { StatusTone } from "../../docs-kit/docs-kit";

export type Scope = "in" | "confirm" | "data" | "later" | "keep";

export const SCOPE: Record<Scope, { label: string; tone: StatusTone; means: string }> = {
    in: { label: "In scope for Jan 22", tone: "done", means: "Matt said it can be done with what exists, or V1 already does it." },
    confirm: { label: "Confirm with Matt", tone: "open", means: "V2 has it and it looks reachable, but it did not come up on the call." },
    data: { label: "Needs new data", tone: "parked", means: "Depends on reservations, seating or a flag V1 does not hold today." },
    later: { label: "Later", tone: "next", means: "A new flow of its own. Not part of this step." },
    keep: { label: "Keep from V1", tone: "now", means: "V1 has it and V2 does not. It stays." },
};

export interface Row {
    feature: ReactNode;
    v2: ReactNode;
    /** The V2 source file, under tf-birdie-ds-v2/src/pos. */
    file?: string;
    v1: ReactNode;
    matt: ReactNode;
    scope: Scope;
    /** What ships in the V1 step, in a line. */
    step: ReactNode;
    /** A story in this review that draws it. */
    to?: string;
}

export interface Group {
    id: string;
    title: string;
    intro: string;
    rows: Row[];
}

const G = "reviews-dec-22-tables-for-birdie-v1";
const NOT = <span style={{ color: DOC.muted }}>Not covered on the call.</span>;
const q = (text: string) => <>&ldquo;{text}&rdquo;</>;

export const GROUPS: Group[] = [
    {
        id: "floor",
        title: "The floor",
        intro: "The room, drawn: where each table is and what it tells you from across the counter.",
        rows: [
            {
                feature: "Tables at their place in the room, in their real shape",
                v2: "Square, circle, rectangle, oval and diamond, each at its saved position and size.",
                file: "components/restaurant/FloorPlan.tsx",
                v1: "The laid-out room exists in Table Chart. The Tables screen shows a pile in the top-left corner for a room with no positions.",
                matt: q("These are procedurally generated. Like, we've got a few shapes to work with and the sizes."),
                scope: "in",
                step: "The Tables screen draws the room the builder saved.",
                to: `${G}-1-tables-that-say-something--step-one`,
            },
            {
                feature: "Chairs around the table, as its capacity",
                v2: "One chair per seat, placed by shape. The chair maths was ported from V1.",
                file: "logic/floor-geometry.ts",
                v1: "Drawn in the builder. Not on the Tables screen.",
                matt: q("We can throw the seats on as a general utility to show the capacity of the table"),
                scope: "in",
                step: "Chairs on every table, on the floor as in the builder.",
                to: `${G}-1-tables-that-say-something--step-one`,
            },
            {
                feature: "How many seats are taken",
                v2: "The guest count is written on the table.",
                file: "components/restaurant/TablesView.tsx",
                v1: "Seats exist on the order (the seat bands on the order screen). Not shown on the floor.",
                matt: q("we could also show How many seats are occupied? Based on like how many seats are actively on that order"),
                scope: "in",
                step: "Taken chairs filled in, and the count on the table.",
                to: `${G}-1-tables-that-say-something--step-two`,
            },
            {
                feature: "Order facts on the table: server, guests, time open, total",
                v2: "Server initials, guest count and minutes seated on the table itself.",
                file: "components/restaurant/TablesView.tsx",
                v1: "An open table is filled teal and shows its name. Nothing else.",
                matt: q("We can, we can throw some information about the order on the screen"),
                scope: "in",
                step: "Whatever the open order already carries. Nothing that needs a new field.",
                to: `${G}-1-tables-that-say-something--step-two`,
            },
            {
                feature: "The new colors",
                v2: "Free white with a green outline, seated green, check orange, reserved amber, out of service grey.",
                file: "components/restaurant/floor-style.ts",
                v1: "One teal for an open table, white for a free one.",
                matt: q("let's all aim for looking more like this."),
                scope: "in",
                step: "Free and seated in V2's colors on Jan 22. The other three colors arrive with their data.",
                to: `${G}-1-tables-that-say-something--every-status`,
            },
            {
                feature: "Seated and reserved as states of a table",
                v2: "Worked out from the tab and from reservations: reserved from 90 minutes before to 15 after the booking.",
                file: "logic/restaurant.ts",
                v1: "A table has an open order or it does not.",
                matt: q(
                    "We just don't have a lot of the data for like the seated and reserved. Like we don't have active reservations and like seating data.",
                ),
                scope: "data",
                step: "Jan 22 has two states: free, and open order. Reserved waits for reservations data.",
                to: `${G}-5-host-cases--reservation-due-soon`,
            },
            {
                feature: "Check requested",
                v2: "A flag on the tab turns the table orange and lists it under Waiting on the check.",
                file: "logic/restaurant.ts",
                v1: "No such state on the floor.",
                matt: NOT,
                scope: "confirm",
                step: "Drawn in the where-it-ends screens only. Needs a flag on the order.",
                to: `${G}-3-side-panel-on-tap--check-requested`,
            },
            {
                feature: "Out of service",
                v2: "A host takes a table out and puts it back; it wins over every other state.",
                file: "logic/restaurant.ts",
                v1: "No such state.",
                matt: NOT,
                scope: "confirm",
                step: "Drawn in the where-it-ends screens only. Needs a flag on the table.",
                to: `${G}-5-host-cases--out-of-service`,
            },
            {
                feature: "Room tabs with counts, and a status legend",
                v2: "A tab per room with open over total; a legend that counts each status.",
                file: "components/restaurant/TablesView.tsx",
                v1: "A room picker behind the middle button of the bottom bar. No counts, no legend.",
                matt: NOT,
                scope: "confirm",
                step: "Counts come from open orders, so nothing new is needed; the layout change is the question.",
                to: `${G}-5-host-cases--rooms-at-a-glance`,
            },
            {
                feature: "Orders with no table",
                v2: "V2 has no detached room.",
                v1: "The [Detached Tables] room holds them.",
                matt: NOT,
                scope: "keep",
                step: "Kept, and listed beside the floor so they are not lost when the pile goes.",
                to: `${G}-3-side-panel-on-tap--detached-order`,
            },
            {
                feature: "Merging two tables",
                v2: "Not in V2.",
                v1: "Drop one table on another, confirm in a dialog.",
                matt: NOT,
                scope: "keep",
                step: "Unchanged.",
            },
        ],
    },
    {
        id: "panel",
        title: "The side panel",
        intro: "The step this review adds: tap a table and look at it before going to the order screen.",
        rows: [
            {
                feature: "A panel on the right instead of tap-then-go",
                v2: "The floor sits beside a fixed panel. Tapping a table fills the panel; the floor stays in view.",
                file: "components/restaurant/TablesView.tsx",
                v1: "Tapping a table goes straight to its order screen.",
                matt: q(
                    "we could have some preview and info on the side. Rather than making it touch the table and then go to that table. We could certainly do that.",
                ),
                scope: "in",
                step: "The panel is the new step. Open order goes on to the screen that exists today.",
                to: `${G}-3-side-panel-on-tap--seated`,
            },
            {
                feature: "Panel, not a floating card",
                v2: "A fixed right-hand panel.",
                v1: "The builder already has a right-hand panel for the selected table.",
                matt: q("the right panel, It's probably better than the floating overlay."),
                scope: "in",
                step: "One panel pattern for the floor and the builder, on tablet and desktop.",
                to: `${G}-3-side-panel-on-tap--tap-look-then-open`,
            },
            {
                feature: "Open table: name, server, guests, time, items, total",
                v2: "Table 10 · Farnsworth, then Server, Guests, Seated, Dishes and Total as label and value.",
                file: "components/restaurant/TablesView.tsx",
                v1: "On the order screen only.",
                matt: q("We can, we can throw some information about the order on the screen"),
                scope: "in",
                step: "The same five rows, from the open order.",
                to: `${G}-3-side-panel-on-tap--seated`,
            },
            {
                feature: "Open tab",
                v2: "The first button on an occupied table: opens its tab.",
                v1: "This is what the tap does today.",
                matt: q("right now that just supplants You click on a table and we go to the table."),
                scope: "in",
                step: "Open order: the way on to the existing order screen, unchanged.",
                to: `${G}-3-side-panel-on-tap--tap-look-then-open`,
            },
            {
                feature: "Open a tab on a free table",
                v2: "The first button on a free table.",
                file: "modals/OpenTabDialog.tsx",
                v1: "Opening an order at a table exists today.",
                matt: NOT,
                scope: "in",
                step: "Open an order, from the panel.",
                to: `${G}-3-side-panel-on-tap--free`,
            },
            {
                feature: "Pay from the panel",
                v2: "A green Pay button with the total, beside Move.",
                v1: "Pay is on the order screen.",
                matt: NOT,
                scope: "confirm",
                step: "A shortcut to the same Pay. Drawn; needs a yes from Matt.",
                to: `${G}-3-side-panel-on-tap--seated`,
            },
            {
                feature: "Move a tab to another table",
                v2: "Move opens a dialog that lists the free tables.",
                file: "modals/MoveTabDialog.tsx",
                v1: "Not in V1.",
                matt: NOT,
                scope: "later",
                step: "Left out of Jan 22. Drawn in the where-it-ends panel.",
                to: `${G}-6-server-cases--move-a-party`,
            },
            {
                feature: "The check notice, and Clear check request",
                v2: "An amber line when the table has asked for its check, and a button to clear it.",
                v1: "Not in V1.",
                matt: NOT,
                scope: "confirm",
                step: "Comes with the check flag, if that is taken on.",
                to: `${G}-3-side-panel-on-tap--check-requested`,
            },
            {
                feature: "Seat a reservation here, with a server picker",
                v2: "On a free table: upcoming reservations with a Seat button each, and who serves it.",
                file: "modals/SeatReservationDialog.tsx",
                v1: "Reservations is its own screen. Nothing ties one to a table on the floor.",
                matt: q("Like we don't have active reservations and like seating data. Right now."),
                scope: "data",
                step: "Not on Jan 22. Drawn in the where-it-ends panel.",
                to: `${G}-3-side-panel-on-tap--free-full`,
            },
            {
                feature: "Take out of service, and back",
                v2: "On a free table.",
                file: "components/restaurant/HostControls.tsx",
                v1: "Not in V1.",
                matt: NOT,
                scope: "confirm",
                step: "Comes with the out-of-service flag, if that is taken on.",
                to: `${G}-3-side-panel-on-tap--free-full`,
            },
            {
                feature: "Nothing selected: Right now",
                v2: "An overview with Waiting on the check and Arriving soon.",
                file: "components/restaurant/TablesView.tsx",
                v1: "Not in V1.",
                matt: NOT,
                scope: "confirm",
                step: "A smaller one from open orders: how full the room is and which tables have been open longest.",
                to: `${G}-3-side-panel-on-tap--nothing-selected`,
            },
            {
                feature: "A warning for a table that has been open a long time",
                v2: "Not in V2.",
                v1: "Not in V1.",
                matt: <span style={{ color: DOC.muted }}>Raised by Weston on the call, not by Matt.</span>,
                scope: "confirm",
                step: "A design proposal. The time comes from the order; the thresholds are placeholders.",
                to: `${G}-6-server-cases--long-table`,
            },
        ],
    },
    {
        id: "builder",
        title: "The room builder",
        intro: "Where Matt is starting. V1 already has the Floor plan editor; these are V2's additions to it.",
        rows: [
            {
                feature: "The table designer",
                v2: "Drag with snap, resize, rotate; a palette and an inspector.",
                file: "components/restaurant/TableChartCanvas.tsx",
                v1: "Table Chart: create a table, lay out a room, save.",
                matt: q("I was mainly focusing on like the table designer"),
                scope: "in",
                step: "V1's editor in the new colors, with its right-hand panel.",
                to: `${G}-4-room-builder--table-selected`,
            },
            {
                feature: "Barriers, regions and labels",
                v2: "Three kinds of furniture besides tables.",
                file: "data/floor.ts",
                v1: "Tables only.",
                matt: NOT,
                scope: "confirm",
                step: "Drawn on the floor so a room reads as a room. Needs a yes from Matt.",
                to: `${G}-4-room-builder--barrier-region-label`,
            },
            {
                feature: "Undo, redo, and an unsaved mark",
                v2: "All three.",
                file: "components/restaurant/TableChartView.tsx",
                v1: "Save, and a Layout saved confirmation.",
                matt: NOT,
                scope: "later",
                step: "Not asked for in this step.",
                to: `${G}-4-room-builder--unsaved`,
            },
            {
                feature: "Refusing a duplicate number, or deleting a table with an open order",
                v2: "Both are refused with a reason.",
                file: "components/restaurant/TableChartInspector.tsx",
                v1: "Not drawn.",
                matt: NOT,
                scope: "confirm",
                step: "Both can be checked against data V1 holds.",
                to: `${G}-4-room-builder--cannot-delete`,
            },
            {
                feature: "A smallest supported size",
                v2: "Laid out for the counter terminal.",
                v1: "1280 by 800.",
                matt: q("we won't try and target something smaller than like a 14-inch tablet."),
                scope: "in",
                step: "The editor and the floor are designed for the tablet and up.",
                to: `${G}-4-room-builder--too-small`,
            },
        ],
    },
    {
        id: "phone",
        title: "On the phone",
        intro: "The one place V1 goes a different way from V2, on development's word.",
        rows: [
            {
                feature: "Tables on the handheld",
                v2: "A floor on the handheld.",
                v1: "The phone's Tables screen opens on the menu. There is nowhere to see or pick a table.",
                matt: q("we'll probably Have some kind of either small zoomed in or we'll just drop it for the list view"),
                scope: "in",
                step: "A list: my tables, other tables, and a picker for the free ones.",
                to: `${G}-7-phone-list-view--my-tables`,
            },
            {
                feature: "The side panel on the handheld",
                v2: "Table detail is part of V2's handheld floor.",
                v1: "Not in V1.",
                matt: NOT,
                scope: "in",
                step: "The same facts as a sheet from the bottom, then on to the existing order screen.",
                to: `${G}-7-phone-list-view--table-sheet-seated`,
            },
            {
                feature: "The editor on the handheld",
                v2: "Tablet only.",
                v1: "A phone Table Chart screen exists.",
                matt: q("on the mobile ones, we'll just not allow table editor on a mobile phone factor"),
                scope: "in",
                step: "No editor on the phone.",
            },
        ],
    },
    {
        id: "input",
        title: "Touch and mouse",
        intro: "Rules that apply to everything above.",
        rows: [
            {
                feature: "Long press and right-click",
                v2: "Touch first.",
                v1: "Touch first.",
                matt: q("Right-click and long press are the same thing."),
                scope: "in",
                step: "Used once, in the builder, where a long press and a right-click open the same menu.",
                to: `${G}-4-room-builder--long-press`,
            },
            {
                feature: "Thumb and mouse pointer",
                v2: "Touch targets for the terminal.",
                v1: "48dp floor on every target.",
                matt: q("we want to make this work with the thumb as well as we want it to work with a mouse pointer."),
                scope: "in",
                step: "48dp targets, and hover states that add nothing a touch user would miss.",
            },
        ],
    },
];

export const ROWS = GROUPS.flatMap((g) => g.rows);
export const count = (s: Scope) => ROWS.filter((r) => r.scope === s).length;

const cell = { fontSize: 13.5, lineHeight: "20px" } as const;

/** The key: each status, how many rows carry it, and what it means. */
export function ScopeKey() {
    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
            {(Object.keys(SCOPE) as Scope[]).map((s) => (
                <div
                    key={s}
                    data-scope={s}
                    style={{ padding: 14, borderRadius: 14, background: "#fff", boxShadow: `inset 0 0 0 1px ${DOC.line}` }}
                >
                    <div style={{ fontSize: 28, lineHeight: "32px", fontWeight: 700, color: DOC.ink }}>{count(s)}</div>
                    <div style={{ margin: "6px 0" }}>
                        <StatusPill tone={SCOPE[s].tone}>{SCOPE[s].label}</StatusPill>
                    </div>
                    <div style={{ fontSize: 13, lineHeight: "19px", color: DOC.body }}>{SCOPE[s].means}</div>
                </div>
            ))}
        </div>
    );
}

/** One group as a table: feature, V2, V1 today, Matt, and the V1 step. */
export function ScopeTable({ group }: { group: Group }) {
    return (
        <DocTable
            columns={["Feature", "Birdie V2", "Birdie V1 today", "Matt, Dec 22", "The V1 step"]}
            widths={["17%", "21%", "19%", "22%", "21%"]}
            rows={group.rows.map((r) => [
                <div key="f" style={{ ...cell, fontWeight: 600 }}>
                    {r.feature}
                </div>,
                <div key="v2" style={cell}>
                    {r.v2}
                    {r.file && <div style={{ marginTop: 4, fontSize: 11.5, color: DOC.muted, wordBreak: "break-all" }}>{r.file}</div>}
                </div>,
                <div key="v1" style={cell}>
                    {r.v1}
                </div>,
                <div key="m" style={cell}>
                    {r.matt}
                </div>,
                <div key="s" style={cell}>
                    <StatusPill tone={SCOPE[r.scope].tone}>{SCOPE[r.scope].label}</StatusPill>
                    <div style={{ marginTop: 6 }}>
                        {r.step}
                        {r.to && (
                            <>
                                {" "}
                                <DocLink to={r.to}>See it</DocLink>
                            </>
                        )}
                    </div>
                </div>,
            ])}
        />
    );
}
