/**
 * Instructions from development for tables in Birdie V1, from the Dec 22, 2026 call.
 *
 * Matt speaks for development and engineering. Each instruction is our summary of something he
 * said, written as the rule the design has to follow, and each keeps the lines it comes from
 * underneath. Those lines are copied from the call's transcript and are not tidied: the
 * recorder's capitals, repeats and stray words are left in. Matt and Weston were on the same audio
 * channel, so the recorder's speaker labels flip between them in places; a line is here only where
 * the context makes it Matt's, and `unsure` marks the ones that could be either.
 */
import type { ReactNode } from "react";

import { DOC, DocLink, StatusPill } from "../../docs-kit/docs-kit";
import type { StatusTone } from "../../docs-kit/docs-kit";

export interface Line {
    /** Clock time, Eastern. */
    at: string;
    /** Verbatim. */
    text: string;
    /** Ours, not Matt's: what was on screen, or a word the recorder got wrong. */
    note?: ReactNode;
    unsure?: boolean;
}

/** How firmly it was said: a line not to cross, a way to build it, or something offered as possible. */
export type Kind = "limit" | "direction" | "can";

export const KIND: Record<Kind, { label: string; plural: string; tone: StatusTone; means: string }> = {
    limit: { label: "Limit", plural: "Limits", tone: "dropped", means: "Do not design past this." },
    direction: { label: "Direction", plural: "Directions", tone: "now", means: "Build it this way." },
    can: { label: "Can be built now", plural: "Can be built now", tone: "done", means: "Offered by development with what V1 already has." },
};

export interface Instruction {
    kind: Kind;
    /** The instruction, as an order. Ours. */
    title: string;
    /** What it means for the design. Ours. */
    means: ReactNode;
    /** How this review follows it, and the screen that shows it. */
    follow: ReactNode;
    to?: string;
    lines: Line[];
}

const G = "reviews-dec-22-tables-for-birdie-v1";

