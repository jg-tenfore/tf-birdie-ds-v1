import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

const doc: DsDoc = {
    summary: (
        <>
            The two loading treatments, and when each is right. <strong>Skeleton</strong> holds the exact shape of content that is on its
            way, so nothing moves under a finger when it lands. <strong>Backdrop</strong> blocks the whole screen while something that must
            not be interrupted runs, and it always says what and why.
        </>
    ),
    statusNote: (
        <>
            No screen uses either yet. The refunds concept shows the shipping app&rsquo;s loading screen, a logo and the word loading, which
            is what a skeleton replaces.
        </>
    ),
    mui: ["Skeleton", "Backdrop"],
    useFor: [
        <>Skeleton: a grid, list or panel whose layout is known before its data arrives (the ticket grid, a member profile).</>,
        <>Backdrop: an operation the operator must not interrupt (closing a register, applying a terminal update).</>,
    ],
    dontUseFor: [
        <>A wait with a known total: use determinate Progress with a count.</>,
        <>A short wait inside one button: use the Button loading prop.</>,
        <>A decision: use Dialog. A backdrop has no buttons.</>,
        <>Ordinary loading: a backdrop freezes the whole till.</>,
    ],
    inBirdie: [
        {
            label: "Find the order, refunds concept",
            caption: (
                <>
                    The shipping app&rsquo;s loading screen, drawn on its own theme: a centred logo and the word loading over an empty page.
                    The layout of the results is known, so a skeleton of the order list would hold its place instead.
                </>
            ),
            shot: "prototypes-flows-refunds-1-find-the-order--loading",
            storyId: "prototypes-flows-refunds-1-find-the-order--loading",
        },
    ],
    anatomy: [
        { part: "Skeleton block", description: "text, circular, rectangular or rounded; sized to match the real element exactly." },
        { part: "Skeleton animation", description: "pulse by default; wave for large surfaces." },
        { part: "Backdrop scrim", description: "Covers the whole window above everything (z-index 1300)." },
        { part: "Backdrop message", description: "A 64px spinner, what is happening (Closing register 2), and why to wait." },
    ],
    variants: [
        {
            name: "Skeleton text",
            use: "Lines of text; set the fontSize to match the real line.",
            avoid: "Blocks of random widths that match nothing.",
        },
        { name: "Skeleton rounded", use: "Cards, tiles and chips; matches the theme radius.", avoid: "Square blocks for rounded cards." },
        { name: "Skeleton circular", use: "Avatars.", avoid: "Icons; leave those out." },
        { name: "Backdrop", use: "A blocking operation with a message.", avoid: "Without a message, ever." },
    ],
    behavior: [
        <>A skeleton matches the real card: same grid, same 148px height for a ticket card.</>,
        <>When data lands, it replaces the skeleton in place. Nothing above or below moves.</>,
        <>A backdrop stays only as long as the operation, and has no close button unless cancelling is safe.</>,
        <>If a blocking operation can take more than a few seconds, show its progress on the backdrop.</>,
    ],
    content: [
        <>A backdrop names the operation and its object: Closing register 2.</>,
        <>Then why waiting matters: Reconciling 47 tickets, don&rsquo;t turn off the terminal.</>,
        <>A skeleton has no text. If it needs a caption, it is a progress indicator.</>,
    ],
    dos: [
        <>Build the skeleton from the real component&rsquo;s dimensions.</>,
        <>Give every backdrop a message in large type.</>,
        <>Prefer a skeleton over a spinner whenever the layout is known.</>,
    ],
    donts: [
        <>Don&rsquo;t show a bare spinner over a dimmed screen: it looks like the app froze, and the next move is to force-quit it.</>,
        <>Don&rsquo;t use a backdrop for ordinary loading.</>,
        <>Don&rsquo;t let the layout jump when the skeleton is replaced.</>,
    ],
    a11y: [
        <>Mark a loading region with aria-busy=&quot;true&quot; and hide skeleton blocks from screen readers.</>,
        <>The backdrop message is real text, announced with role=&quot;status&quot;.</>,
        <>White text on the dark scrim; keep secondary lines at 75% white or brighter.</>,
    ],
    decisions: [
        {
            decision: "Skeleton before spinner",
            why: "A layout that shifts under a moving finger causes mis-taps; a skeleton reserves the space (Skeleton & Backdrop story).",
        },
        {
            decision: "Every backdrop explains itself",
            why: "A bare spinner over a dimmed screen looks frozen, and an operator force-quits it (Skeleton & Backdrop story, Backdrop).",
        },
    ],
    tokens: [
        { token: <Code>radius.lg</Code>, value: "14", role: "skeleton card corner (from Card)" },
        { token: <Code>fontSize.h5</Code>, value: "24", role: "backdrop headline" },
        { token: <Code>fontSize.body1</Code>, value: "16", role: "backdrop reason" },
    ],
    engineering: {
        import: 'import Skeleton from "@mui/material/Skeleton";',
        themeOverride: (
            <>
                No override in <Code>src/theme/birdie-theme.ts</Code> for either. Put skeleton blocks inside a real <Code>Card</Code> so
                they pick up its border and radius.
            </>
        ),
        notes: [
            <>The Backdrop story starts closed. On the docs page it runs in its own frame, so opening it does not cover this page.</>,
            <>
                <Code>import Backdrop from &quot;@mui/material/Backdrop&quot;;</Code>
            </>,
        ],
        snippet: `<Card sx={{ p: 2, minHeight: 148 }}>
    <Skeleton variant="text" width={70} sx={{ fontSize: 20 }} />
    <Skeleton variant="text" width="70%" />
    <Skeleton variant="text" width={90} sx={{ fontSize: 24 }} />
</Card>`,
    },
    related: [
        { name: "Progress", id: "design-system-components-feedback-status-progress" },
        { name: "Card", id: "design-system-components-layout-structure-card" },
        { name: "Dialog", id: "design-system-components-feedback-status-dialog" },
    ],
};

export default doc;
