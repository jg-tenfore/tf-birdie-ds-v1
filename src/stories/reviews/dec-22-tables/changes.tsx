/**
 * Dec 22, tables for Birdie V1: every proposed change as one card, grouped by area, for the
 * Before and after page (`../change-cards.tsx` draws them).
 *
 * Three rules for whoever edits this list.
 *
 * - `source` and each decision's `by` say who something came from. Matt and Weston are named only
 *   for what they said on the Dec 22 call. Everything else is a design proposal, and says so.
 * - `status` is the design's reading of scope, for Matt to correct. Nothing that needs reservation
 *   or seating data is marked for Jan 22, because Matt said that data does not exist.
 * - Before screens are the prototype stories as they stand. None of them is changed by this review.
 */
import type { ReactNode } from "react";

import { DocLink } from "../../docs-kit/docs-kit";
import type { StatusTone } from "../../docs-kit/docs-kit";
import type { Change, ChangeArea } from "../change-cards";

export const G = "reviews-dec-22-tables-for-birdie-v1";
const FLOOR = "prototypes-tablet-tables-floor-service";
const CHART = "prototypes-tablet-table-chart-floor-plan-editor";

/** The four scope marks, the same on every page of this review. */
export const STATUS = {
    in: { tone: "done", label: "In scope for Jan 22" },
    confirm: { tone: "open", label: "Needs confirming with Matt" },
    data: { tone: "parked", label: "Needs new data" },
    later: { tone: "next", label: "Later" },
} satisfies Record<string, { tone: StatusTone; label: string }>;

const SRC = {
    matt: "Dec 22 call · Matt",
    weston: "Dec 22 call · Weston",
    justin: "Justin · Dec 22",
    design: "Design proposal",
};

const MATT = "Matt, Dec 22 call";
const WESTON = "Weston, Dec 22 call";
const JUSTIN = "Justin, Dec 22";
const DESIGN = "Design proposal, not yet reviewed";
const OPEN = "Open, for Matt";

const to = (id: string, text: ReactNode) => <DocLink to={`${G}-${id}`}>{text}</DocLink>;

export const AREAS: ChangeArea[] = [
    {
        id: "floor",
        title: "The floor",
        intro: "From one box in a corner to the room Table Chart saved, with each table saying what its order knows.",
    },
    { id: "token", title: "The table token", intro: "One component draws every table, on the floor and in the builder." },
    { id: "panel", title: "The side panel", intro: "Tap a table and the right side of the floor answers, before anything navigates." },
    { id: "builder", title: "The room builder", intro: "Table Chart’s Laid out room, taken one step further." },
    { id: "host", title: "Host cases", intro: "What a host needs from across the room. Each is drawn so it can get a yes or a no." },
    { id: "server", title: "Server cases", intro: "What a server needs between tables." },
    {
        id: "phone",
        title: "On the phone",
        intro: "No floor and no builder on the handheld. A list, then a sheet, then the order screen that exists today.",
    },
];

