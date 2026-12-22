import type { CSSProperties, ReactNode } from "react";

import { Controls, Primary, Source, Stories, useOf } from "@storybook/addon-docs/blocks";

import {
    Banner,
    Bullets,
    Callout,
    Code,
    DOC,
    DocLink,
    DocPage,
    DocTable,
    Grid,
    Pill,
    ScreenCard,
    Section,
    StatusPill,
    art as artUrl,
    mobilePrototype,
    screen,
    tabletPrototype,
} from "../../docs-kit/docs-kit";
import { MUI_USAGE } from "./ds-usage-data";
import type { DsDoc, DsStatus } from "./types";

/**
 * The page every Design System entry renders: a style or a component, presented the way a senior
 * product designer would walk the team through it in one sitting. Ported from tf-birdie-ds-v2's
 * `DsDocsPage`, so both Storybooks read the same way.
 *
 * Order is fixed, top to bottom, from "what and why" to "how to build it":
 *
 *  1. **Banner** — name, one-paragraph summary, status, where it's used (computed), MUI names.
 *  2. **At a glance** — use it for / not for / what Birdie builds on it.
 *  3. **In Birdie** — screenshots with what to notice, and links into the prototype.
 *  4. **Live** (components) or **Reference** (styles) — the primary story at full size.
 *  5. **Anatomy · Variants · States · Size** — the parts and the choices.
 *  6. **Behavior · Content · Do and don't · Accessibility** — the rules.
 *  7. **Decisions** — what was chosen and why, with the source.
 *  8. **For engineers** — import, theme override, tokens, snippet, files using it.
 *  9. **All examples** — every other story on the page.
 * 10. **Related**.
 *
 * Content comes from `content/<meta id>.tsx` (see `types.ts`). A page without content still renders
 * its stories, under a note that says the write-up is missing — never a blank page.
 */

const CONTENT = import.meta.glob<DsDoc>("./content/*.tsx", { eager: true, import: "default" });
const byId: Record<string, DsDoc> = Object.fromEntries(
    Object.entries(CONTENT).map(([file, doc]) => [
        file
            .split("/")
            .pop()!
            .replace(/\.tsx$/, ""),
        doc,
    ]),
);

/** The content for a page, by its meta id — exported for the Design System overview's index. */
export const dsDocFor = (id: string): DsDoc | undefined => byId[id];

export const STATUS: Record<DsStatus, { label: string; tone: "done" | "now" | "next" | "parked"; meaning: string }> = {
    core: { label: "Core", tone: "now", meaning: "Used by the tablet and the handheld screens — the default choice." },
    "in-use": { label: "In use", tone: "done", meaning: "Used by some screens: one surface, or the concept work in Reviews." },
    available: { label: "Available", tone: "next", meaning: "Themed and documented, not used by a Birdie screen yet. Fine to adopt." },
    avoid: { label: "Avoid", tone: "parked", meaning: "Documented so nobody reaches for it: Birdie does this another way." },
};

export interface Usage {
    tablet: string[];
    handheld: string[];
    concepts: string[];
}

/** Distinct files using any of `names`, per surface, from the generated scan. */
export function usageOf(names: string[] = []): Usage {
    const out = { tablet: new Set<string>(), handheld: new Set<string>(), concepts: new Set<string>() };
    for (const n of names) {
        MUI_USAGE[n]?.tablet.forEach((f) => out.tablet.add(f));
        MUI_USAGE[n]?.handheld.forEach((f) => out.handheld.add(f));
        MUI_USAGE[n]?.concepts.forEach((f) => out.concepts.add(f));
    }
    return { tablet: [...out.tablet].sort(), handheld: [...out.handheld].sort(), concepts: [...out.concepts].sort() };
}

export function statusOf(doc: DsDoc | undefined): DsStatus {
    if (doc?.status) return doc.status;
    const u = usageOf(doc?.mui);
    if (u.tablet.length && u.handheld.length) return "core";
    if (u.tablet.length || u.handheld.length || u.concepts.length) return "in-use";
    return "available";
}

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

const h3: CSSProperties = { margin: "24px 0 10px", fontSize: 16, fontWeight: 600, color: DOC.ink };

