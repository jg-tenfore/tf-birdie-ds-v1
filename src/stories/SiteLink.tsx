import type { ReactNode } from "react";

import { brand, fontFamily, neutral, radius } from "../theme/tokens";

/**
 * Links from Storybook docs to the published prototypes: the single source of prototype URLs.
 * Every docs page (and the docs kit's `tabletPrototype` / `mobilePrototype`) goes through
 * `surfaceUrl` here, so a dev server and GitHub Pages resolve the same way everywhere.
 *
 * Ported from tf-birdie-ds-v2. These need a component rather than a plain Markdown link because
 * the right target differs by environment, and a naive path is wrong in both:
 *
 *  - **Deployed**, the site is `jg-tenfore.github.io/tf-birdie-ds-v1/` with Storybook under
 *    `storybook/` and the prototype under `prototype/` (see `scripts/build-site.mjs` and the
 *    landing page in `site/index.html`). MDX renders inside `<base>/storybook/iframe.html`, so a
 *    root-relative `/prototype/` misses the repo segment and `./prototype/` lands inside
 *    Storybook. The site root is worked out from Storybook's own base (`import.meta.env.BASE_URL`,
 *    `/tf-birdie-ds-v1/storybook/` in a build) so the links still hold if the layout changes.
 *  - **Locally**, the prototype is a separate Vite server (`npm run dev:app`), on another port, so
 *    no relative path can reach it. Its origin is `VITE_PROTOTYPE_ORIGIN`, default
 *    `http://localhost:5181`.
 *
 * They open in a new tab: a same-frame link would load the whole POS inside the docs iframe.
 *
 * Every prototype page opens on a **device stage** (`app/src-presenter/`): the app in a device
 * frame, with the presenter's device panel in the corner. `?device=` picks the device and
 * `?presenter=0` hides the panel. Both go in the query, before the `#/route`.
 */

/* ------------------------------------------------------------------ surfaces */

export type PrototypeVersion = "v1" | "v2";
export type PrototypeApp = "tablet" | "mobile";

/**
 * The published prototypes. One Vite build, four HTML entries over **one store** (same reducer,
 * same cart, same tee sheet), all under `prototype/`. **V1** is frozen at the shape it ships
 * today; **V2** (from Oct 30, `app/src-v2/`) is where new work lands, so the two open side by side.
 * Plus the site's landing page, which only exists on Pages.
 */
export const SURFACES = {
    "v1-tablet": {
        dir: "prototype",
        file: "",
        app: "tablet",
        version: "v1",
        label: "V1 tablet",
        device: "Counter terminal, opens on the Clover Mini at 1280×800",
        detail: "The counter terminal as it ships today, frozen so V2 can be diffed against it. PIN: any four digits.",
    },
    "v1-mobile": {
        dir: "prototype",
        file: "mobile.html",
        app: "mobile",
        version: "v1",
        label: "V1 handheld",
        device: "Handheld, opens on the Quest at 360×800",
        detail: "The same app laid out for a phone held in one hand. Same PIN, same store, same routes as the V1 tablet.",
    },
    "v2-tablet": {
        dir: "prototype",
        file: "v2.html",
        app: "tablet",
        version: "v2",
        label: "V2 tablet",
        device: "Counter terminal, opens on the Clover Mini at 1280×800",
        detail: "Where new work lands: the bay sheet rebuilt (every dialog has an address), plus Clinics, Memberships and Refunds.",
    },
    "v2-mobile": {
        dir: "prototype",
        file: "v2-mobile.html",
        app: "mobile",
        version: "v2",
        label: "V2 handheld",
        device: "Handheld, opens on the Quest at 360×800",
        detail: "The V2 build on the handheld.",
    },
    site: {
        dir: "",
        file: "",
        app: null,
        version: null,
        label: "The landing page",
        device: "Pages only",
        detail: "The site root: Storybook and the four prototypes on one page.",
    },
} as const satisfies Record<
    string,
    {
        dir: string;
        file: string;
        app: PrototypeApp | null;
        version: PrototypeVersion | null;
        label: string;
        device: string;
        detail: string;
    }
>;

export type CanonicalSurfaceId = keyof typeof SURFACES;
export type PrototypeSurfaceId = Exclude<CanonicalSurfaceId, "site">;

/** Short ids, matching the four entry files. New links should prefer the canonical ids above. */
export const SURFACE_ALIASES = {
    prototype: "v1-tablet",
    mobile: "v1-mobile",
    v2: "v2-tablet",
} as const satisfies Record<string, CanonicalSurfaceId>;

