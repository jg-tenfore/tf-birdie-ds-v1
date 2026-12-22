import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

import { radius } from "@/theme/tokens";

/**
 * Radius: the six corner steps and which component carries each. The reference sheet is
 * src/stories/foundations/radius-elevation.stories.tsx (export Shape).
 */
const doc: DsDoc = {
    art: "ds-radius",
    artNote: "Banner: nested outlines from a sharp square to rounder and rounder corners, ending in a circle.",
    summary: (
        <>
            Six corner steps, from square to pill. <strong>The bigger the thing, the rounder its corner</strong>: {radius.sm}px on a chip,{" "}
            {radius.md}px on buttons and fields, {radius.lg}px on cards and tiles, {radius.xl}px on dialogs. Rounder corners read as
            separate, tappable objects at arm&rsquo;s length. The shipping app uses 4px everywhere; that is the replica, not this scale.
        </>
    ),
    status: "core",
    statusNote: (
        <>
            A foundation, applied by the theme: <Code>shape.borderRadius</Code> is {radius.md}px and each component override sets its own
            step.
        </>
    ),
    useFor: [
        <>
            <Code>radius.md</Code> ({radius.md}px): buttons, inputs, toggle buttons, menu items, alerts.
        </>,
        <>
            <Code>radius.lg</Code> ({radius.lg}px): cards and product tiles. <Code>radius.xl</Code> ({radius.xl}px): dialogs.
        </>,
        <>
            <Code>radius.sm</Code> ({radius.sm}px): chips and tooltips. <Code>radius.pill</Code>: avatars, dots, filter pills.
        </>,
    ],
    dontUseFor: [
        <>A one-off corner (8px, 12px). Pick the step for the thing&rsquo;s size.</>,
        <>
            The replica screens. They keep the shipping app&rsquo;s 4px (<Code>app-replica-tokens.ts</Code>).
        </>,
        "Rounding one corner of a group. A button group rounds its outer corners only, as MUI does.",
    ],
    inBirdie: [
        {
            label: "Sign in, tablet proposal",
            caption: <>10px on the fields and both buttons, 14px on the card that holds them: one step up for the container.</>,
            shot: "prototypes-tablet-sign-in-log-in--default",
            storyId: "prototypes-tablet-sign-in-log-in--default",
        },
        {
            label: "Order notes dialog, as shipped",
            caption: <>The shipping app&rsquo;s 4px corners on a dialog. This is the replica, kept as-is; the design system uses 20px.</>,
            shot: "prototypes-tablet-quick-order-counter-orders--order-notes-dialog",
            storyId: "prototypes-tablet-quick-order-counter-orders--order-notes-dialog",
        },
    ],
    tokens: [
        { token: <Code>radius.none</Code>, value: `${radius.none}px`, role: "Full-bleed panels, table cells." },
        { token: <Code>radius.sm</Code>, value: `${radius.sm}px`, role: "MuiChip, MuiTooltip." },
        {
            token: <Code>radius.md</Code>,
            value: `${radius.md}px`,
            role: "theme.shape; MuiButton, MuiIconButton, MuiToggleButton, inputs, MuiMenuItem, MuiAlert.",
        },
        { token: <Code>radius.lg</Code>, value: `${radius.lg}px`, role: "MuiCard, product tiles." },
        { token: <Code>radius.xl</Code>, value: `${radius.xl}px`, role: "MuiDialog paper, bottom sheets." },
        { token: <Code>radius.pill</Code>, value: `${radius.pill}px`, role: "Avatars, status dots, filter pills." },
    ],
    decisions: [
        {
            decision: "10–14px corners in the design system, against the shipping app's 4px.",
            why: "Larger radii read as discrete, tappable objects at arm's length (CLAUDE.md, TWO THEMES table; radius-elevation.stories.tsx).",
        },
        {
            decision: "Containers are one step rounder than what they hold.",
            why: "A 10px button inside a 14px card keeps an even gap at the corner instead of a pinch.",
        },
    ],
    dos: ["Use the theme default; most components already carry the right step.", "Step up one radius for a container."],
    donts: ["Type a px value for a corner.", "Copy the replica's 4px corners into a design-system screen."],
    engineering: {
        import: 'import { radius } from "@/theme/tokens";',
        themeOverride: "birdie-theme.ts → shape.borderRadius and each component's styleOverrides",
        notes: [
            <>
                In <Code>sx</Code>, write <Code>{"borderRadius: `${radius.lg}px`"}</Code>. A bare number is multiplied by{" "}
                <Code>shape.borderRadius</Code>, so <Code>borderRadius: 2</Code> means 20px.
            </>,
        ],
        snippet: `<Box sx={{ borderRadius: \`\${radius.lg}px\`, border: "1px solid", borderColor: "divider" }} />`,
    },
    related: [
        { name: "Border", id: "design-system-styles-border" },
        { name: "Effect Styles", id: "design-system-styles-effect-styles" },
        { name: "Card", id: "design-system-components-layout-structure-card" },
        { name: "Dialog", id: "design-system-components-feedback-status-dialog" },
    ],
};

export default doc;
