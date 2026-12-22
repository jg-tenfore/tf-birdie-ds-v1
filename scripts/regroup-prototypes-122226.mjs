#!/usr/bin/env node
/**
 * One-off, kept for the record: the second Dec 22, 2026 regroup, of Prototypes › Tablet and
 * Prototypes › Mobile only.
 *
 * Before it, an area could be a folder of single-story files (Pro Shop), a component (Bay Sheet) or
 * a lone story (Court Sheet), so the sidebar mixed three icons at one level. After it there is one
 * rule, the same one tf-birdie-ds-v2 uses:
 *
 *   area (folder)  →  feature (component)  →  screen or state (story)
 *   Tablet / Tee Sheet / Sheet views / List view
 *
 * Tablet and Mobile use the same area names and the same feature names, so a screen is at the same
 * address on both.
 *
 * What it does, per PLAN row: sets `title`, renames the story export (the id comes from it), sets
 * the story `name`, and renames the file. Files that share a title are numbered (01-, 02-, …)
 * because Storybook lists a component's stories in file order, then export order.
 *
 * It also writes a manifest (old file + export → new file + export) that
 * scripts/gen-legacy-redirects.mjs reads to keep old links working:
 *
 *   node scripts/regroup-prototypes-122226.mjs [--dry]
 *   node scripts/gen-legacy-redirects.mjs <before-index.json> http://localhost:6025/index.json scripts/regroup-prototypes-122226.manifest.json
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const DRY = process.argv.includes("--dry");
const S = "src/stories/";
const T = "Prototypes/Tablet/";
const M = "Prototypes/Mobile/";

/** [file, new file name | null, new title, { OldExport: [NewExport, "new name"] | "new name" }] */
const numbered = (dir, title, rows) =>
    rows.map(([file, exportName, name], i) => [
        `${dir}/${file}.stories.tsx`,
        `${dir}/${String(i + 1).padStart(2, "0")}-${file}.stories.tsx`,
        title,
        { Default: [exportName, name] },
    ]);

