/**
 * Dec 22, tables for Birdie V1: every proposal as one row, for the Effort vs impact page and the
 * Summary's proposals table.
 *
 * What is established and what is a guess:
 *
 * - `need` follows what Matt said on the Dec 22 call. `have` is data an open order or a saved room
 *   already carries. `new` is anything that leans on reservation or seating data, which he said V1
 *   does not have. `confirm` is everything in between: one flag, or a field nobody talked about.
 * - `effort` is a DESIGN ESTIMATE of size, not a development estimate. Matt confirms or corrects it.
 * - `host`, `server`, `manager` and `demo` are the design's reading of who gains. Nobody scored them.
 */
import type { CSSProperties, ReactNode } from "react";

import { DOC, DocLink, DocTable, StatusPill, linkProps } from "../../docs-kit/docs-kit";
import type { StatusTone } from "../../docs-kit/docs-kit";
import { G } from "./changes";

export type Level = "H" | "M" | "L";
export type Effort = "S" | "M" | "L";
export type Need = "have" | "confirm" | "new";
export type When = "jan22" | "after" | "v2";

export interface Proposal {
    n: number;
    name: string;
    /** One line: what it is. */
    what: string;
    /** The story that draws it, without the review's prefix. */
    to: string;
    host: Level;
    server: Level;
    manager: Level;
    demo: Level;
    effort: Effort;
    need: Need;
    /** What the data is, in a few words. */
    data: string;
    /** What has to exist first. */
    after?: string;
    when: When;
}

export const NEED: Record<Need, { label: string; tone: StatusTone }> = {
    have: { label: "Have today", tone: "done" },
    confirm: { label: "Matt to confirm", tone: "open" },
    new: { label: "Needs new data", tone: "parked" },
};

export const WHEN: Record<When, { label: string; tone: StatusTone }> = {
    jan22: { label: "By Jan 22", tone: "done" },
    after: { label: "Right after", tone: "next" },
    v2: { label: "Waits for V2", tone: "parked" },
};