const LINES = {
    scope: [
        {
            at: "1:41 PM",
            text: "Yeah, I mean, there's certainly parts of this that can come with it. It's just— There's elements of this that we wouldn't want to bring into it because we just don't have the data or infrastructure for— I was mainly focusing on like the table designer but at the end of the day, like the tables still just go to a table. We don't have much of the infrastructure for the information on the screen right now.",
            note: "Asked for his view of the new tables design, with it on screen.",
        },
        {
            at: "1:42 PM",
            text: "Well, I mean, We can, we can throw some information about the order on the screen, you know. We just don't have— We just don't have a lot of the data for like the seated and reserved. Like we don't have active reservations and like seating data. Right now.",
        },
    ],
    incremental: [
        {
            at: "1:42 PM",
            text: "I'm thinking of a more incremental approach as in we build the table designer and we build the tables view, and right now that just supplants You click on a table and we go to the table. We could have some preview interview, like we could have some preview and info on the side. Rather than making it touch the table and then go to that table. We could certainly do that. There's just a lot of information missing in our current infrastructure to like build these designs as they are.",
        },
        {
            at: "1:48 PM",
            text: "Yeah. Well, the right panel, It's probably better than the floating overlay.",
            note: "Looking at the panel on the right of the floor, after the floating one.",
        },
        {
            at: "1:48 PM",
            text: "Yeah. And I mean, we do want this to work on tablet and desktop, and I feel like the right bar works on either fine.",
        },
    ],
    seats: [
        {
            at: "1:43 PM",
            text: "We can throw the seats on as a general utility to show the capacity of the table, and then we could also show How many seats are occupied? Based on like how many seats are actively on that order, you know. We can do those 2 things based, based on what we've got now.",
        },
    ],
    shapes: [
        {
            at: "1:44 PM",
            text: "Well, there's not really any assets to dress up. These are procedurally generated. Like, we've got a few shapes to work with and the sizes. So there's not really— there's no assets to be drawn. For this.",
        },
    ],
    colors: [
        {
            at: "1:48 PM",
            text: "I mean, Weston, do you care? What color do we want to kind of work in the new colors? Because, I mean, Cody's already Built the 2 new things he's done in the new colors. So it's already kind of getting mixed up.",
        },
        {
            at: "1:49 PM",
            text: "Yeah. I, I get you. Yeah. So let's, let's all aim for looking more like this. And then Could you show the Oh, perfect.",
            note: "The new design was on screen.",
        },
        {
            at: "1:49 PM",
            text: "Will that have the View of the— let's see. Like the tables page. Tables in use. Yeah. Okay, cool. Yeah, I see that there.",
            note: "The recorder split this line between two speakers; the middle words may be Weston's.",
            unsure: true,
        },
    ],
    limits: [
        {
            at: "1:50 PM",
            text: "I think the Limitations is we'll probably, for all of our sanity, draw a minimum size for table editor and table display to be supported. And on the mobile ones, we'll just not allow table editor on a mobile phone factor, and then we'll probably Have some kind of either small zoomed in or we'll just drop it for the list view like we do on Clover. And that's one of our, you know, we won't try and target something smaller than like a 14-inch tablet.",
        },
    ],
    input: [
        { at: "1:51 PM", text: "You don't rely on, like, right-click or anything, do you?" },
        {
            at: "1:51 PM",
            text: "Yeah, I'd say— Yeah, that, that's kind of what we've done on some of the ported stuff is that, uh, Right-click is equivalent to a long press. And I don't, I don't really want to get too fancy with it and want— I want to stop it at roughly like right press, right press. Right-click and long press are the same thing. And then long press still, you can still left-click and hold it. But for simplicity's sake, on all of the stuff that's roughly equivalent in the new Birdie is anywhere you would long press, you can right-click.",
        },
        {
            at: "1:52 PM",
            text: "Um, Just trying to think. This. There's not a lot of constraints. That. We are stuck aside from we want to make this work with the thumb as well as we want it to work with a mouse pointer.",
        },
    ],
    handoff: [
        { at: "1:45 PM", text: "Well, which of the prototypes do you have up?" },
        {
            at: "1:46 PM",
            text: "Yeah. Yeah. I mean, I'd just say throw me— Yeah.",
            note: "Asked whether the V1 table chart is within scope.",
        },
        {
            at: "1:46 PM",
            text: "Yeah. I mean, just send me this, and then I'll run with it, and I'll keep you guys updated with How it goes, and then you guys can play with it in the new Burpee.",
            note: "The recorder wrote Burpee for Birdie.",
        },
        {
            at: "1:47 PM",
            text: "No, I'm fine at this point. If you could click on one of those tables, I'll just take a screenshot of what's there.",
            note: "Offered written documentation.",
        },
        { at: "1:47 PM", text: "Yeah, I know. Just send me, send me the link and" },
        { at: "1:47 PM", text: "And then Could you flash back to your new design language? One." },
        { at: "1:52 PM", text: "I mean, I have what I need to run with it now." },
    ],
    date: [
        {
            at: "1:53 PM",
            text: "What's the date of when we want to have this in Austin's hand? I mean, before the PGA, well,",
            note: "The name is as the recorder wrote it.",
        },
        {
            at: "1:54 PM",
            text: "Okay, so let's aim for our deadline for this to be the 22nd because that's the Friday and then the 25th is the Monday.",
            note: "The recorder split this exchange between Matt and Weston; it is not clear which of them set the date.",
            unsure: true,
        },
        { at: "1:54 PM", text: "Okay, yeah, that works.", unsure: true },
    ],
} satisfies Record<string, Line[]>;