export type SurfaceId = CanonicalSurfaceId | keyof typeof SURFACE_ALIASES;

const resolveSurface = (id: SurfaceId): CanonicalSurfaceId =>
    id in SURFACE_ALIASES ? SURFACE_ALIASES[id as keyof typeof SURFACE_ALIASES] : (id as CanonicalSurfaceId);

/** The surface for an app and a version: `prototypeSurface('mobile', 'v2')` is `v2-mobile`. */
export const prototypeSurface = (app: PrototypeApp, version: PrototypeVersion): PrototypeSurfaceId => `${version}-${app}`;

/** The deployed site, for links that only exist there (the landing page in dev). */
export const PAGES_ORIGIN = "https://jg-tenfore.github.io/tf-birdie-ds-v1/";

/** `true` in `storybook dev`, `false` in `storybook build` (Vite's own flag). */
const IS_DEV = Boolean(import.meta.env?.DEV);

/** The prototype dev server (`npm run dev:app`). One server: the four apps, and the two tables prototypes. */
export const DEV_PROTOTYPE_ORIGIN = ((import.meta.env?.VITE_PROTOTYPE_ORIGIN as string | undefined) ?? "http://localhost:5181").replace(
    /\/$/,
    "",
);

/**
 * The site root in a build, from Storybook's base: `/tf-birdie-ds-v1/storybook/` gives
 * `/tf-birdie-ds-v1/`. If Storybook ever moves to the site root, the base is the root.
 */
const SITE_ROOT = (() => {
    const base = (import.meta.env?.BASE_URL as string | undefined) ?? "/";
    return base.endsWith("storybook/") ? base.slice(0, -"storybook/".length) : base;
})();

/**
 * The URL of a surface, plus a deep link inside it (`#/teesheet`), for this environment. The docs
 * kit builds on it; nothing else should assemble a prototype URL by hand.
 */
export function surfaceUrl(id: SurfaceId, path = ""): string {
    const sid = resolveSurface(id);
    const surface = SURFACES[sid];

    if (sid === "site") return IS_DEV ? `${PAGES_ORIGIN}${path}` : `${SITE_ROOT}${path}`;
    if (IS_DEV) return `${DEV_PROTOTYPE_ORIGIN}/${surface.file}${path}`;
    return `${SITE_ROOT}${surface.dir}/${surface.file}${path}`;
}

/**
 * The tables prototypes (Dec 22): `tables.html` for the counter terminal and `tables-mobile.html`
 * for the handheld, two more entries in the same build. They are not among the `SURFACES` because
 * they are not full apps: no PIN, no store, no routes. They show the new tables experience alone,
 * and take the screen, the scope and the device in the address.
 */
export const TABLES_PROTOTYPE_FILES = { tablet: "tables.html", handheld: "tables-mobile.html" } as const;

export type TablesPrototypeDevice = "clover-mini" | "large-display" | "quest-handheld" | "clover-flex" | "phone-canvas";

export function tablesPrototypeUrl({
    app = "tablet",
    view = "floor",
    scope = "v1",
    device,
}: {
    app?: keyof typeof TABLES_PROTOTYPE_FILES;
    /** The tablet's screen. The handheld has one. */
    view?: "floor" | "builder";
    scope?: "v1" | "v2";
    /** Omit for the app's own default: the Clover Mini, or the Quest handheld. */
    device?: TablesPrototypeDevice;
} = {}): string {
    const query = `?${app === "tablet" ? `view=${view}&` : ""}scope=${scope}${device ? `&device=${device}` : ""}`;
    const file = TABLES_PROTOTYPE_FILES[app];
    if (IS_DEV) return `${DEV_PROTOTYPE_ORIGIN}/${file}${query}`;
    return `${SITE_ROOT}prototype/${file}${query}`;
}

/* -------------------------------------------------------------------- routes */

/**
 * Sign-in. Every route below needs an operator, and the store lives in memory only, so a deep
 * link opened **in a fresh tab** lands on the PIN pad first, and after the PIN the app goes to
 * Pro Shop, not back to the link. Sign in once, then paste or click the link in that same tab
 * (a hash change keeps the store). Any four digits work; the docs say 1234.
 */
export const SIGN_IN_PIN = "1234";

export type RouteArea = "Sign-in" | "Selling" | "Tee sheet" | "Sheets" | "Restaurant" | "Customers" | "Operations" | "Settings";