/** Two columns: green "Do", red "Don't". */
function DoDont({ dos = [], donts = [] }: { dos?: ReactNode[]; donts?: ReactNode[] }) {
    const col = (title: string, items: ReactNode[], ok: boolean) => (
        <div style={{ borderRadius: 18, background: "#fff", boxShadow: `inset 0 0 0 1px ${DOC.line}`, overflow: "hidden" }}>
            <div style={{ height: 6, background: ok ? DOC.brand : DOC.roseText }} />
            <div style={{ padding: "16px 20px 20px" }}>
                <div
                    style={{
                        fontSize: 13,
                        fontWeight: 800,
                        letterSpacing: 1.2,
                        textTransform: "uppercase",
                        color: ok ? DOC.brandDeep : DOC.roseText,
                        marginBottom: 10,
                    }}
                >
                    {ok ? "✓ " : "✕ "}
                    {title}
                </div>
                <ul
                    style={{
                        margin: 0,
                        paddingLeft: 18,
                        display: "flex",
                        flexDirection: "column",
                        gap: 8,
                        fontSize: 14,
                        lineHeight: "22px",
                        color: DOC.body,
                    }}
                >
                    {items.map((it, i) => (
                        <li key={i}>{it}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
    return (
        <Grid cols={2}>
            {dos.length > 0 && col("Do", dos, true)}
            {donts.length > 0 && col("Don't", donts, false)}
        </Grid>
    );
}

/** A plain list card for the "At a glance" row. */
function GlanceCard({ title, items, tone = "plain" }: { title: ReactNode; items: ReactNode[]; tone?: "plain" | "mint" | "amber" }) {
    const bg = tone === "mint" ? DOC.mintSoft : tone === "amber" ? DOC.amber : "#fff";
    return (
        <div style={{ borderRadius: 18, background: bg, padding: 20, boxShadow: `inset 0 0 0 1px ${DOC.line}`, height: "100%" }}>
            <div
                style={{
                    fontSize: 12,
                    fontWeight: 800,
                    letterSpacing: 1.3,
                    textTransform: "uppercase",
                    color: DOC.muted,
                    marginBottom: 10,
                }}
            >
                {title}
            </div>
            <ul
                style={{
                    margin: 0,
                    paddingLeft: 18,
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    fontSize: 14,
                    lineHeight: "21px",
                    color: DOC.body,
                }}
            >
                {items.map((it, i) => (
                    <li key={i}>{it}</li>
                ))}
            </ul>
        </div>
    );
}

function FileList({ files }: { files: string[] }) {
    return (
        <ul style={{ margin: "8px 0 0", paddingLeft: 18, fontSize: 12.5, lineHeight: "20px", color: DOC.body }}>
            {files.map((f) => (
                <li key={f} style={{ breakInside: "avoid" }}>
                    <code style={{ fontFamily: DOC.mono, fontSize: 12, overflowWrap: "anywhere" }}>
                        {f.replace(/^src\/components\//, "")}
                    </code>
                </li>
            ))}
        </ul>
    );
}

const usagePill = (n: number, where: string) => <Pill>{n ? `${where} · ${plural(n, "file")}` : `Not on the ${where.toLowerCase()}`}</Pill>;

export function DsDocsPage() {
    const of = useOf("meta");
    if (of.type !== "meta") return null;
    const { preparedMeta } = of;
    const id = preparedMeta.id;
    const parts = preparedMeta.title.split("/");
    const name = parts[parts.length - 1];
    const group = parts.slice(1, -1).join(" · ");
    const isComponent = parts[1] === "Components";
    const doc = byId[id];
    const status = statusOf(doc);
    const usage = usageOf(doc?.mui);
    const usesMui = Boolean(doc?.mui && doc.mui.length > 0);

    const pills = (
        <>
            <StatusPill tone={STATUS[status].tone}>{STATUS[status].label}</StatusPill>
            {usesMui && (
                <>
                    {/* A hand-set status means a screen builds the pattern by hand, so "Not on the tablet" would mislead: show counts only. */}
                    {(!doc?.status || usage.tablet.length > 0) && usagePill(usage.tablet.length, "Tablet")}
                    {(!doc?.status || usage.handheld.length > 0) && usagePill(usage.handheld.length, "Handheld")}
                    {usage.concepts.length > 0 && <Pill>{`Concepts · ${plural(usage.concepts.length, "file")}`}</Pill>}
                </>
            )}
            {doc?.mui?.map((m) => (
                <Pill key={m} tone="mint">
                    MUI {m}
                </Pill>
            ))}
            {doc?.birdie?.map((b) => (
                <Pill key={b.name} tone="brand">
                    {b.name}
                </Pill>
            ))}
        </>
    );

    return (
        <DocPage>
            <Banner eyebrow={`Design System · ${group}`} title={name} pills={pills} art={doc?.art ? artUrl(doc.art) : undefined}>
                {doc?.summary ?? (
                    <>
                        This page has its live examples but no write-up yet. Its content goes in{" "}
                        <Code>{`src/stories/design-system/ds-docs/content/${id}.tsx`}</Code>.
                    </>
                )}
                {doc?.artNote && (
                    <span style={{ display: "block", marginTop: 10, fontSize: 12.5, fontStyle: "italic" }}>{doc.artNote}</span>
                )}
                {doc && (
                    <div style={{ marginTop: 10, fontSize: 13.5, color: DOC.muted }}>
                        <strong style={{ color: DOC.ink }}>{STATUS[status].label}:</strong> {doc.statusNote ?? STATUS[status].meaning}
                    </div>
                )}
            </Banner>

            {doc && (doc.useFor || doc.dontUseFor || doc.birdie) && (
                <Section title="At a glance">
                    <Grid cols={3}>
                        {doc.useFor && <GlanceCard title="Use it for" items={doc.useFor} tone="mint" />}
                        {doc.dontUseFor && <GlanceCard title="Not for" items={doc.dontUseFor} tone="amber" />}
                        {doc.birdie && (
                            <GlanceCard
                                title="Birdie builds on it"
                                items={doc.birdie.map((b) => (
                                    <>
                                        <strong>{b.name}</strong>
                                        {b.surface && b.surface !== "both" ? ` (${b.surface})` : ""} — {b.use}
                                    </>
                                ))}
                            />
                        )}
                    </Grid>
                </Section>
            )}

            {doc?.inBirdie && doc.inBirdie.length > 0 && (
                <Section
                    title="In Birdie"
                    intro="Where it shows up today. Prototype links open on the PIN pad (any four digits, 1234) and land on the Pro Shop after sign-in, not on the linked screen; the story link holds the screen still."
                >
                    <Grid cols={doc.inBirdie.length >= 3 ? 3 : 2}>
                        {doc.inBirdie.map((ex, i) => {
                            const links: { label: ReactNode; to?: string; href?: string }[] = [];
                            if (ex.tabletHash) links.push({ label: "Open on the tablet", href: tabletPrototype(ex.tabletHash) });
                            if (ex.handheldRoute) links.push({ label: "Open on the handheld", href: mobilePrototype(ex.handheldRoute) });
                            if (ex.storyId) links.push({ label: "Story", to: ex.storyId });
                            return ex.shot ? (
                                <ScreenCard key={i} src={screen(ex.shot)} frame={ex.frame ?? "terminal"} title={ex.label} links={links}>
                                    {ex.caption}
                                </ScreenCard>
                            ) : (
                                <div
                                    key={i}
                                    style={{
                                        borderRadius: 18,
                                        background: "#fff",
                                        padding: 20,
                                        boxShadow: `inset 0 0 0 1px ${DOC.line}`,
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: 8,
                                    }}
                                >
                                    <div style={{ fontSize: 16, fontWeight: 600, color: DOC.ink }}>{ex.label}</div>
                                    <div style={{ fontSize: 14, lineHeight: "22px", color: DOC.body, flex: 1 }}>{ex.caption}</div>
                                    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px" }}>
                                        {links.map((l, j) => (
                                            <DocLink key={j} to={l.to} href={l.href}>
                                                {l.label}
                                            </DocLink>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </Grid>
                </Section>
            )}

            <Section
                title={isComponent ? "Live" : "Reference"}
                intro={
                    isComponent
                        ? "The primary example on the Birdie theme, exactly as a screen would get it. Change its props below where it has them."
                        : "Every value, drawn from src/theme/tokens.ts and the Birdie theme. Switch the Theme toolbar to dark to check the dark scheme."
                }
            >
                <Primary />
                {isComponent && preparedMeta.component && <Controls />}
            </Section>

            {doc?.anatomy && (
                <Section title="Anatomy">
                    <DocTable
                        columns={["#", "Part", "What it does"]}
                        widths={[44, "28%", "auto"]}
                        rows={doc.anatomy.map((a, i) => [i + 1, <strong key="p">{a.part}</strong>, a.description])}
                    />
                </Section>
            )}

            {doc?.variants && (
                <Section title="Variants" intro="Pick the variant by the job, not the look.">
                    <DocTable
                        columns={["Variant", "Use it for", "Avoid"]}
                        widths={["22%", "auto", "32%"]}
                        rows={doc.variants.map((v) => [<strong key="n">{v.name}</strong>, v.use, v.avoid ?? "—"])}
                    />
                </Section>
            )}

            {doc?.states && (
                <Section title="States">
                    <DocTable
                        columns={["State", "How it looks and behaves"]}
                        widths={["22%", "auto"]}
                        rows={doc.states.map((s) => [<strong key="s">{s.state}</strong>, s.looks])}
                    />
                </Section>
            )}

            {doc?.sizing && (
                <Section
                    title="Size"
                    intro="Sized against the touch tiers: 48 floor, 56 default, 64 large, 80 critical. Size tracks the cost of a mis-tap."
                >
                    <DocTable
                        columns={["Size", "Height", "Use it for"]}
                        widths={["20%", "18%", "auto"]}
                        rows={doc.sizing.map((s) => [<strong key="s">{s.size}</strong>, s.height, s.use])}
                    />
                </Section>
            )}

            {doc?.behavior && (
                <Section title="Behavior">
                    <Bullets items={doc.behavior.map((b) => ["", b])} />
                </Section>
            )}

            {doc?.content && (
                <Section title="Content" intro="Words on the component: labels, tone, numbers and money.">
                    <Bullets items={doc.content.map((b) => ["", b])} />
                </Section>
            )}

            {(doc?.dos || doc?.donts) && (
                <Section title="Do and don't">
                    <DoDont dos={doc.dos} donts={doc.donts} />
                </Section>
            )}

            {doc?.a11y && (
                <Section title="Accessibility">
                    <Bullets items={doc.a11y.map((b) => ["", b])} />
                </Section>
            )}

            {doc?.decisions && (
                <Section title="Decisions" intro="What was chosen, why, and where it was decided.">
                    <DocTable
                        columns={["Decision", "Why"]}
                        widths={["38%", "auto"]}
                        rows={doc.decisions.map((d) => [<strong key="d">{d.decision}</strong>, d.why])}
                    />
                </Section>
            )}

            {doc && (doc.engineering || doc.tokens || doc.birdie || usesMui) && (
                <Section title="For engineers">
                    {doc.engineering?.import && <Source code={doc.engineering.import} language="tsx" dark={false} />}
                    {doc.birdie && (
                        <>
                            <h3 style={h3}>Birdie components</h3>
                            <DocTable
                                columns={["Component", "File", "Use it when"]}
                                widths={["20%", "34%", "auto"]}
                                rows={doc.birdie.map((b) => [<strong key="n">{b.name}</strong>, <Code key="f">{b.file}</Code>, b.use])}
                            />
                        </>
                    )}
                    {doc.engineering?.themeOverride && <Callout title="Theme override">{doc.engineering.themeOverride}</Callout>}
                    {doc.tokens && (
                        <>
                            <h3 style={h3}>Tokens</h3>
                            <DocTable
                                columns={["Token", "Value", "Role"]}
                                widths={["28%", "20%", "auto"]}
                                rows={doc.tokens.map((t) => [t.token, t.value, t.role])}
                            />
                        </>
                    )}
                    {doc.engineering?.notes && (
                        <>
                            <h3 style={h3}>Notes</h3>
                            <Bullets items={doc.engineering.notes.map((n) => ["", n])} />
                        </>
                    )}
                    {doc.engineering?.snippet && (
                        <>
                            <h3 style={h3}>Example</h3>
                            <Source code={doc.engineering.snippet} language="tsx" dark={false} />
                        </>
                    )}
                    {usesMui && (
                        <>
                            <h3 style={{ ...h3, marginBottom: 4 }}>Where the screens use it</h3>
                            <div style={{ fontSize: 13, color: DOC.muted }}>
                                Generated from the imports in <Code>src/components</Code> by <Code>scripts/gen-ds-usage.mjs</Code>. The
                                tablet and handheld are replicas of the shipping app on its own theme; concepts are the proposals in
                                Reviews.
                            </div>
                            {usage.tablet.length + usage.handheld.length + usage.concepts.length === 0 ? (
                                <p style={{ fontSize: 14, color: DOC.body }}>No Birdie screen imports it yet.</p>
                            ) : (
                                <Grid cols={3} style={{ marginTop: 8 }}>
                                    {(["tablet", "handheld", "concepts"] as const).map((s) => (
                                        <div key={s}>
                                            <strong style={{ fontSize: 14, textTransform: "capitalize" }}>
                                                {s} · {usage[s].length}
                                            </strong>
                                            {usage[s].length > 0 && <FileList files={usage[s]} />}
                                        </div>
                                    ))}
                                </Grid>
                            )}
                        </>
                    )}
                </Section>
            )}

            {Object.keys(preparedMeta.moduleExport ?? {}).filter((k) => k !== "default").length > 1 && (
                <Section title="All examples">
                    <Stories includePrimary={false} title="" />
                </Section>
            )}

            {doc?.related && doc.related.length > 0 && (
                <Section title="Related">
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 20px" }}>
                        {doc.related.map((r) => (
                            <DocLink key={r.id} to={`${r.id}--overview`}>
                                {r.name}
                            </DocLink>
                        ))}
                    </div>
                </Section>
            )}
        </DocPage>
    );
}
