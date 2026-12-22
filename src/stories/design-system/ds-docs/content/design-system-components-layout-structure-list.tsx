import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

const doc: DsDoc = {
    summary: (
        <>
            Rows in a column: the navigation drawer, a settings pane, a list of members or line items. The Birdie theme floors every{" "}
            <Code>ListItemButton</Code> at <strong>56dp</strong>, which is what makes a list usable with a finger. The one thing to watch is
            a row with a second action in it.
        </>
    ),
    statusNote: (
        <>
            The tablet replica&rsquo;s navigation drawer is built from List and ListItemButton, on the shipping app&rsquo;s theme. The
            raincheck listing concept uses them on the Birdie theme.
        </>
    ),
    mui: ["List", "ListItem", "ListItemButton", "ListItemIcon", "ListItemText", "ListItemAvatar", "ListSubheader"],
    useFor: [
        <>Navigation: the drawer, a settings menu, a master pane.</>,
        <>A list of people or items to pick from, with an avatar or icon.</>,
        <>Settings rows with a Switch at the end.</>,
        <>Picking several rows at once, with a checkbox per row.</>,
    ],
    dontUseFor: [
        <>Things to compare across columns: use Table.</>,
        <>A grid of products to add: use Card tiles.</>,
        <>A short menu that opens from a button: use Menu.</>,
    ],
    inBirdie: [
        {
            label: "Navigation drawer, as shipped",
            caption: (
                <>
                    The shipping app&rsquo;s drawer: grouped by area with a subheader (Pro Shop, Restaurant), an icon and a label per row,
                    the current destination tinted. Kept as-is in the replica.
                </>
            ),
            shot: "prototypes-tablet-global-nav-navigation-drawer--open",
            storyId: "prototypes-tablet-global-nav-navigation-drawer--open",
        },
        {
            label: "Customer profile, handheld as shipped",
            caption: (
                <>
                    Collapsible sections (Details, Memberships, Customer types) of full-width rows, a label on the left and its value on the
                    right. Kept as-is in the replica.
                </>
            ),
            shot: "prototypes-mobile-customer-search-search-profile--customer-profile",
            storyId: "prototypes-mobile-customer-search-search-profile--customer-profile",
            frame: "handheld",
        },
    ],
    anatomy: [
        { part: "Row", description: "ListItemButton, at least 56dp, 10px corners (radius.md) on its pressed and selected fill." },
        { part: "Leading icon or avatar (optional)", description: "24px icon or 40px avatar." },
        { part: "Text", description: "Primary 16px; secondary in text.secondary for a hint or a figure." },
        { part: "Secondary action (optional)", description: "A Switch or overflow IconButton, outside the row button." },
        { part: "Subheader (optional)", description: "Groups rows: Pro Shop, Restaurant." },
    ],
    variants: [
        {
            name: "Navigation",
            use: "Icon, label, optional hint; the current one selected.",
            avoid: "More than about eight rows without a subheader.",
        },
        { name: "With avatars", use: "People: members, players, staff.", avoid: "Initials with no name beside them." },
        {
            name: "With secondary actions",
            use: "A Switch or overflow menu at the end of a row.",
            avoid: "Nesting the action inside the row button.",
        },
        {
            name: "With selection",
            use: "Pick several rows; the whole row toggles the checkbox.",
            avoid: "Making only the 24px glyph tappable.",
        },
    ],
    sizing: [
        { size: "Default row", height: "56dp", use: "Navigation and simple lists. Set by the theme." },
        { size: "Row with a control", height: "64dp", use: "Rows with a Switch or a checkbox, for room between the two targets." },
    ],
    behavior: [
        <>The whole row is one target. In a selection list, a tap anywhere toggles the checkbox.</>,
        <>A secondary action sits outside ListItemButton, so the row and the action are separate targets, not nested ones.</>,
        <>Long lists scroll inside their panel; the page itself never scrolls.</>,
    ],
    content: [
        <>Primary text is the thing; secondary text is one fact about it (Terminal: SGM-02, Register 2).</>,
        <>Sentence case for labels and subheaders.</>,
        <>Give an overflow button a label that names its row: Options for Cart, 18.</>,
    ],
    dos: [
        <>Use ListItemButton for any row that does something.</>,
        <>Keep secondary actions at the end of the row, with space before them.</>,
        <>Use subheaders to group a long list.</>,
    ],
    donts: [
        <>Don&rsquo;t put a button inside a ListItemButton.</>,
        <>Don&rsquo;t shrink rows below 56dp with dense.</>,
        <>Don&rsquo;t rely on the selected tint alone; the screen title should match it.</>,
    ],
    a11y: [
        <>Each row is a button with its primary text as the name.</>,
        <>Icon buttons in rows carry an aria-label that names the row.</>,
        <>Rows with a Switch keep the Switch&rsquo;s own label tied to the row text.</>,
    ],
    decisions: [
        {
            decision: "ListItemButton floored at 56dp",
            why: "That is what makes a list usable with a finger (List story; birdie-theme.ts, MuiListItemButton).",
        },
        {
            decision: "Secondary actions outside the row button",
            why: "Two nested targets in one row is how the operator hits the wrong one (List story, With secondary actions).",
        },
        {
            decision: "The whole row toggles a checkbox",
            why: "The target is the 64dp row, not the 24px glyph (List story, With selection).",
        },
    ],
    tokens: [
        { token: <Code>touchTarget.comfortable</Code>, value: "56", role: "row floor" },
        { token: <Code>touchTarget.large</Code>, value: "64", role: "rows with a control" },
        { token: <Code>radius.md</Code>, value: "10", role: "row fill corner" },
    ],
    engineering: {
        import: 'import ListItemButton from "@mui/material/ListItemButton";',
        themeOverride: (
            <>
                <Code>src/theme/birdie-theme.ts</Code> → <Code>MuiListItemButton</Code>: minHeight 56, radius 10.
            </>
        ),
        notes: [
            <>
                The replica drawer lives in <Code>src/components/app-chrome/app-shell.tsx</Code>; its destinations come from{" "}
                <Code>nav-items.ts</Code>.
            </>,
        ],
        snippet: `<ListItem
    disablePadding
    secondaryAction={
        <IconButton edge="end" aria-label="Options for Cart — 18">
            <MoreVertIcon />
        </IconButton>
    }
>
    <ListItemButton>
        <ListItemText primary="Cart — 18" />
    </ListItemButton>
</ListItem>`,
    },
    related: [
        { name: "Drawer", id: "design-system-components-navigation-drawer" },
        { name: "Menu", id: "design-system-components-navigation-menu" },
        { name: "Table", id: "design-system-components-layout-structure-table" },
        { name: "Selection Controls", id: "design-system-components-forms-selection-controls" },
    ],
};

export default doc;
