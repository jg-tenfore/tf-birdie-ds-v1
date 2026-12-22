import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

const doc: DsDoc = {
    summary: (
        <>
            A short message at the bottom of the screen that confirms something already happened, and offers to take it back. It is the
            partner of Dialog: <strong>if the operator can undo it, do it and show a snackbar with Undo</strong>; if they cannot, stop them
            with a dialog first.
        </>
    ),
    mui: ["Snackbar"],
    useFor: [
        <>Confirming a reversible action, with Undo: Removed Range bucket, L.</>,
        <>A result the operator should notice but need not act on: Ticket #4127 closed, $324.36.</>,
        <>A condition that lasts, as a persistent snackbar with no timer: Offline, 3 tickets queued.</>,
    ],
    dontUseFor: [
        <>An irreversible action: confirm it first in a Dialog.</>,
        <>An error the operator must fix before going on: use an Alert where the problem is.</>,
        <>Several messages at once: show one, and queue the rest.</>,
    ],
    anatomy: [
        { part: "Container", description: "Dark surface, bottom centre, floating just above the action bar." },
        { part: "Message", description: "One line: what happened, and to what." },
        { part: "Action (optional)", description: "One text button, usually Undo." },
        { part: "Dismiss (optional)", description: "A close IconButton with aria-label Dismiss." },
    ],
    variants: [
        { name: "Message", use: "A plain confirmation, with Undo when it can be undone.", avoid: "Text longer than one line." },
        {
            name: "With Alert inside",
            use: "When severity matters: warning for offline, error for a printer out of paper.",
            avoid: "Success messages that need no colour.",
        },
        {
            name: "Persistent",
            use: "A condition, not an event: offline, reader disconnected. No autoHideDuration.",
            avoid: "One-off confirmations; they pile up.",
        },
    ],
    states: [
        { state: "Shown", looks: "Slides in at bottom centre, above the action bar." },
        { state: "Auto-hiding", looks: "Closes after 6 seconds unless the operator touches it." },
        { state: "Persistent", looks: "Stays until the condition clears or the operator dismisses it." },
    ],
    behavior: [
        <>6 seconds, not MUI&rsquo;s 4. An operator talking to a guest needs longer to notice, read and decide to undo.</>,
        <>Bottom centre is the theme default. Top centre is fine for system conditions like sync and connectivity.</>,
        <>Never bottom right: on a 1280px canvas that sits on top of the Charge button.</>,
        <>One at a time. A new message replaces the old one.</>,
    ],
    content: [
        <>Past tense, the object named: Removed Range bucket, L.</>,
        <>Include the amount when money is involved: Ticket #4127 closed, $324.36.</>,
        <>For a lasting condition, say what still works: Cash and member accounts still work.</>,
    ],
    dos: [
        <>Offer Undo for anything that can be undone.</>,
        <>Make offline a persistent snackbar, not a timed one.</>,
        <>Keep it clear of the action bar and the Charge button.</>,
    ],
    donts: [
        <>Don&rsquo;t put a decision in a snackbar; it may vanish before it is read.</>,
        <>Don&rsquo;t stack several snackbars.</>,
        <>Don&rsquo;t use the 4-second default.</>,
    ],
    a11y: [
        <>Snackbar content has role=&quot;alert&quot; through SnackbarContent, so it is announced.</>,
        <>MUI pauses the timer while a pointer rests on it or the window loses focus.</>,
        <>Undo and Dismiss are real buttons; the dismiss icon has aria-label Dismiss.</>,
    ],
    decisions: [
        {
            decision: "Reversible gets a snackbar, irreversible gets a dialog",
            why: "Voiding a ticket is a dialog; removing a line item is a snackbar with Undo (Snackbar story).",
        },
        {
            decision: "Bottom centre by default",
            why: "On this layout it floats just above the action bar, visible without covering the Charge button (Snackbar story, set in birdie-theme.ts).",
        },
        {
            decision: "6 seconds, not 4",
            why: "An operator mid-conversation with a guest needs longer to notice, read and decide to undo (Snackbar story, With undo).",
        },
        {
            decision: "Connection state has no timer",
            why: "It is a condition, not an event, so it stays until it is resolved or dismissed (Snackbar story, Persistent).",
        },
    ],
    tokens: [
        { token: <Code>layout.actionBarHeight</Code>, value: "72", role: "the bar it floats above" },
        { token: <Code>radius.md</Code>, value: "10", role: "corner, when it wraps an Alert" },
    ],
    engineering: {
        import: 'import Snackbar from "@mui/material/Snackbar";',
        themeOverride: (
            <>
                <Code>src/theme/birdie-theme.ts</Code> → <Code>MuiSnackbar</Code>: default anchorOrigin bottom centre. Set{" "}
                <Code>autoHideDuration={"{6000}"}</Code> on each timed snackbar.
            </>
        ),
        notes: [<>The With undo and Persistent stories open on load, so the docs page shows them in their own frames.</>],
        snippet: `<Snackbar
    open={open}
    onClose={() => setOpen(false)}
    autoHideDuration={6000}
    message="Removed Range bucket — L"
    action={<Button onClick={undo}>Undo</Button>}
/>`,
    },
    related: [
        { name: "Dialog", id: "design-system-components-feedback-status-dialog" },
        { name: "Alert", id: "design-system-components-feedback-status-alert" },
        { name: "Progress", id: "design-system-components-feedback-status-progress" },
    ],
};

export default doc;
