#!/usr/bin/env node
/**
 * Generates src/stories/prototypes/screen-index-data.ts: the rows behind Prototypes › Tablet ›
 * Screen index, Prototypes › Mobile › Screen index and Prototypes › Flows › Overview.
 * Same job as tf-birdie-ds-v2's script of the same name, fitted to v1's tree.
 *
 * Regenerate after adding, renaming or moving a prototype story, or a review folder:
 *   1. Storybook running:  npx storybook dev -p 6025 --no-open
 *   2. node scripts/gen-screen-index.mjs           (STORYBOOK_URL=… to point elsewhere)
 *
 * Check mode, for CI or before a commit: writes nothing, fails if the committed file differs.
 *   node scripts/gen-screen-index.mjs --check
 *   STORYBOOK_INDEX=dist/storybook/index.json node scripts/gen-screen-index.mjs --check
 *
 * What it does:
 *   - Reads /index.json from the running Storybook (or STORYBOOK_INDEX). Its order is the sidebar's.
 *   - Keeps every story under "Prototypes/Tablet/" and "Prototypes/Mobile/", grouped by area (the
 *     third title segment) in the order of TABLET_AREAS / MOBILE_AREAS below; sidebar order inside
 *     an area. An area that isn't in the list fails the run, so a misspelt folder can't drift.
 *   - Description, first match wins: DESCRIPTIONS below → the story's parameters.docs.description
 *     .story → the JSDoc right above its export → for a file with one story, the JSDoc above its
 *     `meta` → "<topic>: <story name>.".
 *   - Route: the prototype hash route that opens the same screen, from ROUTE_RULES below. Every
 *     route is checked against PROTOTYPE_ROUTES in src/stories/SiteLink.tsx (and must be on the V1
 *     builds); a pattern with parameters uses that table's example.
 *   - Flows: every story and docs page under "Prototypes/Flows/<flow>/", by step, plus the review
 *     folders (Reviews/<Mon D – Topic>/Summary) that touched each flow, newest first.
 *
 * Edit descriptions and routes HERE, not in the generated file.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import * as prettier from "prettier";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "src/stories/prototypes/screen-index-data.ts");
const BASE = (process.env.STORYBOOK_URL ?? "http://localhost:6025").replace(/\/$/, "");
const CHECK = process.argv.includes("--check");

async function readIndex() {
    if (process.env.STORYBOOK_INDEX) return JSON.parse(fs.readFileSync(process.env.STORYBOOK_INDEX, "utf8"));
    const res = await fetch(`${BASE}/index.json`).catch(() => null);
    if (!res?.ok) {
        console.error(
            `Couldn't read ${BASE}/index.json. Start Storybook first (npx storybook dev -p 6025 --no-open), or set STORYBOOK_INDEX.`,
        );
        process.exit(1);
    }
    return res.json();
}

/* -------------------------------------------------------------------- areas */

const ROOTS = { tablet: "Prototypes/Tablet/", mobile: "Prototypes/Mobile/" };

/** The order the index pages list areas in: the tablet's nav order, Sign-in last. */
const TABLET_AREAS = [
    "Global Nav",
    "Pro Shop",
    "Tee Sheet",
    "Court Sheet",
    "Bay Sheet",
    "Quick Order",
    "Tabs",
    "Tables",
    "Reservations",
    "Orders & Tips",
    "Table Chart",
    "Customer Search",
    "Order Lookup",
    "Time Clock",
    "Gift Cards",
    "Events",
    "Inventory",
    "Shift",
    "Checkout",
    "Sign-in",
];
/** The phone has the same areas under the same names, less the drawer; its PIN lock sits in Sign-in and its tip flow in Checkout. */
const MOBILE_AREAS = TABLET_AREAS.filter((a) => a !== "Global Nav");
const AREAS = { tablet: TABLET_AREAS, mobile: MOBILE_AREAS };

/* --------------------------------------------------------------- overrides */