const PLAN = [
    // ---------------------------------------------------------------- tablet
    ...numbered("screens/1-proshop", `${T}Pro Shop/Register & order`, [
        ["empty-order", "EmptyOrder"],
        ["scan-mode", "ScanMode"],
        ["items-in-order", "ItemsInOrder"],
        ["overflow-menu", "OverflowMenu"],
    ]),
    ...numbered("screens/2-teesheet", `${T}Tee Sheet/Sheet views`, [
        ["list-view", "ListView"],
        ["list-view-tee-time-menu", "TeeTimeMenu"],
        ["list-view-course-picker", "CoursePicker"],
        ["grid-view", "GridView"],
        ["multi-view", "MultiView"],
        ["back-nine-view", "BackNineView"],
    ]),
    ...numbered("screens/2-teesheet", `${T}Tee Sheet/Tee time detail`, [
        ["detail-foursome", "Foursome", "Foursome"],
        ["detail-paid-pair", "PaidPair", "Paid pair"],
        ["detail-open-time", "OpenTime", "Open time"],
    ]),
    ...numbered("screens/2-teesheet", `${T}Tee Sheet/Dialogs`, [
        ["dialog-reservation-history", "ReservationHistory", "Reservation history"],
        ["dialog-customer-notes", "CustomerNotes", "Customer notes"],
        ["dialog-group-notes", "GroupNotes", "Group notes"],
        ["dialog-tee-time-notes", "TeeTimeNotes", "Tee time notes"],
    ]),
    ...numbered("screens/2-teesheet", `${T}Tee Sheet/Reservation actions`, [
        ["edit-reservation-fees", "EditReservationFees"],
        ["cart-sign-out", "CartSignOut"],
        ["create-raincheck", "CreateRaincheck"],
    ]),
    ...numbered("screens/5-quickorder", `${T}Quick Order/Counter orders`, [
        ["empty-order", "EmptyOrder"],
        ["category-products", "CategoryProducts"],
        ["line-item-menu", "LineItemMenu"],
        ["item-modifiers-cheeses", "ItemModifiers"],
        ["item-modifiers-toppings", "ItemModifiersToppings"],
        ["order-notes-dialog", "OrderNotesDialog"],
        ["screen-overflow-menu", "OverflowMenu"],
    ]),
    ...numbered("screens/6-tabs", `${T}Tabs/Bar tabs`, [
        ["tab-listing", "TabListing"],
        ["tab-detail", "TabDetail"],
        ["tab-detail-line-menu", "TabDetailLineMenu"],
        ["tab-detail-combos", "TabDetailCombos"],
        ["tab-detail-open-food", "TabDetailOpenFood"],
    ]),
    ...numbered("screens/10-tablechart", `${T}Table Chart/Floor plan editor`, [
        ["detached-tables", "DetachedTables"],
        ["room-picker", "RoomPicker"],
        ["empty-room", "EmptyRoom"],
        ["create-table", "CreateTable"],
        ["layout-saved", "LayoutSaved"],
        ["laid-out", "LaidOut"],
    ]),
    ...numbered("screens/11-customerSearch", `${T}Customer Search/Search & profile`, [
        ["empty-search", "EmptySearch"],
        ["search-results", "SearchResults"],
        ["customer-record", "CustomerRecord"],
        ["customer-record-expanded", "CustomerRecordExpanded"],
    ]),
    [
        "screens/11-customerSearch/customer-profile.stories.tsx",
        "screens/11-customerSearch/05-customer-profile.stories.tsx",
        `${T}Customer Search/Search & profile`,
        {
            Default: ["CustomerProfile", "Customer profile"],
            Collapsed: "Customer profile — sections collapsed",
            OnTheSheet: "Customer profile — on the sheet today",
        },
    ],
    ...numbered("screens/16-inventory", `${T}Inventory/Stock counts`, [
        ["count-list", "CountList"],
        ["count-detail", "CountDetail"],
        ["new-count", "NewCount"],
        ["category-picker-open", "CategoryPickerOpen"],
    ]),
    ["screens/court-sheet.stories.tsx", null, `${T}Court Sheet/Court bookings`, { CourtSheet: "Court sheet" }],
    ["screens/bay-sheet.stories.tsx", null, `${T}Bay Sheet/Bay bookings`, {}],
    ["screens/tables.stories.tsx", null, `${T}Tables/Floor service`, {}],
    ["screens/reservations.stories.tsx", null, `${T}Reservations/Table reservations`, {}],
    ["screens/orders-tips.stories.tsx", null, `${T}Orders & Tips/Tips ledger`, { NoTippablePayments: "No tippable payments" }],
    ["screens/order-lookup.stories.tsx", null, `${T}Order Lookup/Order search`, { Search: "Search" }],
    ["screens/time-clock.stories.tsx", null, `${T}Time Clock/Clock in & out`, {}],
    ["screens/gift-cards.stories.tsx", null, `${T}Gift Cards/Card lookup`, {}],
    ["screens/events.stories.tsx", null, `${T}Events/Events & charges`, {}],
    ["screens/shift.stories.tsx", null, `${T}Shift/Drawer & close-out`, { OpenShift: "Open shift" }],
    ["screens/checkout.stories.tsx", null, `${T}Checkout/Payment`, {}],

    // ---------------------------------------------------------------- mobile
    ["mobile-screens/pin-lock.stories.tsx", null, `${M}Sign-in/PIN lock`, {}],
    ["mobile-screens/1-proshop.stories.tsx", null, `${M}Pro Shop/Register & order`, {}],
    // 2-teesheet is split by hand into the same four features as the tablet; see the files.
    ["mobile-screens/3-coursheet.stories.tsx", null, `${M}Court Sheet/Court bookings`, { CourtSheet: "Court sheet" }],
    ["mobile-screens/4-baysheet.stories.tsx", null, `${M}Bay Sheet/Bay bookings`, {}],
    ["mobile-screens/5-quickorder.stories.tsx", null, `${M}Quick Order/Counter orders`, {}],
    ["mobile-screens/6-tabs.stories.tsx", null, `${M}Tabs/Bar tabs`, {}],
    ["mobile-screens/7-tables.stories.tsx", null, `${M}Tables/Floor service`, {}],
    [
        "mobile-screens/8-reservations.stories.tsx",
        null,
        `${M}Reservations/Table reservations`,
        { DayList: "Day list", CreateReservation: "Create reservation" },
    ],
    ["mobile-screens/9-ordersTips.stories.tsx", null, `${M}Orders & Tips/Tips ledger`, { NoTippablePayments: "No tippable payments" }],
    ["mobile-screens/10-tablechart.stories.tsx", null, `${M}Table Chart/Floor plan editor`, {}],
    [
        "mobile-screens/11-customerSearch.stories.tsx",
        null,
        `${M}Customer Search/Search & profile`,
        { Collapsed: "Customer profile — sections collapsed", OnTheSheet: "Customer profile — on the sheet today" },
    ],
    ["mobile-screens/12-orderlookup.stories.tsx", null, `${M}Order Lookup/Order search`, { Search: "Search" }],
    ["mobile-screens/13-timeclock.stories.tsx", null, `${M}Time Clock/Clock in & out`, {}],
    ["mobile-screens/14-giftcards.stories.tsx", null, `${M}Gift Cards/Card lookup`, {}],
    ["mobile-screens/15-events.stories.tsx", null, `${M}Events/Events & charges`, {}],
    ["mobile-screens/16-inventory.stories.tsx", null, `${M}Inventory/Stock counts`, {}],
    ["mobile-screens/17-shift.stories.tsx", null, `${M}Shift/Drawer & close-out`, { OpenShift: "Open shift" }],
    ["mobile-screens/checkoutScreens.stories.tsx", null, `${M}Checkout/Payment`, {}],
    ["mobile-screens/tipping.stories.tsx", null, `${M}Checkout/Tipping`, {}],
];

