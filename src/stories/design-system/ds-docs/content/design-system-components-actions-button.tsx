import { Code } from "../../../docs-kit/docs-kit";
import { Contrast } from "../styles-kit";
import type { DsDoc } from "../types";

import { brand } from "@/theme/tokens";

const doc: DsDoc = {
    summary: (
        <>
            The control that does something: charge a card, check a party in, issue a raincheck. On the Birdie theme a plain{" "}
            <Code>{"<Button>"}</Code> is <strong>contained, flat, sentence case and 56dp tall</strong>, so a screen built from stock MUI is
            already right for a finger at the counter. Each screen has one contained button for its most important action, and the
            irreversible ones (Charge, Void, Refund) go up to the 80dp critical tier.
        </>
    ),
    statusNote: (
        <>
            The tablet and handheld replicas draw their bottom bar with <Code>ActionButton</Code> on the shipping app&rsquo;s theme (ALL
            CAPS, slate). The sign-in proposals and the concept screens use the themed MUI Button described here.
        </>
    ),
    mui: ["Button"],
    useFor: [
        <>An action: Charge, Check in, Issue raincheck, Save, Sign in.</>,
        <>The one most important action on a screen or dialog (contained).</>,
        <>Secondary actions beside it (outlined), and quiet ones (text).</>,
    ],
    dontUseFor: [
        <>Picking one of a few options: use Toggle Button.</>,
        <>Switching a setting on or off: use Switch.</>,
        <>An icon with no label: use IconButton, with an aria-label.</>,
        <>Going somewhere: use a list row or a nav destination.</>,
    ],
    birdie: [
        {
            name: "ActionButton",
            file: "src/components/app-chrome/app-shell.tsx",
            use: "the shipping app's bottom bar on the replica screens: slate, green to confirm, red for POP. Replica only; never in a design-system screen.",
            surface: "both",
        },
    ],
    inBirdie: [
        {
            label: "Sign in, tablet proposal",
            caption: (
                <>
                    One contained <strong>Sign in</strong> at full width, one outlined <strong>Use terminal enrollment code</strong> under
                    it. Sentence case, 56dp, 10px corners: the theme defaults with no overrides.
                </>
            ),
            shot: "prototypes-tablet-sign-in-log-in--default",
            storyId: "prototypes-tablet-sign-in-log-in--default",
        },
        {
            label: "Add an employee, tablet proposal",
            caption: (
                <>
                    The form ends in one contained <strong>Add employee</strong>. The secondary way out is a text link, so the screen has
                    exactly one answer to what to do next.
                </>
            ),
            shot: "prototypes-tablet-sign-in-sign-up--default",
            storyId: "prototypes-tablet-sign-in-sign-up--default",
        },
        {
            label: "Checkout, as shipped",
            caption: (
                <>
                    The shipping app&rsquo;s bottom bar: equal-width slate <Code>ActionButton</Code>s in ALL CAPS. This is the replica, kept
                    as-is; the design system replaces it with sentence-case buttons sized by the cost of a mis-tap.
                </>
            ),
            shot: "prototypes-tablet-checkout-payment--credit",
            storyId: "prototypes-tablet-checkout-payment--credit",
            tabletHash: "#/checkout",
        },
    ],
    anatomy: [
        {
            part: "Container",
            description: "10px corners (radius.md), no shadow. Contained fills with primary; outlined draws a 1px border; text has none.",
        },
        { part: "Label", description: "16px, weight 600, sentence case. A verb, plus the amount when money moves (Charge $248.00)." },
        {
            part: "Leading icon (optional)",
            description: "startIcon, 20–24px. Only when it helps recognition at a glance: a card for Charge, a plus for Add.",
        },
        { part: "Touch area", description: "The whole container, never less than 48dp tall; 8px from the next target." },
    ],
    variants: [
        {
            name: "Contained",
            use: "The one main action on a screen or dialog.",
            avoid: "Two on one screen: the screen then has no single answer.",
        },
        {
            name: "Outlined",
            use: "Secondary actions beside the main one; destructive actions (Void, Refund) in error colour.",
            avoid: "As the main action.",
        },
        { name: "Text", use: "Quiet actions: Cancel in a dialog, Back, Skip.", avoid: "Anything a new hire must find on day one." },
        {
            name: "Error colour",
            use: "Void, Refund, Delete. Outlined, and always confirmed in a dialog.",
            avoid: "Filled red next to filled green: a coin flip at a glance.",
        },
    ],
    states: [
        { state: "Enabled", looks: "Primary fill, white label." },
        { state: "Pressed", looks: "MUI ripple; no hover state is relied on, because a finger has no hover." },
        { state: "Disabled", looks: "Grey fill and label, not tappable. Say why nearby when it isn't obvious (Pick a raincheck)." },
        {
            state: "Loading",
            looks: "A 20px CircularProgress replaces the icon; the label stays, and the button is disabled until the result.",
        },
    ],
    sizing: [
        { size: "small", height: "48dp", use: "Dense rows and toolbars. The floor; there is nothing smaller." },
        { size: "medium (default)", height: "56dp", use: "Forms, dialogs, most actions." },
        { size: "large", height: "64dp", use: "Repeated, eyes-off actions: quick-add tiles, tender keys." },
        { size: "critical (sx)", height: "80dp", use: "Charge, Void, Refund: the irreversible ones. Set with touchTarget.critical." },
    ],
    content: [
        <>Sentence case, a verb first: Issue raincheck, not ISSUE RAINCHECK or Raincheck.</>,
        <>Put the amount in the label when money moves: Charge $248.00. The operator confirms the number, not the verb.</>,
        <>Two or three words. If it needs a sentence, the sentence goes above the button.</>,
    ],
    dos: [
        <>One contained button per screen or dialog.</>,
        <>Keep 8px (touchTarget.minGap) between adjacent buttons.</>,
        <>Put irreversible actions behind a dialog that states the consequence.</>,
    ],
    donts: [
        <>Don&rsquo;t use ALL CAPS: that is the shipping app&rsquo;s MD2 theme, kept only on the replica screens.</>,
        <>Don&rsquo;t shrink below 48dp with sx; use size="small" and stop there.</>,
        <>Don&rsquo;t hide the only way to do something behind a long-press or hover.</>,
    ],
    a11y: [
        <>48dp minimum, which clears Android&rsquo;s floor and WCAG 2.2 2.5.5 (44px).</>,
        <>
            White on the primary fill: <Contrast fg="#ffffff" bg={brand[600]} label="Charge" />.
        </>,
        <>An icon-only action is an IconButton with an aria-label, never a Button with no text.</>,
    ],
    decisions: [
        {
            decision: "56dp default, 48dp floor, no smaller size",
            why: "A 36px button is a desktop size. The theme pins the floor so no screen can ship a sub-48 target (CLAUDE.md, touch tiers).",
        },
        {
            decision: "Sentence case, not ALL CAPS",
            why: "Caps cost legibility at a glance, and POS buttons are read in a hurry. The replica keeps caps because it documents what ships (CLAUDE.md, two themes).",
        },
        {
            decision: "Destructive actions are outlined",
            why: "A filled red button beside a filled green one is ambiguous at a glance; both confirm in a dialog (Button story, POS actions).",
        },
    ],
    tokens: [
        { token: <Code>touchTarget.min</Code>, value: "48", role: "size small" },
        { token: <Code>touchTarget.comfortable</Code>, value: "56", role: "default height" },
        { token: <Code>touchTarget.large</Code>, value: "64", role: "size large" },
        { token: <Code>touchTarget.critical</Code>, value: "80", role: "Charge, Void, Refund" },
        { token: <Code>radius.md</Code>, value: "10", role: "corner" },
        { token: <Code>brand[600]</Code>, value: brand[600], role: "primary fill" },
    ],
    engineering: {
        import: 'import Button from "@mui/material/Button";',
        themeOverride: (
            <>
                <Code>src/theme/birdie-theme.ts</Code> → <Code>MuiButton</Code>: contained by default, elevation off, minHeight 56, radius
                10, paddingInline 20; small 48, large 64. Typography <Code>button</Code> turns off uppercase.
            </>
        ),
        snippet: `<Button size="large" startIcon={<CreditCardOutlinedIcon />} sx={{ minHeight: touchTarget.critical }}>
    Charge $248.00
</Button>`,
    },
    related: [
        { name: "Button Group", id: "design-system-components-actions-button-group" },
        { name: "Toggle Button", id: "design-system-components-actions-toggle-button" },
        { name: "Dialog", id: "design-system-components-feedback-status-dialog" },
        { name: "Touch Targets", id: "design-system-styles-touch-targets" },
    ],
};

export default doc;
