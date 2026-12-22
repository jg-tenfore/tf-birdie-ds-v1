/**
 * Live pieces for Design System › Overview, computed rather than typed. Ported from
 * tf-birdie-ds-v2 on Dec 22.
 *
 * - `useDsPages` reads Storybook's own index (`index.json`, the file the sidebar is built from, in
 *   sidebar order) and lists every Design System page with the status and usage its page shows,
 *   from the same functions the page template uses (`statusOf`, `usageOf`, `dsDocFor`). A page
 *   filed under Design System appears here by existing; nothing is counted by hand.
 * - `GroupCards` and `InventoryPills` count those pages.
 * - `StatusLegend` is the template's own legend (`STATUS`).
 * - `Pipeline` draws tokens → themes → components → screens with counts read from the code.
 * - `OpenDecisions` lists what the pages found that needs a decision, contrast computed.
 */
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import { DOC, DocLink, DocTable, Grid, NavCard, Pill, StatusPill } from "../docs-kit/docs-kit";
import { STATUS, dsDocFor, statusOf, usageOf } from "./ds-docs/ds-docs-page";
import { MUI_USAGE } from "./ds-docs/ds-usage-data";
import { Contrast } from "./ds-docs/styles-kit";
import type { DsStatus } from "./ds-docs/types";

import { layout, neutral, radius, status, touchTarget } from "@/theme/tokens";

interface IndexEntry {
    id: string;
    title: string;
    name: string;
    type: "docs" | "story";
}

export interface DsPage {
    /** The docs entry id (`<meta id>--overview`). */
    id: string;
    metaId: string;
    /** "Styles", or "Components" for a component page. */
    section: string;
    /** "Styles", or the component group ("Actions", "Forms"…). */
    group: string;
    name: string;
    status: DsStatus;
    written: boolean;
    tablet: number;
    handheld: number;
    concepts: number;
    usesMui: boolean;
}

/** Every Design System page with a docs page, from Storybook's index, in sidebar order. */
export function useDsPages(): { pages: DsPage[] | null; error: boolean } {
    const [pages, setPages] = useState<DsPage[] | null>(null);
    const [error, setError] = useState(false);
    useEffect(() => {
        let live = true;
        // Relative to iframe.html, so it resolves on `storybook dev` and under the Pages base path.
        fetch("index.json")
            .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
            .then((index: { entries: Record<string, IndexEntry> }) => {
                if (!live) return;
                const rows = Object.values(index.entries)
                    .filter((e) => e.type === "docs" && e.title.startsWith("Design System/") && e.title !== "Design System/Overview")
                    .map((e): DsPage => {
                        const metaId = e.id.replace(/--[^-]+$/, "");
                        const parts = e.title.split("/");
                        const doc = dsDocFor(metaId);
                        const u = usageOf(doc?.mui);
                        return {
                            id: e.id,
                            metaId,
                            section: parts[1],
                            group: parts.length > 3 ? parts.slice(2, -1).join(", ") : parts[1],
                            name: parts[parts.length - 1],
                            status: statusOf(doc),
                            written: Boolean(doc),
                            tablet: u.tablet.length,
                            handheld: u.handheld.length,
                            concepts: u.concepts.length,
                            usesMui: Boolean(doc?.mui?.length),
                        };
                    });
                setPages(rows);
            })
            .catch(() => live && setError(true));
        return () => {
            live = false;
        };
    }, []);
    return { pages, error };
}

const count = (pages: DsPage[], f: (p: DsPage) => boolean) => pages.filter(f).length;
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** Pills over the page: pages, and the written pages per status. */
export function InventoryPills() {
    const { pages } = useDsPages();
    if (!pages) return null;
    const written = pages.filter((p) => p.written);
    return (
        <span style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <Pill>
                {plural(
                    count(pages, (p) => p.section === "Styles"),
                    "style",
                )}
            </Pill>
            <Pill>
                {plural(
                    count(pages, (p) => p.section === "Components"),
                    "component page",
                )}
            </Pill>
            {(Object.keys(STATUS) as DsStatus[])
                .filter((s) => count(written, (p) => p.status === s))
                .map((s) => (
                    <Pill key={s} tone="mint">
                        {count(written, (p) => p.status === s)} {STATUS[s].label.toLowerCase()}
                    </Pill>
                ))}
            {pages.length > written.length && <Pill tone="amber">{pages.length - written.length} awaiting a write-up</Pill>}
        </span>
    );
}

