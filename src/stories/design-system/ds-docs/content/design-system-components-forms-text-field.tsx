import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

import { fontSize, radius, touchTarget } from "@/theme/tokens";

const doc: DsDoc = {
    summary: (
        <>
            A labelled box for typed input. Birdie sets every field to <strong>56dp with 16px text</strong>. The 16px isn&rsquo;t a matter
            of taste: below it, mobile browsers zoom in on focus, and a zoom in the middle of a sale is a lost sale.
        </>
    ),
    statusNote: (
        <>
            Used by the sign-in proposals and the concepts. The shipping app&rsquo;s fields are drawn with <Code>InputBase</Code> on the
            replica theme, so they count under that name, not this one.
        </>
    ),
    mui: ["TextField"],
    useFor: [
        <>Names, emails, passwords, notes.</>,
        <>Numbers and money typed on the keypad, with the right inputMode.</>,
        <>A Select with a label and helper text (TextField select).</>,
    ],
    dontUseFor: [
        <>A small count: use a stepper (Number Field).</>,
        <>Picking a person: use Autocomplete.</>,
        <>A choice of a few: use Toggle Button.</>,
    ],
    inBirdie: [
        {
            label: "Sign in, tablet proposal",
            caption: (
                <>Work email and Password, each 56dp with a leading icon and the label above. Keep this terminal signed in sits below.</>
            ),
            shot: "prototypes-tablet-sign-in-log-in--default",
            storyId: "prototypes-tablet-sign-in-log-in--default",
        },
        {
            label: "Add an employee, tablet proposal",
            caption: <>First and last name side by side, then Work email. The email field raises the email keyboard.</>,
            shot: "prototypes-tablet-sign-in-sign-up--default",
            storyId: "prototypes-tablet-sign-in-sign-up--default",
        },
    ],
    anatomy: [
        { part: "Label", description: "16px inside the empty field; it floats above once there is a value." },
        { part: "Input", description: "16px text, 16px padding top and bottom, on the paper colour." },
        { part: "Outline", description: "1px, radius 10; 2px in the primary colour on focus, error colour when invalid." },
        { part: "Adornments", description: "A leading icon or unit ($), a trailing action such as show password." },
        { part: "Helper text", description: "One line under the field: a hint, or what to fix." },
    ],
    states: [
        { state: "Empty", looks: "Label inside the field; placeholder only once focused." },
        { state: "Focused", looks: "2px primary outline; the label floats." },
        { state: "Filled", looks: "Label above, value in 16px." },
        { state: "Error", looks: "Error outline and label, and helper text that says how to fix it." },
        { state: "Disabled", looks: "Dimmed, with helper text that says why (Set at sign-in)." },
    ],
    sizing: [{ size: "Every field", height: `${touchTarget.comfortable}dp`, use: "Tablet and handheld alike." }],
    content: [
        <>Labels are nouns in sentence case: Work email, Amount tendered.</>,
        <>Error text says what to do: Enter a valid email address.</>,
        <>Money fields use monospace with tabular figures, so amounts line up.</>,
    ],
    dos: [
        <>Set inputMode: numeric for counts, decimal for money, email for email.</>,
        <>Use a $ adornment rather than a placeholder for money.</>,
    ],
    donts: [<>Don&rsquo;t set field text below 16px.</>, <>Don&rsquo;t use a placeholder as the only label.</>],
    a11y: [
        <>Every field has a visible label; MUI ties it to the input.</>,
        <>Errors are announced through helper text tied with aria-describedby, and shown with text, not colour alone.</>,
    ],
    decisions: [
        {
            decision: "16px field text",
            why: "Below 16px mobile browsers zoom on focus, and a zoom mid-transaction is a lost sale (Text Field story; CLAUDE.md rule 3).",
        },
        {
            decision: "56dp fields",
            why: "The comfortable touch tier, the default for anything tapped often (birdie-theme.ts, MuiOutlinedInput; CLAUDE.md rule 1).",
        },
        {
            decision: "Outlined and full width by default",
            why: "Set once in the theme so screens don't pick a different variant each time (birdie-theme.ts, MuiTextField).",
        },
    ],
    tokens: [
        { token: <Code>touchTarget.comfortable</Code>, value: String(touchTarget.comfortable), role: "field height" },
        { token: <Code>radius.md</Code>, value: String(radius.md), role: "outline corner" },
        { token: <Code>fontSize.body1</Code>, value: String(fontSize.body1), role: "input and label text" },
    ],
    engineering: {
        import: 'import TextField from "@mui/material/TextField";',
        themeOverride: (
            <>
                <Code>birdie-theme.ts</Code> → <Code>MuiTextField</Code>: outlined, fullWidth. <Code>MuiOutlinedInput</Code>: radius 10,
                minHeight 56, paper background, input 16px with 16px block padding. <Code>MuiInputLabel</Code>: 16px.
            </>
        ),
        snippet: `<TextField
    label="Amount tendered"
    defaultValue="40.00"
    slotProps={{
        htmlInput: { inputMode: "decimal" },
        input: { startAdornment: <InputAdornment position="start">$</InputAdornment> },
    }}
/>`,
    },
    related: [
        { name: "Number Field", id: "design-system-components-forms-number-field" },
        { name: "Select", id: "design-system-components-forms-select" },
        { name: "Autocomplete", id: "design-system-components-forms-autocomplete" },
        { name: "Typography", id: "design-system-styles-typography" },
    ],
};

export default doc;
