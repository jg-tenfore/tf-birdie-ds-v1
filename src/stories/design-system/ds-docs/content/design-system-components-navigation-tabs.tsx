import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

import { touchTarget } from "@/theme/tokens";

const doc: DsDoc = {
    summary: (
        <>
            A row of labels that switches the view inside one screen. It is the <strong>primary in-screen switch</strong> on a landscape
            tablet: there is width to spare, so every option is visible and one tap away, with no menu to open first.
        </>
    ),
    status: "available",
    statusNote: (
        <>
            No screen imports MUI&rsquo;s <Code>Tabs</Code>. The raincheck concept draws its own tabs in the shipping app&rsquo;s style,
            shown below.
        </>
    ),
    mui: ["Tabs", "Tab"],
    useFor: [
        <>Two to seven views of the same thing: Available and History, Today and Upcoming.</>,
        <>Full-width tabs across a fixed panel, such as the payment side of checkout.</>,
    ],
    dontUseFor: [
        <>A choice that changes a value: use Toggle Button.</>,
        <>Steps that must happen in order: use Stepper.</>,
        <>Moving between areas of the app: use the navigation drawer.</>,
    ],
    inBirdie: [
        {
            label: "Rain tender, Aug 31 raincheck concept",
            caption: (
                <>
                    Available and History split the rain tender into two full-width tabs under the tender row. The active tab is green with
                    a bar under it.
                </>
            ),
            shot: "reviews-aug-31-rainchecks-the-chosen-solution-1-the-rain-tender--available-common",
            storyId: "reviews-aug-31-rainchecks-the-chosen-solution-1-the-rain-tender--available-common",
        },
    ],
    birdie: [
        {
            name: "RaincheckTabs",
            file: "src/components/concepts/rainchecks/aug-31/raincheck-tender.tsx",
            use: "The concept's tab row, a role=tablist in the shipping app's colours.",
            surface: "tablet",
        },
    ],
    anatomy: [
        { part: "Tab", description: "56dp tall, 16px label, weight 600, sentence case." },
        { part: "Indicator", description: "A bar under the active tab, in the primary colour." },
        { part: "Divider", description: "A 1px rule under the row, so the tabs read as a header for the view." },
    ],
    variants: [
        { name: "Standard", use: "Tabs sized to their labels, left-aligned. Room for six or seven at 1280px.", avoid: "—" },
        { name: "Full width", use: "Inside a fixed panel, two to four tabs sharing the width.", avoid: "More than four labels." },
        { name: "Scrollable", use: "A last resort, when the set can grow.", avoid: "Hiding a tab the operator needs off-screen." },
    ],
    sizing: [{ size: "Tab", height: `${touchTarget.comfortable}dp`, use: "Every tab." }],
    behavior: [
        <>A tap switches the view at once; no confirm.</>,
        <>Each view keeps its scroll and filters when the operator switches away and back.</>,
    ],
    content: [<>One or two words, sentence case: Available, History.</>],
    dos: [<>Keep labels short so all tabs fit.</>, <>Show a count on a tab when it helps the operator decide.</>],
    donts: [<>Don&rsquo;t use ALL CAPS labels.</>, <>Don&rsquo;t reach for scrollable tabs before trimming the set.</>],
    a11y: [
        <>MUI renders role=tablist, tab and tabpanel; keep each Tab linked to its panel with id and aria-controls.</>,
        <>The active tab is marked by the bar and weight, not only colour.</>,
    ],
    decisions: [
        {
            decision: "Tabs over a dropdown",
            why: "Landscape gives horizontal room, so every option can be visible (Tabs story).",
        },
        {
            decision: "56dp tall, 16px, sentence case",
            why: "Comfortable touch tier and the 16px body floor; buttons and tabs are never ALL CAPS (birdie-theme.ts, MuiTab; CLAUDE.md rules 1 and 3).",
        },
    ],
    tokens: [{ token: <Code>touchTarget.comfortable</Code>, value: String(touchTarget.comfortable), role: "tab height" }],
    engineering: {
        import: 'import Tabs from "@mui/material/Tabs";\nimport Tab from "@mui/material/Tab";',
        themeOverride: (
            <>
                <Code>birdie-theme.ts</Code> → <Code>MuiTab</Code>: minHeight 56, no uppercase, 16px, weight 600. <Code>MuiTabs</Code>:
                minHeight 56.
            </>
        ),
        snippet: `<Tabs value={tab} onChange={(_, next) => setTab(next)} variant="fullWidth">
    <Tab label="Available" />
    <Tab label="History" />
</Tabs>`,
    },
    related: [
        { name: "Toggle Button", id: "design-system-components-actions-toggle-button" },
        { name: "Stepper", id: "design-system-components-navigation-stepper" },
        { name: "Chip", id: "design-system-components-feedback-status-chip" },
    ],
};

export default doc;
