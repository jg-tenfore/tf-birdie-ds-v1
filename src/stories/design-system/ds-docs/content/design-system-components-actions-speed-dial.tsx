import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

const doc: DsDoc = {
    summary: (
        <>
            A floating button that fans out into a few related actions. It hides its actions behind a tap, and hidden actions are
            undiscoverable to an operator who isn&rsquo;t exploring. Birdie keeps it for{" "}
            <strong>secondary clusters an experienced user seeks out</strong>; anything a new hire needs on day one goes in the action bar,
            visible.
        </>
    ),
    status: "avoid",
    statusNote: (
        <>
            No screen uses it. The shipping app puts secondary actions in an overflow menu behind the app bar&rsquo;s three dots; reach for
            that first.
        </>
    ),
    mui: ["SpeedDial"],
    useFor: [<>A cluster of occasional ticket actions (attach member, apply discount, split, print draft) on a screen with room for it.</>],
    dontUseFor: [
        <>Anything needed every shift: put it in the action bar.</>,
        <>Secondary actions in general: use the overflow Menu in the app bar.</>,
        <>Destructive actions: they need a visible button and a confirm dialog.</>,
    ],
    anatomy: [
        { part: "Trigger", description: "A 64dp Fab with a plus that turns into a close glyph." },
        { part: "Actions", description: "Small round buttons stacked above the trigger, one per action." },
        { part: "Labels", description: "Tooltips beside each action, forced open so a finger sees them." },
    ],
    behavior: [
        <>Tap to open, tap again or tap away to close. There is no hover to open it.</>,
        <>
            Keep every label visible: pass <Code>{"slotProps={{ tooltip: { open: true } }}"}</Code> to each action. The default shows labels
            on hover, and a finger never hovers.
        </>,
    ],
    dos: [<>Label every action, always open.</>, <>Keep it to four actions or fewer.</>],
    donts: [<>Don&rsquo;t put Charge or anything urgent inside.</>, <>Don&rsquo;t rely on icons alone.</>],
    a11y: [
        <>The dial needs an ariaLabel (Ticket actions); each action takes its name from its tooltip.</>,
        <>Action buttons are smaller than the trigger; keep them above the 48dp floor with spacing.</>,
    ],
    decisions: [
        {
            decision: "Labels always open",
            why: "Hover is never load-bearing on a touch screen (CLAUDE.md rule 4; Speed Dial story, Always labeled).",
        },
        {
            decision: "Prefer the overflow Menu",
            why: "The shipping app already teaches staff to look under the three dots (see the Menu page); a second hidden pattern splits that habit.",
        },
    ],
    engineering: {
        import: 'import SpeedDial from "@mui/material/SpeedDial";\nimport SpeedDialAction from "@mui/material/SpeedDialAction";',
        themeOverride: (
            <>
                No override of its own; the trigger inherits the 64dp Fab floor from <Code>MuiFab</Code>.
            </>
        ),
        snippet: `<SpeedDial ariaLabel="Ticket actions" icon={<SpeedDialIcon />}>
    <SpeedDialAction icon={<PrintOutlinedIcon />} slotProps={{ tooltip: { title: "Print draft", open: true } }} />
</SpeedDial>`,
    },
    related: [
        { name: "Floating Action Button", id: "design-system-components-actions-floating-action-button" },
        { name: "Menu", id: "design-system-components-navigation-menu" },
        { name: "Tooltip", id: "design-system-components-feedback-status-tooltip" },
    ],
};

export default doc;
