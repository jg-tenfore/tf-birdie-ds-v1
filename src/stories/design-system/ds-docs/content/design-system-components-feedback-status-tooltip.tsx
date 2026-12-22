import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

const doc: DsDoc = {
    summary: (
        <>
            A small label that appears on hover or long-press. In Birdie it is <strong>never load-bearing</strong>: a finger has no hover,
            and no operator finds a long-press under time pressure. A tooltip may add detail to something already labelled. It may never be
            the only label.
        </>
    ),
    statusNote: (
        <>
            Kept for docked terminals with a mouse and for extra detail. No screen depends on one, and no POS flow may (CLAUDE.md, hover is
            never load-bearing).
        </>
    ),
    mui: ["Tooltip"],
    useFor: [
        <>Extra detail beside something already labelled: what Available credit means, next to the words.</>,
        <>Naming an icon button for mouse users, on top of its aria-label.</>,
    ],
    dontUseFor: [
        <>The only label on a control: put the word on the button.</>,
        <>Instructions the operator needs to finish a task: write them on the screen.</>,
        <>Errors or warnings: use helper text or an Alert.</>,
        <>Anything a guest needs to see.</>,
    ],
    anatomy: [
        { part: "Trigger", description: "The element it describes. Must already make sense without the tooltip." },
        { part: "Bubble", description: "Dark, 15px text, 8px by 12px padding, 6px corners." },
        { part: "Arrow (optional)", description: "Points at the trigger when several sit close together." },
    ],
    variants: [
        { name: "Placement top (default)", use: "Most triggers.", avoid: "When the top edge is the app bar." },
        {
            name: "Placement bottom, left, right",
            use: "When top would cover something the operator is reading.",
            avoid: "Mixing placements in one row.",
        },
    ],
    states: [
        { state: "Hidden", looks: "Nothing shows. The trigger must still be clear." },
        { state: "Shown by mouse", looks: "On hover, after MUI’s short delay." },
        { state: "Shown by touch", looks: "After a 400ms long-press; stays up for 3 seconds." },
    ],
    behavior: [
        <>The theme sets enterTouchDelay 400 and leaveTouchDelay 3000: long enough to read standing up.</>,
        <>A tooltip never opens on its own and never blocks a tap on the trigger.</>,
        <>If removing the tooltip would leave the screen unclear, the screen is wrong, not the tooltip.</>,
    ],
    content: [
        <>One sentence, no more than about 12 words.</>,
        <>Add to the label; do not repeat it. Next to Available credit: Remaining house-account balance. Resets on the 1st.</>,
        <>Sentence case, no full stop for fragments.</>,
    ],
    dos: [
        <>Label every icon button with aria-label whether or not it has a tooltip.</>,
        <>Use an info IconButton beside a label as the trigger for extra detail.</>,
    ],
    donts: [
        <>Don&rsquo;t identify a destructive action only by an icon and a tooltip; put Void on the button.</>,
        <>Don&rsquo;t hide required steps in a tooltip.</>,
        <>Don&rsquo;t put links or buttons inside a tooltip.</>,
    ],
    a11y: [
        <>The aria-label is what a screen reader announces and what makes the control identifiable without the tooltip.</>,
        <>MUI links the bubble to the trigger with aria-describedby while it is shown.</>,
        <>An info trigger is an IconButton, 48dp, with its own aria-label (About available credit).</>,
    ],
    decisions: [
        {
            decision: "No POS flow may require a tooltip",
            why: "Hover is never load-bearing; tooltips are progressive enhancement only (CLAUDE.md, rule 4).",
        },
        {
            decision: "400ms to show on touch, 3 seconds to stay",
            why: "Long enough to read standing up, set once in the theme so no screen has to (birdie-theme.ts, MuiTooltip; Tooltip story).",
        },
        {
            decision: "Add detail, never supply the only label",
            why: "On a tablet an icon with only a hover string is an unlabelled button (Tooltip story, Correct use).",
        },
    ],
    tokens: [
        { token: <Code>fontSize.body2</Code>, value: "15", role: "text" },
        { token: <Code>radius.sm</Code>, value: "6", role: "corner" },
        { token: <Code>touchTarget.min</Code>, value: "48", role: "trigger IconButton" },
    ],
    engineering: {
        import: 'import Tooltip from "@mui/material/Tooltip";',
        themeOverride: (
            <>
                <Code>src/theme/birdie-theme.ts</Code> → <Code>MuiTooltip</Code>: enterTouchDelay 400, leaveTouchDelay 3000; bubble 15px,
                padding 8px 12px, radius 6.
            </>
        ),
        snippet: `<Typography>Available credit</Typography>
<Tooltip title="Remaining house-account balance. Resets on the 1st.">
    <IconButton aria-label="About available credit">
        <InfoOutlinedIcon />
    </IconButton>
</Tooltip>`,
    },
    related: [
        { name: "Chip", id: "design-system-components-feedback-status-chip" },
        { name: "Button", id: "design-system-components-actions-button" },
        { name: "Touch Targets", id: "design-system-styles-touch-targets" },
        { name: "Icons", id: "design-system-styles-icons" },
    ],
};

export default doc;
