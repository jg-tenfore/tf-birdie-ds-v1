import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

import { layout } from "@/theme/tokens";

const doc: DsDoc = {
    summary: (
        <>
            A panel that slides in from the edge of the screen. The shipping app uses one for navigation: a hamburger in the app bar opens a
            flyout with every area of the app. The examples on this page also show a permanent 88dp rail, which is a design-system proposal,
            not what the app does today.
        </>
    ),
    statusNote: (
        <>
            In use on the tablet, as the shipping app&rsquo;s navigation drawer. Whether Birdie keeps the flyout or moves to a rail is still
            open.
        </>
    ),
    mui: ["Drawer"],
    useFor: [
        <>The app&rsquo;s navigation: every area, behind the hamburger.</>,
        <>A temporary panel from the right for detail about one thing (a tee time, a member) without leaving the screen.</>,
    ],
    dontUseFor: [
        <>A decision that blocks the sale: use Dialog.</>,
        <>Switching views inside one screen: use Tabs.</>,
        <>Secondary actions: use the overflow Menu.</>,
    ],
    inBirdie: [
        {
            label: "Navigation drawer, as shipped",
            caption: (
                <>
                    The hamburger opens a flyout: the identity block on slate, then Pro Shop, Tee Sheet, Court Sheet and Bay Sheet, then the
                    Restaurant group. It covers the screen until a tap outside closes it.
                </>
            ),
            shot: "prototypes-tablet-global-nav-navigation-drawer--open",
            storyId: "prototypes-tablet-global-nav-navigation-drawer--open",
            tabletHash: "#/proshop",
        },
    ],
    birdie: [
        {
            name: "AppShell",
            file: "src/components/app-chrome/app-shell.tsx",
            use: "Owns the navigation drawer. Destinations come from nav-items.ts, the single source for the app's IA.",
            surface: "tablet",
        },
        {
            name: "MobileNavDrawer",
            file: "src/components/mobile/mobile-drawer.tsx",
            use: "The handheld's drawer, drawn by hand at 86% of the width.",
            surface: "handheld",
        },
    ],
    variants: [
        {
            name: "Temporary (flyout)",
            use: "What the app ships: opens over the content from the left, closes on a tap outside.",
            avoid: "Anything the operator needs to see while they sell.",
        },
        {
            name: "Temporary, right",
            use: "Detail about one record beside the screen it came from.",
            avoid: "Edits that must be confirmed: use Dialog.",
        },
        {
            name: "Permanent rail (proposal)",
            use: `An ${layout.navRailWidth}dp rail of icons and labels, always visible. Not built in the app.`,
            avoid: "Treating it as decided.",
        },
        {
            name: "Expanded rail (proposal)",
            use: `The rail opened to ${layout.navDrawerWidth}dp to show full labels and groups.`,
            avoid: "Leaving it open while selling.",
        },
    ],
    behavior: [
        <>A tap on the scrim or a destination closes the flyout.</>,
        <>Rows are full-width buttons, 56dp tall, with the icon and label both tappable.</>,
        <>The current area is marked in the list so the operator knows where they are.</>,
    ],
    dos: [<>Keep destinations in nav-items.ts, nowhere else.</>, <>Mark the current area.</>],
    donts: [
        <>Don&rsquo;t build a second shell with its own rail: an earlier one was removed for competing with app-shell.tsx.</>,
        <>Don&rsquo;t put actions in the nav drawer; it is for places.</>,
    ],
    a11y: [
        <>The hamburger is an icon button and needs an aria-label (Open navigation).</>,
        <>A temporary drawer traps focus while open and returns it to the hamburger on close; MUI does both.</>,
    ],
    decisions: [
        {
            decision: "The shipping app uses a hamburger flyout, not a rail",
            why: "CLAUDE.md, The shipping app's chrome: app-shell.tsx reproduces a flyout drawer.",
        },
        {
            decision: "No second, design-system shell",
            why: "An earlier pos-shell.tsx with a permanent 88dp rail was removed because it described a layout the product does not have (CLAUDE.md).",
        },
        {
            decision: "Rail or flyout: open",
            why: "The examples on this page still show the rail. A target-state shell, if needed, should start from app-shell.tsx (CLAUDE.md).",
        },
    ],
    tokens: [
        { token: <Code>layout.navRailWidth</Code>, value: String(layout.navRailWidth), role: "rail width (proposal)" },
        { token: <Code>layout.navDrawerWidth</Code>, value: String(layout.navDrawerWidth), role: "expanded rail width (proposal)" },
        { token: <Code>appLayout.drawerWidth</Code>, value: "340", role: "shipping flyout width (replica)" },
    ],
    engineering: {
        import: 'import Drawer from "@mui/material/Drawer";',
        themeOverride: (
            <>
                No <Code>MuiDrawer</Code> override. Rows use <Code>MuiListItemButton</Code> from <Code>birdie-theme.ts</Code>: minHeight 56,
                radius 10.
            </>
        ),
        snippet: `<Drawer anchor="right" open={open} onClose={() => setOpen(false)} slotProps={{ paper: { sx: { width: 380 } } }}>
    <TeeTimeDetail time="8:10 AM" />
</Drawer>`,
    },
    related: [
        { name: "Menu", id: "design-system-components-navigation-menu" },
        { name: "Tabs", id: "design-system-components-navigation-tabs" },
        { name: "List", id: "design-system-components-layout-structure-list" },
        { name: "Dialog", id: "design-system-components-feedback-status-dialog" },
    ],
};

export default doc;