export const INSTRUCTIONS: Instruction[] = [
    {
        kind: "direction",
        title: "Build it in steps: the table designer first, then the tables view.",
        means: "This is not the new Birdie's tables screen moved into V1 in one go. The designer comes first, then a tables view that draws what the designer saved. Anything more is added on top of those two.",
        follow: "The floor is drawn as Step 1 and Step 2, so each can ship without the other.",
        to: `${G}-1-tables-that-say-something--step-one`,
        lines: [LINES.incremental[0], LINES.scope[0]],
    },
    {
        kind: "limit",
        title: "Do not design around reservations or seating. V1 does not hold that data.",
        means: "On Jan 22 there is no reserved table, no seating a reservation at a table and no list of who is arriving. A table has an open order or it does not.",
        follow: "Every screen is marked Jan 22 or Where it ends. The Jan 22 ones use two states only: free, and open order.",
        to: `${G}-v2-and-v1-scope--overview`,
        lines: [LINES.scope[1], LINES.scope[0]],
    },
    {
        kind: "can",
        title: "Put information about the order on the screen.",
        means: "Whatever the open order already carries can be shown: who holds it, how many seats are active, how long it has been open, what is on it and the total.",
        follow: "Those facts are on the table itself and again in the side panel.",
        to: `${G}-1-tables-that-say-something--step-two`,
        lines: [LINES.scope[1]],
    },
    {
        kind: "can",
        title: "Draw the seats as the table's capacity, and show how many are taken.",
        means: "Chairs around a table say how many it holds. The ones in use come from the seats active on the order.",
        follow: "Every table has its chairs; taken ones are filled in.",
        to: `${G}-1-tables-that-say-something--step-two`,
        lines: LINES.seats,
    },
    {
        kind: "can",
        title: "Let a tap open a preview on the side before going to the table.",
        means: "Today a tap goes straight to the order screen. Development is willing to stop at a preview with information beside the floor first. It was offered as possible, not asked for.",
        follow: "Tap a table, read the panel, then Open order goes on to the screen that exists today.",
        to: `${G}-3-side-panel-on-tap--tap-look-then-open`,
        lines: [LINES.incremental[0]],
    },
    {
        kind: "direction",
        title: "Make it a panel on the right, not a floating overlay. It has to work on tablet and desktop.",
        means: "One fixed panel beside the floor. Nothing that floats over the tables it describes.",
        follow: "The floor and the builder use the same right-hand panel.",
        to: `${G}-3-side-panel-on-tap--seated`,
        lines: [LINES.incremental[1], LINES.incremental[2]],
    },
    {
        kind: "direction",
        title: "Work in the new colors.",
        means: "Other new work in V1 has already been built in them, so tables follow rather than add a third look.",
        follow: "The status colors are the new design's, checked for contrast at the sizes used here.",
        to: `${G}-2-the-table-token--colours-and-contrast`,
        lines: [LINES.colors[1], LINES.colors[0]],
    },
    {
        kind: "limit",
        title: "No artwork. A table is drawn from a shape and a size.",
        means: "The app draws every table itself from a few shapes. Nothing is illustrated, so nothing in the design may depend on a picture of a table.",
        follow: "Five shapes, each drawn from its width, height and seat count.",
        to: `${G}-2-the-table-token--shapes-and-sizes`,
        lines: LINES.shapes,
    },
    {
        kind: "limit",
        title: "There is a smallest supported screen: nothing under about a 14-inch tablet for the editor or the floor.",
        means: "The editor and the floor are designed for the tablet and up. Below the supported size they are not offered.",
        follow: "The builder says so on a screen that is too small, instead of shrinking.",
        to: `${G}-4-room-builder--too-small`,
        lines: LINES.limits,
    },
    {
        kind: "limit",
        title: "No table editor on a phone. On a phone the floor is a small zoomed view or a list.",
        means: "The phone never edits a room and never shows the full floor plan.",
        follow: "The phone gets a list: my tables, other tables, and a picker for the free ones.",
        to: `${G}-7-phone-list-view--my-tables`,
        lines: LINES.limits,
    },
    {
        kind: "direction",
        title: "A long press and a right-click are the same thing. Stop there.",
        means: "Anywhere a long press does something, a right-click does the same. No gesture more elaborate than that, and nothing that only a right-click can reach.",
        follow: "Used once, in the builder, where both open the same menu.",
        to: `${G}-4-room-builder--long-press`,
        lines: [LINES.input[1], LINES.input[0]],
    },
    {
        kind: "direction",
        title: "It has to work with a thumb and with a mouse pointer.",
        means: "The only other constraint he named. Targets are sized for a finger, and nothing depends on hover.",
        follow: "Every target is 48dp or more, checked table by table.",
        to: `${G}-2-the-table-token--touch-targets`,
        lines: [LINES.input[2]],
    },
    {
        kind: "direction",
        title: "Send a link, not a written spec.",
        means: "He builds from what he can click and screenshot, and reports back as he goes. Long documentation was offered and turned down.",
        follow: "The hand-off is one page of links, each to a screen.",
        to: `${G}-checklist-for-matt--overview`,
        lines: [LINES.handoff[2], LINES.handoff[3], LINES.handoff[4], LINES.handoff[6]],
    },
    {
        kind: "direction",
        title: "Aim for Friday, Jan 22, 2027.",
        means: "The 25th is the Monday after. The recorder mixes Matt and Weston on these lines, so it is not certain which of them set the date.",
        follow: "Screens marked Jan 22 are the ones meant for that date.",
        lines: LINES.date,
    },
];

/** Lines of Matt's that carry no instruction, kept so the record is whole. */
export const OTHER_LINES: Line[] = [LINES.handoff[0], LINES.handoff[1], LINES.handoff[5], LINES.colors[2]];

export const countKind = (k: Kind) => INSTRUCTIONS.filter((i) => i.kind === k).length;

