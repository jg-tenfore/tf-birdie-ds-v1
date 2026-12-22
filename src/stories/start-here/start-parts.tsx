/**
 * Small live pieces for the Start Here pages, drawn from the code they describe so the pages
 * can't disagree with it:
 *
 *  - the devices from `devices` in `src/theme/tokens.ts` (the list Storybook's viewport toolbar reads),
 *  - the touch tiers and colours from the same tokens,
 *  - the prototype routes from `PROTOTYPE_ROUTES` in `SiteLink.tsx`,
 *  - the dated reviews, one place, read by Overview, Process & roadmap and How to review.
 */
import type { ReactNode } from "react";

import { brand, devices, neutral, status, touchTarget } from "../../theme/tokens";
import { appColors } from "../../theme/app-replica-tokens";
import { DOC, DocTable, Eyebrow, Pill, Swatch, screen } from "../docs-kit/docs-kit";
import { HandheldFrame, TerminalFrame } from "../docs-kit/frames";
import { DeepLink, PROTOTYPE_ROUTES, SIGN_IN_PIN, SURFACES, routeHash } from "../SiteLink";
import type { PrototypeRoute, PrototypeSurfaceId, RouteArea } from "../SiteLink";

/* ------------------------------------------------------------------ reviews */

export interface DatedReview {
    /** The folder's date, as the sidebar writes it. */
    date: string;
    /** The folder's name after the date. */
    name: string;
    /** The Summary page's docs id. */
    id: string;
    /** One or two sentences: what the round was about and what came of it. */
    body: ReactNode;
    /** A story id with a captured screenshot. */
    shot: string;
}

/**
 * Every dated folder under Reviews, oldest first, with its Summary. Titles and ids are read off
 * Storybook's index; the bodies come from each Summary page.
 */
