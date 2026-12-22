import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

import { touchTarget } from "@/theme/tokens";

const doc: DsDoc = {
    summary: (
        <>
            A row of two or three destinations pinned to the bottom of the screen. It is a phone pattern. The handheld uses one, with two
            tabs, Shop and Order, in the place the tablet&rsquo;s order panel takes. The tablet never does: there the bottom edge belongs to
            the action bar, and a nav bar next to Charge invites a mis-tap mid-sale.
        </>
    ),
    status: "in-use",
    statusNote: (
        <>
            Handheld only, and drawn by hand (<Code>MobileBottomNav</Code>), so the usage scan for MUI&rsquo;s <Code>BottomNavigation</Code>{" "}
            finds nothing. Don&rsquo;t use it on the tablet.
        </>
    ),
    mui: ["BottomNavigation", "BottomNavigationAction"],
    useFor: [<>On the handheld: switching between the menu and the order, which sit side by side on the tablet.</>],
    dontUseFor: [
        <>Anything on the tablet: use the navigation drawer for areas and Tabs for views.</>,
        <>More than three destinations: a fourth starts competing with the primary action above it.</>,
        <>Actions: they go in the action tray above the nav.</>,
    ],
    inBirdie: [
        {
            label: "Handheld Shop and Order, as shipped",
            caption: (
                <>
                    Two tabs at the bottom: Shop and Order. The active one gets a tinted pill behind its icon. The customer bar and the
                    action tray sit above it, never beside it.
                </>
            ),
            shot: "prototypes-mobile-pro-shop-register-order--scan-mode",
            frame: "handheld",
            storyId: "prototypes-mobile-pro-shop-register-order--scan-mode",
        },
    ],
    birdie: [
        {
            name: "MobileBottomNav",
            file: "src/components/mobile/mobile-shell.tsx",
            use: "The handheld's bottom nav: a role=tablist row of ButtonBase tabs, 56dp tall. Two or three items.",
            surface: "handheld",
        },
    ],
    anatomy: [
        { part: "Tab", description: "Icon over label, the full height tappable, at least 56dp." },
        { part: "Active marker", description: "A tinted pill behind the active icon, plus a stronger label." },
        { part: "Badge", description: "The count of items on the order rides on the Order tab." },
    ],
    sizing: [{ size: "Tab", height: `${touchTarget.comfortable}dp`, use: "Every tab." }],
    dos: [<>Keep it to two or three items.</>, <>Show the order count on the Order tab, so nobody switches just to check it.</>],
    donts: [
        <>Don&rsquo;t put a bottom nav on the tablet.</>,
        <>Don&rsquo;t stack it under a full action bar; the handheld uses one primary button above it.</>,
    ],
    a11y: [<>Each tab has a visible label as well as its icon.</>, <>MobileBottomNav sets role=tab and aria-selected on each item.</>],
    decisions: [
        {
            decision: "Not on the tablet",
            why: "The bottom edge is the action bar's, and navigation next to Charge invites mis-tenders (Bottom Navigation story).",
        },
        {
            decision: "Two destinations on the handheld, Shop and Order",
            why: "At 402px the order panel can't sit beside the content, so it becomes a destination, still one tap away (mobile-shell.tsx).",
        },
        {
            decision: "Two or three items, never four",
            why: "The references never show more, and a fourth competes with the primary action above it (mobile-shell.tsx, MobileBottomNav).",
        },
    ],
    tokens: [{ token: <Code>touchTarget.comfortable</Code>, value: String(touchTarget.comfortable), role: "tab height" }],
    engineering: {
        import: 'import { MobileBottomNav } from "@/components/mobile/mobile-shell";',
        themeOverride: (
            <>
                No <Code>MuiBottomNavigation</Code> override. The handheld&rsquo;s nav is drawn with <Code>ButtonBase</Code> on{" "}
                <Code>appReplicaTheme</Code>.
            </>
        ),
        snippet: `<MobileBottomNav
    items={[
        { key: "shop", label: "Shop", icon: <StorefrontOutlinedIcon /> },
        { key: "order", label: "Order", icon: <ReceiptLongOutlinedIcon /> },
    ]}
    active={tab}
    onChange={setTab}
/>`,
    },
    related: [
        { name: "Drawer", id: "design-system-components-navigation-drawer" },
        { name: "Tabs", id: "design-system-components-navigation-tabs" },
        { name: "Button", id: "design-system-components-actions-button" },
    ],
};

export default doc;
