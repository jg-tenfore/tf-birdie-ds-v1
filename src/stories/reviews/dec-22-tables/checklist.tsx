/**
 * Dec 22, tables for Birdie V1: the checklist for Matt. One issue's worth, each line something
 * that can be checked against a build with a yes or a no.
 *
 * This file is the draft. Nothing here has been posted to Linear.
 */
import type { ReactNode } from "react";

import { DOC, DocLink, DocTable } from "../../docs-kit/docs-kit";
import { G } from "./changes";
import { NeedPill } from "./proposals";
import type { Need } from "./proposals";

export interface Check {
    text: ReactNode;
    need: Need;
    /** A note beside the mark, when the mark needs one. */
    note?: string;
    /** The story to check it against, without the review's prefix. */
    to: string;
}

export interface CheckGroup {
    id: string;
    title: string;
    intro?: string;
    checks: Check[];
}

/** The Jan 22 issue: only what an open order or a saved room already carries. */
export const ISSUE: CheckGroup[] = [
    {
        id: "floor",
        title: "Floor view",
        checks: [
            {
                text: "The Tables screen draws the selected room as Table Chart saved it: each table at its position, in its size and shape.",
                need: "have",
                to: "1-tables-that-say-something--step-one",
            },
            { text: "Each table has one chair per seat.", need: "have", to: "1-tables-that-say-something--step-one" },
            {
                text: "A table with an open order is green. A table with none is white with a green outline.",
                need: "have",
                to: "1-tables-that-say-something--step-two",
            },
            {
                text: "A green table shows its number, the server’s initials, seats taken of seats, minutes open and the total.",
                need: "have",
                note: "Server and opening time: confirm they are on the order.",
                to: "1-tables-that-say-something--step-two",
            },
            {
                text: "Filled chairs equal the seats active on the order. A seat past the table’s count is an extra chair in amber.",
                need: "have",
                to: "5-host-cases--party-larger-than-table",
            },
            {
                text: "Orders with no table are listed in a tray under the floor. With none, there is no tray.",
                need: "have",
                to: "5-host-cases--walk-ins-tray",
            },
            {
                text: "A room with no open orders shows every table free.",
                need: "have",
                to: "1-tables-that-say-something--empty-at-open",
            },
            {
                text: "The header and the bottom row (BACK, the room, TABS, QUICK ORDER) are as they are today.",
                need: "have",
                to: "1-tables-that-say-something--step-two",
            },
        ],
    },
    {
        id: "token",
        title: "Table token",
        checks: [
            {
                text: "One component draws a table on the floor and in the builder. Shapes: round, square, long, oval, diamond.",
                need: "have",
                to: "2-the-table-token--shapes-and-sizes",
            },
            {
                text: "Shapes and chairs are generated from a width, a height and a seat count. No image assets.",
                need: "have",
                to: "2-the-table-token--shapes-and-sizes",
            },
            {
                text: "Text on a table is never under 11px. A table too small for a line drops it: server and total first, then time. The number always shows.",
                need: "have",
                to: "2-the-table-token--minimum-size",
            },
            {
                text: "Every table and bar stool has a touch target of at least 48dp, even when it is drawn smaller.",
                need: "have",
                to: "2-the-table-token--touch-targets",
            },
            {
                text: "White text on the seated fill is at least 4.5 to 1.",
                need: "have",
                to: "2-the-table-token--colours-and-contrast",
            },
        ],
    },
    {
        id: "panel",
        title: "Side panel",
        checks: [
            {
                text: "Tapping a table selects it and opens a panel on the right, 320px wide. The floor stays on screen.",
                need: "have",
                to: "3-side-panel-on-tap--seated",
            },
            {
                text: "Seated table: name, server, guests of seats, time open with the time it opened, items, total. Buttons: Open order, Pay.",
                need: "have",
                note: "Pay from the panel: needs a yes.",
                to: "3-side-panel-on-tap--seated",
            },
            { text: "Free table: seats, no open orders. Button: Open an order.", need: "have", to: "3-side-panel-on-tap--free" },
            {
                text: "Open order goes to the order screen that exists today, for that table, unchanged. Done on that screen comes back to the floor.",
                need: "have",
                to: "3-side-panel-on-tap--tap-look-then-open",
            },
            {
                text: "Tapping the selected table again opens its order. The X closes the panel.",
                need: "have",
                to: "3-side-panel-on-tap--tap-look-then-open",
            },
            { text: "An order from the tray opens the same panel.", need: "have", to: "3-side-panel-on-tap--detached-order" },
        ],
    },
    {
        id: "builder",
        title: "Room builder",
        checks: [
            {
                text: "A palette with round, square, long, oval and diamond. Tapping one adds a table with the next free number.",
                need: "have",
                to: "4-room-builder--adding-a-shape",
            },
            {
                text: "Selecting a table shows its number, shape, seats and rotation in the right panel, and each can be changed there.",
                need: "have",
                to: "4-room-builder--table-selected",
            },
            { text: "A dragged table snaps to the grid.", need: "have", to: "4-room-builder--snap-to-grid" },
            {
                text: "Nothing reaches the live floor until SAVE. After SAVE the Tables screen draws the new room.",
                need: "have",
                to: "4-room-builder--just-saved",
            },
            {
                text: "Tables in the builder look like tables on the floor: same shapes, same chairs, same colours.",
                need: "have",
                to: "4-room-builder--saved",
            },
        ],
    },
    {
        id: "limits",
        title: "Limits",
        checks: [
            {
                text: "Everything works by touch alone at 1280 by 800: nothing is shown only on hover, and nothing is done only by right-click.",
                need: "have",
                to: "2-the-table-token--touch-targets",
            },
            { text: "Everything works with a mouse pointer.", need: "have", to: "4-room-builder--table-selected" },
            {
                text: "A long press opens what a right-click opens.",
                need: "have",
                to: "4-room-builder--long-press",
            },
            {
                text: "Below the minimum size the builder is replaced by a notice with a way to the live floor.",
                need: "have",
                note: "The minimum is Matt’s to set. He named roughly 14 inches.",
                to: "4-room-builder--too-small",
            },
            {
                text: "No floor plan and no builder on the phone. The phone gets a list of tables.",
                need: "have",
                to: "7-phone-list-view--my-tables",
            },
        ],
    },
];