const GROUP_BLURB: Record<string, string> = {
    Actions: "Buttons, button groups, toggle buttons, the FAB and the speed dial.",
    Navigation: "The drawer, tabs, menus, the stepper, bottom navigation, breadcrumbs and pagination.",
    Forms: "Text fields, selects, selection controls, the number field, sliders, autocomplete, rating and transfer list.",
    "Feedback & Status": "Alerts, dialogs, snackbars, progress, skeletons and the backdrop.",
    "Layout & Structure": "Cards, lists, tables and surfaces: paper, app bars, accordions, dividers.",
    "Media & Visuals": "Avatars, badges and image lists.",
    "Typography & Content": "Chips and tooltips: short labels that sit on other content.",
};

const STYLE_BLURB: Record<string, string> = {
    Colors: "One green ramp, one grey ramp, four status colours, light and dark. Never colour alone.",
    Typography: "Roboto from 13 to 44px. Body starts at 16; buttons are sentence case.",
    Spacing: "The 8px grid and the 1280×800 frame: 136px of chrome, a page that never scrolls.",
    Radius: "Six corner steps: 6 on chips, 10 on buttons and fields, 14 on cards, 20 on dialogs.",
    Border: "1px divider lines. Only focus, error and selection make a line thicker or coloured.",
    "Effect Styles": "Flat cards; shadows only for what floats. Motion from 80 to 240ms.",
    "Touch Targets": "48, 56, 64 and 80dp, sized by the cost of a mis-tap, 8px apart.",
    Icons: "Material icons, outlined, 24px by default, with a label on anything that matters.",
    Logos: "The TenFore square mark and wordmark in three colourways, and where each goes.",
    Images: "Product, food and scene photos, the avatar, the placeholder tile, and how to frame each.",
};

/** One NavCard per style page. */
function StyleCards({ pages }: { pages: DsPage[] }) {
    return (
        <Grid cols={4}>
            {pages.map((p) => (
                <NavCard key={p.id} title={p.name} to={p.id} cta="Open">
                    {STYLE_BLURB[p.name]}
                </NavCard>
            ))}
        </Grid>
    );
}

/** Styles: a card per page. Components: a card per group, with its page count, linking to the group's first page. */
export function GroupCards({ section }: { section: "Styles" | "Components" }) {
    const { pages, error } = useDsPages();
    if (error) return <p style={{ fontSize: 14 }}>Couldn’t read Storybook’s index here. Open this page inside Storybook.</p>;
    if (!pages) return <p style={{ fontSize: 14 }}>Reading Storybook’s index…</p>;
    const inSection = pages.filter((p) => p.section === section);
    if (section === "Styles") return <StyleCards pages={inSection} />;
    const groups = [...new Set(inSection.map((p) => p.group))];
    return (
        <Grid cols={3}>
            {groups.map((g) => {
                const list = inSection.filter((p) => p.group === g);
                return (
                    <NavCard key={g} eyebrow={plural(list.length, "page")} title={g} to={list[0].id} cta={`Open ${list[0].name}`}>
                        {GROUP_BLURB[g] ?? list.map((p) => p.name).join(", ")}
                        <div style={{ marginTop: 8, fontSize: 13, color: DOC.body }}>{list.map((p) => p.name).join(" · ")}</div>
                    </NavCard>
                );
            })}
        </Grid>
    );
}

const usageCell = (p: DsPage, n: number) =>
    !p.usesMui ? (
        <span style={{ color: DOC.body }}>{p.section === "Styles" ? "Foundation" : "Built by hand"}</span>
    ) : n ? (
        plural(n, "file")
    ) : (
        <span style={{ color: DOC.body }}>Not used</span>
    );