const Words = ({ lines }: { lines: Line[] }) => (
    <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
        {lines.map((l, i) => (
            <div
                key={i}
                data-line
                style={{
                    display: "grid",
                    gridTemplateColumns: "72px 1fr",
                    gap: 12,
                    padding: "10px 14px",
                    borderRadius: 10,
                    background: DOC.surface,
                    borderLeft: `3px solid ${l.unsure ? DOC.amberText : DOC.brandText}`,
                }}
            >
                <div style={{ fontSize: 12.5, fontWeight: 700, color: DOC.muted, paddingTop: 2 }}>
                    {l.at}
                    {l.unsure && <div style={{ color: DOC.amberText, marginTop: 2 }}>Speaker unsure</div>}
                </div>
                <div>
                    <div style={{ fontSize: 14, lineHeight: "22px", color: DOC.ink }}>{l.text}</div>
                    {l.note && <div style={{ marginTop: 4, fontSize: 12.5, lineHeight: "18px", color: DOC.muted }}>{l.note}</div>}
                </div>
            </div>
        ))}
    </div>
);

const summary = { cursor: "pointer", fontSize: 13, fontWeight: 700, color: DOC.brandText, minHeight: 24 } as const;

/** The three kinds side by side, each listing its instructions by number: the page at a glance. */
export function AtAGlance() {
    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
            {(Object.keys(KIND) as Kind[]).map((k) => (
                <div
                    key={k}
                    data-kind={k}
                    style={{ padding: 16, borderRadius: 14, background: "#fff", boxShadow: `inset 0 0 0 1px ${DOC.line}` }}
                >
                    <StatusPill tone={KIND[k].tone}>{KIND[k].plural}</StatusPill>
                    <div style={{ margin: "8px 0 10px", fontSize: 13, lineHeight: "19px", color: DOC.muted }}>{KIND[k].means}</div>
                    <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 }}>
                        {INSTRUCTIONS.map((ins, i) =>
                            ins.kind === k ? (
                                <li
                                    key={i}
                                    style={{
                                        display: "grid",
                                        gridTemplateColumns: "22px 1fr",
                                        gap: 6,
                                        fontSize: 14,
                                        lineHeight: "20px",
                                        color: DOC.ink,
                                    }}
                                >
                                    <a
                                        href={`#instruction-${i + 1}`}
                                        style={{ fontWeight: 700, color: DOC.brandText, textDecoration: "none" }}
                                    >
                                        {i + 1}
                                    </a>
                                    <span>{ins.title}</span>
                                </li>
                            ) : null,
                        )}
                    </ol>
                </div>
            ))}
        </div>
    );
}

/** Every instruction as a card: the order, what it means, how the review follows it, and Matt's words under it. */
export function Instructions() {
    return (
        <div style={{ display: "grid", gap: 14 }}>
            {INSTRUCTIONS.map((ins, i) => (
                <section
                    key={i}
                    id={`instruction-${i + 1}`}
                    data-instruction={i + 1}
                    style={{
                        display: "grid",
                        gridTemplateColumns: "44px 1fr",
                        gap: 14,
                        padding: 18,
                        borderRadius: 16,
                        background: "#fff",
                        boxShadow: `inset 0 0 0 1px ${DOC.line}`,
                    }}
                >
                    <div style={{ fontSize: 28, lineHeight: "32px", fontWeight: 700, color: DOC.brandText }}>{i + 1}</div>
                    <div>
                        <StatusPill tone={KIND[ins.kind].tone}>{KIND[ins.kind].label}</StatusPill>
                        <h3 style={{ margin: "8px 0 6px", fontSize: 18, lineHeight: "25px", color: DOC.ink }}>{ins.title}</h3>
                        <p style={{ margin: 0, fontSize: 14.5, lineHeight: "22px", color: DOC.body }}>{ins.means}</p>
                        <p style={{ margin: "8px 0 10px", fontSize: 14, lineHeight: "21px", color: DOC.body }}>
                            <b style={{ color: DOC.ink }}>In this review: </b>
                            {ins.follow}
                            {ins.to && (
                                <>
                                    {" "}
                                    <DocLink to={ins.to}>See it</DocLink>
                                </>
                            )}
                        </p>
                        <details>
                            <summary style={summary}>
                                Matt&rsquo;s words ({ins.lines.length} {ins.lines.length === 1 ? "line" : "lines"})
                            </summary>
                            <Words lines={ins.lines} />
                        </details>
                    </div>
                </section>
            ))}
        </div>
    );
}

/** The lines that carry no instruction. */
export function OtherLines() {
    return (
        <details>
            <summary style={summary}>The rest of what he said ({OTHER_LINES.length} lines)</summary>
            <Words lines={OTHER_LINES} />
        </details>
    );
}
