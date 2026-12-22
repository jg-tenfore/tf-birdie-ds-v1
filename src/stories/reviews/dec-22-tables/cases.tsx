/**
 * Dec 22, tables for Birdie V1: the host and server edge cases, one row each, for the
 * Host and server edge cases page.
 *
 * `today` describes Birdie V1 as its prototype stories show it. `need` follows what Matt said on
 * the Dec 22 call about data: `have` is on an open order or a saved room today, `new` leans on
 * reservation or seating data he said V1 does not hold, `confirm` is one flag or one field between.
 */
import type { ReactNode } from "react";

import { DOC, DocLink, DocTable } from "../../docs-kit/docs-kit";
import { G } from "./changes";
import { NeedPill } from "./proposals";
import type { Need } from "./proposals";

export interface Case {
    name: string;
    today: string;
    does: string;
    /** The story that draws it, without the review's prefix, and a second one where there is a pair. */
    to: string;
    also?: { to: string; label: string };
    need: Need;
    /** What the data is. */
    data: string;
}

export interface CaseGroup {
    id: string;
    title: string;
    intro: string;
    cases: Case[];
}

export const CASE_GROUPS: CaseGroup[] = [
    {
        id: "host",
        title: "Host",
        intro: "Someone at the door with a party in front of them, looking at the whole room.",
        cases: [
            {
                name: "Seating a party of five",
                today: "The host reads each box and remembers which tables are big enough.",
                does: "Set the party size. Free tables that seat it are outlined, the closest fit is named, and the rest fade.",
                to: "5-host-cases--party-of-five",
                need: "have",
                data: "Seat counts and open orders.",
            },
            {
                name: "A walk-in with no table yet",
                today: "The order is a box in a room called [Detached Tables], away from the floor.",
                does: "Orders with no table sit in a tray under the floor. Tap one and the tables that fit are outlined.",
                to: "5-host-cases--walk-ins-tray",
                also: { to: "3-side-panel-on-tap--detached-order", label: "Its panel" },
                need: "have",
                data: "The order exists today. Putting it on a table from the floor is a new action.",
            },
            {
                name: "Two tables pushed together for ten",
                today: "Merge Tables merges two order boxes. Nothing shows two tables as one.",
                does: "Pick two free tables that touch. One order sits across both, and they read as one table with a seam.",
                to: "5-host-cases--join-two-tables",
                also: { to: "5-host-cases--joined", label: "Joined" },
                need: "confirm",
                data: "One order on two tables.",
            },
            {
                name: "Splitting them back",
                today: "Does not arise.",
                does: "When the order closes, the panel offers to split. Both tables go back to where Table Chart has them.",
                to: "5-host-cases--split-back",
                need: "confirm",
                data: "Comes with joining.",
            },
            {
                name: "A table out of service",
                today: "Nowhere to mark it. A table with no order is not drawn.",
                does: "Grey hatch and OUT on the table, the reason in the panel, one button to bring it back. It is never offered for a party.",
                to: "5-host-cases--out-of-service",
                need: "confirm",
                data: "One flag on the table, with an optional reason.",
            },
            {
                name: "A table that needs bussing",
                today: "The box goes away the moment its order closes.",
                does: "Dashed grey and BUS until someone marks it clean.",
                to: "5-host-cases--needs-bussing",
                need: "new",
                data: "A state between paid and free. Nothing in V1 records it.",
            },
            {
                name: "How full each room is",
                today: "The room button opens a list of room names.",
                does: "A tab per room with its open tables of total. Rooms past the fifth go under More.",
                to: "5-host-cases--rooms-at-a-glance",
                need: "have",
                data: "Open orders, per room.",
            },
            {
                name: "Who frees up next",
                today: "Nothing on the floor shows time, so the host asks the servers.",
                does: "A list of the tables most likely to turn, with the reason for each: check down first, then longest open.",
                to: "5-host-cases--who-frees-up-next",
                need: "confirm",
                data: "Time open, from the order. Better with the check flag.",
            },
            {
                name: "Server sections, so seating is fair",
                today: "Not in V1.",
                does: "Tinted areas per server, and a panel that names the section with the fewest guests.",
                to: "5-host-cases--server-sections",
                need: "new",
                data: "Tables stored against a server.",
            },
            {
                name: "A party larger than the table",
                today: "The seat count is inside the order.",
                does: "The fifth chair is drawn, in amber, and the table says 5/4.",
                to: "5-host-cases--party-larger-than-table",
                need: "have",
                data: "Seats active on the order.",
            },
            {
                name: "A reservation due soon",
                today: "V1 has no reservations.",
                does: "Parked. The table is held, with the time and the name, and the panel offers to seat the booking.",
                to: "5-host-cases--reservation-due-soon",
                need: "new",
                data: "Reservations.",
            },
        ],
    },
    {
        id: "server",
        title: "Server",
        intro: "Someone with four tables and a tray in one hand, looking for their own.",
        cases: [
            {
                name: "My tables, and everyone else’s",
                today: "Every table looks the same, whoever opened it.",
                does: "A switch above the floor. Other servers’ tables fade and stay tappable. The panel lists mine, longest open first.",
                to: "6-server-cases--my-tables",
                need: "confirm",
                data: "The server on the order, and who is signed in.",
            },
            {
                name: "Seated ten minutes, nothing ordered",
                today: "Not visible without opening the order.",
                does: "The time on the table goes amber, and the panel says so and names the server.",
                to: "6-server-cases--nothing-ordered",
                need: "confirm",
                data: "When the order opened, and that it has no items. Ten minutes is a placeholder.",
            },
            {
                name: "A long table",
                today: "Nothing on the floor shows time.",
                does: "The time goes amber past 60 minutes and red past 90, on the table and in the panel.",
                to: "6-server-cases--long-table",
                need: "confirm",
                data: "When the order opened. 60 and 90 are placeholders.",
            },
            {
                name: "Check requested",
                today: "A table waiting to pay looks like every other table.",
                does: "The table turns orange and says CHECK. The panel carries the notice and a way to clear it.",
                to: "6-server-cases--check-requested",
                need: "confirm",
                data: "One flag on the order.",
            },
            {
                name: "Paid, but still sitting",
                today: "Once the order closes the box is gone.",
                does: "Pale green and PAID until someone says the table is clear.",
                to: "6-server-cases--paid-still-sitting",
                need: "new",
                data: "Who is at a table apart from its order.",
            },
            {
                name: "Moving a party to another table",
                today: "Not on the floor.",
                does: "Pick Move. Free tables that seat the party are outlined, and the order goes with them.",
                to: "6-server-cases--move-a-party",
                need: "confirm",
                data: "The order’s table. Changing it from the floor is the new part.",
            },
            {
                name: "Handing tables over at shift change",
                today: "Not on the floor.",
                does: "Tick the tables, pick the server, hand off. The floor shows the new initials.",
                to: "6-server-cases--hand-off",
                need: "confirm",
                data: "The server on the order.",
            },
            {
                name: "One guest leaves early",
                today: "Seat by seat, inside the order.",
                does: "The closed seat is a hollow chair. The table still shows two of four.",
                to: "6-server-cases--guest-leaves-early",
                need: "have",
                data: "Seats active on the order.",
            },
            {
                name: "Separate checks on one table",
                today: "Found by opening the order.",
                does: "The table shows one total. The panel lists each check, its seats and whether it is paid.",
                to: "6-server-cases--separate-checks",
                need: "confirm",
                data: "The order’s checks, read without opening it.",
            },
            {
                name: "Items with no seat assigned",
                today: "Found when the check is split.",
                does: "One amber line in the panel: how many items are not on a seat.",
                to: "6-server-cases--no-seat-assigned",
                need: "have",
                data: "Items and seats are on the order.",
            },
            {
                name: "Bar stools as single seats",
                today: "A stool is a table like any other.",
                does: "A stool is a circle with no chair. It is its own seat, and takes the same panel.",
                to: "6-server-cases--bar-stools",
                need: "have",
                data: "A table with one seat.",
            },
            {
                name: "On the phone",
                today: "The phone’s Tables screen is the menu. There is no table to pick.",
                does: "A list, not a floor: my tables first, then the rest. Tap a row for a sheet with the panel’s facts, then the order.",
                to: "7-phone-list-view--my-tables",
                also: { to: "on-the-phone--overview", label: "On the phone" },
                need: "have",
                data: "The same open-order facts as the tablet.",
            },
        ],
    },
    {
        id: "limits",
        title: "Limits, shown as design",
        intro: "Matt’s limits from the call, each drawn so it can be checked against a screen.",
        cases: [
            {
                name: "The smallest table that still reads",
                today: "No minimum is stated.",
                does: "Lines drop off as a table gets smaller. The number always shows, and no text is under 11px.",
                to: "2-the-table-token--minimum-size",
                need: "have",
                data: "None.",
            },
            {
                name: "Thumb-size targets",
                today: "Not stated for the floor.",
                does: "Every table, stool and panel control is at least 48dp to touch, even when it is drawn smaller.",
                to: "2-the-table-token--touch-targets",
                need: "have",
                data: "None.",
            },
            {
                name: "No right-click, no hover",
                today: "Not stated.",
                does: "A long press opens what a right-click opens, and everything in that menu is also in the panel.",
                to: "4-room-builder--long-press",
                need: "have",
                data: "None.",
            },
            {
                name: "A screen too small for the builder",
                today: "Table Chart opens on any screen.",
                does: "Below the minimum, a notice with a way to the live floor and the table list. The minimum itself is Matt’s to set.",
                to: "4-room-builder--too-small",
                need: "have",
                data: "None.",
            },
        ],
    },
];

