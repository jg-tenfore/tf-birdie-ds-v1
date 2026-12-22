import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

import { brand } from "@/theme/tokens";

const doc: DsDoc = {
    summary: (
        <>
            Shows that the terminal is working on something: syncing tickets, waiting on the card reader, authorising a payment.
            Birdie&rsquo;s rule is about which kind: <strong>determinate whenever the total is known</strong>, indeterminate only when it
            truly is not, and a count beside the bar so the operator knows when they can take the next payment.
        </>
    ),
    statusNote: (
        <>
            The handheld tipping screen uses a 22px CircularProgress while a card authorises, on the shipping app&rsquo;s theme.
            LinearProgress is not used by any screen yet.
        </>
    ),
    mui: ["LinearProgress", "CircularProgress"],
    useFor: [
        <>A sync or upload with a known total: Syncing queued tickets, 8 of 12.</>,
        <>Waiting on hardware or a processor with no way to know how long: card reader, authorisation.</>,
        <>A button that is busy: the Button loading prop, label kept visible.</>,
    ],
    dontUseFor: [
        <>Content whose layout is known: use Skeleton, so nothing moves when it lands.</>,
        <>An operation that must not be interrupted: use Backdrop with an explanation.</>,
        <>A score or a quantity: progress means work in flight, not a value.</>,
    ],
    inBirdie: [
        {
            label: "Card payment, handheld as shipped",
            caption: (
                <>
                    While a card authorises, a small slate spinner sits under the amount and a line of text names the step: Authorising with
                    the processor. The text does the work here; at 22px the spinner is under the 40px this page asks for.
                </>
            ),
            shot: "prototypes-mobile-checkout-tipping--authorising",
            storyId: "prototypes-mobile-checkout-tipping--authorising",
            frame: "handheld",
        },
    ],
    anatomy: [
        { part: "Track", description: "The full length, in a light tint of the bar colour." },
        { part: "Bar", description: "Primary colour. Determinate fills to the value; indeterminate slides." },
        { part: "Label", description: "What is happening and the count: Syncing queued tickets, 8 / 12." },
        { part: "Time left (optional)", description: "A caption under the bar: about 20 seconds remaining." },
    ],
    variants: [
        {
            name: "Linear, determinate",
            use: "Any task with a known total. The default.",
            avoid: "Faking a total that crawls to 90% and stops.",
        },
        { name: "Linear, indeterminate", use: "A wait with no known end, shown across a panel.", avoid: "When you could count." },
        { name: "Linear, buffer", use: "Rare: streaming work where a second value matters.", avoid: "As decoration." },
        { name: "Circular", use: "A wait inside a small space: a card, a dialog, a button.", avoid: "Below 40px on its own." },
    ],
    sizing: [
        { size: "Linear, thick", height: "10px", use: "Anything read at arm’s length. Fully rounded ends." },
        { size: "Linear, default", height: "4px", use: "Inside a dense panel the operator is already looking at." },
        { size: "Circular", height: "40px", use: "The smallest readable size at counter distance." },
        { size: "Circular, inline", height: "24px", use: "Beside text or inside a button only." },
    ],
    behavior: [
        <>Switch to determinate as soon as the total is known.</>,
        <>Never fake progress. A bar that stalls is worse than a spinner, because the operator plans around it.</>,
        <>A busy button keeps its width and its label, so the action bar does not shift under the thumb.</>,
    ],
    content: [
        <>Name the work in the label: Syncing queued tickets, not Loading.</>,
        <>Give the count in monospaced figures: 8 / 12.</>,
        <>Say when it is safe to go on: Back online, about 20 seconds remaining.</>,
    ],
    dos: [
        <>Pair every progress indicator with words.</>,
        <>Use the thick 10px bar for anything the operator watches from a step back.</>,
        <>Use the Button loading prop instead of swapping the button for a spinner.</>,
    ],
    donts: [
        <>Don&rsquo;t show a bare spinner with no label.</>,
        <>Don&rsquo;t use a circular indicator under 40px on its own.</>,
        <>Don&rsquo;t import LoadingButton from @mui/lab; it is gone in MUI v9.</>,
    ],
    a11y: [
        <>LinearProgress and CircularProgress set role=&quot;progressbar&quot;; determinate ones expose aria-valuenow.</>,
        <>Give the indicator an aria-label or aria-labelledby pointing at its visible label.</>,
        <>The words carry the meaning; the animation is extra.</>,
    ],
    decisions: [
        {
            decision: "Determinate whenever the total is known",
            why: "A fake bar that crawls to 90% and stops is worse than a spinner, because the operator plans around it (Progress story).",
        },
        {
            decision: "Count and time remaining beside the bar",
            why: "The operator wants to know whether they can take the next payment yet, and only the numbers answer that (Progress story, With label).",
        },
        {
            decision: "40px minimum for a circular indicator",
            why: "Smaller is unreadable at counter distance; 24px is for inline use beside text only (Progress story, Circular).",
        },
    ],
    tokens: [
        { token: <Code>radius.pill</Code>, value: "999", role: "thick bar ends" },
        { token: <Code>fontFamily.mono</Code>, value: "Roboto Mono", role: "count" },
        { token: <Code>brand[600]</Code>, value: brand[600], role: "bar colour (primary)" },
    ],
    engineering: {
        import: 'import LinearProgress from "@mui/material/LinearProgress";',
        themeOverride: (
            <>
                No override in <Code>src/theme/birdie-theme.ts</Code>. Colour comes from the primary palette; set the thick bar with{" "}
                <Code>sx</Code> height 10 and the pill radius.
            </>
        ),
        notes: [
            <>
                For a busy button, use <Code>{'<Button loading loadingPosition="start">'}</Code> from MUI v9 and keep the label.
            </>,
        ],
        snippet: `<Typography id="sync-label">Syncing queued tickets</Typography>
<LinearProgress
    variant="determinate"
    value={66}
    aria-labelledby="sync-label"
    sx={{ height: 10, borderRadius: radius.pill }}
/>`,
    },
    related: [
        { name: "Skeleton & Backdrop", id: "design-system-components-feedback-status-skeleton-backdrop" },
        { name: "Button", id: "design-system-components-actions-button" },
        { name: "Snackbar", id: "design-system-components-feedback-status-snackbar" },
    ],
};

export default doc;