/** Drawn, and small, but each needs a yes from Matt before it joins the issue. */
export const NEEDS_A_YES: Check[] = [
    {
        text: "A strip above the floor shows a count for each state in the room, and the time.",
        need: "confirm",
        note: "Counted from open orders. The layout change is the question.",
        to: "1-tables-that-say-something--busy-lunch",
    },
    {
        text: "Barriers, regions and labels in the builder, drawn on the floor.",
        need: "confirm",
        note: "Room items stored with the room.",
        to: "4-room-builder--barrier-region-label",
    },
    {
        text: "The time on a table turns amber past 60 minutes and red past 90, and amber at 10 minutes with nothing ordered.",
        need: "confirm",
        note: "The three numbers are placeholders.",
        to: "6-server-cases--long-table",
    },
    {
        text: "Check requested: an orange table, a notice in the panel, a way to clear it.",
        need: "confirm",
        note: "One flag on the order.",
        to: "3-side-panel-on-tap--check-requested",
    },
    {
        text: "Out of service: a hatched table that is never offered for a party.",
        need: "confirm",
        note: "One flag on the table.",
        to: "5-host-cases--out-of-service",
    },
    {
        text: "My tables: a switch that fades every table but the signed-in server’s.",
        need: "confirm",
        note: "The server on the order.",
        to: "6-server-cases--my-tables",
    },
    {
        text: "Nothing selected: the panel shows the room right now.",
        need: "confirm",
        note: "Counted from open orders.",
        to: "3-side-panel-on-tap--nothing-selected",
    },
    {
        text: "Room tabs with a count each, above the floor.",
        need: "confirm",
        note: "Counted from open orders.",
        to: "5-host-cases--rooms-at-a-glance",
    },
    {
        text: "A table with an open order cannot be deleted in the builder.",
        need: "confirm",
        note: "Checked against open orders.",
        to: "4-room-builder--cannot-delete",
    },
    {
        text: "The builder counts unsaved changes, and offers Discard, Undo and Redo.",
        need: "confirm",
        note: "No data. Not asked for on the call.",
        to: "4-room-builder--unsaved",
    },
];

/** Drawn only to show where the path ends. Not in this issue. */
export const NOT_IN_THIS_ISSUE: Check[] = [
    {
        text: "Reserved tables, a booking due soon, and Seat a reservation here.",
        need: "new",
        note: "Reservations.",
        to: "5-host-cases--reservation-due-soon",
    },
    { text: "Paid but still sitting.", need: "new", note: "Seating data.", to: "6-server-cases--paid-still-sitting" },
    { text: "Needs bussing.", need: "new", note: "A state between paid and free.", to: "5-host-cases--needs-bussing" },
    { text: "Server sections.", need: "new", note: "Tables stored against a server.", to: "5-host-cases--server-sections" },
];

export const issueCount = ISSUE.reduce((n, g) => n + g.checks.length, 0);

const Box = () => (
    <span
        aria-hidden="true"
        style={{
            display: "inline-block",
            width: 18,
            height: 18,
            borderRadius: 4,
            boxShadow: `inset 0 0 0 2px ${DOC.muted}`,
            verticalAlign: "-3px",
        }}
    />
);

/** A list of checks as a table: a box to tick, the line, its data mark, and the screen to check it against. */
export const CheckTable = ({ checks, start = 1 }: { checks: Check[]; start?: number }) => (
    <DocTable
        columns={["", "#", "Check", "Data", "Against"]}
        widths={["4%", "4%", "56%", "24%", "12%"]}
        rows={checks.map((c, i) => [
            <Box key="b" />,
            start + i,
            <span key="t" style={{ fontSize: 14, lineHeight: "21px", color: DOC.ink }}>
                {c.text}
            </span>,
            <>
                <NeedPill need={c.need} />
                {c.note && <div style={{ marginTop: 4, fontSize: 13, lineHeight: "19px" }}>{c.note}</div>}
            </>,
            <DocLink key="l" to={`${G}-${c.to}`}>
                Open it
            </DocLink>,
        ])}
    />
);

/** Where a group's numbering starts, so the issue is numbered 1 to n across its groups. */
export const startOf = (id: string) => {
    let n = 1;
    for (const g of ISSUE) {
        if (g.id === id) return n;
        n += g.checks.length;
    }
    return n;
};