export interface PrototypeRoute {
    /** The route pattern, as written in the app's route table. */
    path: string;
    /** What it is, in a few words. */
    title: string;
    area: RouteArea;
    /** A concrete link for a pattern with parameters, against the seed data. */
    example?: string;
    /** The surfaces that have it. */
    on: readonly PrototypeSurfaceId[];
    note?: string;
}

const ALL: readonly PrototypeSurfaceId[] = ["v1-tablet", "v1-mobile", "v2-tablet", "v2-mobile"];
const V2_TABLET: readonly PrototypeSurfaceId[] = ["v2-tablet"];

/**
 * Every route in the prototypes, from `app/src/app.tsx`, `app/src/mobile-app.tsx` (and its
 * `mobile/routes/*` barrels) and their `app/src-v2/` copies. All four builds use a `HashRouter`,
 * so a link is `<entry>#<path>`, and the paths are character-identical across tablet and handheld:
 * `#/teesheet/7:10 AM` is the same tee time on either device. Unknown paths go to `#/signin`.
 */
export const PROTOTYPE_ROUTES: readonly PrototypeRoute[] = [
    {
        path: "/signin",
        title: "PIN sign-in",
        area: "Sign-in",
        on: ALL,
        note: "Where every build opens, and where any route goes without an operator.",
    },

    { path: "/proshop", title: "Pro Shop", area: "Selling", on: ALL, note: "Where sign-in lands." },
    { path: "/quickorder", title: "Quick Order", area: "Selling", on: ALL },
    { path: "/combos", title: "Combos", area: "Selling", on: ALL },
    { path: "/pay", title: "Payment", area: "Selling", on: ALL, note: "Takes the cart as it stands; ring something up first." },

    { path: "/teesheet", title: "Tee sheet", area: "Tee sheet", on: ALL },
    { path: "/teesheet/:time", title: "Tee time detail", area: "Tee sheet", example: "/teesheet/7:10 AM", on: ALL },
    { path: "/teesheet/:time/:index/edit", title: "Edit a player", area: "Tee sheet", example: "/teesheet/7:10 AM/0/edit", on: ALL },
    {
        path: "/teesheet/:time/:index/cartsignout",
        title: "Cart sign-out",
        area: "Tee sheet",
        example: "/teesheet/7:10 AM/0/cartsignout",
        on: ALL,
    },
    {
        path: "/teesheet/:time/:index/raincheck",
        title: "Create a raincheck",
        area: "Tee sheet",
        example: "/teesheet/7:10 AM/0/raincheck",
        on: ALL,
    },

    { path: "/coursheet", title: "Court sheet", area: "Sheets", on: ALL, note: "Spelled `coursheet` in the app; keep it." },
    {
        path: "/coursheet/:resource/:time",
        title: "Court reservation",
        area: "Sheets",
        example: "/coursheet/Tennis Court 1/6:00 AM",
        on: ALL,
    },
    { path: "/baysheet", title: "Bay sheet", area: "Sheets", on: ALL },
    {
        path: "/baysheet/*",
        title: "Bay sheet dialogs",
        area: "Sheets",
        example: "/baysheet/reservation/r-7",
        on: V2_TABLET,
        note: "Every bay sheet dialog has an address; see `BAY_SHEET_DIALOG_LINKS`.",
    },
    { path: "/reservations", title: "Restaurant reservations", area: "Restaurant", on: ALL },
    { path: "/orderstips", title: "Orders and tips", area: "Restaurant", on: ALL },
    { path: "/tabs", title: "Tabs", area: "Restaurant", on: ALL },
    { path: "/tabs/:id", title: "Tab detail", area: "Restaurant", example: "/tabs/t-4128", on: ALL },
    { path: "/tables", title: "Tables", area: "Restaurant", on: ALL },
    { path: "/tablechart", title: "Table chart", area: "Restaurant", on: ALL },

    { path: "/customersearch", title: "Customer search", area: "Customers", on: ALL },
    { path: "/customersearch/:id", title: "Customer record", area: "Customers", example: "/customersearch/458336", on: ALL },
    { path: "/customers/new", title: "New customer", area: "Customers", on: ALL },

    { path: "/giftcards", title: "Gift cards", area: "Operations", on: ALL },
    { path: "/giftcards/new", title: "Create a gift card", area: "Operations", on: ALL },
    { path: "/events", title: "Events", area: "Operations", on: ALL },
    { path: "/events/:id", title: "Event detail", area: "Operations", example: "/events/7186", on: ALL },
    { path: "/inventory", title: "Inventory counts", area: "Operations", on: ALL },
    { path: "/inventory/new", title: "New inventory count", area: "Operations", on: ALL },
    { path: "/inventory/:title", title: "Inventory count", area: "Operations", example: "/inventory/Mid week", on: ALL },
    { path: "/orderlookup", title: "Order lookup", area: "Operations", on: ALL },
    { path: "/timeclock", title: "Time clock", area: "Operations", on: ALL },
    { path: "/shift", title: "Shift", area: "Operations", on: ALL },
    { path: "/clinics", title: "Clinics", area: "Operations", on: V2_TABLET },
    { path: "/memberships", title: "Memberships", area: "Operations", on: V2_TABLET },
    { path: "/refunds", title: "Refunds", area: "Operations", on: V2_TABLET },

    { path: "/settings", title: "Settings", area: "Settings", on: ALL, note: "A placeholder on every build." },
];

