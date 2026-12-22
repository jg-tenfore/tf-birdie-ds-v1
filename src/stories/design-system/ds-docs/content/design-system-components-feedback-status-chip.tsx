import { Code } from "../../../docs-kit/docs-kit";
import { Contrast } from "../styles-kit";
import type { DsDoc } from "../types";

import { status } from "@/theme/tokens";

const doc: DsDoc = {
    summary: (
        <>
            A short word in a rounded box. In Birdie a chip is one of two things: a <strong>label</strong> that reads a state (Paid, Held,
            Eagle) and sits at 36px, or a <strong>control</strong> you tap to filter (Balls, Apparel) that gets the full 48dp floor. Decide
            which before you size it.
        </>
    ),
    statusNote: (
        <>
            No screen imports MUI Chip yet. The raincheck concepts draw their own state labels and filter pills, which follow the same label
            and control split.
        </>
    ),
    mui: ["Chip"],
    useFor: [
        <>A read-only state on a row or ticket: Paid, Open, Voided, Queued offline.</>,
        <>A filter the operator taps on and off above a list or grid.</>,
        <>A person attached to something, with an avatar: players on a tee time.</>,
    ],
    dontUseFor: [
        <>A message about the whole screen: use Alert.</>,
        <>Choosing one of a few exclusive options: use Toggle Button.</>,
        <>An action: use Button. A chip that does something looks like a filter.</>,
        <>A count on an icon: use Badge.</>,
    ],
    inBirdie: [
        {
            label: "Rain tender, Aug 31 concept",
            caption: (
                <>
                    Each credit carries a small outlined state label beside its amount: Available, Part spent. They are read-only, so they
                    stay small. The concept draws them itself, in caps like the shipping app; on the Birdie theme they are sentence case.
                </>
            ),
            shot: "reviews-aug-31-rainchecks-the-chosen-solution-1-the-rain-tender--available-common",
            storyId: "reviews-aug-31-rainchecks-the-chosen-solution-1-the-rain-tender--available-common",
        },
        {
            label: "Raincheck listing, Aug 31 concept",
            caption: (
                <>
                    Two rows of filter pills above the list, each with its count: All 16, Available 8, and one per course. These are
                    controls, so they are full height, and the selected one fills with primary.
                </>
            ),
            shot: "reviews-aug-31-rainchecks-the-chosen-solution-2-the-searchable-listing--default",
            storyId: "reviews-aug-31-rainchecks-the-chosen-solution-2-the-searchable-listing--default",
        },
    ],
    anatomy: [
        { part: "Container", description: "6px corners (radius.sm). Filled or outlined." },
        { part: "Label", description: "15px. One or two words, sentence case." },
        { part: "Leading icon or avatar (optional)", description: "A check on a selected filter; an avatar for a person." },
        { part: "Delete icon (optional)", description: "A second tap target inside the chip. Only on 48dp chips." },
    ],
    variants: [
        {
            name: "Filled, status colour",
            use: "A state that matters at a glance: Paid, Voided.",
            avoid: "More than one strong colour per row.",
        },
        { name: "Outlined", use: "A quieter state: Held, Comped, Queued offline.", avoid: "Selected filters; fill those." },
        {
            name: "Clickable (filter)",
            use: "Filters above a list. Selected fills with primary.",
            avoid: "Read-only states; a tappable look invites taps.",
        },
        { name: "With avatar", use: "People on a tee time or a ticket.", avoid: "Without a name beside the initials." },
    ],
    sizing: [
        { size: "small", height: "24px", use: "Inside dense table cells only." },
        { size: "medium (label)", height: "36px", use: "Read-only states on rows, cards and tickets." },
        { size: "clickable (control)", height: "48dp", use: "Every chip with onClick or onDelete." },
    ],
    behavior: [
        <>A chip with onClick or onDelete is a control and is 48dp tall. The theme does this for clickable chips.</>,
        <>The delete ✕ is a second target inside the first. Only use it at 48dp, where there is room.</>,
        <>A selected filter fills with primary and shows a check; an unselected one is the default grey.</>,
    ],
    content: [
        <>One or two words, sentence case: Part spent, not PART SPENT.</>,
        <>Put the count after the word in a filter: Available 8.</>,
        <>Use the same word for a state everywhere it appears.</>,
    ],
    dos: [
        <>Decide label or control first, then size it.</>,
        <>Pair every status colour with a word.</>,
        <>Keep 8px between filter chips.</>,
    ],
    donts: [
        <>Don&rsquo;t force read-only chips to 48dp; it costs two rows in a ticket list for nothing.</>,
        <>Don&rsquo;t put a delete ✕ on a chip under 48dp.</>,
        <>Don&rsquo;t use the small size for anything a guest might read.</>,
    ],
    a11y: [
        <>A read-only chip is text; a clickable chip is a button and is announced as one.</>,
        <>Colour is never the only signal: red and green are the pair a colour-blind operator cannot separate.</>,
        <>
            White on the filled success chip: <Contrast fg="#ffffff" bg={status.success.main} label="Paid" />. White on warning:{" "}
            <Contrast fg="#ffffff" bg={status.warning.main} label="Held" />. Both are under 4.5:1 for 15px text. Until the theme changes,
            use outlined for warning states, and see the note under Engineering.
        </>,
    ],
    decisions: [
        {
            decision: "Labels 36px, controls 48dp",
            why: "You cannot mis-tap something that is not tappable, and 48dp labels would cost two visible rows in a ticket list (Chip story; birdie-theme.ts, MuiChip).",
        },
        {
            decision: "Delete only on 48dp chips",
            why: "Below that, the ✕ and the chip body overlap into a coin flip (Chip story, Filter controls).",
        },
    ],
    tokens: [
        { token: <Code>radius.sm</Code>, value: "6", role: "corner" },
        { token: <Code>fontSize.body2</Code>, value: "15", role: "label" },
        { token: <Code>touchTarget.min</Code>, value: "48", role: "clickable height" },
        { token: <Code>status.success.main</Code>, value: status.success.main, role: "Paid" },
        { token: <Code>status.error.main</Code>, value: status.error.main, role: "Voided" },
    ],
    engineering: {
        import: 'import Chip from "@mui/material/Chip";',
        themeOverride: (
            <>
                <Code>src/theme/birdie-theme.ts</Code> → <Code>MuiChip</Code>: root height 36, fontSize 15, radius 6; <Code>clickable</Code>{" "}
                height 48 and paddingInline 6.
            </>
        ),
        notes: [
            <>
                A chip with only <Code>onDelete</Code> is not marked clickable, so set <Code>sx={"{{ minHeight: touchTarget.min }}"}</Code>{" "}
                on it, as the stories do.
            </>,
            <>
                Open point: filled success and warning chips put white text on <Code>status.success.main</Code> and{" "}
                <Code>status.warning.main</Code>, which fall short of 4.5:1 at 15px. Using the <Code>dark</Code> shade for filled chips in{" "}
                <Code>MuiChip</Code> would fix it; not changed here.
            </>,
        ],
        snippet: `<Chip label="Paid" color="success" />
<Chip label="Apparel" onClick={toggle} color={selected ? "primary" : "default"} />`,
    },
    related: [
        { name: "Badge", id: "design-system-components-media-visuals-badge" },
        { name: "Alert", id: "design-system-components-feedback-status-alert" },
        { name: "Toggle Button", id: "design-system-components-actions-toggle-button" },
        { name: "Tooltip", id: "design-system-components-feedback-status-tooltip" },
    ],
};

export default doc;
