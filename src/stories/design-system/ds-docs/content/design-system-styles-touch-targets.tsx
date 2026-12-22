import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

import { touchTarget } from "@/theme/tokens";

/**
 * Touch Targets: the four size tiers and the gap rule. The reference sheet is
 * src/stories/foundations/touch-targets.stories.tsx (export Sizes). No banner art: v2 has none
 * for this page either.
 */
const doc: DsDoc = {
    summary: (
        <>
            <strong>{touchTarget.min}dp is the floor</strong>: nothing tappable goes below it. Above the floor,{" "}
            <strong>size tracks the cost of a mis-tap</strong>: {touchTarget.comfortable} is the default, {touchTarget.large} for keys
            tapped over and over, {touchTarget.critical} for the irreversible ones (Charge, Void, Refund). Adjacent targets keep{" "}
            {touchTarget.minGap}px between them. The floor lives in the theme, so a plain Button or IconButton is already big enough.
        </>
    ),
    status: "core",
    statusNote: (
        <>The rule that separates Birdie from a desktop system. The replicas don&rsquo;t enforce it; they document what ships today.</>
    ),
    useFor: [
        <>
            <Code>touchTarget.min</Code> ({touchTarget.min}): icon buttons, list rows, tabs, table row actions.
        </>,
        <>
            <Code>touchTarget.comfortable</Code> ({touchTarget.comfortable}): buttons, text fields, selects, menu items.
        </>,
        <>
            <Code>touchTarget.large</Code> ({touchTarget.large}): tender keys, the keypad, product tiles.
        </>,
        <>
            <Code>touchTarget.critical</Code> ({touchTarget.critical}): Charge, Void, Refund, Close register.
        </>,
    ],
    dontUseFor: [
        "Anything under 48dp, including links in running text. Make the whole row the target.",
        "Making everything critical-sized. Height is scarce; the big tier is for actions that move money or can't be undone.",
        "Targets touching each other. Keep 8px, or a mis-tap lands on the neighbour.",
    ],
    inBirdie: [
        {
            label: "Sign in, tablet proposal",
            caption: <>56dp fields and a 56dp Sign in: the comfortable tier, straight from the theme defaults.</>,
            shot: "prototypes-tablet-sign-in-log-in--default",
            storyId: "prototypes-tablet-sign-in-log-in--default",
        },
        {
            label: "Checkout, as shipped",
            caption: (
                <>
                    The shipping app&rsquo;s bottom bar and tender buttons. The replica keeps its own sizes; some controls in it fall under
                    48dp, which is what this rule fixes.
                </>
            ),
            shot: "prototypes-tablet-checkout-payment--cash",
            storyId: "prototypes-tablet-checkout-payment--cash",
            tabletHash: "#/checkout",
        },
    ],
    sizing: [
        { size: "min", height: `${touchTarget.min}dp`, use: "A wrong tap costs a second: a tab, a row, an icon." },
        { size: "comfortable", height: `${touchTarget.comfortable}dp`, use: "The default for buttons and fields." },
        { size: "large", height: `${touchTarget.large}dp`, use: "Repeated, eyes-off taps: tender keys, tiles." },
        { size: "critical", height: `${touchTarget.critical}dp`, use: "A wrong tap costs a refund or a phone call." },
    ],
    tokens: [
        {
            token: <Code>touchTarget.min</Code>,
            value: `${touchTarget.min}`,
            role: "MuiIconButton min size; Button size small; Chip clickable.",
        },
        {
            token: <Code>touchTarget.comfortable</Code>,
            value: `${touchTarget.comfortable}`,
            role: "MuiButton, MuiToggleButton, inputs, menu items.",
        },
        { token: <Code>touchTarget.large</Code>, value: `${touchTarget.large}`, role: "Button size large, MuiFab." },
        {
            token: <Code>touchTarget.critical</Code>,
            value: `${touchTarget.critical}`,
            role: "Set per screen on the one irreversible action.",
        },
        { token: <Code>touchTarget.minGap</Code>, value: `${touchTarget.minGap}`, role: "Least gap between targets." },
    ],
    decisions: [
        {
            decision: "48dp floor, enforced in the theme.",
            why: "Android's accessibility minimum is 48dp; it also clears WCAG 2.2's 44px (AAA) and 24px (AA). Putting it in the theme means no screen can ship a 36px target by accident (CLAUDE.md rule 1; touch-targets.stories.tsx).",
        },
        {
            decision: "Size follows the cost of a mis-tap.",
            why: "A wrong tab costs a second; a wrong Refund costs a call to a member (CLAUDE.md rule 1).",
        },
        {
            decision: "Hover is never load-bearing.",
            why: "A finger has no hover. Tooltips and hover-reveal actions are extras; no flow may depend on one (CLAUDE.md rule 4).",
        },
    ],
    dos: [
        "Trust the theme's sizes.",
        "Make a whole row tappable rather than a small icon in it.",
        "Give the one irreversible action the critical tier.",
    ],
    donts: [
        "Shrink a button with sx to fit a row.",
        "Put two icon buttons edge to edge.",
        "Hide an action behind hover or long-press only.",
    ],
    a11y: [
        "48dp meets Android's minimum and WCAG 2.2 2.5.5 (44px) and 2.5.8 (24px).",
        "The 8px gap is part of the target: without it, two 48dp targets act like one.",
    ],
    engineering: {
        import: 'import { touchTarget } from "@/theme/tokens";',
        themeOverride: "birdie-theme.ts → MuiButton, MuiIconButton, MuiToggleButton, MuiFab, MuiChip, MuiOutlinedInput",
        snippet: `<Button color="error" sx={{ minHeight: touchTarget.critical }}>Void ticket</Button>`,
    },
    related: [
        { name: "Spacing", id: "design-system-styles-spacing" },
        { name: "Button", id: "design-system-components-actions-button" },
        { name: "Tooltip", id: "design-system-components-feedback-status-tooltip" },
    ],
};

export default doc;