/** One line about the state a story shows, where its own comment doesn't lead with one. Keyed by story id. */
const DESCRIPTIONS = {
    "prototypes-tablet-global-nav-navigation-drawer--open":
        "The drawer open over Pro Shop: every destination, grouped as the app groups them.",
    "prototypes-tablet-global-nav-navigation-drawer--closed": "The drawer closed: the screen as staff see it between trips to the menu.",
    "prototypes-tablet-global-nav-navigation-drawer--contents": "The drawer’s list on its own, for reading every label and group.",
    "prototypes-tablet-sign-in-pin-sign-in--default":
        "The shipping app’s first screen: the course mark, one PIN field and a green SIGN IN, typed on the soft keyboard.",
    "prototypes-tablet-sign-in-pin-sign-in--pin-entered": "The same screen with a PIN typed in, masked, and SIGN IN ready.",
    "prototypes-tablet-sign-in-log-in--default":
        "The manager’s terminal sign-in: email and password, run when a tablet is set up or after a full sign-out.",
    "prototypes-tablet-sign-in-log-in--error": "The same sign-in after a wrong email or password.",
    "prototypes-tablet-sign-in-sign-up--default":
        "A shift lead adds someone to the roster: name and role side by side, above the keyboard.",
    "prototypes-tablet-sign-in-sign-up--creating": "The new staff account being created, once the PIN is set.",
    "prototypes-tablet-sign-in-forgot-password--request":
        "Password recovery for the terminal account starts with a reset email. A forgotten PIN never comes here.",
    "prototypes-tablet-sign-in-forgot-password--check-email": "The reset email is on its way.",
    "prototypes-tablet-sign-in-forgot-password--set-new-password": "Choosing the new password from the reset link.",
    "prototypes-tablet-sign-in-forgot-password--password-reset": "Done: the password is changed and the terminal can sign in again.",
    "prototypes-tablet-sign-in-verification--code-entry":
        "The six-digit code that enrols a tablet to the club, in boxes big enough to read across a counter.",
    "prototypes-tablet-sign-in-verification--invalid-code": "The same boxes after a code that doesn’t match.",
    "prototypes-tablet-sign-in-verification--email-verification": "Verifying the terminal by email instead.",
    "prototypes-tablet-sign-in-verification--success": "The tablet is enrolled.",
    "prototypes-mobile-tee-sheet-dialogs--group-notes":
        "The group notes dialog as a full screen, against the whole booking rather than one player.",
    "prototypes-mobile-tee-sheet-dialogs--tee-time-notes": "Notes on the tee time itself, as a full screen.",
    "prototypes-mobile-tables-floor-service--drilled": "A table’s menu drilled into Beers: a sub-list replaces the categories.",
    "prototypes-mobile-order-lookup-order-search--search":
        "The screen as it opens: scoped to today and the signed-in course, nothing filled in.",
    "prototypes-mobile-orders-tips-tips-ledger--no-tippable-payments": "A day with no card payments to tip, so there is nothing to adjust.",
};

/* ------------------------------------------------------------------- routes */

/**
 * The prototype route for a screen: the first rule whose area matches and whose test matches
 * "<topic> <name>" wins. `null` means the prototype has no screen for it (say so, don't guess).
 */