export const PROPOSALS: Proposal[] = [
    {
        n: 1,
        name: "The room, drawn",
        what: "Tables at their saved place, in their saved shape, with a chair per seat.",
        to: "1-tables-that-say-something--step-one",
        host: "H",
        server: "M",
        manager: "M",
        demo: "H",
        effort: "M",
        need: "have",
        data: "The room Table Chart saves: position, shape, seats.",
        when: "jan22",
    },
    {
        n: 2,
        name: "Information on the table",
        what: "Green when an order is open. Server, seats taken, minutes open, total.",
        to: "1-tables-that-say-something--step-two",
        host: "H",
        server: "H",
        manager: "M",
        demo: "H",
        effort: "M",
        need: "have",
        data: "The open order. Its server and opening time are the two fields to check.",
        after: "1",
        when: "jan22",
    },
    {
        n: 3,
        name: "The new colours",
        what: "V2’s status colours on V1’s chrome, two of them darkened for contrast.",
        to: "2-the-table-token--colours-and-contrast",
        host: "L",
        server: "L",
        manager: "L",
        demo: "H",
        effort: "S",
        need: "have",
        data: "None.",
        after: "1",
        when: "jan22",
    },
    {
        n: 4,
        name: "Legend with counts",
        what: "One strip above the floor: each state in the room, with how many.",
        to: "1-tables-that-say-something--busy-lunch",
        host: "M",
        server: "L",
        manager: "M",
        demo: "M",
        effort: "S",
        need: "have",
        data: "Counted from open orders.",
        after: "2",
        when: "after",
    },
    {
        n: 5,
        name: "Side panel before the order",
        what: "Tap a table: five facts, Open order and Pay. Then the order screen that exists today.",
        to: "3-side-panel-on-tap--tap-look-then-open",
        host: "M",
        server: "H",
        manager: "M",
        demo: "H",
        effort: "M",
        need: "have",
        data: "The open order.",
        after: "2",
        when: "jan22",
    },
    {
        n: 6,
        name: "Right now, with nothing selected",
        what: "The room’s totals, the tables open longest, the ones with nothing ordered.",
        to: "3-side-panel-on-tap--nothing-selected",
        host: "M",
        server: "L",
        manager: "H",
        demo: "M",
        effort: "S",
        need: "have",
        data: "Counted from open orders.",
        after: "5",
        when: "after",
    },
    {
        n: 7,
        name: "Room builder",
        what: "A palette of five shapes, the room, and a panel that edits the selected table.",
        to: "4-room-builder--table-selected",
        host: "M",
        server: "L",
        manager: "H",
        demo: "H",
        effort: "L",
        need: "have",
        data: "Table Chart’s room, plus a diamond shape and a rotation.",
        when: "jan22",
    },
    {
        n: 8,
        name: "Barriers, regions and labels",
        what: "A wall, a tinted area and a name, placed in the builder and drawn on the floor.",
        to: "4-room-builder--barrier-region-label",
        host: "M",
        server: "L",
        manager: "M",
        demo: "M",
        effort: "M",
        need: "confirm",
        data: "Room items stored with the room. Not order data.",
        after: "7",
        when: "after",
    },
    {
        n: 9,
        name: "Unsaved band, undo and redo",
        what: "The builder says how many changes are unsaved and can take one back.",
        to: "4-room-builder--unsaved",
        host: "L",
        server: "L",
        manager: "M",
        demo: "L",
        effort: "M",
        need: "have",
        data: "None.",
        after: "7",
        when: "after",
    },
    {
        n: 10,
        name: "Long-press menu",
        what: "Hold a table, or right-click it, for a short menu. Everything in it is also in the panel.",
        to: "4-room-builder--long-press",
        host: "L",
        server: "L",
        manager: "M",
        demo: "L",
        effort: "S",
        need: "have",
        data: "None.",
        after: "7",
        when: "jan22",
    },
    {
        n: 11,
        name: "Tray for orders with no table",
        what: "The [Detached Tables] pile becomes a row under the floor.",
        to: "5-host-cases--walk-ins-tray",
        host: "H",
        server: "M",
        manager: "M",
        demo: "M",
        effort: "S",
        need: "have",
        data: "Open orders with no table.",
        after: "1",
        when: "jan22",
    },
    {
        n: 12,
        name: "Which tables fit a party",
        what: "Set a party size and the free tables that seat it are outlined.",
        to: "5-host-cases--party-of-five",
        host: "H",
        server: "L",
        manager: "L",
        demo: "H",
        effort: "S",
        need: "have",
        data: "Seat counts and open orders.",
        after: "2",
        when: "after",
    },
    {
        n: 13,
        name: "Long table, and nothing ordered",
        what: "The time on a table turns amber, then red. Amber too when nothing is on the order.",
        to: "6-server-cases--long-table",
        host: "M",
        server: "H",
        manager: "H",
        demo: "M",
        effort: "S",
        need: "confirm",
        data: "When the order opened, and whether it has items. The thresholds are placeholders.",
        after: "2",
        when: "after",
    },
    {
        n: 14,
        name: "My tables",
        what: "A switch that fades every table but the signed-in server’s.",
        to: "6-server-cases--my-tables",
        host: "L",
        server: "H",
        manager: "L",
        demo: "M",
        effort: "S",
        need: "confirm",
        data: "The server on the order, and who is signed in.",
        after: "2",
        when: "after",
    },
    {
        n: 15,
        name: "Room tabs with counts",
        what: "A tab per room, each with its open tables.",
        to: "5-host-cases--rooms-at-a-glance",
        host: "H",
        server: "M",
        manager: "M",
        demo: "M",
        effort: "M",
        need: "have",
        data: "Open orders, per room.",
        after: "2",
        when: "after",
    },
    {
        n: 16,
        name: "Check requested",
        what: "An orange table, a notice in the panel, and a way to clear it.",
        to: "3-side-panel-on-tap--check-requested",
        host: "H",
        server: "H",
        manager: "M",
        demo: "M",
        effort: "M",
        need: "confirm",
        data: "One flag on the order.",
        after: "5",
        when: "after",
    },
    {
        n: 17,
        name: "Out of service",
        what: "A hatched table that cannot be seated, with a reason.",
        to: "5-host-cases--out-of-service",
        host: "H",
        server: "L",
        manager: "M",
        demo: "L",
        effort: "S",
        need: "confirm",
        data: "One flag on the table.",
        after: "5",
        when: "after",
    },
    {
        n: 18,
        name: "Two tables for one party",
        what: "Two tables carry one order and read as one. Splitting puts them back.",
        to: "5-host-cases--joined",
        host: "H",
        server: "M",
        manager: "L",
        demo: "M",
        effort: "L",
        need: "confirm",
        data: "One order on two tables.",
        after: "5",
        when: "after",
    },
    {
        n: 19,
        name: "Move a party, hand tables off",
        what: "Pick a free table and the order goes there. Or give a server’s tables to another.",
        to: "6-server-cases--move-a-party",
        host: "M",
        server: "H",
        manager: "M",
        demo: "M",
        effort: "M",
        need: "confirm",
        data: "The order’s table and its server. Changing either from the floor is the new part.",
        after: "5",
        when: "after",
    },
    {
        n: 20,
        name: "Checks and seatless items in the panel",
        what: "The panel lists an order’s checks, and flags items rung in with no seat.",
        to: "6-server-cases--separate-checks",
        host: "L",
        server: "H",
        manager: "L",
        demo: "L",
        effort: "M",
        need: "confirm",
        data: "The order’s checks and item seats, read without opening it.",
        after: "5",
        when: "after",
    },
    {
        n: 21,
        name: "Who frees up next",
        what: "A list of the tables most likely to turn: check down first, then longest open.",
        to: "5-host-cases--who-frees-up-next",
        host: "H",
        server: "L",
        manager: "M",
        demo: "L",
        effort: "S",
        need: "confirm",
        data: "Time open today. The check flag makes it better.",
        after: "16",
        when: "after",
    },
    {
        n: 22,
        name: "Reservations on the floor",
        what: "A reserved state, a booking due soon, and Seat a reservation here.",
        to: "5-host-cases--reservation-due-soon",
        host: "H",
        server: "L",
        manager: "H",
        demo: "H",
        effort: "L",
        need: "new",
        data: "Reservations. V1 has none.",
        when: "v2",
    },
    {
        n: 23,
        name: "Paid still sitting, and bussing",
        what: "A table that has paid but not left, and one that is empty but not clean.",
        to: "5-host-cases--needs-bussing",
        host: "H",
        server: "M",
        manager: "M",
        demo: "L",
        effort: "M",
        need: "new",
        data: "Seating data: who is at a table apart from its order.",
        when: "v2",
    },
    {
        n: 24,
        name: "Server sections",
        what: "Tinted areas per server, and who has the fewest guests right now.",
        to: "5-host-cases--server-sections",
        host: "H",
        server: "M",
        manager: "H",
        demo: "M",
        effort: "L",
        need: "new",
        data: "Tables stored against a server.",
        when: "v2",
    },
    {
        n: 25,
        name: "Phone list view",
        what: "On the handheld: a list of tables, a sheet on tap, then the order.",
        to: "7-phone-list-view--my-tables",
        host: "L",
        server: "H",
        manager: "M",
        demo: "H",
        effort: "M",
        need: "have",
        data: "The same open-order facts as the tablet floor.",
        after: "2",
        when: "jan22",
    },
];