/** The V2 tablet's bay sheet dialog addresses, from `app/src-v2/screens/bay-sheet.tsx`. */
export const BAY_SHEET_DIALOG_LINKS: readonly { hash: string; opens: string }[] = [
    { hash: "#/baysheet", opens: "The sheet" },
    { hash: "#/baysheet/book/teal/1100", opens: "A new booking, Teal Bay at 11:00 AM" },
    { hash: "#/baysheet/book/blue/1100?customer=c-6", opens: "The same, with a customer already picked" },
    { hash: "#/baysheet/reservation/r-7", opens: "A standing Tuesday lesson, peeked" },
    { hash: "#/baysheet/reservation/r-7/edit", opens: "The same booking, in the full dialog" },
    { hash: "#/baysheet/newblock/green/1200", opens: "A new block on Green Bay at noon" },
    { hash: "#/baysheet/block/bl-1", opens: "The league-night block" },
];

/** A route as a hash: `/teesheet/7:10 AM` → `#/teesheet/7:10%20AM`. */
export const routeHash = (path: string) => `#${encodeURI(path)}`;

/** Every route a surface has. */
export const routesOn = (surface: PrototypeSurfaceId) => PROTOTYPE_ROUTES.filter((r) => r.on.includes(surface));

/* ------------------------------------------------------------------ buttons */

/**
 * Docs pages render outside the MUI theme (MDX isn't wrapped by the story decorators), so these
 * links style themselves from the token layer. One `<style>` block carries hover and focus.
 */
const BUTTON_CSS = `
.birdie-link-btn {
  display: inline-flex; align-items: center; gap: 6px;
  border-radius: ${radius.pill}px; font-family: ${fontFamily.sans};
  font-weight: 600; text-decoration: none !important; white-space: nowrap;
  transition: background-color 100ms linear, box-shadow 100ms linear, border-color 100ms linear;
  border: 1.5px solid transparent; line-height: 1.2; vertical-align: middle;
}
.birdie-link-btn:focus-visible { outline: 2px solid ${brand[600]}; outline-offset: 2px; }
.birdie-link-btn--md { padding: 10px 18px; font-size: 14px; }
.birdie-link-btn--sm { padding: 5px 12px; font-size: 13px; }
.birdie-link-btn--filled { background: ${brand[600]}; color: #fff !important; }
.birdie-link-btn--filled:hover { background: ${brand[700]}; box-shadow: 0 1px 2px rgba(16,24,40,.08), 0 1px 3px 1px rgba(16,24,40,.06); }
.birdie-link-btn--tonal { background: ${brand[100]}; color: ${brand[900]} !important; }
.birdie-link-btn--tonal:hover { border-color: ${brand[600]}; }
.birdie-link-btn--outlined { background: #fff; color: ${neutral[900]} !important; border-color: ${neutral[300]}; }
.birdie-link-btn--outlined:hover { background: ${neutral[100]}; border-color: ${neutral[400]}; }
.birdie-link-btn svg { flex-shrink: 0; }
`;

/** React 19 hoists and dedupes `<style>` with `href` + `precedence`, so this renders once. */
const ButtonStyles = () => (
    <style href="birdie-link-btn" precedence="default">
        {BUTTON_CSS}
    </style>
);

/** The ↗ that marks a link as opening another app in a new tab. */
const OpenInNewIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        <path d="M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z" />
    </svg>
);

export type LinkButtonTone = "filled" | "tonal" | "outlined";