const ROUTE_RULES = [
    { area: "Global Nav", route: "/proshop" },
    { area: "Pro Shop", route: "/proshop" },
    { area: "Tee Sheet", test: /edit reservation/i, route: "/teesheet/:time/:index/edit" },
    { area: "Tee Sheet", test: /cart sign out/i, route: "/teesheet/:time/:index/cartsignout" },
    { area: "Tee Sheet", test: /raincheck/i, route: "/teesheet/:time/:index/raincheck" },
    { area: "Tee Sheet", test: /tee time detail|dialog/i, route: "/teesheet/:time" },
    { area: "Tee Sheet", route: "/teesheet" },
    { area: "Court Sheet", route: "/coursheet" },
    { area: "Bay Sheet", route: "/baysheet" },
    { area: "Quick Order", test: /combos/i, route: "/combos" },
    { area: "Quick Order", route: "/quickorder" },
    { area: "Tabs", test: /tab detail/i, route: "/tabs/:id" },
    { area: "Tabs", route: "/tabs" },
    { area: "Tables", route: "/tables" },
    { area: "Reservations", route: "/reservations" },
    { area: "Orders & Tips", route: "/orderstips" },
    { area: "Table Chart", route: "/tablechart" },
    { area: "Customer Search", test: /customer record|customer profile/i, route: "/customersearch/:id" },
    { area: "Customer Search", route: "/customersearch" },
    { area: "Order Lookup", route: "/orderlookup" },
    { area: "Time Clock", route: "/timeclock" },
    { area: "Gift Cards", route: "/giftcards" },
    { area: "Events", test: /event order/i, route: "/events/:id" },
    { area: "Events", route: "/events" },
    { area: "Inventory", test: /new count/i, route: "/inventory/new" },
    { area: "Inventory", test: /count detail/i, route: "/inventory/:title" },
    { area: "Inventory", route: "/inventory" },
    { area: "Shift", route: "/shift" },
    // The tip flow is a takeover inside payment; the prototype has no address for it.
    { area: "Checkout", test: /^tipping /i, route: null },
    { area: "Checkout", route: "/pay" },
    { area: "Sign-in", test: /pin sign in|pin lock/i, route: "/signin" },
    // Log in, Sign up, Forgot password and Verification are not in the prototype: it starts at the PIN pad.
    { area: "Sign-in", route: null },
];

/** PROTOTYPE_ROUTES from SiteLink.tsx: path → { example, onV1 }. */
const readRoutes = () => {
    const src = fs.readFileSync(path.join(ROOT, "src/stories/SiteLink.tsx"), "utf8");
    const block = src.slice(src.indexOf("export const PROTOTYPE_ROUTES"), src.indexOf("export const BAY_SHEET_DIALOG_LINKS"));
    const routes = new Map();
    for (const chunk of block.split(/\{\s*path: /).slice(1)) {
        const p = /^"([^"]+)"/.exec(chunk)?.[1];
        const example = /example: "([^"]+)"/.exec(chunk)?.[1];
        const on = /on: ([A-Z_0-9]+)/.exec(chunk)?.[1];
        if (p) routes.set(p, { example, onV1: on === "ALL" });
    }
    if (routes.size < 30) throw new Error(`Read only ${routes.size} routes from SiteLink.tsx`);
    return routes;
};
const ROUTES = readRoutes();

const routeFor = (area, topic, name) => {
    const rule = ROUTE_RULES.find((r) => r.area === area && (!r.test || r.test.test(`${topic} ${name}`)));
    if (!rule) throw new Error(`No ROUTE_RULES entry for area "${area}"`);
    if (rule.route === null) return null;
    const known = ROUTES.get(rule.route);
    if (!known) throw new Error(`Route ${rule.route} is not in PROTOTYPE_ROUTES (SiteLink.tsx)`);
    if (!known.onV1) throw new Error(`Route ${rule.route} is not on the V1 builds`);
    if (rule.route.includes(":") && !known.example) throw new Error(`Route ${rule.route} has parameters but no example`);
    return rule.route.includes(":") ? known.example : rule.route;
};

/* ------------------------------------------------------------------ helpers */

const clean = (s) =>
    s
        .replace(/^\s*\*\s?/gm, "")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/\*\*|__/g, "")
        .replace(/(^|[\s(])\*([^*\s][^*]*?)\*(?=[\s).,;:!?]|$)/g, "$1$2")
        .replace(/`/g, "")
        .replace(/\*/g, "")
        .replace(/\\(["'`])/g, "$1")
        .replace(/\s+/g, " ")
        .trim();

