import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

import { touchTarget } from "@/theme/tokens";

const doc: DsDoc = {
    summary: (
        <>
            A field for a number. MUI doesn&rsquo;t ship one, so Birdie builds it two ways. For small counts it is a{" "}
            <strong>stepper</strong>: a minus and a plus, 48dp each, either side of the value, with no keyboard. For wide ranges and money
            it is a text field that raises the numeric keypad.
        </>
    ),
    status: "in-use",
    statusNote: (
        <>
            The steppers are drawn by hand, so there is no MUI name to count. The bay sheet and raincheck concepts use them, and the
            shipping app&rsquo;s new reservation dialog has one.
        </>
    ),
    useFor: [
        <>Small counts changed by one: party size, players, quantity on a line.</>,
        <>Durations in fixed steps, such as 30 minutes.</>,
        <>Wide ranges (an inventory count) and money: a keyed field with the numeric keypad.</>,
    ],
    dontUseFor: [
        <>A choice from a handful of exact values the operator should see all at once: use Toggle Button.</>,
        <>A fuzzy setting: use Slider.</>,
    ],
    inBirdie: [
        {
            label: "Steppers, Oct 30 bay sheet concept",
            caption: (
                <>
                    How long and party size, each in a field shell with minus and plus at the ends and the value centred. The bare stepper
                    keeps its natural width.
                </>
            ),
            shot: "reviews-oct-30-bay-sheet-components--steppers",
            storyId: "reviews-oct-30-bay-sheet-components--steppers",
        },
        {
            label: "Where did play stop, Aug 31 raincheck concept",
            caption: (
                <>
                    A stepper beside the group slider. In the Nov 12 version the slider gave way to hole buttons, and the player rows kept
                    their steppers.
                </>
            ),
            shot: "reviews-nov-12-rainchecks-the-settled-screen-1-the-screen-as-settled--the-old-slider",
            storyId: "reviews-nov-12-rainchecks-the-settled-screen-1-the-screen-as-settled--the-old-slider",
        },
    ],
    birdie: [
        {
            name: "Stepper, StepperField, RowStepper",
            file: "src/components/concepts/bay-sheet/103026/bay-form-parts.tsx",
            use: "The bay sheet concept's steppers: bare, in a field shell, and in a list row.",
            surface: "tablet",
        },
        {
            name: "Stepper (replica)",
            file: "src/components/screens/pro-shop/new-reservation-dialog.tsx",
            use: "The shipping app's stepper in the new reservation dialog. Match it on replica screens; don't copy it into Components.",
            surface: "tablet",
        },
    ],
    anatomy: [
        { part: "Minus and plus", description: "48dp buttons with a 1px outline and radius 10." },
        { part: "Value", description: "Centred, monospace with tabular figures, so it doesn't jump as it changes." },
        { part: "Field shell (optional)", description: "A label above and the stepper stretched to the field's width." },
    ],
    variants: [
        { name: "Stepper", use: "Counts from 0 or 1 up to about 20.", avoid: "Ranges in the hundreds." },
        { name: "Keyed entry", use: "Inventory counts and other wide ranges, with inputMode numeric.", avoid: "Values changed by one." },
        {
            name: "Currency",
            use: "Money, with inputMode decimal, a $ adornment and 24px monospace.",
            avoid: "Placeholders in place of the $.",
        },
    ],
    states: [
        { state: "At a bound", looks: "The minus or plus is disabled at the minimum or maximum." },
        { state: "Disabled", looks: "The whole stepper dims; the value stays readable." },
    ],
    sizing: [
        { size: "Default", height: `${touchTarget.min}dp`, use: "Buttons in rows and dialogs." },
        { size: "Comfortable", height: `${touchTarget.comfortable}dp`, use: "A stepper that is the screen's main control." },
    ],
    behavior: [<>A tap changes the value by one step.</>, <>Buttons disable at the bounds rather than silently doing nothing.</>],
    dos: [<>Label each button for a screen reader (Fewer players, More players).</>, <>Use tabular figures for the value.</>],
    donts: [
        <>Don&rsquo;t use the browser&rsquo;s number spinner: its arrows are about 16px.</>,
        <>Don&rsquo;t make the operator type a number they could tap.</>,
    ],
    a11y: [
        <>Minus and plus are icon buttons and need aria-labels that name the value.</>,
        <>Announce the new value after a tap, for example with aria-live on the value.</>,
    ],
    decisions: [
        {
            decision: "Compose from TextField and IconButton; don't add Base UI",
            why: "MUI's number field is a Base UI recipe, and its spinner arrows are about 16px, below the 48dp floor (CLAUDE.md, Components MUI documents but does not ship).",
        },
        {
            decision: "Steppers stay on the raincheck rows",
            why: "Eighteen hole keys once is a legible row; four times is a wall, so only the group control became buttons (Nov 12 raincheck review).",
        },
    ],
    tokens: [
        { token: <Code>touchTarget.min</Code>, value: String(touchTarget.min), role: "button size" },
        { token: <Code>fontFamily.mono</Code>, value: "Roboto Mono", role: "the value" },
    ],
    engineering: {
        import: 'import IconButton from "@mui/material/IconButton";\nimport TextField from "@mui/material/TextField";',
        themeOverride: (
            <>
                No override of its own. The buttons get <Code>MuiIconButton</Code> (48dp, radius 10) and the keyed field gets{" "}
                <Code>MuiOutlinedInput</Code> (56dp, 16px) from <Code>birdie-theme.ts</Code>.
            </>
        ),
        snippet: `<Stack direction="row" sx={{ alignItems: "center", gap: 1 }}>
    <IconButton aria-label="Fewer players" disabled={value <= 1} onClick={() => setValue(value - 1)}>
        <RemoveIcon />
    </IconButton>
    <Typography sx={{ minWidth: 48, textAlign: "center", fontFamily: fontFamily.mono }}>{value}</Typography>
    <IconButton aria-label="More players" disabled={value >= 4} onClick={() => setValue(value + 1)}>
        <AddIcon />
    </IconButton>
</Stack>`,
    },
    related: [
        { name: "Text Field", id: "design-system-components-forms-text-field" },
        { name: "Slider", id: "design-system-components-forms-slider" },
        { name: "Toggle Button", id: "design-system-components-actions-toggle-button" },
    ],
};

export default doc;