export const ALL_CASES = CASE_GROUPS.flatMap((g) => g.cases);
export const countNeed = (need: Need) => ALL_CASES.filter((c) => c.need === need).length;

const cell = (text: ReactNode) => <span style={{ fontSize: 14, lineHeight: "21px" }}>{text}</span>;

/** One group as a table: the case, today, the proposal, its mockup, and whether today's data covers it. */
export const CaseTable = ({ group }: { group: CaseGroup }) => (
    <DocTable
        columns={["Case", "Today", "What the proposal does", "Mockup", "Does today’s data cover it"]}
        widths={["17%", "20%", "28%", "13%", "22%"]}
        rows={group.cases.map((c) => [
            <strong key="n" style={{ color: DOC.ink, fontWeight: 600 }}>
                {c.name}
            </strong>,
            cell(c.today),
            cell(c.does),
            <span key="l" style={{ display: "grid", gap: 4, justifyItems: "start" }}>
                <DocLink to={`${G}-${c.to}`}>Open it</DocLink>
                {c.also && <DocLink to={`${G}-${c.also.to}`}>{c.also.label}</DocLink>}
            </span>,
            <>
                <NeedPill need={c.need} />
                <div style={{ marginTop: 4, fontSize: 13, lineHeight: "19px" }}>{c.data}</div>
            </>,
        ])}
    />
);
