/**
 * Before and after, change by change: the screen before, the screen after, where the change came
 * from, why, and the decisions taken on the way. Ported from tf-birdie-ds-v2's
 * `src/showcase/reviews/dec-18/ChangeCards.tsx`; here the changes come in as a prop, because each
 * dated review keeps its own list (`changes.tsx` beside its Summary).
 */
import type { ReactNode } from "react";

import { DOC, DocLink, ScreenThumb, StatusPill, linkProps, screen } from "../docs-kit/docs-kit";
import type { FrameKind, StatusTone } from "../docs-kit/docs-kit";

export interface ChangeShot {
    /** A story id: the thumbnail is its capture, and "Open it" goes to the story. */
    id?: string;
    caption: ReactNode;
    frame?: FrameKind;
    /** Without an `id`: the words in the empty frame ("No screen kept"). */
    placeholder?: ReactNode;
}

export interface Decision {
    /** What was decided. */
    what: ReactNode;
    /** Who decided, or where the answer came from ("Weston, Nov 12"). */
    by: ReactNode;
}

export interface Change {
    id: string;
    title: ReactNode;
    /** Where it came from, as a short label ("Nov 12 call", "Back from the build"). */
    source: ReactNode;
    status: { tone: StatusTone; label: ReactNode };
    /** Where the change came from, in a sentence or two. */
    origin: ReactNode;
    /** Absent: there was nothing before. */
    before?: ChangeShot;
    after: ChangeShot;
    why: ReactNode[];
    decisions: Decision[];
    /** Groups cards under an area heading, when `areas` is passed. */
    area?: string;
}

export interface ChangeArea {
    id: string;
    title: ReactNode;
    intro?: ReactNode;
}

const label = { fontSize: 12, fontWeight: 700, letterSpacing: ".06em", color: DOC.muted, textTransform: "uppercase" } as const;

/** Every change as a card. With `areas`, cards are grouped under each area's heading, in that order. */
export function ChangeCards({ changes, areas }: { changes: Change[]; areas?: ChangeArea[] }) {
    let n = 0;
    const card = (c: Change) => <Card key={c.id} change={c} n={++n} />;
    if (!areas) return <div style={{ display: "grid", gap: 24 }}>{changes.map(card)}</div>;
    return (
        <div style={{ display: "grid", gap: 36 }}>
            {areas.map((a) => (
                <div key={a.id} data-area={a.id} style={{ display: "grid", gap: 20 }}>
                    <header>
                        <h3 id={`area-${a.id}`} style={{ margin: 0, fontSize: 20, lineHeight: "26px", fontWeight: 600, color: DOC.ink }}>
                            {a.title}
                        </h3>
                        {a.intro && <p style={{ margin: "4px 0 0", fontSize: 14, color: DOC.muted }}>{a.intro}</p>}
                    </header>
                    {changes.filter((c) => c.area === a.id).map(card)}
                </div>
            ))}
        </div>
    );
}

function Card({ change: c, n }: { change: Change; n: number }) {
    return (
        <section
            id={c.id}
            data-change={c.id}
            style={{ borderRadius: 18, padding: 20, background: "#fff", boxShadow: `inset 0 0 0 1px ${DOC.line}` }}
        >
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
                <span style={label}>Change {n}</span>
                <span
                    style={{
                        fontSize: 12,
                        fontWeight: 600,
                        padding: "2px 10px",
                        borderRadius: 999,
                        background: DOC.surface,
                        color: DOC.ink,
                        boxShadow: `inset 0 0 0 1px ${DOC.line}`,
                    }}
                >
                    {c.source}
                </span>
                <StatusPill tone={c.status.tone}>{c.status.label}</StatusPill>
            </div>
            <h4 style={{ margin: "8px 0 14px", fontSize: 18, lineHeight: "25px", fontWeight: 600, color: DOC.ink }}>{c.title}</h4>

            <div className="bd-grid bd-grid--2">
                <Panel title="Before" shot={c.before} />
                <Panel title="After" shot={c.after} accent />
            </div>

            <div className="bd-grid bd-grid--2" style={{ marginTop: 18, gap: 20 }}>
                <div>
                    <div style={label}>Where it came from</div>
                    <div style={{ margin: "6px 0 0", fontSize: 14, lineHeight: "21px", color: DOC.body }}>{c.origin}</div>
                    {c.why.length > 0 && (
                        <>
                            <div style={{ ...label, marginTop: 14 }}>Why</div>
                            <ul style={{ margin: "6px 0 0", paddingLeft: 18, fontSize: 14, lineHeight: "21px", color: DOC.body }}>
                                {c.why.map((w, i) => (
                                    <li key={i} style={{ marginBottom: 4 }}>
                                        {w}
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </div>
                <div>
                    <div style={label}>Decisions</div>
                    <ul style={{ listStyle: "none", padding: 0, margin: "6px 0 0", display: "grid", gap: 8 }}>
                        {c.decisions.map((d, i) => (
                            <li
                                key={i}
                                data-decision
                                style={{
                                    fontSize: 14,
                                    lineHeight: "21px",
                                    color: DOC.body,
                                    borderLeft: `3px solid ${DOC.line}`,
                                    paddingLeft: 10,
                                }}
                            >
                                {d.what}
                                <div style={{ fontSize: 12.5, color: DOC.muted, fontWeight: 600 }}>{d.by}</div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

function Panel({ title, shot, accent }: { title: string; shot?: ChangeShot; accent?: boolean }) {
    return (
        <figure style={{ margin: 0, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: accent ? DOC.brandText : DOC.muted, marginBottom: 6 }}>{title}</div>
            {shot?.id ? (
                <a {...linkProps({ to: shot.id })} className="bd-card-link" aria-label={`${title}: open the story`}>
                    <ScreenThumb src={screen(shot.id)} frame={shot.frame} />
                </a>
            ) : (
                <div
                    style={{
                        height: 160,
                        display: "grid",
                        placeItems: "center",
                        borderRadius: 14,
                        border: `1.5px dashed ${DOC.line}`,
                        color: DOC.muted,
                        fontSize: 14,
                        fontWeight: 600,
                        background: DOC.zebra,
                    }}
                >
                    {shot?.placeholder ?? (accent ? "Not drawn" : "Nothing before")}
                </div>
            )}
            {shot && (
                <figcaption style={{ marginTop: 8, fontSize: 13, lineHeight: "19px", color: DOC.body }}>
                    {shot.caption}
                    {shot.id && (
                        <>
                            {" "}
                            <DocLink to={shot.id}>Open it</DocLink>
                        </>
                    )}
                </figcaption>
            )}
        </figure>
    );
}
