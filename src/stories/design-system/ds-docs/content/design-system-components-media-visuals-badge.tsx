import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

import { status } from "@/theme/tokens";

const doc: DsDoc = {
    summary: (
        <>
            A small count or dot on the corner of an icon or avatar: how many tickets are waiting, whether the operator&rsquo;s shift is
            open. A badge is <strong>for a glance only</strong>. It is small enough to miss in a busy pro shop, so it never carries anything
            that is not also somewhere else.
        </>
    ),
    statusNote: (
        <>
            No screen imports MUI Badge yet. The tablet replica puts a quantity square on each order line&rsquo;s photo, and the raincheck
            concept counts past credits on its History tab.
        </>
    ),
    mui: ["Badge"],
    useFor: [
        <>A count on an icon button: open tickets, unread alerts.</>,
        <>A count on a tab: past credits on History.</>,
        <>A dot on the operator&rsquo;s avatar: shift open.</>,
    ],
    dontUseFor: [
        <>A word or a state: use Chip.</>,
        <>Anything the operator must act on: use Alert or a Snackbar.</>,
        <>A count that is the main figure on a screen: write it out at full size.</>,
    ],
    inBirdie: [
        {
            label: "History tab, Aug 31 raincheck concept",
            caption: (
                <>A round count beside History: past credits for this customer. At zero the badge is not shown, rather than showing a 0.</>
            ),
            shot: "reviews-aug-31-rainchecks-the-chosen-solution-components-tabs-badge--all-states",
            storyId: "reviews-aug-31-rainchecks-the-chosen-solution-components-tabs-badge--all-states",
        },
        {
            label: "Order lines, as shipped",
            caption: (
                <>
                    The shipping app puts the quantity in a green square on the corner of each line&rsquo;s photo. The quantity is not
                    written anywhere else on the line. Kept as-is in the replica.
                </>
            ),
            shot: "prototypes-tablet-pro-shop-register-order--items-in-order",
            storyId: "prototypes-tablet-pro-shop-register-order--items-in-order",
            tabletHash: "#/proshop",
        },
    ],
    anatomy: [
        { part: "Anchor", description: "The icon, avatar or tab the badge sits on." },
        { part: "Badge", description: "A pill with a number, or an 8px dot, at the top-right corner (bottom-right on an avatar)." },
    ],
    variants: [
        {
            name: "Count",
            use: "How many: 4 tickets, 12 alerts. Capped with max (99+).",
            avoid: "Counts of things that do not need attention.",
        },
        { name: "Dot", use: "A state with no number: shift open on an avatar.", avoid: "When a number would say more." },
        { name: "showZero", use: "Rare: when zero is news (0 tickets left to close).", avoid: "By default; hide the badge at zero." },
    ],
    states: [
        { state: "primary", looks: "Brand fill: a neutral count, like open tickets." },
        { state: "error", looks: "Red fill: something needs attention." },
        { state: "warning", looks: "Amber fill: a count running high." },
        { state: "success dot", looks: "Teal-green dot: shift open." },
    ],
    behavior: [
        <>A badge rides inside the button. The 48dp target is unchanged, and the count is never a target of its own.</>,
        <>Hide the badge at zero unless zero is the news.</>,
        <>Cap long counts with max: 128 shows as 99+.</>,
    ],
    content: [
        <>Numbers only in a count badge. No words.</>,
        <>Put the number in the button&rsquo;s aria-label too: Open tickets, 4 waiting.</>,
    ],
    dos: [
        <>Repeat the count somewhere it can be read: the screen it opens, or the label.</>,
        <>Anchor a dot at the bottom right of an avatar with overlap circular.</>,
    ],
    donts: [
        <>Don&rsquo;t make the badge the only place a number lives.</>,
        <>Don&rsquo;t put a badge on something that is not tappable and not explained nearby.</>,
        <>Don&rsquo;t use colour alone to tell two badges apart.</>,
    ],
    a11y: [
        <>A badge is invisible to a screen reader; the number goes in the aria-label of the button it sits in.</>,
        <>The touch target is the button around the badge, at least 48dp.</>,
        <>The shift dot is backed by text next to the avatar.</>,
    ],
    decisions: [
        {
            decision: "Glance only, never the only place",
            why: "A badge is small enough to miss in a busy pro shop (Badge story).",
        },
        {
            decision: "Inside the button, number in the aria-label",
            why: "The 48dp target stays the same and the count is announced (Badge story, On interactive targets).",
        },
    ],
    tokens: [
        { token: <Code>status.error.main</Code>, value: status.error.main, role: "attention count" },
        { token: <Code>status.warning.main</Code>, value: status.warning.main, role: "high count" },
        { token: <Code>status.success.main</Code>, value: status.success.main, role: "shift-open dot" },
        { token: <Code>touchTarget.min</Code>, value: "48", role: "the button it rides in" },
    ],
    engineering: {
        import: 'import Badge from "@mui/material/Badge";',
        themeOverride: (
            <>
                No override in <Code>src/theme/birdie-theme.ts</Code>. Colours come from the palette.
            </>
        ),
        snippet: `<IconButton aria-label="Open tickets — 4 waiting">
    <Badge badgeContent={4} color="primary">
        <ReceiptLongOutlinedIcon />
    </Badge>
</IconButton>`,
    },
    related: [
        { name: "Avatar", id: "design-system-components-media-visuals-avatar" },
        { name: "Chip", id: "design-system-components-feedback-status-chip" },
        { name: "Tabs", id: "design-system-components-navigation-tabs" },
    ],
};

export default doc;