const manifest = [];
for (const [file, newFile, title, stories] of PLAN) {
    const from = S + file;
    const to = S + (newFile ?? file);
    // Safe to run twice: a file that has already moved is read from its new place.
    const moved = to !== from && !fs.existsSync(from) && fs.existsSync(to);
    let src = fs.readFileSync(moved ? to : from, "utf8");

    const titleRe = /(\btitle: )"Prototypes\/[^"]+"/;
    if (!titleRe.test(src)) throw new Error(`${from}: no title`);
    src = src.replace(titleRe, `$1${JSON.stringify(title)}`);

    for (const [oldExport, change] of Object.entries(stories)) {
        const [newExport, name] = Array.isArray(change) ? change : [oldExport, change];
        const head = new RegExp(`export const ${oldExport}: Story = \\{`);
        manifest.push({ from: `./${from}`, export: oldExport, to: `./${to}`, toExport: newExport });
        if (!head.test(src)) {
            if (new RegExp(`export const ${newExport}: Story = \\{`).test(src)) continue;
            throw new Error(`${from}: no export ${oldExport}`);
        }
        if (name) {
            // The story's own `name:` is the first property; replace it, or add one.
            const withName = new RegExp(`(export const ${oldExport}: Story = \\{\\s*name: )"[^"]*"`);
            src = withName.test(src)
                ? src.replace(withName, `$1${JSON.stringify(name)}`)
                : src.replace(head, `export const ${oldExport}: Story = {\n    name: ${JSON.stringify(name)},`);
        }
        if (newExport !== oldExport) {
            if (new RegExp(`\\b${oldExport}\\b`).test(src.replace(head, "")))
                throw new Error(`${from}: ${oldExport} is used elsewhere in the file`);
            src = src.replace(head, `export const ${newExport}: Story = {`);
        }
    }
    if (to !== from) manifest.push({ from: `./${from}`, export: "*", to: `./${to}`, toExport: "*" });

    console.log(`${file}${newFile ? ` → ${newFile.split("/").pop()}` : ""}  ::  ${title}`);
    if (DRY) continue;
    fs.writeFileSync(moved ? to : from, src);
    if (to !== from && !moved) execFileSync("git", ["mv", from, to]);
}
if (!DRY) fs.writeFileSync("scripts/regroup-prototypes-122226.manifest.json", `${JSON.stringify(manifest, null, 4)}\n`);
console.log(`${PLAN.length} files${DRY ? " (dry run)" : ""}`);
