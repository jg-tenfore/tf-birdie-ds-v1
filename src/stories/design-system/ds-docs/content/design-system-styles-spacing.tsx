import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

import { layout, spacingUnit, touchTarget } from "@/theme/tokens";

const chrome = layout.appBarHeight + layout.actionBarHeight;

/**
 * Spacing: the 8px grid, the landscape frame and its height budget, and the breakpoints. The
 * reference sheet is src/stories/foundations/spacing-layout.stories.tsx.
 */
const doc: DsDoc = {
    art: "ds-spacing",
    artNote: "Banner: circles on a measuring grid at exactly equal intervals, the gaps marked like dimensions.",
    summary: (
        <>
            Everything sits on an <strong>{spacingUnit}px grid</strong>, so tiles line up across panels. The frame is a 1280×800 landscape
            tablet: an {layout.appBarHeight}px app bar and a {layout.actionBarHeight}px action bar take {chrome}px, which leaves{" "}
            {800 - chrome}px for the work. <strong>Height is the scarce resource</strong>: the page never scrolls, regions scroll inside,
            and no screen adds vertical chrome without removing some.
        </>
    ),
    status: "core",
    statusNote: <>A foundation. MUI&rsquo;s spacing function is set to the 8px unit, so sx p: 2 is 16px everywhere.</>,
    useFor: [
        <>
            Padding and gaps in multiples of 8: <Code>p: 2</Code> (16), <Code>gap: 3</Code> (24).
        </>,
        <>
            The page gutter: <Code>layout.gutter</Code> ({layout.gutter}px).
        </>,
        <>
            The gap between tappable things: at least <Code>touchTarget.minGap</Code> ({touchTarget.minGap}px).
        </>,
    ],
    dontUseFor: [
        "Odd values (13px, 22px) that break the grid. Round to the nearest 4 if 8 is too coarse.",
        "Page-level scrolling. Let a list or panel scroll inside the frame instead.",
        "Responsive collapse to a phone layout. There is no portrait layout on the tablet.",
    ],
    inBirdie: [
        {
            label: "The frame, as shipped",
            caption: (
                <>
                    The shipping app&rsquo;s frame: app bar on top, the order panel on the left, the bottom bar of equal buttons. The menu
                    is a flyout drawer from the app bar, not a rail.
                </>
            ),
            shot: "prototypes-tablet-pro-shop-register-order--items-in-order",
            storyId: "prototypes-tablet-pro-shop-register-order--items-in-order",
            tabletHash: "#/proshop",
        },
        {
            label: "Sign up, tablet proposal",
            caption: <>A form on the 8px grid: fields stacked with even gaps, one action under them.</>,
            shot: "prototypes-tablet-sign-in-sign-up--default",
            storyId: "prototypes-tablet-sign-in-sign-up--default",
        },
    ],
    tokens: [
        { token: <Code>spacingUnit</Code>, value: `${spacingUnit}px`, role: "theme.spacing(1). Everything is a multiple." },
        { token: <Code>layout.gutter</Code>, value: `${layout.gutter}px`, role: "Page and panel inset." },
        { token: <Code>layout.appBarHeight</Code>, value: `${layout.appBarHeight}px`, role: "Top chrome." },
        { token: <Code>layout.actionBarHeight</Code>, value: `${layout.actionBarHeight}px`, role: "Bottom bar of actions." },
        {
            token: <Code>layout.orderPanelWidth</Code>,
            value: `${layout.orderPanelWidth}px`,
            role: `The order panel; ${layout.orderPanelWidthLarge}px on 12-inch tablets.`,
        },
        { token: <Code>layout.navDrawerWidth</Code>, value: `${layout.navDrawerWidth}px`, role: "The flyout drawer." },
        {
            token: <Code>layout.navRailWidth</Code>,
            value: `${layout.navRailWidth}px`,
            role: "Left over from the removed rail layout. Nothing should use it.",
        },
        { token: <Code>touchTarget.minGap</Code>, value: `${touchTarget.minGap}px`, role: "Least space between two targets." },
    ],
    decisions: [
        {
            decision: `${chrome}px of chrome, ${800 - chrome}px of canvas, and the page never scrolls.`,
            why: "Height is the scarce resource on a landscape tablet (CLAUDE.md, THE CONSTRAINT rule 2).",
        },
        {
            decision: "No second, design-system shell.",
            why: "The earlier 88dp rail layout described a product that doesn't exist and was removed; a target shell, if needed, derives from app-shell.tsx (CLAUDE.md, The shipping app's chrome).",
        },
        {
            decision: "md and lg are the only real targets.",
            why: "The device is a 10–12 inch landscape tablet; xs and sm only keep components sane when a story is viewed narrow (tokens.ts breakpoints).",
        },
    ],
    dos: ["Use theme spacing (p: 2) rather than px values.", "Scroll the list, not the page.", "Leave 8px between any two targets."],
    donts: ["Add a header row without taking one away.", "Design for portrait.", "Use layout.navRailWidth for new work."],
    engineering: {
        import: 'import { layout, spacingUnit } from "@/theme/tokens";',
        themeOverride: "birdie-theme.ts → spacing: spacingUnit, breakpoints.values",
        notes: [<>Region scrolling: give the region a fixed height in the frame and overflow: auto; never let the body scroll.</>],
        snippet: `<Stack spacing={3} sx={{ p: 3, height: "100%", overflow: "auto" }}>…</Stack>`,
    },
    related: [
        { name: "Touch Targets", id: "design-system-styles-touch-targets" },
        { name: "Radius", id: "design-system-styles-radius" },
        { name: "Drawer", id: "design-system-components-navigation-drawer" },
    ],
};

export default doc;
