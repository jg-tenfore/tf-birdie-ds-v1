import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

import { touchTarget } from "@/theme/tokens";

const doc: DsDoc = {
    summary: (
        <>
            Three small wayfinding parts: a breadcrumb trail, an inline link and page numbers. Their MUI defaults are too small for a finger
            (a crumb is about 20px tall, a page number 32px, a link only as big as its letters). Birdie gives each one a{" "}
            <strong>48dp hit area</strong>, and keeps them for back-office screens, never a selling flow.
        </>
    ),
    status: "available",
    statusNote: <>No Birdie screen uses them yet. They suit settings, reports and long lists in the back office.</>,
    mui: ["Breadcrumbs", "Link", "Pagination"],
    useFor: [
        <>Breadcrumbs: a settings area three levels deep, so the operator can step back one level.</>,
        <>Pagination: a long back-office table where page 3 is a place to come back to.</>,
        <>Link: a secondary jump inside text, such as View the receipt.</>,
    ],
    dontUseFor: [
        <>The only route to something important: give it a button.</>,
        <>A selling flow: there the next step is always a button in the action bar.</>,
        <>A short list that fits on the screen: no pagination needed.</>,
    ],
    anatomy: [
        { part: "Crumb", description: "A text button with a 48dp row height and side padding; the last crumb is plain text." },
        { part: "Separator", description: "A chevron with 8px either side, so two crumbs never touch." },
        { part: "Page button", description: "48dp square, radius 10; the current page is filled." },
        { part: "Link", description: "Primary colour, underlined, padded to a 48dp hit area." },
    ],
    sizing: [{ size: "All parts", height: `${touchTarget.min}dp`, use: "The touch floor. MUI's defaults sit at 20 to 32px." }],
    behavior: [
        <>Pagination keeps its place: leaving a page and coming back lands on the same page.</>,
        <>Pagination over infinite scroll for back-office tables: a page number can be held and shared.</>,
    ],
    dos: [<>Pad every crumb, link and page button to 48dp.</>, <>Keep the last crumb as plain text: it is where you are.</>],
    donts: [<>Don&rsquo;t ship the MUI default sizes.</>, <>Don&rsquo;t hide an important action behind a text link.</>],
    a11y: [
        <>Breadcrumbs render a nav with aria-label Breadcrumb; the current crumb gets aria-current page.</>,
        <>Pagination buttons get labels such as Go to page 3 from MUI; keep them.</>,
        <>Links are underlined, so they don&rsquo;t rely on colour.</>,
    ],
    decisions: [
        {
            decision: "48dp hit area on every part",
            why: "48dp is the touch floor (CLAUDE.md rule 1); the MUI defaults fall below it (Breadcrumbs, Link & Pagination story).",
        },
        {
            decision: "Pagination over infinite scroll",
            why: "Back-office tables need a position to hold (Breadcrumbs, Link & Pagination story).",
        },
    ],
    tokens: [
        { token: <Code>touchTarget.min</Code>, value: String(touchTarget.min), role: "hit area of every part" },
        { token: <Code>touchTarget.minGap</Code>, value: String(touchTarget.minGap), role: "space around separators" },
    ],
    engineering: {
        import: 'import Breadcrumbs from "@mui/material/Breadcrumbs";\nimport Link from "@mui/material/Link";\nimport Pagination from "@mui/material/Pagination";',
        themeOverride: (
            <>
                No overrides in <Code>birdie-theme.ts</Code> yet. The story sets the 48dp sizes with <Code>sx</Code>; move them into the
                theme when a screen adopts these.
            </>
        ),
        snippet: `<Pagination count={12} page={page} onChange={(_, p) => setPage(p)} size="large"
    sx={{ "& .MuiPaginationItem-root": { minWidth: 48, height: 48, borderRadius: "10px" } }} />`,
    },
    related: [
        { name: "Tabs", id: "design-system-components-navigation-tabs" },
        { name: "Button", id: "design-system-components-actions-button" },
        { name: "Table", id: "design-system-components-layout-structure-table" },
        { name: "Touch Targets", id: "design-system-styles-touch-targets" },
    ],
};

export default doc;