/** The table of every Design System page. */
export function DsInventory() {
    const { pages, error } = useDsPages();
    if (error)
        return <p style={{ fontSize: 14 }}>Couldn’t read Storybook’s index here. Open this page inside Storybook to see the inventory.</p>;
    if (!pages) return <p style={{ fontSize: 14 }}>Reading Storybook’s index…</p>;
    return (
        <DocTable
            columns={["Group", "Page", "Status", "Tablet", "Handheld", "Concepts"]}
            widths={["22%", "24%", 120, 100, 100, "auto"]}
            rows={pages.map((p) => [
                <span key="g" style={{ fontSize: 13 }}>
                    {p.group}
                </span>,
                <DocLink key="n" to={p.id}>
                    {p.name}
                </DocLink>,
                p.written ? (
                    <StatusPill key="s" tone={STATUS[p.status].tone}>
                        {STATUS[p.status].label}
                    </StatusPill>
                ) : (
                    <span key="s" style={{ fontSize: 13, color: DOC.roseText, fontWeight: 600 }}>
                        No write-up
                    </span>
                ),
                <span key="t" style={{ fontSize: 13 }}>
                    {usageCell(p, p.tablet)}
                </span>,
                <span key="h" style={{ fontSize: 13 }}>
                    {usageCell(p, p.handheld)}
                </span>,
                <span key="c" style={{ fontSize: 13 }}>
                    {usageCell(p, p.concepts)}
                </span>,
            ])}
        />
    );
}

/** The status legend, as the page template defines it. */
export function StatusLegend() {
    return (
        <DocTable
            columns={["Status", "Meaning", "What to do"]}
            widths={[120, "46%", "auto"]}
            rows={(Object.keys(STATUS) as DsStatus[]).map((s) => [
                <StatusPill key="p" tone={STATUS[s].tone}>
                    {STATUS[s].label}
                </StatusPill>,
                STATUS[s].meaning,
                {
                    core: "Reach for it first.",
                    "in-use": "Use it where the page says it fits; check the surface.",
                    available: "Fine to adopt. Say so on the page when you do, and the scan will move it to In use.",
                    avoid: "Use what the page names instead.",
                }[s],
            ])}
        />
    );
}

const Step = ({ title, children, note }: { title: ReactNode; children: ReactNode; note?: ReactNode }) => (
    <div
        style={{
            flex: "1 1 0",
            minWidth: 170,
            borderRadius: radius.lg,
            background: "#fff",
            boxShadow: `inset 0 0 0 1px ${DOC.line}`,
            padding: 16,
            display: "flex",
            flexDirection: "column",
            gap: 6,
        }}
    >
        <div style={{ fontFamily: DOC.mono, fontSize: 12.5, fontWeight: 700, color: DOC.ink }}>{title}</div>
        <div style={{ fontSize: 13.5, lineHeight: "20px" }}>{children}</div>
        {note && <div style={{ marginTop: "auto", fontSize: 12.5, color: DOC.body }}>{note}</div>}
    </div>
);

const Arrow = () => (
    <span aria-hidden="true" style={{ alignSelf: "center", fontSize: 22, color: DOC.brandText, padding: "0 2px" }}>
        ›
    </span>
);

/** tokens.ts › the two themes › components › screens, with counts from the code. */
export function Pipeline() {
    const muiNames = Object.keys(MUI_USAGE);
    const used = (k: "tablet" | "handheld" | "concepts") => muiNames.filter((n) => MUI_USAGE[n][k].length).length;
    return (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "stretch" }}>
            <Step title="src/theme/tokens.ts" note="Raw values. Imports nothing from MUI.">
                The green and grey ramps, {Object.keys(status).length} status colours, {Object.keys(touchTarget).length} touch sizes, the
                type scale, {Object.keys(radius).length} radii, motion, and the frame (app bar {layout.appBarHeight}, action bar{" "}
                {layout.actionBarHeight}).
            </Step>
            <Arrow />
            <Step title="birdie-theme.ts" note="The deliverable: it ports to Expo first.">
                Maps the tokens onto MUI&rsquo;s palette (light and dark), typography and component defaults, so a plain Button is already
                56dp and sentence case.
            </Step>
            <Arrow />
            <Step title="Components" note={`${muiNames.length} MUI components imported by screens today.`}>
                Themed MUI, documented on these pages. From the usage scan: {used("tablet")} on the tablet screens, {used("handheld")} on
                the handheld, {used("concepts")} in the concepts.
            </Step>
            <Arrow />
            <Step title="src/components" note="Storybook and the prototypes import the same files.">
                The sign-in proposals and the concepts (<code>src/components/concepts</code>) on birdieTheme. The tablet and handheld
                replicas sit beside them on <code>app-replica-theme.ts</code>, the shipping app as-is.
            </Step>
        </div>
    );
}

