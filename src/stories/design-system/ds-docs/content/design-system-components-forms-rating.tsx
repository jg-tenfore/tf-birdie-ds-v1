import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

const doc: DsDoc = {
    summary: (
        <>
            A row of icons for a score out of five. In a POS it belongs on the <strong>customer-facing</strong> side, such as a post-round
            prompt on a counter display, not in the operator&rsquo;s work. A guest who has never seen the screen taps it, so it runs large.
        </>
    ),
    status: "available",
    statusNote: <>No Birdie screen asks for a rating yet. It is ready for a guest-facing prompt.</>,
    mui: ["Rating"],
    useFor: [<>A guest&rsquo;s quick score after a round or a meal, on a display that faces them.</>, <>Showing a score, read only.</>],
    dontUseFor: [
        <>Anything the operator enters: a score is not part of a sale.</>,
        <>A choice with labels (good, fair, poor): use Toggle Button.</>,
    ],
    variants: [
        { name: "Large, for input", use: "The only size safe for a finger.", avoid: "—" },
        { name: "Guest prompt", use: "56px icons with 8px between them, on the customer display.", avoid: "The operator's screen." },
        { name: "Read only", use: "Showing a score in a list or a report; any size.", avoid: "Making it look tappable." },
    ],
    sizing: [
        { size: "small", height: "about 20px", use: "Read only. Too small to tap." },
        { size: "large", height: "about 30px", use: "The smallest size for input." },
        { size: "Guest prompt", height: "56px icons", use: "Customer-facing prompts." },
    ],
    dos: [<>Keep 8px between icons on any rating that takes input.</>, <>Say what the score is for, above it.</>],
    donts: [<>Don&rsquo;t use size small for input; each icon is about a 20px target.</>],
    a11y: [
        <>MUI renders radio inputs with labels such as 4 Stars; change getLabelText when the icon is not a star.</>,
        <>Read-only ratings need a text value nearby (4 of 5).</>,
    ],
    decisions: [
        {
            decision: "Large only for input",
            why: "A guest who has never seen the screen is the one tapping, and small icons are far below the touch floor (Rating story; CLAUDE.md rule 1).",
        },
    ],
    engineering: {
        import: 'import Rating from "@mui/material/Rating";',
        themeOverride: (
            <>
                No <Code>MuiRating</Code> override; size the icons per use.
            </>
        ),
        snippet: `<Rating
    size="large"
    icon={<GolfCourseIcon sx={{ fontSize: 56 }} />}
    emptyIcon={<GolfCourseIcon sx={{ fontSize: 56 }} />}
    sx={{ gap: 1 }}
/>`,
    },
    related: [
        { name: "Toggle Button", id: "design-system-components-actions-toggle-button" },
        { name: "Touch Targets", id: "design-system-styles-touch-targets" },
    ],
};

export default doc;
