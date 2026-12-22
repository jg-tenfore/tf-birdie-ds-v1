import { Code } from "../../../docs-kit/docs-kit";
import { Contrast } from "../styles-kit";
import type { DsDoc } from "../types";

import { neutral } from "@/theme/tokens";

/**
 * Border: the lines Birdie draws and what each one means. The reference sheet is
 * src/stories/foundations/border.stories.tsx (export Lines).
 */
const doc: DsDoc = {
    art: "ds-border",
    artNote: "Banner: a green's edge traced as outlines of different weights, and a box drawn thin and thick.",
    summary: (
        <>
            Birdie draws{" "}
            <strong>
                1px lines in <Code>palette.divider</Code>
            </strong>{" "}
            around things and between them, and nothing heavier unless the line means something. A line gets thicker or takes a colour for
            three reasons only: the field is focused (2px primary), something is wrong (2px error), or a row is the selected one (a 4px left
            accent). Cards are flat with a 1px border, not a shadow.
        </>
    ),
    status: "core",
    statusNote: (
        <>
            A foundation. The theme sets the Card and AppBar lines; inputs and outlined buttons keep MUI&rsquo;s outline on the themed
            palette.
        </>
    ),
    useFor: [
        <>
            Separating a thing from the ground: a card, a panel, the app bar&rsquo;s bottom edge (<Code>1px divider</Code>).
        </>,
        "Rows in a list or table, sections in a form.",
        "Saying a field is focused or wrong, alongside the helper text.",
        "Marking the picked row in a list you choose from.",
    ],
    dontUseFor: [
        "Decoration, or boxing every group. Space separates most things; use a line only where space can't.",
        "A state on its own. A red border always has a message under it.",
        "A shadow to separate a card. Birdie cards are flat (elevation 0) with a 1px border.",
    ],
    inBirdie: [
        {
            label: "Code entry, tablet proposal",
            caption: <>2px boxes for the verification code: the active box is primary, the filled ones lighter.</>,
            shot: "prototypes-tablet-sign-in-verification--code-entry",
            storyId: "prototypes-tablet-sign-in-verification--code-entry",
        },
        {
            label: "Wrong code, tablet proposal",
            caption: <>The same boxes in error, with a sentence under them that says what to do.</>,
            shot: "prototypes-tablet-sign-in-verification--invalid-code",
            storyId: "prototypes-tablet-sign-in-verification--invalid-code",
        },
        {
            label: "Picking a credit, concept",
            caption: <>The selected credit row: a 4px primary accent on the left plus a tint, so it isn&rsquo;t colour alone.</>,
            shot: "reviews-aug-31-rainchecks-the-chosen-solution-components-credit-row--selectable",
            storyId: "reviews-aug-31-rainchecks-the-chosen-solution-components-credit-row--selectable",
        },
    ],
    tokens: [
        { token: <Code>palette.divider</Code>, value: "neutral 200 · 24% neutral 400 (dark)", role: "Every 1px line." },
        { token: <Code>palette.primary.main</Code>, value: "2px", role: "Focused input; active code box; selected-row accent (4px)." },
        { token: <Code>palette.error.main</Code>, value: "2px", role: "An input or code box in error." },
        { token: <Code>radius.*</Code>, value: "per component", role: "A border follows the corner of the thing it outlines." },
    ],
    decisions: [
        {
            decision: "Cards are flat with a 1px border, not a shadow.",
            why: "A shadow on every card reads as noise on a dense POS screen and fights the overlays that do float (birdie-theme.ts, MuiCard elevation 0).",
        },
        {
            decision: "Only meaning thickens a line.",
            why: "Focus, error and selection are the three states an operator must see at a glance; nothing else competes with them (border.stories.tsx).",
        },
    ],
    dos: [
        'Use borderColor: "divider" so the line follows the scheme.',
        "Pair a red border with words.",
        "Let space separate before reaching for a line.",
    ],
    donts: [
        "Draw 2px lines for structure.",
        "Use a coloured border as the only sign of state.",
        "Add a shadow and a border to the same card.",
    ],
    a11y: [
        <>
            The divider is a soft line, not a control boundary: <Contrast fg={neutral[200]} bg="#ffffff" label="—" size="non-text" /> That
            is fine for separating content; anything you tap must be findable by its fill, label or shape, not by this line.
        </>,
        <>
            The focused field&rsquo;s 2px primary passes as a non-text boundary:{" "}
            <Contrast fg="#227c48" bg="#ffffff" label="—" size="non-text" />
        </>,
    ],
    engineering: {
        themeOverride: "birdie-theme.ts → MuiCard (1px divider, elevation 0), MuiAppBar (borderBottom), MuiOutlinedInput",
        snippet: `<Box sx={{ border: "1px solid", borderColor: "divider", borderRadius: \`\${radius.lg}px\` }} />`,
    },
    related: [
        { name: "Radius", id: "design-system-styles-radius" },
        { name: "Effect Styles", id: "design-system-styles-effect-styles" },
        { name: "Colors", id: "design-system-styles-colors" },
        { name: "Text Field", id: "design-system-components-forms-text-field" },
    ],
};

export default doc;