export const REVIEWS: DatedReview[] = [
    {
        date: "Aug 20",
        name: "Rainchecks for the whole group",
        id: "reviews-aug-20-rainchecks-for-the-whole-group-summary--overview",
        body: "Weston’s note: issue a foursome’s rainchecks on one screen, not four times. Two options, a row per player or one stop for the group.",
        shot: "reviews-aug-20-rainchecks-for-the-whole-group-option-b-one-stop-for-the-group--default",
    },
    {
        date: "Aug 24",
        name: "The raincheck nobody can find",
        id: "reviews-aug-24-the-raincheck-nobody-can-find-summary--overview",
        body: "A spent raincheck didn’t show in the tender’s search, so the counter had to fetch a manager to look it up in Buck. The model gained a course; three ways to show history at the tender.",
        shot: "reviews-aug-24-the-raincheck-nobody-can-find-1-the-counter-moment--option-b",
    },
    {
        date: "Aug 31",
        name: "Rainchecks, the chosen solution",
        id: "reviews-aug-31-rainchecks-the-chosen-solution-summary--overview",
        body: "Both decisions made: Available and History as tabs on the RAIN tender, and one stop to issue the whole group. With build notes for engineering.",
        shot: "reviews-aug-31-rainchecks-the-chosen-solution-1-the-rain-tender--history",
    },
    {
        date: "Oct 6",
        name: "Create a refund as a modal",
        id: "reviews-oct-6-create-a-refund-as-a-modal-summary--overview",
        body: "One screen redrawn as a modal over the order: one pane or stepped. Weston, Austin and Jarrett chose the one pane on Oct 7.",
        shot: "reviews-oct-6-create-a-refund-as-a-modal-option-a-one-pane--opens",
    },
    {
        date: "Oct 8",
        name: "The chosen refund",
        id: "reviews-oct-8-the-chosen-refund-summary--overview",
        body: "The one pane with Weston’s four notes applied, plus refunding the same order more than once.",
        shot: "reviews-oct-8-the-chosen-refund-issue-refund--second-refund",
    },
    {
        date: "Oct 20",
        name: "Fixing the clinic screens",
        id: "reviews-oct-20-fixing-the-clinic-screens-summary--overview",
        body: "Spots left before the work, not after it. Three versions; on Oct 21 Weston took the roster rows and the stepper.",
        shot: "reviews-oct-20-fixing-the-clinic-screens-option-b-roster-first-screens--b-sessions",
    },
    {
        date: "Oct 21",
        name: "Clinics, the party question",
        id: "reviews-oct-21-clinics-the-party-question-summary--overview",
        body: "The shape settled (rows, the stepper, fill meters, twenty clinics with a search). Open: how more than one person gets registered.",
        shot: "reviews-oct-21-clinics-the-party-question-option-b-party-up-front-screens--b-party",
    },
    {
        date: "Oct 22",
        name: "Clinics, one registration",
        id: "reviews-oct-22-clinics-one-registration-summary--overview",
        body: "Several players, each in several clinics, each on their own dates, in one pass. Three versions, identical until the dates.",
        shot: "reviews-oct-22-clinics-one-registration-option-a-clinic-by-clinic-screens--review",
    },
    {
        date: "Oct 22",
        name: "Gift cards, cleanup and reload",
        id: "reviews-oct-22-gift-cards-cleanup-and-reload-summary--overview",
        body: "Five labelling fixes to the create screen, and reloading a card, which is new. Three options.",
        shot: "reviews-oct-22-gift-cards-cleanup-and-reload-option-b-two-paths-screens--reload",
    },
    {
        date: "Oct 30",
        name: "Bay sheet",
        id: "reviews-oct-30-bay-sheet-summary--overview",
        body: "Weston’s Oct 30 PRD, built in step with the V2 prototype so the same components run in both. The dialogs rebuilt Nov 1 from Justin’s notes.",
        shot: "reviews-oct-30-bay-sheet-screens--sheet",
    },
    {
        date: "Nov 2",
        name: "Bay sheet for Cody",
        id: "reviews-nov-2-bay-sheet-for-cody-summary--overview",
        body: "The calendar grid picked unanimously, with a thin coloured edge per booking. The Nov 3 follow-up swapped statuses for memberships.",
        shot: "reviews-nov-2-bay-sheet-for-cody-screens--ribbon",
    },
    {
        date: "Nov 11",
        name: "Rainchecks, the opening default",
        id: "reviews-nov-11-rainchecks-the-opening-default-summary--overview",
        body: "Clubs were issuing four rainchecks by accident because every player opened ticked. Two answers drawn; neither was chosen on the call.",
        shot: "reviews-nov-11-rainchecks-the-opening-default-1-the-opening-default--side-by-side",
    },
    {
        date: "Nov 12",
        name: "Rainchecks, the settled screen",
        id: "reviews-nov-12-rainchecks-the-settled-screen-summary--overview",
        body: "Weston chose: only the player whose button was pressed opens ticked. The hole control changed shape in the same conversation.",
        shot: "reviews-nov-12-rainchecks-the-settled-screen-1-the-screen-as-settled--the-screen",
    },
];

export const LATEST_REVIEW = REVIEWS[REVIEWS.length - 1];

/** The folder name as it reads in the sidebar: `Nov 12 – Rainchecks, the settled screen`. */
export const reviewTitle = (r: DatedReview) => `${r.date} – ${r.name}`;

/* ------------------------------------------------------------------ devices */

type DeviceKey = keyof typeof devices;

/** What each entry in `devices` is for, in Birdie V1. */
const DEVICE_ROLE: Record<DeviceKey, { role: string; note: string }> = {
    tablet10: {
        role: "The counter terminal",
        note: "The reference device. Every tablet story and every screenshot on these pages is taken at this size.",
    },
    mobile: {
        role: "The handheld",
        note: "The phone canvas. About 72dp of it is Android’s status and navigation bars, which the mobile frame draws.",
    },
    tablet11: { role: "Check only", note: "Wider and shorter than the reference. Height is the scarce thing, so check here." },
    tablet12: { role: "Check only", note: "The roomy tablet. Shows whether a layout stretches sensibly." },
    tablet8: { role: "Check only", note: "The smallest tablet. Shows what gets cramped first." },
    counterDisplay: { role: "Check only", note: "A large display on the counter." },
};

const ORDER: DeviceKey[] = ["tablet10", "mobile", "tablet11", "tablet12", "tablet8", "counterDisplay"];