/* ----------------------------------------------------------------- scoring */

const POINTS: Record<Level, number> = { H: 3, M: 2, L: 1 };

/** Impact across the four audiences, 4 to 12. */
export const impactOf = (p: Proposal) => POINTS[p.host] + POINTS[p.server] + POINTS[p.manager] + POINTS[p.demo];

/** High impact: nine or more of twelve. Smaller effort: an S. The 2×2 is drawn from these two. */
export const isHigh = (p: Proposal) => impactOf(p) >= 9;
export const isSmall = (p: Proposal) => p.effort === "S";

export const countWhen = (w: When) => PROPOSALS.filter((p) => p.when === w).length;

/* ------------------------------------------------------------------- parts */

const LEVEL_WORD: Record<Level, string> = { H: "High", M: "Medium", L: "Low" };
const EFFORT_WORD: Record<Effort, string> = { S: "Small", M: "Medium", L: "Large" };

/** An effort size. Always a design estimate; the table header says so. */
export const Size = ({ effort }: { effort: Effort }) => (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap" }}>
        <span
            style={{
                display: "inline-grid",
                placeItems: "center",
                width: 24,
                height: 24,
                borderRadius: 6,
                fontSize: 12,
                fontWeight: 700,
                background: effort === "L" ? DOC.ink : effort === "M" ? DOC.container : "#fff",
                color: effort === "L" ? "#fff" : DOC.ink,
                boxShadow: `inset 0 0 0 1px ${effort === "L" ? DOC.ink : DOC.line}`,
            }}
        >
            {effort}
        </span>
        <span style={{ fontSize: 13, color: DOC.body }}>{EFFORT_WORD[effort]}</span>
    </span>
);

export const NeedPill = ({ need }: { need: Need }) => <StatusPill tone={NEED[need].tone}>{NEED[need].label}</StatusPill>;
export const WhenPill = ({ when }: { when: When }) => <StatusPill tone={WHEN[when].tone}>{WHEN[when].label}</StatusPill>;

