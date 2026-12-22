import { Code } from "../../../docs-kit/docs-kit";
import { Contrast } from "../styles-kit";
import type { DsDoc } from "../types";

import { status } from "@/theme/tokens";

const doc: DsDoc = {
    summary: (
        <>
            A message that stays on the screen until the condition behind it changes: a declined card, a reader on low battery, the terminal
            offline. Every alert carries <strong>a colour, an icon and a verb</strong>, so it reads in a two-second glance by someone who is
            talking to a guest.
        </>
    ),
    statusNote: (
        <>
            No screen component imports Alert yet. The sign-in proposals use it for the wrong-password error and the locked-out note; those
            live in stories, which the usage scan does not count.
        </>
    ),
    mui: ["Alert", "AlertTitle"],
    useFor: [
        <>A condition the operator must see before going on: payment declined, card reader on battery, terminal offline.</>,
        <>An error on a form, above the fields, saying what went wrong and what is left (2 attempts remaining).</>,
        <>The message inside a persistent Snackbar, when the condition lasts.</>,
    ],
    dontUseFor: [
        <>A one-off confirmation (Removed line item): use Snackbar with Undo.</>,
        <>A decision that must not be missed: use Dialog.</>,
        <>A status label on a row or ticket: use Chip.</>,
        <>Help text under a field: use the field&rsquo;s helper text.</>,
    ],
    inBirdie: [
        {
            label: "Log in error, tablet proposal",
            caption: (
                <>
                    A standard error Alert above the fields: the icon, then the problem and how many tries are left. The fields turn red as
                    well, so the alert and the inputs agree.
                </>
            ),
            shot: "prototypes-tablet-sign-in-log-in--error",
            storyId: "prototypes-tablet-sign-in-log-in--error",
        },
        {
            label: "Forgot password, tablet proposal",
            caption: (
                <>
                    An info Alert for the case the screen cannot fix: a PIN lockout goes to a shift lead. It tells the operator who to ask
                    instead of leaving them on a form that will not help.
                </>
            ),
            shot: "prototypes-tablet-sign-in-forgot-password--request",
            storyId: "prototypes-tablet-sign-in-forgot-password--request",
        },
    ],
    anatomy: [
        { part: "Container", description: "10px corners (radius.md), the severity's light fill, 12px top and bottom padding." },
        {
            part: "Icon",
            description: "One per severity, always shown. The icon carries the meaning for anyone who cannot tell the colours apart.",
        },
        { part: "Message", description: "16px. The problem first, then what still works or what to do." },
        { part: "Action (optional)", description: "One text button on the right: Retry, Details. Never two." },
    ],
    variants: [
        {
            name: "Standard (default)",
            use: "Most alerts: a light fill that sits inside a form or panel.",
            avoid: "Stacking three on one screen.",
        },
        {
            name: "Filled",
            use: "Over busy content, where a light fill would blend into what is behind it.",
            avoid: "Inline in a form: it shouts.",
        },
        {
            name: "Outlined",
            use: "A quiet note in a dense back-office screen.",
            avoid: "Errors: a thin outline is easy to miss under glare.",
        },
    ],
    states: [
        { state: "success", looks: "Teal-green fill and check icon. Payment approved, sync complete." },
        { state: "info", looks: "Blue fill and info icon. Tee sheet synced, a note about the screen." },
        { state: "warning", looks: "Amber fill and warning icon. Reader on battery, offline with queued tickets." },
        { state: "error", looks: "Red fill and error icon. Payment declined, sign-in failed." },
    ],
    behavior: [
        <>An alert stays until its condition clears. It has no timer.</>,
        <>An offline alert names what still works (cash and member accounts) as well as what does not.</>,
        <>An action on an alert is one text button. If the fix needs more than one step, the button opens it.</>,
    ],
    content: [
        <>Lead with what happened: Payment declined, then the reason: insufficient funds.</>,
        <>Give the number when there is one: 2 attempts remaining, 12% battery, 3 tickets queued.</>,
        <>No exclamation marks and no blame. The guest can often read the screen too.</>,
    ],
    dos: [
        <>Keep the icon. It is the only signal a colour-blind operator gets.</>,
        <>Put a form error above the fields it is about, and mark those fields too.</>,
        <>Say what still works when something is down.</>,
    ],
    donts: [
        <>Don&rsquo;t remove the icon with icon=&#123;false&#125;.</>,
        <>Don&rsquo;t use an alert to confirm something that already happened; that is a Snackbar.</>,
        <>Don&rsquo;t write a sentence the operator has to read twice to act on.</>,
    ],
    a11y: [
        <>Alert has role=&quot;alert&quot;, so a screen reader announces it as soon as it appears.</>,
        <>Colour is never the only signal: each severity has its own icon and a word in the message.</>,
        <>
            The error main colour as text on white: <Contrast fg={status.error.main} bg="#ffffff" label="Declined" />.
        </>,
    ],
    decisions: [
        {
            decision: "Colour, icon and a verb, every time",
            why: "Status must survive a two-second glance by someone talking to a guest (Alert story).",
        },
        {
            decision: "Success is teal-green, not brand green",
            why: "Brand green means the action to take, so a green success next to a green Charge button would be ambiguous (tokens.ts, status colours).",
        },
        {
            decision: "Offline messages name what still works",
            why: "An operator who only learns that something is broken stops selling; one who learns that cash still works keeps going (Alert story, Offline).",
        },
    ],
    tokens: [
        { token: <Code>status.success.main</Code>, value: status.success.main, role: "success" },
        { token: <Code>status.info.main</Code>, value: status.info.main, role: "info" },
        { token: <Code>status.warning.main</Code>, value: status.warning.main, role: "warning" },
        { token: <Code>status.error.main</Code>, value: status.error.main, role: "error" },
        { token: <Code>radius.md</Code>, value: "10", role: "corner" },
        { token: <Code>fontSize.body1</Code>, value: "16", role: "message" },
    ],
    engineering: {
        import: 'import Alert from "@mui/material/Alert";',
        themeOverride: (
            <>
                <Code>src/theme/birdie-theme.ts</Code> → <Code>MuiAlert</Code>: radius 10, fontSize 16, paddingBlock 12. Severity colours
                come from the palette, which reads <Code>status</Code> in <Code>tokens.ts</Code>.
            </>
        ),
        snippet: `<Alert
    severity="error"
    action={
        <Button color="inherit" size="small">
            Retry
        </Button>
    }
>
    Payment declined — insufficient funds
</Alert>`,
    },
    related: [
        { name: "Snackbar", id: "design-system-components-feedback-status-snackbar" },
        { name: "Dialog", id: "design-system-components-feedback-status-dialog" },
        { name: "Chip", id: "design-system-components-feedback-status-chip" },
        { name: "Colors", id: "design-system-styles-colors" },
    ],
};

export default doc;
