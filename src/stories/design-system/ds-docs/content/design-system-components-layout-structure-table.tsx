import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

const doc: DsDoc = {
    summary: (
        <>
            Rows and columns for reading and comparing: open tickets, a shift report, a group of players. Tables are{" "}
            <strong>for the back office, not for selling</strong>. Rows run 72px so they can be tapped, money is right-aligned in monospaced
            figures, and long tables page instead of scrolling forever.
        </>
    ),
    statusNote: (
        <>
            No screen imports MUI Table yet. The raincheck concepts draw their player and credit tables in the same pattern: small caps
            headers, money on the right.
        </>
    ),
    mui: ["Table", "TableContainer", "TableHead", "TableBody", "TableRow", "TableCell", "TablePagination", "TableSortLabel"],
    useFor: [
        <>Comparing records across five to eight columns: open tickets, shift totals, players in a group.</>,
        <>Reports and reconciliation, where figures line up by the decimal point.</>,
        <>A read-only breakdown in dense form: a receipt preview.</>,
    ],
    dontUseFor: [
        <>A list of things to tap and open, with one or two facts each: use List.</>,
        <>Products to add to a sale: use Card tiles.</>,
        <>A required action in a header label: put it in a button.</>,
    ],
    inBirdie: [
        {
            label: "Issue the group, Aug 31 raincheck concept",
            caption: (
                <>
                    One row per player: a checkbox, the name with its round detail, holes played, the raincheck amount right-aligned in
                    green, and who to issue it to. Headers are small caps in secondary text.
                </>
            ),
            shot: "reviews-aug-31-rainchecks-the-chosen-solution-5-issue-the-group--the-screen",
            storyId: "reviews-aug-31-rainchecks-the-chosen-solution-5-issue-the-group--the-screen",
        },
        {
            label: "The settled screen, Nov 12 raincheck concept",
            caption: (
                <>
                    The same table as settled in November, with two players unticked. Unticked rows fade but keep their place, so the
                    columns and the money stay lined up.
                </>
            ),
            shot: "reviews-nov-12-rainchecks-the-settled-screen-1-the-screen-as-settled--the-screen",
            storyId: "reviews-nov-12-rainchecks-the-settled-screen-1-the-screen-as-settled--the-screen",
        },
    ],
    anatomy: [
        { part: "Container", description: "Outlined Paper with rounded corners; scrolls inside its region." },
        { part: "Header cell", description: "13px, weight 600, uppercase, 0.06em tracking, secondary text." },
        { part: "Body cell", description: "15px, 12px top and bottom padding." },
        { part: "Row", description: "72px when tappable; the whole row is the target." },
        { part: "Money cell", description: "Right-aligned, Roboto Mono, tabular figures." },
        { part: "Pagination", description: "8 rows a page at 1280×800." },
    ],
    variants: [
        { name: "Default", use: "Read and tap: open tickets, members.", avoid: "More columns than fit at 1280px." },
        { name: "Sortable", use: "Back-office lists where order matters.", avoid: "Making sort the only way to find something." },
        { name: "With pagination", use: "Anything longer than 8 rows.", avoid: "Infinite scroll." },
        { name: "Dense", use: "Read-only summaries: receipt preview, report breakdown.", avoid: "Tappable rows; those go back to 72px." },
    ],
    sizing: [
        { size: "Row, tappable", height: "72px", use: "8 rows fill the 664px canvas." },
        { size: "Row, read-only dense", height: "size=small", use: "Summaries no one taps." },
    ],
    behavior: [
        <>Pagination, not infinite scroll. An operator coming back needs the same rows in the same place.</>,
        <>Sort headers are small targets; that is acceptable only because sorting is a nicety here.</>,
        <>The table scrolls inside its region; the page never scrolls.</>,
    ],
    content: [
        <>Money right-aligned, two decimals, monospaced: $324.36.</>,
        <>Header labels are one or two words: Total, Opened, Server.</>,
        <>Status in a column is a small chip with a word, not a coloured cell.</>,
    ],
    dos: [
        <>Right-align every number column and use tabular figures.</>,
        <>Make the whole row the target when a row opens something.</>,
        <>Fit the columns in 1280px without horizontal scroll.</>,
    ],
    donts: [<>Don&rsquo;t sell from a table.</>, <>Don&rsquo;t centre money.</>, <>Don&rsquo;t use dense rows for anything tappable.</>],
    a11y: [
        <>Use real table elements so screen readers can announce row and column.</>,
        <>Sort headers expose aria-sort; their label says what is sorted.</>,
        <>Header text in secondary colour still reads at 13px with weight 600 and wide tracking.</>,
    ],
    decisions: [
        {
            decision: "Money right-aligned and monospaced",
            why: "A misplaced digit shows in an aligned column and hides in a ragged one (Table story).",
        },
        {
            decision: "72px rows, 8 per page",
            why: "Rows are tappable, and 72px caps a 664px canvas at about eight rows, hence pagination (Table story, With pagination).",
        },
        {
            decision: "Tables for the back office, not for selling",
            why: "Landscape fits seven or eight columns, which makes tables good for reading; selling needs tiles (Table story).",
        },
    ],
    tokens: [
        { token: <Code>fontSize.caption</Code>, value: "13", role: "header" },
        { token: <Code>fontSize.body2</Code>, value: "15", role: "cell" },
        { token: <Code>fontFamily.mono</Code>, value: "Roboto Mono", role: "money and quantities" },
        { token: <Code>touchTarget.min</Code>, value: "48", role: "hover row floor (theme)" },
    ],
    engineering: {
        import: 'import Table from "@mui/material/Table";',
        themeOverride: (
            <>
                <Code>src/theme/birdie-theme.ts</Code> → <Code>MuiTableCell</Code>: 15px, paddingBlock 12; head 13px, weight 600, uppercase,
                0.06em, secondary text. <Code>MuiTableRow</Code>: hover rows at least 48. Set the 72px row height on the row.
            </>
        ),
        snippet: `<TableRow hover sx={{ height: 72 }}>
    <TableCell sx={{ fontFamily: fontFamily.mono, fontWeight: 600 }}>#4127</TableCell>
    <TableCell>Jordan Ellis</TableCell>
    <TableCell align="right" sx={{ fontFamily: fontFamily.mono, fontVariantNumeric: "tabular-nums" }}>
        $324.36
    </TableCell>
</TableRow>`,
    },
    related: [
        { name: "List", id: "design-system-components-layout-structure-list" },
        { name: "Breadcrumbs, Link & Pagination", id: "design-system-components-navigation-breadcrumbs-link-pagination" },
        { name: "Chip", id: "design-system-components-feedback-status-chip" },
        { name: "Typography", id: "design-system-styles-typography" },
    ],
};

export default doc;