const ratio = (w: number, h: number) => {
    const g = (a: number, b: number): number => (b ? g(b, a % b) : a);
    const d = g(w, h);
    return `${w / d}:${h / d}`;
};

/** Every viewport in `devices`, with what it is for. */
export const DeviceTable = () => (
    <DocTable
        columns={["Device", "Size", "Aspect", "What it is for"]}
        widths={["30%", "16%", "12%", "42%"]}
        rows={ORDER.map((k) => {
            const d = devices[k];
            const r = DEVICE_ROLE[k];
            return [
                <span key="n">
                    <strong style={{ fontWeight: 600 }}>{d.name.replace(/\s*\(.*\)$/, "")}</strong>
                    <span style={{ display: "block", fontSize: 12.5, color: DOC.muted }}>
                        <code>{k}</code>
                    </span>
                </span>,
                `${d.width}×${d.height}`,
                ratio(d.width, d.height),
                <span key="r">
                    <strong style={{ fontWeight: 600, color: DOC.ink }}>{r.role}.</strong> {r.note}
                </span>,
            ];
        })}
    />
);

/** The two devices Birdie V1 ships on, side by side on one scale, each with a real screen. */
export const DevicePair = ({ tablet, handheld }: { tablet: string; handheld: string }) => {
    const t = devices.tablet10;
    const m = devices.mobile;
    // One scale for both: the terminal's screen is ~96.8% of its frame, the phone's ~91%.
    const termWidth = 620;
    const phoneWidth = Math.round((termWidth * 0.968 * m.width) / t.width / 0.91);
    return (
        <div
            style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "flex-end",
                justifyContent: "center",
                gap: 40,
                borderRadius: 20,
                background: DOC.container,
                padding: "32px 24px 24px",
            }}
        >
            <figure
                style={{
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 12,
                    flex: "1 1 520px",
                    maxWidth: termWidth,
                }}
            >
                <TerminalFrame src={screen(tablet)} alt="The counter terminal" size={t} width="100%" />
                <Caption eyebrow="Counter terminal" title={`${t.width}×${t.height} landscape`} />
            </figure>
            <figure style={{ margin: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                <HandheldFrame src={screen(handheld)} alt="The handheld" size={m} width={Math.max(phoneWidth, 200)} />
                <Caption eyebrow="Handheld" title={`${m.width}×${m.height} portrait`} />
            </figure>
        </div>
    );
};

const Caption = ({ eyebrow, title }: { eyebrow: string; title: string }) => (
    <figcaption style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <strong style={{ fontSize: 16, lineHeight: "22px", fontWeight: 600, color: DOC.ink }}>{title}</strong>
    </figcaption>
);

/** The four touch tiers, drawn at their true height, from `touchTarget`. */
export const TouchTiers = () => {
    const tiers: { key: "min" | "comfortable" | "large" | "critical"; label: string; use: string }[] = [
        { key: "min", label: "Minimum", use: "Icon buttons, list rows, tabs. Nothing tappable goes under it." },
        { key: "comfortable", label: "Comfortable", use: "The default: buttons, text fields, menus." },
        { key: "large", label: "Large", use: "Tender keys, keypads, product tiles." },
        { key: "critical", label: "Critical", use: "Charge, Void, Refund: the costly mis-taps." },
    ];
    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12, marginBottom: 16 }}>
            {tiers.map((t) => (
                <div
                    key={t.key}
                    style={{
                        display: "flex",
                        alignItems: "flex-end",
                        gap: 12,
                        borderRadius: 16,
                        background: "#fff",
                        padding: 12,
                        boxShadow: `inset 0 0 0 1px ${DOC.line}`,
                    }}
                >
                    <span
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            width: touchTarget[t.key],
                            height: touchTarget[t.key],
                            borderRadius: 10,
                            background: brand[600],
                            color: "#fff",
                            fontSize: 14,
                            fontWeight: 700,
                        }}
                    >
                        {touchTarget[t.key]}
                    </span>
                    <span style={{ fontSize: 13.5, lineHeight: "20px" }}>
                        <strong style={{ color: DOC.ink, fontWeight: 600 }}>{t.label}.</strong> {t.use}
                    </span>
                </div>
            ))}
        </div>
    );
};