const sentences = (s) => s.split(/(?<=[.!?…])\s+(?=[A-Z0-9(“"‘'*])/);
const words = (s) => s.split(/\s+/).filter(Boolean).length;

/** One line: the first sentence, or the first two when the first is a short lead-in. */
const oneLine = (text) => {
    const ss = sentences(text);
    let line = ss[0] ?? "";
    let i = 1;
    if (words(line) <= 6 && ss[i]) line = `${line} ${ss[i++]}`;
    const open = (t) => (t.match(/"/g) ?? []).length % 2 === 1 || (t.match(/“/g) ?? []).length > (t.match(/”/g) ?? []).length;
    while (open(line) && ss[i] && words(line) < 40) line = `${line} ${ss[i++]}`;
    if (words(line) > 32)
        line = `${line
            .split(/\s+/)
            .slice(0, 30)
            .join(" ")
            .replace(/[,;:—–-]$/, "")}…`;
    return line;
};

/** Drop a bold lead-in that only names the story or its folder ("**Mobile Screens — 1-proshop.**"). */
const dropLeadIn = (raw, names) => {
    // Only a lead-in that ends in a full stop is a label; "**List view** — the default" is a sentence.
    const m = /^\s*\*\*([^*]+?)(?:\.\*\*|\*\*\.)\s*/.exec(raw.replace(/^\s*\*\s?/gm, ""));
    if (!m) return raw.replace(/^\s*\*\s?/gm, "");
    const lead = m[1].toLowerCase();
    const body = raw.replace(/^\s*\*\s?/gm, "").slice(m[0].length);
    if (/mobile screens|app screens/.test(lead) || names.some((n) => n.toLowerCase() === lead)) return body;
    return raw.replace(/^\s*\*\s?/gm, "");
};

/**
 * Drop an opening phrase that only repeats the card's title ("Customer Notes. A free-text note …",
 * "Tee time detail — 5:58 PM, a foursome."), when something is left after it.
 */
const dropEcho = (line, names) => {
    const m = /^([^.—–:]{3,60}?)(?:\.\s+|\s+[—–]\s+|:\s+)(.+)$/.exec(line);
    if (!m) return line;
    const head = m[1].trim().toLowerCase();
    const echoes = names.some((n) => {
        const name = n.toLowerCase();
        return name === head || name.includes(head) || head.includes(name);
    });
    if (!echoes || m[2].split(/\s+/).length < 3) return line;
    return m[2].charAt(0).toUpperCase() + m[2].slice(1);
};

const jsdocBefore = (src, index) => {
    const before = src.slice(0, index);
    const start = before.lastIndexOf("/**");
    const end = before.lastIndexOf("*/");
    if (start >= 0 && end > start && before.slice(end + 2).trim() === "") return before.slice(start + 3, end);
    return null;
};

/** The story's own description: parameters.docs.description.story, or the JSDoc above its export. */
const storyDescription = (src, exportName) => {
    const m = new RegExp(`export const ${exportName}\\b`).exec(src);
    if (!m) return null;
    const rest = src.slice(m.index + 1);
    const stop = rest.search(/\n(?:export |\/\*\*|const |function |type )/);
    const body = stop < 0 ? rest : rest.slice(0, stop);
    const sd = /story:\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/.exec(body);
    if (sd) return sd[1].slice(1, -1);
    return jsdocBefore(src, m.index);
};

/** The JSDoc above `const meta`, for a file that holds one story. */
const metaDescription = (src) => {
    const m = /\nconst meta\b/.exec(src);
    return m ? jsdocBefore(src, m.index + 1) : null;
};

const srcCache = new Map();
const source = (p) => {
    if (!srcCache.has(p)) srcCache.set(p, fs.readFileSync(path.join(ROOT, p), "utf8"));
    return srcCache.get(p);
};

/* --------------------------------------------------------------------- main */

const index = await readIndex();
const entries = Object.values(index.entries);
const known = new Set(entries.map((e) => e.id));

const stale = Object.keys(DESCRIPTIONS).filter((k) => !known.has(k));
if (stale.length) throw new Error(`DESCRIPTIONS keys that are no longer stories:\n  ${stale.join("\n  ")}`);

const storiesPerFile = new Map();
for (const e of entries) if (e.type === "story") storiesPerFile.set(e.importPath, (storiesPerFile.get(e.importPath) ?? 0) + 1);

const tally = {};
const build = (app) => {
    const root = ROOTS[app];
    const areas = AREAS[app];
    const stories = entries.filter((e) => e.type === "story" && e.title.startsWith(root));
    const rows = stories.map((e) => {
        const [area, ...topicParts] = e.title.slice(root.length).split("/");
        if (!areas.includes(area)) throw new Error(`${e.id}: "${area}" is not a ${app} area (${areas.join(", ")})`);
        const topic = topicParts.join(" / ") || area;
        const src = source(e.importPath);
        const names = [e.name, topic, area];

        let description = DESCRIPTIONS[e.id];
        let from = "override";
        if (!description) {
            const own = storyDescription(src, e.exportName);
            const fromMeta = !own && storiesPerFile.get(e.importPath) === 1 ? metaDescription(src) : null;
            const raw = own ?? fromMeta;
            if (raw) {
                description = dropEcho(dropEcho(oneLine(clean(dropLeadIn(raw, names))), names), names);
                from = own ? "story" : "meta";
            } else {
                description = `${topic}: ${e.name.charAt(0).toLowerCase()}${e.name.slice(1)}.`;
                from = "default";
            }
        }
        tally[`${app} ${from}`] = (tally[`${app} ${from}`] ?? 0) + 1;

        const row = { id: e.id, area, topic, name: e.name, description };
        const route = routeFor(area, topic, e.name);
        if (route) row.route = route;
        return row;
    });
    // Areas in the list's order; sidebar order inside each.
    return rows
        .map((r, i) => [r, i])
        .sort((a, b) => areas.indexOf(a[0].area) - areas.indexOf(b[0].area) || a[1] - b[1])
        .map(([r]) => r);
};

const tablet = build("tablet");
const mobile = build("mobile");
for (const [app, rows] of [
    ["tablet", tablet],
    ["mobile", mobile],
]) {
    const expected = entries.filter((e) => e.type === "story" && e.title.startsWith(ROOTS[app])).length;
    if (rows.length !== expected) throw new Error(`${app}: ${rows.length} rows but ${expected} stories under ${ROOTS[app]}`);
    if (!rows.length) throw new Error(`${app}: no stories under ${ROOTS[app]}`);
}

/* ------------------------------------------------------------- the reviews */

// Folders are "Mon D – Topic". All 2026 so far; a folder from another year carries it ("Jan 6 2027 – …").
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const reviews = entries
    .filter((e) => e.type === "docs" && /^Reviews\/[^/]+\/Summary$/.test(e.title))
    .map((e) => {
        const folder = e.title.split("/")[1];
        const m = folder.match(/^([A-Z][a-z]{2}) (\d{1,2})(?: (\d{4}))? –/);
        if (!m || !MONTHS.includes(m[1])) throw new Error(`Review folder "${folder}" isn't "Mon D – Topic"`);
        const date = `${m[3] ?? "2026"}-${String(MONTHS.indexOf(m[1]) + 1).padStart(2, "0")}-${m[2].padStart(2, "0")}`;
        return { id: e.id, folder, date };
    })
    .sort((a, b) => b.date.localeCompare(a.date));

/* --------------------------------------------------------------- the flows */

/** The five journeys, in the sidebar's order, and the words that mark a review as theirs. */
const FLOWS = [
    { name: "Rainchecks", reviews: /rain ?check/i },
    { name: "Refunds", reviews: /refund/i },
    { name: "Clinics", reviews: /clinic/i },
    { name: "Gift Cards", reviews: /gift card/i },
    { name: "Memberships", reviews: /membership/i },
];
const flows = FLOWS.map(({ name, reviews: match }) => {
    const root = `Prototypes/Flows/${name}/`;
    const own = entries.filter((e) => e.title.startsWith(root));
    const overview = own.find((e) => e.type === "docs" && e.title === `${root}Overview`)?.id;
    if (!overview) throw new Error(`No ${root}Overview docs page`);
    const steps = [];
    for (const e of own.filter((x) => x.type === "story")) {
        const topic = e.title.slice(root.length);
        let s = steps.find((x) => x.topic === topic);
        if (!s) steps.push((s = { topic, stories: [] }));
        s.stories.push({ id: e.id, name: e.name });
    }
    if (!steps.length) throw new Error(`No stories under ${root}`);
    return { name, overview, steps, reviews: reviews.filter((r) => match.test(r.folder)).map((r) => r.id) };
});

/* -------------------------------------------------------------------- write */

const out = `// Generated by scripts/gen-screen-index.mjs. Do not edit by hand.
// Edit descriptions and routes in that script, then run it with Storybook up:
//   node scripts/gen-screen-index.mjs
// ${tablet.length} tablet stories, ${mobile.length} phone stories, ${flows.length} flows, ${reviews.length} reviews.

export interface ScreenIndexRow {
    /** Storybook story id. */
    id: string;
    /** The third title segment: an area of the app. */
    area: string;
    /** The folder under the area, or the area itself when the story sits directly in it. */
    topic: string;
    /** Story name as the sidebar shows it. */
    name: string;
    /** One line on the state the story shows. */
    description: string;
    /** The prototype route that opens the same screen (a path from PROTOTYPE_ROUTES, with its example filled in). */
    route?: string;
}

export interface FlowStep {
    /** The folder under the flow ("1 — Find the order", "Screens"). */
    topic: string;
    stories: { id: string; name: string }[];
}

export interface FlowEntry {
    name: string;
    /** The flow's own Overview docs page. */
    overview: string;
    steps: FlowStep[];
    /** Review Summary pages that changed this flow, newest first. */
    reviews: string[];
}

/** Tablet areas, in the order the index lists them. */
export const TABLET_AREAS = ${JSON.stringify(TABLET_AREAS)} as const;

/** Phone areas, in the order the index lists them. */
export const MOBILE_AREAS = ${JSON.stringify(MOBILE_AREAS)} as const;

export const TABLET_SCREENS: ScreenIndexRow[] = ${JSON.stringify(tablet)};

export const MOBILE_SCREENS: ScreenIndexRow[] = ${JSON.stringify(mobile)};

/** Review folders, newest first: each Summary page's id, its folder name and its date. */
export const REVIEWS: { id: string; folder: string; date: string }[] = ${JSON.stringify(reviews)};

/** The five end-to-end journeys under Prototypes › Flows. */
export const FLOWS: FlowEntry[] = ${JSON.stringify(flows)};
`;

const config = (await prettier.resolveConfig(OUT)) ?? {};
const formatted = await prettier.format(out, { ...config, filepath: OUT });

if (CHECK) {
    const committed = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
    if (committed !== formatted) {
        console.error(`✗ ${path.relative(ROOT, OUT)} is stale. Run node scripts/gen-screen-index.mjs with Storybook up, and commit it.`);
        process.exit(1);
    }
    console.log(`✓ ${path.relative(ROOT, OUT)} is up to date`);
    process.exit(0);
}
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, formatted);

console.log(`✓ ${path.relative(ROOT, OUT)}`);
console.log(`  tablet: ${tablet.length} stories in ${new Set(tablet.map((r) => r.area)).size} areas`);
console.log(`  phone:  ${mobile.length} stories in ${new Set(mobile.map((r) => r.area)).size} areas`);
console.log(`  flows:  ${flows.map((f) => `${f.name} ${f.steps.length} steps, ${f.reviews.length} reviews`).join("; ")}`);
console.log(" ", tally);