/* ------------------------------------------------------------ open decisions */

/**
 * What the Design System pages found that needs a decision, each with its evidence and a link to
 * the page that explains it. Add a row when a page finds a new one.
 */
export function OpenDecisions() {
    const rows: { title: ReactNode; evidence: ReactNode; page: string; to: string }[] = [
        {
            title: "Filled success and warning chips fail contrast",
            evidence: (
                <>
                    A filled Chip draws white on <code>.main</code>: success <Contrast fg="#ffffff" bg={status.success.main} label="Paid" />
                    , warning <Contrast fg="#ffffff" bg={status.warning.main} label="Due" />. On the dark shades they pass: success{" "}
                    <Contrast fg="#ffffff" bg={status.success.dark} label="Paid" />, warning{" "}
                    <Contrast fg="#ffffff" bg={status.warning.dark} label="Due" />. Draw filled status chips on <code>.dark</code> in
                    MuiChip.
                </>
            ),
            page: "Chip",
            to: "design-system-components-feedback-status-chip--overview",
        },
        {
            title: "Rail or flyout for a target shell",
            evidence:
                "The shipping app uses a flyout drawer, and the 88dp rail shell was removed (CLAUDE.md, The shipping app's chrome). The Drawer page still shows a rail as a proposal (relabelled Dec 22). Decide whether a target-state shell keeps the flyout or adopts the rail.",
            page: "Drawer",
            to: "design-system-components-navigation-drawer--overview",
        },
        {
            title: "Rail leftovers in the tokens and the guide",
            evidence: (
                <>
                    <code>layout.navRailWidth</code> ({layout.navRailWidth}) is still in tokens.ts, and CLAUDE.md&rsquo;s Menubar note says
                    to use the nav rail for destinations. Remove the token and update the note, or keep both for a future target shell.
                </>
            ),
            page: "Spacing",
            to: "design-system-styles-spacing--overview",
        },
        {
            title: "Scraped, branded photos and names",
            evidence:
                "The store photos show real packaging and the catalogs carry real product and brand names (snacks, beer, wine); store/images/logos holds third-party logos. Some pairs are wrong too: the Bottled Water photo is a branded lemon-lime soda. License, have clubs upload, or replace with generated photos, as the green fee and cart already are.",
            page: "Images",
            to: "design-system-styles-images--overview",
        },
        {
            title: "CLAUDE.md says there is no food photography",
            evidence: "food-catalog.ts and food-photo.ts show there is, used by the restaurant screens. Update the Product imagery note.",
            page: "Images",
            to: "design-system-styles-images--overview",
        },
        {
            title: "Customer search shows real-looking people",
            evidence:
                "The replica's customer search screens show real-looking names, emails and phone numbers, so the Autocomplete page has no In Birdie card. Swap in invented customers before using them as examples.",
            page: "Autocomplete",
            to: "design-system-components-forms-autocomplete--overview",
        },
        {
            title: "The divider as a control edge",
            evidence: (
                <>
                    <code>divider</code> on paper is <Contrast fg={neutral[200]} bg="#ffffff" label="—" size="non-text" />: fine between
                    rows, too faint to be the only edge of something tappable. Keep fills or labels on every control.
                </>
            ),
            page: "Border",
            to: "design-system-styles-border--overview",
        },
    ];
    return (
        <DocTable
            columns={["Open decision", "Evidence", "Page"]}
            widths={["24%", "auto", 140]}
            rows={rows.map((r) => [
                <strong key="t" style={{ color: DOC.ink, fontWeight: 600 }}>
                    {r.title}
                </strong>,
                r.evidence,
                <DocLink key="l" to={r.to}>
                    {r.page}
                </DocLink>,
            ])}
        />
    );
}

/** Numbered cards in a grid that wraps cleanly past three. */
export function NumberedCards({ items }: { items: { title: ReactNode; body: ReactNode }[] }) {
    return (
        <Grid cols={3}>
            {items.map((it, i) => (
                <NavCard key={i} eyebrow={String(i + 1)} title={it.title}>
                    {it.body}
                </NavCard>
            ))}
        </Grid>
    );
}
