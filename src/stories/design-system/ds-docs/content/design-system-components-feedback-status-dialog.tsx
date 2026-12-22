import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

const doc: DsDoc = {
    summary: (
        <>
            The one way to stop an operator before something they cannot take back: voiding a ticket, a manager override, an age check. A
            Birdie dialog is <strong>for the irreversible or the legally gated only</strong>. It states the consequence in the body, and the
            safe action sits on the right, where the thumb rests.
        </>
    ),
    statusNote: (
        <>
            The tee sheet replica uses Dialog for customer notes, on the shipping app&rsquo;s theme. The raincheck and bay sheet concepts
            use it for credit detail and reservation peeks.
        </>
    ),
    mui: ["Dialog", "DialogTitle", "DialogContent", "DialogActions"],
    useFor: [
        <>Confirming an action that cannot be undone: Void ticket, Refund, Close register.</>,
        <>A gate the law or the house requires: age check, manager override with a PIN.</>,
        <>A short form that belongs to one ticket: apply a discount, add a note.</>,
    ],
    dontUseFor: [
        <>Anything the operator can undo: do it, then show a Snackbar with Undo.</>,
        <>A condition that lasts, like being offline: use Alert or a persistent Snackbar.</>,
        <>A long task with many steps: give it its own screen.</>,
        <>Choosing from a short list: use Menu.</>,
    ],
    inBirdie: [
        {
            label: "Customer notes, as shipped",
            caption: (
                <>
                    The tee sheet&rsquo;s notes dialog on the shipping app&rsquo;s theme: ALL CAPS Cancel and Save, 4px corners. Kept as-is
                    in the replica; the design system version is the With form story on this page.
                </>
            ),
            shot: "prototypes-tablet-tee-sheet-dialog-customer-notes--default",
            storyId: "prototypes-tablet-tee-sheet-dialog-customer-notes--default",
            tabletHash: "#/teesheet",
        },
        {
            label: "Refund reason, refunds concept",
            caption: (
                <>
                    A refund asks for its reason in a dialog before money moves. The concept is drawn on the shipping app&rsquo;s theme, so
                    its buttons are caps; the pattern of asking first is what carries over.
                </>
            ),
            shot: "prototypes-flows-refunds-4-the-reason--typed",
            storyId: "prototypes-flows-refunds-4-the-reason--typed",
        },
    ],
    anatomy: [
        { part: "Scrim", description: "Dims the screen behind. Tapping it closes a plain confirmation, never a legal gate." },
        { part: "Paper", description: "20px corners (radius.xl), 600px wide for confirmations, 900px for forms." },
        { part: "Title", description: "24px, weight 700. Names the action and its object: Void ticket #4127?" },
        { part: "Body", description: "The consequence in plain numbers: 7 line items and $324.36 leave today’s totals." },
        { part: "Actions", description: "20px padding, 8px gap. Destructive outlined on the left, safe contained on the right." },
    ],
    variants: [
        {
            name: "Confirmation",
            use: "One irreversible action. Two buttons: the action, and the safe way out.",
            avoid: "Asking Are you sure? with no consequence.",
        },
        {
            name: "Gate",
            use: "Age check, manager override. The dialog is the interaction: a PIN pad or an ID date.",
            avoid: "Closing on a tap outside.",
        },
        {
            name: "Form",
            use: "Two or three fields tied to the ticket behind it.",
            avoid: "More fields than fit without scrolling at 800px tall.",
        },
    ],
    sizing: [
        { size: 'maxWidth="sm"', height: "600px wide", use: "Confirmations and gates." },
        { size: 'maxWidth="md"', height: "900px wide", use: "Short forms." },
        { size: "fullScreen", height: "1280 × 800", use: "Avoid. It hides the ticket the operator is deciding about." },
    ],
    behavior: [
        <>Open only from an operator&rsquo;s tap, never on a timer.</>,
        <>A plain confirmation closes on the scrim or the back button. A gate (age, override) closes only from its own buttons.</>,
        <>Focus moves into the dialog on open and returns to the button that opened it on close.</>,
        <>One dialog at a time. If a dialog needs another, the first one was a screen.</>,
    ],
    content: [
        <>The title is the action and its object, as a question: Void ticket #4127?</>,
        <>The body gives the consequence in numbers and names who it is logged against.</>,
        <>Button labels repeat the verb: Void ticket and Keep ticket, not OK and Cancel.</>,
    ],
    dos: [
        <>Put the safe action on the right, contained, where the thumb rests.</>,
        <>Make the destructive action outlined in the error colour.</>,
        <>Size the main button for its cost; the age check confirm is 64dp.</>,
    ],
    donts: [
        <>Don&rsquo;t ask Are you sure? It tells the operator nothing they did not know.</>,
        <>Don&rsquo;t use fullScreen on the tablet.</>,
        <>Don&rsquo;t confirm something that can be undone; that slows every sale for nothing.</>,
    ],
    a11y: [
        <>MUI Dialog traps focus and sets role=&quot;dialog&quot;; give it aria-labelledby pointing at the title.</>,
        <>Every action button is at least 48dp, with 8px between them (DialogActions gap).</>,
        <>The consequence is in text, not only in a red button.</>,
    ],
    decisions: [
        {
            decision: "Dialogs only for the irreversible or legally gated",
            why: "Everything else is a Snackbar with Undo; a dialog on every action teaches operators to tap through them (Dialog story).",
        },
        {
            decision: "Safe action on the right",
            why: "That is where the thumb rests. It is the opposite of the web convention, and deliberate (Dialog story).",
        },
        {
            decision: "No fullScreen on the tablet",
            why: "At 1280×800 it hides the ticket being decided about, and to the guest it looks like the app restarted (Dialog story, Sizing).",
        },
    ],
    tokens: [
        { token: <Code>radius.xl</Code>, value: "20", role: "paper corner" },
        { token: <Code>fontSize.h5</Code>, value: "24", role: "title" },
        { token: <Code>touchTarget.minGap</Code>, value: "8", role: "gap between actions" },
        { token: <Code>touchTarget.large</Code>, value: "64", role: "gate confirm button" },
    ],
    engineering: {
        import: 'import Dialog from "@mui/material/Dialog";',
        themeOverride: (
            <>
                <Code>src/theme/birdie-theme.ts</Code> → <Code>MuiDialog</Code> paper radius 20; <Code>MuiDialogTitle</Code> 24px, weight
                700, paddingBlock 20; <Code>MuiDialogActions</Code> padding 20, gap 8.
            </>
        ),
        notes: [
            <>Every story on this page opens its dialog on load, so the docs page shows each one in its own frame.</>,
            <>
                The manager override reuses <Code>PinPad</Code> from <Code>src/components/auth/pin-pad.tsx</Code>.
            </>,
        ],
        snippet: `<Dialog open={open} onClose={close} maxWidth="sm" fullWidth aria-labelledby="void-title">
    <DialogTitle id="void-title">Void ticket #4127?</DialogTitle>
    <DialogContent>
        This removes all 7 line items and $324.36 from today's totals.
    </DialogContent>
    <DialogActions>
        <Button variant="outlined" color="error" size="large">Void ticket</Button>
        <Button size="large">Keep ticket</Button>
    </DialogActions>
</Dialog>`,
    },
    related: [
        { name: "Snackbar", id: "design-system-components-feedback-status-snackbar" },
        { name: "Alert", id: "design-system-components-feedback-status-alert" },
        { name: "Button", id: "design-system-components-actions-button" },
        { name: "Menu", id: "design-system-components-navigation-menu" },
    ],
};

export default doc;