/**
 * A link to a published prototype, styled as a pill button so the way out of the docs is
 * unmistakable. `size="md"` for a launchpad, `sm` inline in tables and lists; `plain` for a text link.
 */
export function SiteLink({
    to,
    path = "",
    children,
    tone = "tonal",
    size = "sm",
    plain = false,
}: {
    to: SurfaceId;
    /** Appended to the surface root, e.g. a deep link like `#/teesheet`. */
    path?: string;
    children: ReactNode;
    tone?: LinkButtonTone;
    size?: "sm" | "md";
    plain?: boolean;
}) {
    const href = surfaceUrl(to, path);
    if (plain) {
        return (
            <a href={href} target="_blank" rel="noreferrer">
                {children}
            </a>
        );
    }
    return (
        <>
            <ButtonStyles />
            <a href={href} target="_blank" rel="noreferrer" className={`birdie-link-btn birdie-link-btn--${tone} birdie-link-btn--${size}`}>
                {children}
                <OpenInNewIcon />
            </a>
        </>
    );
}

/**
 * A deep link into a prototype, shown as code: `<DeepLink hash="#/teesheet" />`. A route path
 * works too (`hash="/teesheet/7:10 AM"`); it is encoded. Defaults to the V1 tablet.
 */
export function DeepLink({ hash, to = "v1-tablet", children }: { hash: string; to?: SurfaceId; children?: ReactNode }) {
    const h = hash.startsWith("#") ? hash : routeHash(hash);
    return (
        <SiteLink to={to} path={h} plain>
            <code>{children ?? decodeURI(h)}</code>
        </SiteLink>
    );
}

/** The prototypes as a linked list, one row per surface, for one app or both. */
export function PrototypeLinks({ app }: { app?: PrototypeApp } = {}) {
    const ids = (Object.keys(SURFACES) as CanonicalSurfaceId[]).filter((id) => id !== "site" && (!app || SURFACES[id].app === app));
    return (
        <ul style={{ listStyle: "none", paddingLeft: 0 }}>
            {ids.map((id) => (
                <li key={id} style={{ marginBottom: 10 }}>
                    <SiteLink to={id}>{SURFACES[id].label}</SiteLink> {SURFACES[id].detail}
                </li>
            ))}
        </ul>
    );
}

const LAUNCH_GROUPS: { title: string; spec: string; body: string; links: { to: PrototypeSurfaceId; label: string }[] }[] = [
    {
        title: "Tablet",
        spec: "Clover Mini 1280×800, or the 21.5″ large display",
        body: "The POS at the counter: register, tee sheet, court and bay sheets, the restaurant, operations. Pick the device from the panel in the bottom right corner.",
        links: [
            { to: "v1-tablet", label: "Open V1" },
            { to: "v2-tablet", label: "Open V2" },
        ],
    },
    {
        title: "Handheld",
        spec: "Quest 360×800, Clover Flex 360×720, or the 402×797 canvas",
        body: "The same app, the same store and the same routes, laid out for one hand. Pick the handheld from the same panel.",
        links: [
            { to: "v1-mobile", label: "Open V1" },
            { to: "v2-mobile", label: "Open V2" },
        ],
    },
];

/** Both apps as cards of buttons, so nobody has to find a link inside a table to leave the docs. */
export function PrototypeLaunchpad() {
    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16, margin: "24px 0 32px" }}>
            {LAUNCH_GROUPS.map((g) => (
                <section
                    key={g.title}
                    style={{
                        border: `1.5px solid ${neutral[200]}`,
                        borderRadius: radius.lg,
                        padding: 20,
                        background: neutral[50],
                        display: "flex",
                        flexDirection: "column",
                        gap: 12,
                        fontFamily: fontFamily.sans,
                    }}
                >
                    <div>
                        <div style={{ fontSize: 17, fontWeight: 700, color: neutral[900] }}>{g.title}</div>
                        <div style={{ fontSize: 12, fontWeight: 700, color: brand[700], marginTop: 2 }}>{g.spec}</div>
                    </div>
                    <div style={{ fontSize: 13, lineHeight: 1.5, color: neutral[600], flex: 1 }}>{g.body}</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "stretch" }}>
                        {g.links.map((l, i) => (
                            <SiteLink key={l.to} to={l.to} size="md" tone={i === 0 ? "filled" : "tonal"}>
                                <span style={{ flex: 1 }}>{l.label}</span>
                            </SiteLink>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
}
