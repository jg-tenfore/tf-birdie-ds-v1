#!/usr/bin/env node
/**
 * One-off regroup of the Storybook sidebar into v2's five roots (Dec 22):
 * Start Here · Prototypes · Design System · Reviews · Archive.
 *
 * Rewrites the `title:` of every CSF file and the `<Meta title>` of every MDX file under
 * src/stories using the ordered prefix rules below (first match wins, so specific rules come
 * first). Old ids keep working through .storybook/static/legacy-redirects.js, whose MOVED map is
 * generated from the before/after index.json by scripts/gen-legacy-redirects.mjs.
 *
 *   node scripts/regroup-122226.mjs          # dry run, prints old → new
 *   node scripts/regroup-122226.mjs --write  # rewrites the files
 */
import { readFileSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";

const R = (from, to) => [from, to];

/** Ordered: the first rule whose `from` is the title or a `from/` prefix of it wins. */
export const RULES = [
    // --- Start Here
    R("Introduction", "Start Here/Overview (old)"),

    // --- Design System
    R("Foundations/Spacing & Layout", "Design System/Styles/Spacing"),
    R("Foundations/Radius & Elevation", "Design System/Styles/Radius"),
    R("Foundations/Prototype Seam", "Design System/Prototype seam"),
    R("Foundations", "Design System/Styles"),
    R("Components", "Design System/Components"),

    // --- Reviews (dated design rounds), newest last here; sort order lives in preview.tsx
    R("Flows/Rainchecks/Aug 20/Overview", "Reviews/Aug 20 – Rainchecks for the whole group/Summary"),
    R("Flows/Rainchecks/Aug 20", "Reviews/Aug 20 – Rainchecks for the whole group"),
    R("Flows/Rainchecks/Aug 24/Overview", "Reviews/Aug 24 – The raincheck nobody can find/Summary"),
    R("Flows/Rainchecks/Aug 24", "Reviews/Aug 24 – The raincheck nobody can find"),
    R("Flows/Rainchecks/Aug 31/Overview", "Reviews/Aug 31 – Rainchecks, the chosen solution/Summary"),
    R("Flows/Rainchecks/Aug 31", "Reviews/Aug 31 – Rainchecks, the chosen solution"),
    R("Flows/Refunds/100626/Overview", "Reviews/Oct 6 – Create a refund as a modal/Summary"),
    R("Flows/Refunds/100626", "Reviews/Oct 6 – Create a refund as a modal"),
    R("Flows/Refunds/100826/Overview", "Reviews/Oct 8 – The chosen refund/Summary"),
    R("Flows/Refunds/100826", "Reviews/Oct 8 – The chosen refund"),
    R("Flows/Clinics/102026/Overview", "Reviews/Oct 20 – Fixing the clinic screens/Summary"),
    R("Flows/Clinics/102026", "Reviews/Oct 20 – Fixing the clinic screens"),
    R("Flows/Clinics/102126/Overview", "Reviews/Oct 21 – Clinics, the party question/Summary"),
    R("Flows/Clinics/102126", "Reviews/Oct 21 – Clinics, the party question"),
    R("Flows/Clinics/102226/Overview", "Reviews/Oct 22 – Clinics, one registration/Summary"),
    R("Flows/Clinics/102226", "Reviews/Oct 22 – Clinics, one registration"),
    R("Flows/Gift Cards/102226/Overview", "Reviews/Oct 22 – Gift cards, cleanup and reload/Summary"),
    R("Flows/Gift Cards/102226", "Reviews/Oct 22 – Gift cards, cleanup and reload"),
    R("Bay Sheet Oct 30/Overview", "Reviews/Oct 30 – Bay sheet/Summary"),
    R("Bay Sheet Oct 30", "Reviews/Oct 30 – Bay sheet"),
    R("Cody to Review/What changed — Nov 2", "Reviews/Nov 2 – Bay sheet for Cody/Summary"),
    R("Cody to Review/What changed — Nov 3", "Reviews/Nov 2 – Bay sheet for Cody/Nov 3 follow-up"),
    R("Cody to Review/Nov 2 — Bay Sheet", "Reviews/Nov 2 – Bay sheet for Cody/Screens"),
    R("Flows/Rainchecks/Nov 11/What changed — Nov 11", "Reviews/Nov 11 – Rainchecks, the opening default/Summary"),
    R("Flows/Rainchecks/Nov 11", "Reviews/Nov 11 – Rainchecks, the opening default"),
    R("Flows/Rainchecks/Nov 12/What changed — Nov 12", "Reviews/Nov 12 – Rainchecks, the settled screen/Summary"),
    R("Flows/Rainchecks/Nov 12", "Reviews/Nov 12 – Rainchecks, the settled screen"),

    // --- Archive (superseded passes)
    R("Flows/Rainchecks/Record & register", "Archive/Rainchecks, record and register"),

    // --- Prototypes › Flows (end-to-end journeys through today's app)
    R("Flows/Clinics/Current state", "Prototypes/Flows/Clinics"),
    R("Flows/Gift Cards/Current state", "Prototypes/Flows/Gift Cards"),
    R("Flows/Memberships/Current state", "Prototypes/Flows/Memberships"),
    R("Flows/Rainchecks", "Prototypes/Flows/Rainchecks"),
    R("Flows/Refunds", "Prototypes/Flows/Refunds"),

    // --- Prototypes › Tablet
    R("App Chrome/Navigation Drawer", "Prototypes/Tablet/Global Nav/Navigation drawer"),
    R("Sign in ∕ Sign up", "Prototypes/Tablet/Sign-in"),
    ...[
        ["1-proshop", "Pro Shop"],
        ["2-teesheet", "Tee Sheet"],
        ["3-coursheet", "Court Sheet"],
        ["4-baysheet", "Bay Sheet"],
        ["5-quickorder", "Quick Order"],
        ["6-tabs", "Tabs"],
        ["7-tables", "Tables"],
        ["8-reservations", "Reservations"],
        ["9-ordersTips", "Orders & Tips"],
        ["10-tablechart", "Table Chart"],
        ["11-customerSearch", "Customer Search"],
        ["12-orderlookup", "Order Lookup"],
        ["13-timeclock", "Time Clock"],
        ["14-giftcards", "Gift Cards"],
        ["15-events", "Events"],
        ["16-inventory", "Inventory"],
        ["17-shift", "Shift"],
        ["checkoutScreens", "Checkout"],
    ].flatMap(([slug, name]) => [
        R(`App Screens/${slug}`, `Prototypes/Tablet/${name}`),
        R(`Mobile Screens/${slug}`, `Prototypes/Mobile/${name}`),
    ]),
    R("Mobile Screens/Overview", "Prototypes/Mobile/Overview (old)"),
    R("Mobile Screens/PIN lock", "Prototypes/Mobile/PIN lock"),
    R("Mobile Screens/Tipping", "Prototypes/Mobile/Tipping"),
];

export function mapTitle(title) {
    for (const [from, to] of RULES) {
        if (title === from) return to;
        if (title.startsWith(`${from}/`)) return to + title.slice(from.length);
    }
    return null;
}

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) {
    const write = process.argv.includes("--write");
    const files = execSync("git ls-files 'src/stories/**/*.stories.tsx' 'src/stories/**/*.mdx' 'src/stories/*.mdx'", {
        encoding: "utf8",
    })
        .split("\n")
        .filter(Boolean);
    const patterns = [/(\btitle: ")([^"]+)(")/, /(<Meta\s+title=")([^"]+)(")/];
    let changed = 0;
    const unmatched = [];
    for (const file of files) {
        const src = readFileSync(file, "utf8");
        let out = src;
        for (const re of patterns) {
            const m = out.match(re);
            if (!m) continue;
            const next = mapTitle(m[2]);
            if (next === null) {
                if (
                    !m[2].startsWith("Start Here") &&
                    !m[2].startsWith("Prototypes") &&
                    !m[2].startsWith("Design System") &&
                    !m[2].startsWith("Reviews") &&
                    !m[2].startsWith("Archive")
                )
                    unmatched.push(`${file}: ${m[2]}`);
                continue;
            }
            console.log(`${m[2]}  →  ${next}`);
            out = out.replace(re, `$1${next}$3`);
        }
        if (out !== src) {
            changed++;
            if (write) writeFileSync(file, out);
        }
    }
    if (unmatched.length) console.log("\nUNMATCHED:\n" + unmatched.join("\n"));
    console.log(`\n${changed} files ${write ? "rewritten" : "would change"}`);
}
