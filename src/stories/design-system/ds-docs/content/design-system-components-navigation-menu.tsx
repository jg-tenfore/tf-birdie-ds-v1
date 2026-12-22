import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

import { touchTarget } from "@/theme/tokens";

const doc: DsDoc = {
    summary: (
        <>
            A short list of actions that opens from a button. It is Birdie&rsquo;s answer to where everything else goes: the{" "}
            <strong>three-dot overflow</strong> in the app bar holds the actions a screen needs now and then, so the action bar can keep
            only the ones it needs every time.
        </>
    ),
    statusNote: <>In use on the tablet, in the app bar&rsquo;s overflow and on the gift card screens, and in the bay sheet concepts.</>,
    mui: ["Menu", "MenuItem"],
    useFor: [
        <>Secondary actions on a screen: refresh, add a cash payout, open a quick tab.</>,
        <>Actions on one row, from a three-dot button at the row&rsquo;s end (squeeze a tee time, clone it, move players).</>,
    ],
    dontUseFor: [
        <>The main action: it belongs in the action bar, visible.</>,
        <>Choosing a value for a field: use Select or a toggle group.</>,
        <>Moving between areas of the app: use the navigation drawer.</>,
    ],
    inBirdie: [
        {
            label: "Pro Shop overflow, as shipped",
            caption: <>The three dots in the app bar open the screen&rsquo;s occasional actions: Refresh, Add Cash Payout, Quick Tab.</>,
            shot: "prototypes-tablet-pro-shop-register-order--overflow-menu",
            storyId: "prototypes-tablet-pro-shop-register-order--overflow-menu",
            tabletHash: "#/proshop",
        },
        {
            label: "Tee time menu, as shipped",
            caption: <>A row-level menu: squeeze before or after, clear, clone and move players, all on one tee time.</>,
            shot: "prototypes-tablet-tee-sheet-sheet-views--tee-time-menu",
            storyId: "prototypes-tablet-tee-sheet-sheet-views--tee-time-menu",
            tabletHash: "#/teesheet",
        },
        {
            label: "Handheld overflow, as shipped",
            caption: (
                <>
                    On the handheld the overflow opens as a sheet from the bottom, with rows a thumb can reach. The shipping app puts POP
                    first, in red; the Birdie rule puts a destructive item last, after a divider.
                </>
            ),
            shot: "prototypes-mobile-pro-shop-register-order--overflow-menu",
            frame: "handheld",
            storyId: "prototypes-mobile-pro-shop-register-order--overflow-menu",
        },
    ],
    birdie: [
        {
            name: "AppShell overflowItems",
            file: "src/components/app-chrome/app-shell.tsx",
            use: "Pass overflowItems and the app bar draws the three dots and the menu. Don't build a second one.",
            surface: "tablet",
        },
    ],
    anatomy: [
        { part: "Trigger", description: "A 48dp icon button (three dots) with an aria-label." },
        { part: "Item", description: "56dp tall, 20px side padding, 16px label, optional leading icon." },
        { part: "Divider", description: "Separates the destructive item from the rest." },
        { part: "Destructive item", description: "Error colour, last in the list, and it opens a confirm." },
    ],
    sizing: [{ size: "Item", height: `${touchTarget.comfortable}dp`, use: "Every menu item." }],
    behavior: [
        <>A tap on an item runs it and closes the menu. A tap outside closes it.</>,
        <>Near the bottom of the canvas, open upward so the menu doesn&rsquo;t run off the screen or cover the action bar.</>,
        <>Destructive items open a confirm dialog; the menu tap alone never deletes.</>,
    ],
    content: [<>Item labels are verbs in sentence case: Clone after, Move players.</>],
    dos: [<>Keep menus to about seven items.</>, <>Put the destructive item last, after a divider.</>],
    donts: [
        <>Don&rsquo;t nest menus: a second level needs hover, and a finger has none.</>,
        <>Don&rsquo;t hide the screen&rsquo;s main action in the overflow.</>,
    ],
    a11y: [
        <>The trigger needs an aria-label (More actions). MUI sets aria-haspopup and aria-expanded.</>,
        <>Arrow keys move between items and Escape closes, for the hardware keyboard on some counters.</>,
    ],
    decisions: [
        {
            decision: "No Menubar",
            why: "A desktop menubar needs two-level hover, which a finger can't do; it is also a Base UI recipe, not part of @mui/material (CLAUDE.md, Components MUI documents but does not ship).",
        },
        {
            decision: "Menu items at 56dp",
            why: "The comfortable touch tier, the default for anything tapped often (birdie-theme.ts, MuiMenuItem; CLAUDE.md rule 1).",
        },
        {
            decision: "Destructive item separated and coloured",
            why: "So a slip lands on a harmless item first (Menu story, Overflow).",
        },
    ],
    tokens: [
        { token: <Code>touchTarget.comfortable</Code>, value: String(touchTarget.comfortable), role: "item height" },
        { token: <Code>touchTarget.min</Code>, value: String(touchTarget.min), role: "trigger size" },
    ],
    engineering: {
        import: 'import Menu from "@mui/material/Menu";\nimport MenuItem from "@mui/material/MenuItem";',
        themeOverride: (
            <>
                <Code>birdie-theme.ts</Code> → <Code>MuiMenuItem</Code>: minHeight 56, 16px, paddingInline 20.
            </>
        ),
        snippet: `<Menu anchorEl={anchor} open={Boolean(anchor)} onClose={close}>
    <MenuItem onClick={close}>Clone after</MenuItem>
    <Divider />
    <MenuItem onClick={confirmClear} sx={{ color: "error.main" }}>Clear time</MenuItem>
</Menu>`,
    },
    related: [
        { name: "Speed Dial", id: "design-system-components-actions-speed-dial" },
        { name: "Select", id: "design-system-components-forms-select" },
        { name: "Drawer", id: "design-system-components-navigation-drawer" },
        { name: "Dialog", id: "design-system-components-feedback-status-dialog" },
    ],
};

export default doc;
