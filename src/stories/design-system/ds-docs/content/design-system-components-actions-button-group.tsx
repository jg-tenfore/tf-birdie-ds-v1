import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

const doc: DsDoc = {
    summary: (
        <>
            Two or three related buttons joined into one control, with no gap between them. On a counter tablet that missing gap is the
            whole story: grouped buttons sit flush, which is the adjacency the touch rules warn about. So Birdie groups only{" "}
            <strong>low-stakes choices from the same family</strong> (9 or 18 holes, cash or card), and never anything destructive.
        </>
    ),
    status: "available",
    statusNote: (
        <>
            No Birdie screen imports <Code>ButtonGroup</Code>. Where a screen needs one of a few options, it uses a toggle group or a row of
            separate buttons.
        </>
    ),
    mui: ["ButtonGroup"],
    useFor: [
        <>A low-stakes choice between two or three siblings: 9 holes or 18, cash or card.</>,
        <>Actions that read as one control, where tapping the wrong half costs nothing.</>,
    ],
    dontUseFor: [
        <>Void, Refund or anything irreversible: separate buttons, 8px apart.</>,
        <>A selection that has to stay visible: use Toggle Button, which shows which one is on.</>,
        <>More than three options: use Toggle Button or Select.</>,
    ],
    anatomy: [
        { part: "Group container", description: "One rounded outline (radius.md, 10px) around all the buttons; inner corners are square." },
        { part: "Segments", description: "Each segment is a themed Button: 56dp by default, sentence case, 16px label." },
        {
            part: "Seams",
            description: "A 1px divider between segments. There is no gap, so the seam is the only thing between two targets.",
        },
    ],
    variants: [
        { name: "Contained", use: "A pair where both halves are equal and one is usually right.", avoid: "Destructive pairs." },
        { name: "Outlined", use: "The quieter default for a pair of options.", avoid: "As the screen's main action." },
        { name: "Text", use: "Rarely; the seam is hard to see without an outline.", avoid: "Anything a new hire must spot." },
    ],
    sizing: [
        { size: "small", height: "48dp", use: "Inside a dense row. The floor." },
        { size: "medium (default)", height: "56dp", use: "Forms and dialogs." },
        { size: "large", height: "64dp", use: "A pair the operator hits without looking." },
    ],
    dos: [
        <>Keep segments the same family and the same stakes.</>,
        <>Give each segment a short label that can&rsquo;t be confused with its neighbour.</>,
    ],
    donts: [
        <>
            Don&rsquo;t group Void and Refund: a finger on the seam picks one, and the operator can&rsquo;t tell which until it&rsquo;s
            done.
        </>,
        <>Don&rsquo;t use a group to show a selected state; it doesn&rsquo;t have one.</>,
    ],
    a11y: [
        <>Each segment is its own button with its own label; the group itself has no role.</>,
        <>Segments keep the 48dp floor, but the seam gives no gap. That is why the stakes must stay low.</>,
    ],
    decisions: [
        {
            decision: "No destructive actions in a group",
            why: "Grouped buttons have no gap, and touchTarget.minGap (8px) is the rule between adjacent targets (Button Group story, When not to use; CLAUDE.md rule 5).",
        },
    ],
    tokens: [
        { token: <Code>touchTarget.minGap</Code>, value: "8", role: "the gap a group gives up" },
        { token: <Code>radius.md</Code>, value: "10", role: "outer corners" },
    ],
    engineering: {
        import: 'import ButtonGroup from "@mui/material/ButtonGroup";',
        themeOverride: (
            <>
                No <Code>MuiButtonGroup</Code> override. Its buttons pick up <Code>MuiButton</Code> from <Code>birdie-theme.ts</Code>: 56dp,
                radius 10, no uppercase.
            </>
        ),
        snippet: `<ButtonGroup variant="outlined">
    <Button>9 holes</Button>
    <Button>18 holes</Button>
</ButtonGroup>`,
    },
    related: [
        { name: "Button", id: "design-system-components-actions-button" },
        { name: "Toggle Button", id: "design-system-components-actions-toggle-button" },
        { name: "Touch Targets", id: "design-system-styles-touch-targets" },
    ],
};

export default doc;
