import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

import { touchTarget } from "@/theme/tokens";

const doc: DsDoc = {
    summary: (
        <>
            A field that opens a list to pick from. On a landscape tablet it is the second choice: up to about six options, a toggle group
            is better, because every option is visible and one tap away. The Select earns its place on{" "}
            <strong>long or open-ended lists</strong>: a staff roster, a tax class, a discount reason.
        </>
    ),
    statusNote: <>In use in the raincheck concepts, for who a raincheck is issued to, and in the sign-in proposals.</>,
    mui: ["Select"],
    useFor: [
        <>Picking one from more than about six options.</>,
        <>Lists that grow over time: staff, tills, reasons.</>,
        <>Several from a long list, with a checkbox on every row (multiple).</>,
    ],
    dontUseFor: [
        <>Six options or fewer: use Toggle Button.</>,
        <>Finding a person by typing: use Autocomplete.</>,
        <>An action: use Menu.</>,
    ],
    inBirdie: [
        {
            label: "Add an employee, tablet proposal",
            caption: <>Role and Default till are Selects: both lists grow with the club, so a toggle group would not fit.</>,
            shot: "prototypes-tablet-sign-in-sign-up--default",
            storyId: "prototypes-tablet-sign-in-sign-up--default",
        },
        {
            label: "Issue it to, Nov 12 raincheck concept",
            caption: <>Each player row ends in a Select of everyone on the reservation, so the credit can go to someone else.</>,
            shot: "reviews-nov-12-rainchecks-the-settled-screen-1-the-screen-as-settled--the-screen",
            storyId: "reviews-nov-12-rainchecks-the-settled-screen-1-the-screen-as-settled--the-screen",
        },
    ],
    anatomy: [
        { part: "Field", description: "Outlined, 56dp, 16px value, label above; a chevron on the right." },
        { part: "Menu", description: "Opens under the field; every item 56dp with 20px side padding." },
        { part: "Checkbox (multiple)", description: "One per row, so the selected rows read in bright light." },
    ],
    variants: [
        { name: "Single", use: "One value from a long list.", avoid: "Short lists." },
        { name: "Multiple", use: "Several values, shown as chips in the field.", avoid: "More than a few picks: the chips wrap." },
        {
            name: "Native",
            use: "Hands off to Android's own picker, for very long lists.",
            avoid: "When the menu must match Birdie's look.",
        },
    ],
    states: [
        { state: "Empty", looks: "Label inside the field." },
        { state: "Filled", looks: "Label floats above; value in 16px." },
        { state: "Error", looks: "Error outline and a helper line that says what to fix." },
        { state: "Disabled", looks: "Dimmed; the value stays readable." },
    ],
    sizing: [
        { size: "Field", height: `${touchTarget.comfortable}dp`, use: "Every Select." },
        { size: "Menu item", height: `${touchTarget.comfortable}dp`, use: "Every option." },
    ],
    dos: [<>Use a checkbox on each row of a multiple Select.</>, <>Pre-select the most likely value when there is one.</>],
    donts: [
        <>Don&rsquo;t rely on a tint to show the selected rows; it disappears in sunlight.</>,
        <>Don&rsquo;t use a Select for two or three options.</>,
    ],
    a11y: [
        <>Give every Select a visible label; MUI wires it to the field.</>,
        <>The menu supports arrow keys and type-ahead for a hardware keyboard.</>,
    ],
    decisions: [
        {
            decision: "Toggle group below about six options, Select above",
            why: "Every option visible and one tap away beats a menu to open and dismiss (Select story).",
        },
        {
            decision: "A checkbox on every row of a multiple Select",
            why: "A selected tint alone is invisible in sunlight (Select story, Multiple).",
        },
        {
            decision: "Menu items at 56dp",
            why: "The comfortable touch tier (birdie-theme.ts, MuiMenuItem; CLAUDE.md rule 1).",
        },
    ],
    tokens: [{ token: <Code>touchTarget.comfortable</Code>, value: String(touchTarget.comfortable), role: "field and item height" }],
    engineering: {
        import: 'import TextField from "@mui/material/TextField";\nimport MenuItem from "@mui/material/MenuItem";',
        themeOverride: (
            <>
                <Code>birdie-theme.ts</Code> → <Code>MuiSelect</Code>: the select slot is 24px tall (56 less 32 of padding) and centred.{" "}
                <Code>MuiMenuItem</Code>: minHeight 56, 16px, paddingInline 20.
            </>
        ),
        notes: [
            <>
                Prefer <Code>TextField select</Code> over a bare <Code>Select</Code>: it brings the label, helper text and error state.
            </>,
        ],
        snippet: `<TextField select label="Default till" value={till} onChange={(e) => setTill(e.target.value)}>
    <MenuItem value="r1">Register 1</MenuItem>
    <MenuItem value="r2">Register 2</MenuItem>
    <MenuItem value="r3">Register 3</MenuItem>
</TextField>`,
    },
    related: [
        { name: "Toggle Button", id: "design-system-components-actions-toggle-button" },
        { name: "Autocomplete", id: "design-system-components-forms-autocomplete" },
        { name: "Text Field", id: "design-system-components-forms-text-field" },
        { name: "Menu", id: "design-system-components-navigation-menu" },
    ],
};

export default doc;