const nameCell = (p: Proposal) => (
    <>
        <DocLink to={`${G}-${p.to}`}>{p.name}</DocLink>
        <div style={{ fontSize: 13, lineHeight: "19px", color: DOC.body }}>{p.what}</div>
    </>
);

const AUDIENCES = [
    ["Host", "host"],
    ["Server", "server"],
    ["Manager", "manager"],
    ["The demo", "demo"],
] as const;

/** One audience's gain as three dots: three is high, two medium, one low. */
const Dots = ({ level }: { level: Level }) => (
    <span role="img" aria-label={LEVEL_WORD[level]} style={{ display: "inline-flex", gap: 3 }}>
        {[1, 2, 3].map((i) => (
            <span
                key={i}
                style={{
                    width: 9,
                    height: 9,
                    borderRadius: 999,
                    background: i <= POINTS[level] ? DOC.brand : "transparent",
                    boxShadow: i <= POINTS[level] ? undefined : `inset 0 0 0 1.5px ${DOC.line}`,
                }}
            />
        ))}
    </span>
);

/** Who gains from a proposal: host, server, manager and the demo, a row each. */
export const Gains = ({ p }: { p: Proposal }) => (
    <span
        style={{
            display: "grid",
            gridTemplateColumns: "auto auto",
            justifyContent: "start",
            columnGap: 10,
            rowGap: 2,
            alignItems: "center",
        }}
    >
        {AUDIENCES.map(([label, key]) => (
            <span key={key} style={{ display: "contents" }}>
                <span
                    style={{
                        fontSize: 13,
                        lineHeight: "19px",
                        color: p[key] === "H" ? DOC.ink : DOC.body,
                        fontWeight: p[key] === "H" ? 600 : 400,
                    }}
                >
                    {label}
                </span>
                <Dots level={p[key]} />
            </span>
        ))}
    </span>
);

/** One row per proposal: who gains, how big, what data, what first, when. */
export const ProposalTable = ({ rows = PROPOSALS }: { rows?: Proposal[] }) => (
    <DocTable
        columns={["#", "Proposal", "Who gains", "Effort (design estimate)", "Data it needs", "After", "Suggested"]}
        widths={["4%", "28%", "15%", "13%", "21%", "6%", "13%"]}
        rows={rows.map((p) => [
            p.n,
            nameCell(p),
            <Gains key="g" p={p} />,
            <Size key="e" effort={p.effort} />,
            <>
                <NeedPill need={p.need} />
                <div style={{ marginTop: 4, fontSize: 13, lineHeight: "19px" }}>{p.data}</div>
            </>,
            p.after ? `#${p.after}` : <span style={{ color: DOC.muted }}>None</span>,
            <WhenPill key="w" when={p.when} />,
        ])}
    />
);

/** The short version for the Summary: proposal, data, suggested order. */
export const ProposalSummary = ({ rows = PROPOSALS }: { rows?: Proposal[] }) => (
    <DocTable
        columns={["#", "Proposal", "Effort (design estimate)", "Data it needs", "Suggested"]}
        widths={["4%", "44%", "16%", "18%", "18%"]}
        rows={rows.map((p) => [
            p.n,
            nameCell(p),
            <Size key="e" effort={p.effort} />,
            <NeedPill key="n" need={p.need} />,
            <WhenPill key="w" when={p.when} />,
        ])}
    />
);

/* ----------------------------------------------------------------- the 2×2 */

const CHIP: Record<Need, CSSProperties> = {
    have: { background: DOC.mint, color: DOC.brandDeep },
    confirm: { background: DOC.amber, color: DOC.amberText },
    new: { background: DOC.container, color: DOC.body },
};

const Chip = ({ p }: { p: Proposal }) => (
    <a
        {...linkProps({ to: `${G}-${p.to}` })}
        style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            minHeight: 28,
            padding: "3px 10px 3px 4px",
            borderRadius: 999,
            fontSize: 13,
            lineHeight: "18px",
            fontWeight: 600,
            textDecoration: "none",
            ...CHIP[p.need],
        }}
    >
        <span
            style={{
                display: "inline-grid",
                placeItems: "center",
                minWidth: 22,
                height: 22,
                padding: "0 4px",
                borderRadius: 999,
                background: "#fff",
                color: DOC.ink,
                fontSize: 12,
                fontWeight: 700,
            }}
        >
            {p.n}
        </span>
        {p.name}
    </a>
);

