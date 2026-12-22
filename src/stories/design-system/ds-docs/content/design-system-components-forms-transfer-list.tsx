import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

import { touchTarget } from "@/theme/tokens";

const doc: DsDoc = {
    summary: (
        <>
            Two lists side by side, with buttons that move ticked items from one to the other. MUI ships it as a pattern, not a component.
            It suits landscape well: two full-height panes are a layout a phone can&rsquo;t do. Birdie keeps it for{" "}
            <strong>back-office assignment</strong>, never a selling flow.
        </>
    ),
    status: "available",
    statusNote: (
        <>
            No screen uses it yet. It is built from <Code>List</Code>, <Code>Checkbox</Code> and <Code>Button</Code>, so it has no usage
            count of its own.
        </>
    ),
    useFor: [<>Which items print at which printer.</>, <>Which staff are on a shift.</>],
    dontUseFor: [
        <>Anything during a sale: it is a slow, two-handed task.</>,
        <>A short set of on/off choices: use checkboxes.</>,
        <>The handheld: there is no room for two panes.</>,
    ],
    anatomy: [
        { part: "Panes", description: "Two Lists of equal width with a title each, scrolling on their own." },
        { part: "Rows", description: "ListItemButton rows, 56dp, each with a checkbox." },
        { part: "Transfer buttons", description: "56 × 56, stacked between the panes, one per direction." },
    ],
    sizing: [
        { size: "Row", height: `${touchTarget.comfortable}dp`, use: "Every row." },
        { size: "Transfer button", height: `${touchTarget.comfortable} × ${touchTarget.comfortable}`, use: "Move right, move left." },
    ],
    behavior: [<>Tick rows on one side, then tap the button that points the other way. Moved rows arrive unticked.</>],
    dos: [<>Title each pane with what it is: Kitchen, Bar.</>, <>Show a count in each title.</>],
    donts: [<>Don&rsquo;t drag and drop between panes; ticks and buttons are easier with a finger.</>],
    a11y: [
        <>Transfer buttons are icon-only and need aria-labels that name the destination (Move selected to bar).</>,
        <>Each pane is a list with its own label.</>,
    ],
    decisions: [
        {
            decision: "Back office only",
            why: "It is a considered, two-handed interaction, never part of selling (Transfer List story).",
        },
        {
            decision: "Transfer buttons at 56 × 56",
            why: "The comfortable touch tier (Transfer List story; CLAUDE.md rule 1).",
        },
    ],
    tokens: [{ token: <Code>touchTarget.comfortable</Code>, value: String(touchTarget.comfortable), role: "rows and buttons" }],
    engineering: {
        import: 'import List from "@mui/material/List";\nimport ListItemButton from "@mui/material/ListItemButton";\nimport Checkbox from "@mui/material/Checkbox";',
        themeOverride: (
            <>
                No override of its own. Rows use <Code>MuiListItemButton</Code> (56dp, radius 10) and <Code>MuiCheckbox</Code> (48dp hit
                area) from <Code>birdie-theme.ts</Code>.
            </>
        ),
        snippet: `<Button
    variant="outlined"
    aria-label="Move selected to bar"
    onClick={moveRight}
    sx={{ minWidth: 56, minHeight: 56, px: 0 }}
>
    <ChevronRightIcon />
</Button>`,
    },
    related: [
        { name: "List", id: "design-system-components-layout-structure-list" },
        { name: "Selection Controls", id: "design-system-components-forms-selection-controls" },
        { name: "Button", id: "design-system-components-actions-button" },
    ],
};

export default doc;