export const CHANGES: Change[] = [
    /* ------------------------------------------------------------ the floor */
    {
        id: "floor-room",
        area: "floor",
        title: "The Tables screen draws the room Table Chart saved",
        source: SRC.weston,
        status: STATUS.in,
        origin: (
            <>
                Weston’s scope for the floor: it shows the table, with its server and its time. Behind it is Jonathan’s complaint, brought
                up on the call (he was not on it): the floor is plain boxes with nothing on them, no capacity and no status.
            </>
        ),
        before: {
            id: `${FLOOR}--restaurant-tables`,
            caption: "Restaurant Tables today. A table is a teal box with the order’s name and total, placed from the top-left corner.",
        },
        after: {
            id: `${G}-1-tables-that-say-something--step-one`,
            caption:
                "Step 1. Every table at its saved place, in its saved shape, with a chair for each seat. The same name and total as today’s box, and free tables shown for the first time.",
        },
        why: [
            "A host finds a table by where it is in the room, not by reading a pile of names.",
            "It is the room Table Chart already stores, so the floor and the builder stop disagreeing.",
            "The dark header and the bottom row of big buttons are V1’s and do not change.",
        ],
        decisions: [
            { what: "The bottom row of buttons stays as it is.", by: WESTON },
            { what: "Shapes are drawn from a width, a height and a seat count. No picture assets.", by: MATT },
            { what: "Step 1 can ship on its own. It needs nothing the box does not show today, and keeps today’s teal.", by: DESIGN },
        ],
    },
    {
        id: "floor-info",
        area: "floor",
        title: "Each table says what its open order already knows",
        source: SRC.matt,
        status: STATUS.in,
        origin: (
            <>
                Matt said some order information can go on the screen, and that seats can show a table’s capacity, with the taken ones
                counted from the seats active on the order. Weston asked for the server and the time.
            </>
        ),
        before: {
            id: `${G}-1-tables-that-say-something--today`,
            caption: "Today, with a full lunch on it: every open table is the same teal box.",
        },
        after: {
            id: `${G}-1-tables-that-say-something--step-two`,
            caption:
                "Step 2. Green means an order is open. On the table: its number, the server, seats taken of seats there, minutes open and the total.",
        },
        why: [
            "Which tables are open, whose they are and for how long is what a host asks all day. Today the answer is inside each order.",
            "Filled chairs give the count without reading a number.",
        ],
        decisions: [
            { what: "V1 has no seating data to read. Some information about the order can go on the screen.", by: MATT },
            { what: "So green means an order is open on the table.", by: DESIGN },
            { what: "Taken seats are the seats active on the order.", by: MATT },
            { what: "The server and the time are on the table.", by: WESTON },
            { what: "Whether the order carries its server and its opening time in a form the floor can read.", by: OPEN },
        ],
    },
    {
        id: "floor-tray",
        area: "floor",
        title: "Orders with no table sit in a tray under the floor",
        source: SRC.design,
        status: STATUS.in,
        origin: (
            <>
                Today an order with no table is a box in a room called [Detached Tables], dropped wherever it landed. Once the floor draws a
                real room, those orders need somewhere to be.
            </>
        ),
        before: {
            id: `${CHART}--detached-tables`,
            caption: "The [Detached Tables] room today: one dark box per order, with the name on it.",
        },
        after: {
            id: `${G}-5-host-cases--walk-ins-tray`,
            caption: "A tray along the bottom of the floor. Tap an order and the free tables that seat the party are outlined.",
        },
        why: [
            "An order with no table is the one most likely to be forgotten. It should be on the same screen as the room, not in a room of its own.",
            "The tray only appears when there is something in it.",
        ],
        decisions: [
            { what: "Orders with no table are kept. V1 has them and they are useful.", by: DESIGN },
            { what: "Putting an order onto a table by tapping the table is a new action.", by: OPEN },
        ],
    },
    {
        id: "floor-legend",
        area: "floor",
        title: "Counts and a legend above the floor",
        source: SRC.design,
        status: STATUS.confirm,
        origin: <>A design proposal. Colour on a table needs a key, and the key can carry the count for free.</>,
        before: {
            id: `${FLOOR}--restaurant-tables`,
            caption: "Today the way to know how many tables are open is to count boxes.",
        },
        after: {
            id: `${G}-1-tables-that-say-something--busy-lunch`,
            caption: "A busy lunch. One strip: a count for each state in the room, the two long-table marks, and the time.",
        },
        why: [
            "The legend is the count. A host reads 3 free without looking at the room.",
            "It shows only the states the room is using, so on Jan 22 it is two pills.",
        ],
        decisions: [
            { what: "Counts come from open orders, so they need nothing new.", by: DESIGN },
            {
                what: (
                    <>
                        Room tabs with a count each, in place of the room button’s list.{" "}
                        {to("5-host-cases--rooms-at-a-glance", "How full each room is")}
                    </>
                ),
                by: OPEN,
            },
        ],
    },
    {
        id: "floor-colours",
        area: "floor",
        title: "The new colours, with two darkened so the text passes",
        source: SRC.matt,
        status: STATUS.in,
        origin: (
            <>
                Matt’s aim is for V1 to look more like the new design language. Weston’s view was to keep going through the in-between
                phase, since two screens are already built in the new colours.
            </>
        ),
        before: {
            id: `${G}-1-tables-that-say-something--v-one-greens`,
            caption: "The same floor in V1’s own greens, for comparison.",
        },
        after: {
            id: `${G}-2-the-table-token--colours-and-contrast`,
            caption: "V2’s status colours as published, the ones used here, and the contrast of each against its own text.",
        },
        why: [
            "White text on V2’s seated green is 3.3 to 1, and on its check orange 3.6 to 1. Text this small needs 4.5 to 1.",
            "One step darker in the same family passes. Free, paid, reserved and out of service are V2’s values unchanged.",
        ],
        decisions: [
            { what: "Move V1 toward the new colours.", by: MATT },
            {
                what: "Darken seated and check requested. This differs from V2’s palette, so V2 would want the same fix.",
                by: "Design proposal, for Justin to decide",
            },
        ],
    },

    /* ------------------------------------------------------- the table token */
    {
        id: "token-shapes",
        area: "token",
        title: "One table token, five shapes, all generated",
        source: SRC.matt,
        status: STATUS.in,
        origin: (
            <>
                Matt: there are no table pictures to keep; the shapes are generated from a few shapes and their sizes. Weston’s list of
                shapes is round, square, oval, long and diamond.
            </>
        ),
        before: {
            id: `${CHART}--laid-out`,
            caption: "Table Chart today: square, round, rectangle and oval, in one slate fill.",
        },
        after: {
            id: `${G}-2-the-table-token--shapes-and-sizes`,
            caption: "Each shape, free and seated. Chairs are placed by a rule from the seat count.",
        },
        why: [
            "The floor and the builder draw the same component, so a table cannot look different in the two places.",
            "A diamond is a square turned 45 degrees with its text kept level, so it adds a shape without adding a drawing.",
        ],
        decisions: [
            { what: "Generated shapes, no assets.", by: MATT },
            { what: "Diamond joins the four shapes Table Chart has.", by: WESTON },
        ],
    },
    {
        id: "token-states",
        area: "token",
        title: "The states a table can be in, and which ones V1 can prove",
        source: SRC.matt,
        status: STATUS.in,
        origin: (
            <>
                Matt was plain that V1 has no reservation data and no seating data. So the Jan 22 token has the two states an open order can
                prove: free, and seated.
            </>
        ),
        before: { caption: "Today a table has one look. Nothing on it changes with the order.", placeholder: "One look for every table" },
        after: {
            id: `${G}-2-the-table-token--every-state`,
            caption: "Thirteen states on the same four-top, each tagged: have today, Matt to confirm, or needs new data.",
        },
        why: [
            "Drawing every state now means the later ones arrive as a colour and a word, not as a redesign.",
            "The tags keep the Jan 22 set honest: only what an order already carries.",
        ],
        decisions: [
            { what: "V1 has no data for seated or reserved as states of their own.", by: MATT },
            { what: "Free and seated ship. Seated means an order is open.", by: DESIGN },
            { what: "Check requested and out of service each need one flag.", by: OPEN },
            {
                what: "Reserved, paid still sitting and needs bussing wait for data V1 does not hold.",
                by: "Design reading of what Matt said about data",
            },
        ],
    },
    {
        id: "token-size",
        area: "token",
        title: "A smallest size, and text that never shrinks",
        source: SRC.matt,
        status: STATUS.in,
        origin: (
            <>
                Matt asked for a minimum supported size for the editor and the display, and for everything to work with a thumb as well as a
                mouse.
            </>
        ),
        before: { caption: "No minimum is stated today.", placeholder: "No minimum stated" },
        after: {
            id: `${G}-2-the-table-token--minimum-size`,
            caption: "The same table from full size down. Lines drop off in order and the text stays readable.",
        },
        why: [
            "The room scales to the screen; the text on a table does not. A small table sheds the server and the total first, then the time, and always keeps its number.",
            <>Nothing tappable is under 48dp, a bar stool included. {to("2-the-table-token--touch-targets", "Touch targets")}</>,
        ],
        decisions: [
            { what: "A minimum supported size.", by: MATT },
            { what: "Works by thumb and by mouse.", by: MATT },
            { what: "Text on a table is never under 11px, and lines drop instead of shrinking.", by: DESIGN },
        ],
    },

    /* --------------------------------------------------------- the side panel */
    {
        id: "panel-first",
        area: "panel",
        title: "Tap, look, then open the order",
        source: SRC.justin,
        status: STATUS.in,
        origin: (
            <>
                Matt said the floor could show a preview with information on the side instead of touch-then-go, and that a right panel is
                probably better than a floating overlay. Justin’s note the same day: the panel is the step before the order screen, not a
                replacement for it.
            </>
        ),
        before: {
            id: `${FLOOR}--seated-order`,
            caption: "Today a tap on a table goes straight here, to the seat-by-seat order.",
        },
        after: {
            id: `${G}-3-side-panel-on-tap--tap-look-then-open`,
            caption:
                "Tap a table and the panel opens. Open order goes on to the same order screen, unchanged, and Done comes back to the floor.",
        },
        why: [
            "Most taps on the floor are a question: who has it, how long, how much. The panel answers without leaving the room.",
            "The order screen is not touched. It is reached one tap later.",
        ],
        decisions: [
            { what: "A right panel, not a floating overlay.", by: `${MATT}. Weston agreed for the tablet.` },
            { what: "The panel comes before the existing order screen.", by: JUSTIN },
            {
                what: (
                    <>
                        Weston’s scope had the tap opening the order directly, with no new popover for now. That version is drawn too.{" "}
                        {to("3-side-panel-on-tap--straight-to-the-table", "Tap goes straight to the table")}
                    </>
                ),
                by: "Open, between Weston and Matt",
            },
        ],
    },
    {
        id: "panel-seated",
        area: "panel",
        title: "A seated table: five facts and two buttons",
        source: SRC.design,
        status: STATUS.in,
        origin: <>The V1 version of V2’s right panel, cut down to what an open order already carries.</>,
        before: { caption: "Today these facts are inside the order.", placeholder: "Inside the order" },
        after: {
            id: `${G}-3-side-panel-on-tap--seated`,
            caption: "Server, guests of seats, time open, items and total. Open order, then Pay.",
        },
        why: ["One glance instead of one navigation.", "The two buttons are the two things a server does next."],
        decisions: [
            { what: "The five rows are read from the open order.", by: DESIGN },
            { what: "Pay from the panel, as a shortcut to the same Pay.", by: OPEN },
        ],
    },
    {
        id: "panel-free",
        area: "panel",
        title: "A free table: open an order from the panel",
        source: SRC.design,
        status: STATUS.in,
        origin: <>The other half of the same panel. A free table has one thing to say and one thing to do.</>,
        before: { caption: "Today a tap on any table goes straight to the order screen.", placeholder: "Straight to the order screen" },
        after: {
            id: `${G}-3-side-panel-on-tap--free`,
            caption: "Seats, no open orders, and Open an order.",
        },
        why: ["A mistaken tap costs nothing: no empty order is created until the button is pressed."],
        decisions: [
            { what: "Opening an order is what seats a table. Nothing else is stored.", by: "Design reading of what Matt said about data" },
        ],
    },
    {
        id: "panel-right-now",
        area: "panel",
        title: "Nothing selected: the room, right now",
        source: SRC.design,
        status: STATUS.confirm,
        origin: <>V2’s panel has an overview when no table is selected. This is a smaller one, counted from open orders.</>,
        before: { caption: "Today there is no summary of the room.", placeholder: "No overview" },
        after: {
            id: `${G}-3-side-panel-on-tap--nothing-selected`,
            caption: "Open tables, guests and total for the room, then the tables open longest and the ones seated with nothing ordered.",
        },
        why: ["It is the list a manager would otherwise build by tapping every table."],
        decisions: [
            { what: "Everything in it is counted from open orders.", by: DESIGN },
            { what: "Whether the panel is always there, or only opens on a tap.", by: OPEN },
        ],
    },
    {
        id: "panel-move",
        area: "panel",
        title: "Move, from the panel",
        source: SRC.design,
        status: STATUS.later,
        origin: <>V2’s panel has Move beside Pay. It is drawn here to show where the panel ends, not for Jan 22.</>,
        before: {
            caption: "The Tables screen has no Move today. Dragging one box onto another opens Merge Tables, which is a different thing.",
            placeholder: "No Move today",
        },
        after: {
            id: `${G}-3-side-panel-on-tap--seated-full`,
            caption: "Where it ends: Move beside Pay, and room tabs above the floor.",
        },
        why: [<>Moving a party is a flow of its own, with a table to pick. {to("6-server-cases--move-a-party", "Moving a party")}</>],
        decisions: [{ what: "Left out of the Jan 22 set.", by: DESIGN }],
    },
    {
        id: "panel-check",
        area: "panel",
        title: "Check requested",
        source: SRC.design,
        status: STATUS.confirm,
        origin: <>V2 marks a table whose guests have asked for the check. V1 has nowhere to record that today.</>,
        before: { caption: "Today a table waiting to pay looks like every other table.", placeholder: "No mark today" },
        after: {
            id: `${G}-3-side-panel-on-tap--check-requested`,
            caption: "The table turns orange, the panel says the check has been asked for, and Clear check request undoes it.",
        },
        why: ["A table waiting to pay is the one that frees up next. It is worth a colour of its own."],
        decisions: [{ what: "Needs one flag on the order, and a way to clear it.", by: OPEN }],
    },
    {
        id: "panel-reservation",
        area: "panel",
        title: "Seat a reservation here",
        source: SRC.matt,
        status: STATUS.data,
        origin: (
            <>
                Matt: V1 has no active reservations and no seating data. This half of V2’s panel is drawn only to show where the path ends.
                The bookings on it are invented.
            </>
        ),
        before: { caption: "V1 has no reservations to seat.", placeholder: "No reservations in V1" },
        after: {
            id: `${G}-3-side-panel-on-tap--free-full`,
            caption: "Where it ends: bookings that could sit here, a server to give them to, and Take out of service.",
        },
        why: ["Showing the end keeps the Jan 22 panel from being built in a way that blocks it."],
        decisions: [
            { what: "V1 has no active reservations to read.", by: MATT },
            { what: "So this half of the panel is out of the Jan 22 set.", by: DESIGN },
        ],
    },

    /* ------------------------------------------------------- the room builder */
    {
        id: "builder-layout",
        area: "builder",
        title: "Shapes on the left, the room in the middle, the selected table on the right",
        source: SRC.weston,
        status: STATUS.in,
        origin: (
            <>
                Weston’s scope starts here: a room builder with the new shapes. It builds on Table Chart’s Laid out story, whose right-hand
                panel is the one Matt preferred to a floating overlay.
            </>
        ),
        before: {
            id: `${CHART}--laid-out`,
            caption: "Table Chart, Laid out, today: the room on a grid, and a panel with the selected table and the table list.",
        },
        after: {
            id: `${G}-4-room-builder--table-selected`,
            caption: "A palette of five shapes and three room items. On the right, the selected table’s number, shape, seats and rotation.",
        },
        why: [
            "Adding a table is one tap on a shape, not a dialog.",
            "The panel edits a table with controls a thumb can hit: steppers and big shape buttons, no typed sizes.",
            "Tables in the builder are the floor’s tables, in the new colours, so what is built is what is served from.",
        ],
        decisions: [
            { what: "Round, square, long, oval and diamond.", by: WESTON },
            { what: "A panel on the right, not a floating overlay.", by: MATT },
            { what: "A palette column on the left.", by: DESIGN },
        ],
    },
    {
        id: "builder-furniture",
        area: "builder",
        title: "Barriers, regions and labels",
        source: SRC.weston,
        status: STATUS.confirm,
        origin: (
            <>Weston listed barriers, regions and labels with the builder. They are what make a room read as a room on the live floor.</>
        ),
        before: {
            id: `${CHART}--laid-out`,
            caption: "Laid out draws a wall and two labels, with no way shown to add or change them.",
        },
        after: {
            id: `${G}-4-room-builder--barrier-region-label`,
            caption: "A barrier, a tinted region and a label, each placed from the palette and edited in the same panel.",
        },
        why: [
            "A bar, a wall and a window are how staff describe where a table is.",
            "They are drawn, not interactive, so the live floor only has to draw them.",
        ],
        decisions: [
            { what: "Barriers, regions and labels belong to the builder.", by: WESTON },
            { what: "Whether they are in the first build or the one after.", by: OPEN },
        ],
    },
    {
        id: "builder-unsaved",
        area: "builder",
        title: "Unsaved changes are said out loud",
        source: SRC.design,
        status: STATUS.later,
        origin: <>A design proposal. Table Chart says when a layout has been saved. It does not say when one has not.</>,
        before: {
            id: `${CHART}--layout-saved`,
            caption: "Today: a green band after SAVE.",
        },
        after: {
            id: `${G}-4-room-builder--unsaved`,
            caption:
                "An amber band counts the changes and offers Discard. SAVE is green only when there is something to save. Undo and redo sit in the header.",
        },
        why: ["A room is edited while the restaurant is open. Nothing should reach the live floor by accident."],
        decisions: [
            { what: "Changes do not reach the live floor until saved.", by: DESIGN },
            { what: "Undo, redo and the unsaved band were not asked for in this step.", by: DESIGN },
        ],
    },
    {
        id: "builder-long-press",
        area: "builder",
        title: "A long press does what a right-click does",
        source: SRC.matt,
        status: STATUS.in,
        origin: <>Matt’s rule for the editor: nothing can depend on a right-click, because on a tablet a right-click is a long press.</>,
        before: { caption: "No menu on a table today.", placeholder: "No menu today" },
        after: {
            id: `${G}-4-room-builder--long-press`,
            caption: "Hold a table, or right-click it, and the same short menu opens.",
        },
        why: ["The menu is a shortcut. Everything in it is also in the panel, so nobody has to find it."],
        decisions: [
            { what: "A long press and a right-click are one gesture.", by: MATT },
            { what: "The menu holds nothing that is not also in the panel.", by: DESIGN },
        ],
    },
    {
        id: "builder-refuse",
        area: "builder",
        title: "A table with an open order cannot be deleted",
        source: SRC.design,
        status: STATUS.confirm,
        origin: <>A design proposal, for the case of a room being edited during service.</>,
        before: { caption: "Not shown in Table Chart today.", placeholder: "Not shown today" },
        after: {
            id: `${G}-4-room-builder--cannot-delete`,
            caption: "The panel says why, and Delete is not offered. The table can still be moved and reshaped.",
        },
        why: ["Deleting the table would leave its order with nowhere to be."],
        decisions: [{ what: "Refuse the delete while an order is open on the table.", by: OPEN }],
    },
    {
        id: "builder-too-small",
        area: "builder",
        title: "A screen too small for the builder",
        source: SRC.matt,
        status: STATUS.in,
        origin: <>Matt: no table editor on a phone, and nothing much smaller than a 14-inch tablet for the editor.</>,
        before: {
            id: "prototypes-mobile-table-chart-floor-plan-editor--floor-plan",
            frame: "handheld",
            caption: "Table Chart on the handheld today.",
        },
        after: {
            id: `${G}-4-room-builder--too-small`,
            caption: "Below the minimum the builder steps aside and offers the live floor and the table list.",
        },
        why: ["Dragging a table with a thumb on a small screen moves the wrong one. Better to say so than to let it happen."],
        decisions: [
            { what: "No editor on the phone.", by: MATT },
            {
                what: "The exact minimum. Matt named roughly 14 inches. V1’s reference tablet is 10 inches at 1280 by 800, and these mockups are drawn at that size.",
                by: "Open, for Matt and Justin",
            },
        ],
    },

    /* ------------------------------------------------------------ host cases */
    {
        id: "host-fit",
        area: "host",
        title: "A party of five: which tables fit",
        source: SRC.design,
        status: STATUS.confirm,
        origin: <>A design proposal, built on Matt’s point that chairs can show a table’s capacity.</>,
        before: { caption: "Today the host reads every box and remembers which tables are big enough.", placeholder: "Read every box" },
        after: {
            id: `${G}-5-host-cases--party-of-five`,
            caption: "Set the party size and the free tables that seat it are outlined. The rest fade.",
        },
        why: ["It is the first question at the door, and the floor can answer it from seat counts and open orders."],
        decisions: [
            { what: "Uses seat counts and open orders only.", by: DESIGN },
            { what: "Whether a seat-a-party step belongs in V1 at all.", by: OPEN },
        ],
    },
    {
        id: "host-join",
        area: "host",
        title: "Two tables for one party",
        source: SRC.design,
        status: STATUS.confirm,
        origin: <>A design proposal. A party of ten does not fit any one table in the room.</>,
        before: {
            id: `${FLOOR}--merge-tables`,
            caption:
                "Merge Tables today: drag one order box onto another and SAVE merges the two boxes. There are no fixed tables to join.",
        },
        after: {
            id: `${G}-5-host-cases--joined`,
            caption: "Two tables carry one order and read as one, with a seam where they meet. Splitting puts both back.",
        },
        why: [
            "Nothing moves in Table Chart. The join lasts as long as the order.",
            "Merge Tables works on order boxes, not on places in a room. It stays as it is.",
        ],
        decisions: [{ what: "Whether one order can sit on two tables.", by: OPEN }],
    },
    {
        id: "host-out",
        area: "host",
        title: "A table out of service",
        source: SRC.design,
        status: STATUS.confirm,
        origin: <>V2 has it. A table held for an event, or with a broken leg, should stop looking free.</>,
        before: {
            caption: "Today a table with no order is not drawn, so there is nowhere to mark one as unusable.",
            placeholder: "Nowhere to mark it",
        },
        after: {
            id: `${G}-5-host-cases--out-of-service`,
            caption: "Grey hatch, the reason in the panel, and one button to put it back.",
        },
        why: ["Otherwise the host walks a party to it."],
        decisions: [{ what: "Needs one flag on the table, with an optional reason.", by: OPEN }],
    },
    {
        id: "host-rooms",
        area: "host",
        title: "How full each room is",
        source: SRC.design,
        status: STATUS.confirm,
        origin: <>A design proposal. A club with a dining room, a lounge and a bar picks a room before it picks a table.</>,
        before: {
            id: `${CHART}--room-picker`,
            caption: "Rooms today: a list of names.",
        },
        after: {
            id: `${G}-5-host-cases--rooms-at-a-glance`,
            caption: "A tab per room with its open tables. Rooms past the fifth go under More.",
        },
        why: ["The count is the reason to open a room. It comes from open orders, per room."],
        decisions: [
            {
                what: "Tabs above the floor instead of the room button’s list. The room button stays in the bottom row either way.",
                by: OPEN,
            },
        ],
    },
    {
        id: "host-waits",
        area: "host",
        title: "What waits for data: reservations, bussing and sections",
        source: SRC.matt,
        status: STATUS.data,
        origin: (
            <>
                Matt: V1 has no active reservations and no seating data. These three are drawn so the path is visible, and for no other
                reason.
            </>
        ),
        before: { caption: "None of the three exists in V1.", placeholder: "Not in V1" },
        after: {
            id: `${G}-5-host-cases--reservation-due-soon`,
            caption: "Parked. A table held for a booking at 1:00. The booking is invented.",
        },
        why: [
            <>Bussing needs someone to say a table is clean. {to("5-host-cases--needs-bussing", "A table that needs bussing")}</>,
            <>Sections need tables stored against a server. {to("5-host-cases--server-sections", "Server sections")}</>,
        ],
        decisions: [
            { what: "V1 has no active reservations and no seating data.", by: MATT },
            { what: "So all three are kept out of the Jan 22 set.", by: DESIGN },
        ],
    },

    /* ---------------------------------------------------------- server cases */
    {
        id: "server-mine",
        area: "server",
        title: "My tables, and everyone else’s",
        source: SRC.design,
        status: STATUS.confirm,
        origin: <>A design proposal, on top of Weston’s ask for the server on the table.</>,
        before: { caption: "Today every table looks the same, whoever opened it.", placeholder: "All tables alike" },
        after: {
            id: `${G}-6-server-cases--my-tables`,
            caption:
                "A switch above the floor. The other servers’ tables fade and stay tappable, and the panel lists mine, longest open first.",
        },
        why: [
            "A server with four tables in a room of nineteen needs to see four.",
            "Nothing is hidden, because servers cover for each other.",
        ],
        decisions: [
            { what: "The server on the table.", by: WESTON },
            { what: "Needs the order to say who opened it, and the sign-in to say who is looking.", by: OPEN },
        ],
    },
    {
        id: "server-long",
        area: "server",
        title: "A table that has been open a long time, or seated with nothing ordered",
        source: SRC.weston,
        status: STATUS.confirm,
        origin: <>Weston asked for a timer on a seated table, so a server notices when half an hour has gone by.</>,
        before: { caption: "Today nothing on the floor shows time.", placeholder: "No time on the floor" },
        after: {
            id: `${G}-6-server-cases--long-table`,
            caption: "The time on the table turns amber past 60 minutes and red past 90, on the floor and in the panel.",
        },
        why: [
            "The time is already on every seated table. The colour is what makes one stand out.",
            <>
                The same mark, in amber, for a table seated ten minutes with nothing on the order.{" "}
                {to("6-server-cases--nothing-ordered", "Nothing ordered")}
            </>,
        ],
        decisions: [
            { what: "Time on a seated table.", by: WESTON },
            { what: "10, 60 and 90 minutes are placeholders. The numbers are for Matt, or each course, to set.", by: DESIGN },
        ],
    },
    {
        id: "server-seats",
        area: "server",
        title: "A guest leaves early, or a fifth pulls up a chair",
        source: SRC.matt,
        status: STATUS.in,
        origin: (
            <>
                Matt’s point about seats: the taken ones are the seats active on the order. Both of these follow from it with nothing new
                stored.
            </>
        ),
        before: { caption: "Today the seat count is inside the order.", placeholder: "Inside the order" },
        after: {
            id: `${G}-6-server-cases--guest-leaves-early`,
            caption: "A seat that was closed is a hollow chair. The table still shows two of four.",
        },
        why: [
            <>
                A fifth guest on a four-top gets a fifth chair, in amber, and the table says 5/4.{" "}
                {to("5-host-cases--party-larger-than-table", "A party larger than the table")}
            </>,
        ],
        decisions: [
            { what: "Taken seats are the seats active on the order.", by: MATT },
            { what: "Hollow chair for a closed seat, amber chair for one past the table’s count.", by: DESIGN },
        ],
    },
    {
        id: "server-move",
        area: "server",
        title: "Moving a party, and handing tables to another server",
        source: SRC.design,
        status: STATUS.later,
        origin: <>Two flows V2 points toward. Drawn as the step after Jan 22.</>,
        before: { caption: "The Tables screen shows neither today.", placeholder: "Not on the floor today" },
        after: {
            id: `${G}-6-server-cases--move-a-party`,
            caption: "Pick Move, and the free tables that seat the party are outlined. The order goes with them.",
        },
        why: [
            <>
                Handing off is the same idea for a shift change: tick the tables, pick the server.{" "}
                {to("6-server-cases--hand-off", "Handing tables off")}
            </>,
        ],
        decisions: [{ what: "Not in the Jan 22 set.", by: DESIGN }],
    },
    {
        id: "server-checks",
        area: "server",
        title: "Separate checks, and items with no seat",
        source: SRC.design,
        status: STATUS.confirm,
        origin: <>Two things a server opens an order to find out. The panel can say both.</>,
        before: {
            id: `${FLOOR}--seated-order`,
            caption: "Today both are found by opening the order and reading it.",
        },
        after: {
            id: `${G}-6-server-cases--separate-checks`,
            caption: "The panel lists each check, the seats on it and whether it is paid.",
        },
        why: [
            <>
                Items rung in with no seat get one amber line, so they are fixed before the check is split.{" "}
                {to("6-server-cases--no-seat-assigned", "Items with no seat")}
            </>,
        ],
        decisions: [{ what: "Whether the floor can read an order’s checks without opening it.", by: OPEN }],
    },

    /* ----------------------------------------------------------- on the phone */
    {
        id: "phone-list",
        area: "phone",
        title: "On the phone, tables are a list",
        source: SRC.matt,
        status: STATUS.in,
        origin: (
            <>
                Matt: no table editor on a phone, and for the floor either a small zoomed view or a list. Justin shared a list layout as the
                reference the same day.
            </>
        ),
        before: {
            id: `${G}-7-phone-list-view--today`,
            frame: "handheld",
            caption: "Today the phone’s Tables screen is the menu. There is no table to pick.",
        },
        after: {
            id: `${G}-7-phone-list-view--my-tables`,
            frame: "handheld",
            caption: "Room tabs, then my tables, then everyone else’s. The colour on each row is the table’s status, as on the tablet.",
        },
        why: ["A floor plan on a phone is too small to tap.", "The same order facts as the tablet floor, one row per table."],
        decisions: [
            { what: "No table editor on a phone. The floor is a small zoomed view or a list.", by: MATT },
            { what: "A list view on the phone.", by: JUSTIN },
            { what: "My tables first, then everyone else’s.", by: DESIGN },
        ],
    },
    {
        id: "phone-sheet",
        area: "phone",
        title: "On the phone, the panel is a sheet",
        source: SRC.justin,
        status: STATUS.in,
        origin: (
            <>
                The phone’s version of the side panel: the same facts, from the bottom of the screen, before the order screen that exists
                today.
            </>
        ),
        before: {
            id: "prototypes-mobile-tables-floor-service--seated-order",
            frame: "handheld",
            caption: "The handheld’s order screen today. It stays as it is.",
        },
        after: {
            id: `${G}-7-phone-list-view--table-sheet-seated`,
            frame: "handheld",
            caption: "Tap a row: server, guests, time, items and total, then Open order or Pay.",
        },
        why: [
            "One pattern on both devices: look, then open.",
            <>The whole of it is on its own page. {to("on-the-phone--overview", "On the phone")}</>,
        ],
        decisions: [{ what: "The sheet comes before the existing order screen, as the panel does on the tablet.", by: JUSTIN }],
    },
];

export const count = (key: keyof typeof STATUS) => CHANGES.filter((c) => c.status === STATUS[key]).length;
