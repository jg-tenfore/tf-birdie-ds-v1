import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

const doc: DsDoc = {
    summary: (
        <>
            The plain building surfaces: Paper, the app bar, the accordion and the divider. The house style is <strong>flat</strong>:
            surfaces on the page have no shadow and separate with a 1px border or divider. Elevation is kept for things that truly float,
            like menus, dialogs and snackbars.
        </>
    ),
    statusNote: (
        <>
            The tablet replica&rsquo;s app bar is AppBar and Toolbar, recoloured slate, on the shipping app&rsquo;s theme. The tee sheet and
            quick order replicas use Paper, the bay sheet concept does too, and Divider shows up on both the tablet and the handheld.
        </>
    ),
    mui: ["Paper", "AppBar", "Toolbar", "Accordion", "AccordionSummary", "AccordionDetails", "Divider"],
    useFor: [
        <>Paper: a panel or region on a screen, outlined, with no shadow.</>,
        <>App bar: the 64px bar on top of every screen, with the club, the register and the operator.</>,
        <>Accordion: groups of settings or report sections the operator opens one at a time.</>,
        <>Divider: rows of figures (Subtotal, Tax, Tip) and the or between two ways to sign in.</>,
    ],
    dontUseFor: [
        <>A tappable tile: use Card with CardActionArea.</>,
        <>Hiding things to sell behind an accordion: every sale gains a tap.</>,
        <>Elevation on a page surface: keep it for overlays.</>,
    ],
    inBirdie: [
        {
            label: "Pro shop, as shipped",
            caption: (
                <>
                    The shipping app&rsquo;s chrome: a dark slate app bar with the screen name, the operator and an overflow menu, and
                    divider lines between the order lines and above the subtotal. Kept as-is in the replica; the design system bar is light,
                    as in the App bar story.
                </>
            ),
            shot: "prototypes-tablet-pro-shop-register-order--items-in-order",
            storyId: "prototypes-tablet-pro-shop-register-order--items-in-order",
            tabletHash: "#/proshop",
        },
        {
            label: "Sign in, tablet proposal",
            caption: (
                <>
                    A divider with the word or between Sign in and Use terminal enrollment code: the With text divider from this page, on
                    the Birdie theme.
                </>
            ),
            shot: "prototypes-tablet-sign-in-log-in--error",
            storyId: "prototypes-tablet-sign-in-log-in--error",
        },
    ],
    anatomy: [
        { part: "Paper", description: "Elevation 0 and outlined on the page; no background tint in dark mode." },
        { part: "App bar", description: "64px, default colour, 1px bottom border, 24px side padding." },
        { part: "Accordion summary", description: "64dp tall, title and a count, expand icon on the right." },
        { part: "Divider", description: "1px in the divider colour; horizontal, vertical or with text." },
    ],
    variants: [
        { name: "Paper, outlined", use: "Regions and panels on a screen.", avoid: "Shadows on the page." },
        { name: "Paper, elevated", use: "Overlays only: menus, popovers, dialogs.", avoid: "Levels above 8 outside overlays." },
        { name: "App bar, default colour", use: "Every screen.", avoid: "Primary colour: it spends the brand green on chrome." },
        { name: "App bar, primary", use: "Terminal setup and sign-in only.", avoid: "Anywhere an operator sells." },
        { name: "Accordion", use: "Settings and reports.", avoid: "Selling screens." },
    ],
    sizing: [
        { size: "App bar", height: "64px", use: "layout.appBarHeight. Together with the 72px action bar, the chrome takes 136 of 800px." },
        { size: "Accordion summary", height: "64dp", use: "touchTarget.large." },
    ],
    behavior: [
        <>The app bar does not scroll away and does not grow. Height is the scarce resource.</>,
        <>Accordions open one section at a time when the content is long.</>,
        <>In dark mode, surfaces do not lighten with elevation; a card stays the same grey as its neighbour.</>,
    ],
    content: [
        <>App bar: club name, then the register, then the operator&rsquo;s avatar.</>,
        <>Accordion summary: the group name and how many items are in it (8 items).</>,
        <>A divider with text uses one lowercase word: or.</>,
    ],
    dos: [
        <>Use outlined Paper for regions on a screen.</>,
        <>Keep the app bar to one row.</>,
        <>Use dividers in money summaries, so each figure has its own line.</>,
    ],
    donts: [
        <>Don&rsquo;t add vertical chrome without removing some.</>,
        <>Don&rsquo;t use a primary-coloured app bar on a selling screen.</>,
        <>Don&rsquo;t put sellable items in an accordion.</>,
    ],
    a11y: [
        <>The app bar is a banner landmark; its buttons are 48dp with aria-labels.</>,
        <>AccordionSummary is a button with aria-expanded; the whole 64dp row toggles it.</>,
        <>Dividers are decorative unless they separate groups a screen reader should know about.</>,
    ],
    decisions: [
        {
            decision: "Flat surfaces, elevation only for overlays",
            why: "On a screen with twenty surfaces, shadows stop separating anything and become grain (Surfaces story).",
        },
        {
            decision: "App bar in the default colour",
            why: "A solid green bar on every screen spends the brand colour on chrome; green is kept for the action to take (Surfaces story, App bar; birdie-theme.ts, MuiAppBar).",
        },
        {
            decision: "64px app bar and no more chrome",
            why: "800px total, 136px of it chrome; never add vertical chrome without removing some (CLAUDE.md, rule 2).",
        },
        {
            decision: "Accordions off selling screens",
            why: "Hiding sellable items behind a disclosure adds a tap to every sale (Surfaces story, Accordion).",
        },
    ],
    tokens: [
        { token: <Code>layout.appBarHeight</Code>, value: "64", role: "app bar" },
        { token: <Code>layout.actionBarHeight</Code>, value: "72", role: "the other chrome" },
        { token: <Code>layout.gutter</Code>, value: "24", role: "toolbar side padding" },
        { token: <Code>touchTarget.large</Code>, value: "64", role: "accordion summary" },
    ],
    engineering: {
        import: 'import Paper from "@mui/material/Paper";',
        themeOverride: (
            <>
                <Code>src/theme/birdie-theme.ts</Code> → <Code>MuiPaper</Code> backgroundImage none; <Code>MuiAppBar</Code> elevation 0,
                colour default, 1px bottom border; <Code>MuiToolbar</Code> minHeight 64, paddingInline 24. Accordion and Divider have no
                override.
            </>
        ),
        notes: [
            <>
                The replica chrome is <Code>src/components/app-chrome/app-shell.tsx</Code>. There is no second, design-system shell
                (CLAUDE.md).
            </>,
        ],
        snippet: `<AppBar position="static">
    <Toolbar>
        <Typography variant="subtitle2" sx={{ fontWeight: 700, flex: 1 }}>
            Sagamore Golf Club
        </Typography>
        <IconButton aria-label="More">
            <MoreVertIcon />
        </IconButton>
    </Toolbar>
</AppBar>`,
    },
    related: [
        { name: "Card", id: "design-system-components-layout-structure-card" },
        { name: "Drawer", id: "design-system-components-navigation-drawer" },
        { name: "Spacing", id: "design-system-styles-spacing" },
        { name: "Radius", id: "design-system-styles-radius" },
    ],
};

export default doc;