/** The handful of colours the rules lean on, from the two token files. */
export const RoleSwatches = () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12, marginBottom: 16 }}>
        <Swatch
            color={brand[600]}
            role="brand 600"
            value={brand[600]}
            use="The one action to take. Reserved, so the eye finds it without reading."
        />
        <Swatch
            color={status.success.main}
            role="success"
            value={status.success.main}
            use="Teal-shifted on purpose, so done never reads as the action."
        />
        <Swatch color={neutral[900]} role="neutral 900" value={neutral[900]} use="Text. Body starts at 16px." />
        <Swatch color={status.error.main} role="error" value={status.error.main} use="Destructive and refused." />
        <Swatch
            color={appColors.slate}
            role="replica slate"
            value={appColors.slate}
            use="The shipping app’s bars and buttons. Replica screens only."
        />
        <Swatch
            color={appColors.green}
            role="replica green"
            value={appColors.green}
            use="The shipping app’s confirm. Replica screens only."
        />
    </div>
);

/* ------------------------------------------------------------------ routes */

const AREA_ORDER: RouteArea[] = ["Sign-in", "Selling", "Tee sheet", "Sheets", "Restaurant", "Customers", "Operations", "Settings"];

const SURFACE_ORDER: PrototypeSurfaceId[] = ["v1-tablet", "v1-mobile", "v2-tablet", "v2-mobile"];

/** Which builds have a route: all four, or the ones named. */
const onLabel = (r: PrototypeRoute) =>
    r.on.length === SURFACE_ORDER.length ? (
        <Pill>All four</Pill>
    ) : (
        <>
            {r.on.map((s) => (
                <Pill key={s} tone="brand">
                    {SURFACES[s].label}
                </Pill>
            ))}
        </>
    );

/** The first build that has the route: the V1 tablet, unless only V2 has it. */
const firstSurface = (r: PrototypeRoute) => SURFACE_ORDER.find((s) => r.on.includes(s)) ?? "v1-tablet";

export const routeAreas = () => AREA_ORDER.filter((a) => PROTOTYPE_ROUTES.some((r) => r.area === a));

/** One area's routes as a table: the link, what it opens, the builds that have it, the note. */
export const RouteTable = ({ area }: { area: RouteArea }) => (
    <DocTable
        columns={["Link", "Opens", "On", "Note"]}
        widths={["36%", "20%", "16%", "28%"]}
        rows={PROTOTYPE_ROUTES.filter((r) => r.area === area).map((r) => {
            const path = r.example ?? r.path;
            return [
                <span key="l">
                    <DeepLink hash={routeHash(path)} to={firstSurface(r)} />
                    {r.example && (
                        <span style={{ display: "block", marginTop: 4, fontSize: 12.5, color: DOC.muted }}>
                            Pattern <code>{r.path}</code>
                        </span>
                    )}
                </span>,
                r.title,
                <span key="o" style={{ display: "inline-flex", flexWrap: "wrap", gap: 4 }}>
                    {onLabel(r)}
                </span>,
                r.note ?? "—",
            ];
        })}
    />
);

/** Deep links in the docs' green rather than the browser's blue. Wrap a page's links in `.sh-routes`. */
export const RouteStyles = () => (
    <style href="sh-routes" precedence="default">
        {`.sh-routes a { color: ${DOC.brandText}; text-decoration: none; }
.sh-routes a:hover code { text-decoration: underline; }
.sh-routes a code { color: inherit; font-weight: 600; }`}
    </style>
);

export const routeCount = PROTOTYPE_ROUTES.length;
export const v2OnlyCount = PROTOTYPE_ROUTES.filter((r) => !r.on.includes("v1-tablet")).length;

/** The sign-in caveat, everywhere a page links deep. */
export const PinNote = () => (
    <>
        Every link opens a fresh tab, and a fresh tab starts on the PIN pad: any four digits work (the docs say <code>{SIGN_IN_PIN}</code>).
        After sign-in the app goes to Pro Shop, not to the link. So sign in once, then paste the link into that same tab’s address bar:
        changing the part after <code>#</code> keeps you signed in.
    </>
);