const Quadrant = ({ title, note, rows, strong }: { title: ReactNode; note: ReactNode; rows: Proposal[]; strong?: boolean }) => (
    <div
        style={{
            minHeight: 190,
            padding: 16,
            background: strong ? DOC.mintSoft : "#fff",
            boxShadow: `inset 0 0 0 1px ${strong ? DOC.mintLine : DOC.line}`,
            borderRadius: 14,
        }}
    >
        <div style={{ fontSize: 15, lineHeight: "21px", fontWeight: 600, color: DOC.ink }}>{title}</div>
        <div style={{ fontSize: 13, lineHeight: "19px", color: DOC.muted, marginBottom: 10 }}>{note}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {rows.map((p) => (
                <Chip key={p.n} p={p} />
            ))}
        </div>
    </div>
);

const axis: CSSProperties = { fontSize: 12, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: DOC.muted };

/**
 * Impact against effort, as four boxes. A proposal's box is worked out from its row in the table
 * (impact nine or more of twelve is high; an S is the smaller effort), so the two cannot disagree.
 */
export const Matrix = ({ rows = PROPOSALS }: { rows?: Proposal[] }) => {
    const pick = (high: boolean, small: boolean) => rows.filter((p) => isHigh(p) === high && isSmall(p) === small);
    return (
        <figure style={{ margin: 0 }}>
            <div style={{ display: "grid", gridTemplateColumns: "28px minmax(0, 1fr) minmax(0, 1fr)", gap: 10, alignItems: "stretch" }}>
                <span />
                <div style={{ ...axis, textAlign: "center" }}>Smaller effort</div>
                <div style={{ ...axis, textAlign: "center" }}>Larger effort</div>

                <div style={{ ...axis, writingMode: "vertical-rl", transform: "rotate(180deg)", textAlign: "center" }}>Higher impact</div>
                <Quadrant strong title="Do first" note="Wide gain for a small change." rows={pick(true, true)} />
                <Quadrant title="Plan and sequence" note="The body of the work. Order matters more than size." rows={pick(true, false)} />

                <div style={{ ...axis, writingMode: "vertical-rl", transform: "rotate(180deg)", textAlign: "center" }}>Lower impact</div>
                <Quadrant title="Fill in" note="Small, and each helps one person a lot. Add as each gets a yes." rows={pick(false, true)} />
                <Quadrant title="Wait" note="More work than it returns for now." rows={pick(false, false)} />
            </div>
            <figcaption
                style={{ marginTop: 12, display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", fontSize: 13, color: DOC.body }}
            >
                <span>Colour is the data it needs:</span>
                <NeedPill need="have" />
                <NeedPill need="confirm" />
                <NeedPill need="new" />
            </figcaption>
        </figure>
    );
};

/* ------------------------------------------------------- the suggested order */

const ORDER: { when: When; title: string; note: string }[] = [
    { when: "jan22", title: "By Jan 22", note: "Reads only what an open order or a saved room already carries." },
    { when: "after", title: "Right after", note: "Small flows, and anything that needs one flag or one yes." },
    { when: "v2", title: "Waits for V2", note: "Needs reservation or seating data that V1 does not hold." },
];

/** The suggested order as three columns: what fits by Jan 22, what comes right after, what waits. */
export const OrderColumns = ({ rows = PROPOSALS }: { rows?: Proposal[] }) => (
    <div className="bd-grid bd-grid--3">
        {ORDER.map((o) => (
            <div
                key={o.when}
                style={{
                    padding: 18,
                    borderRadius: 16,
                    background: o.when === "jan22" ? DOC.mintSoft : "#fff",
                    boxShadow: `inset 0 0 0 1px ${o.when === "jan22" ? DOC.mintLine : DOC.line}`,
                }}
            >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                    <span style={{ fontSize: 17, lineHeight: "24px", fontWeight: 600, color: DOC.ink }}>{o.title}</span>
                    <WhenPill when={o.when} />
                </div>
                <div style={{ marginTop: 2, fontSize: 13, lineHeight: "19px", color: DOC.muted }}>{o.note}</div>
                <ul style={{ listStyle: "none", margin: "12px 0 0", padding: 0, display: "grid", gap: 8 }}>
                    {rows
                        .filter((p) => p.when === o.when)
                        .map((p) => (
                            <li key={p.n} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, lineHeight: "20px" }}>
                                <span style={{ width: 22, flexShrink: 0, textAlign: "right", color: DOC.muted, fontWeight: 600 }}>
                                    {p.n}
                                </span>
                                <span style={{ flex: 1, minWidth: 0 }}>
                                    <DocLink to={`${G}-${p.to}`}>{p.name}</DocLink>
                                </span>
                                <Size effort={p.effort} />
                            </li>
                        ))}
                </ul>
            </div>
        ))}
    </div>
);
