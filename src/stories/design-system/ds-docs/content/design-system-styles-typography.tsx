import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

import { fontSize } from "@/theme/tokens";

/**
 * Typography: the type scale, the two faces and the rules for counter distance. The reference
 * sheet is src/stories/foundations/typography.stories.tsx.
 */
const doc: DsDoc = {
    art: "ds-typography",
    artNote: "Banner: baseline, x-height and cap-height guides in three sizes, with the parts of glyphs resting on them.",
    summary: (
        <>
            Birdie sets type for <strong>reading at arm&rsquo;s length, in a hurry</strong>. Body text starts at {fontSize.body1}px and
            never drops to 14. Buttons are sentence case, never ALL CAPS. Totals and amounts due get the {fontSize.display}px display size,
            because the operator and the guest both look at that number. Roboto, the Android system face, for everything; Roboto Mono for
            prices and receipt columns.
        </>
    ),
    status: "core",
    statusNote: (
        <>
            A foundation, set in <Code>birdie-theme.ts → typography</Code>. The replicas keep the shipping app&rsquo;s own type (ALL CAPS
            buttons, 14px body) and are not on this page.
        </>
    ),
    useFor: [
        <>
            <Code>body1</Code> ({fontSize.body1}px) for anything an operator reads to do the job: rows, form values, messages.
        </>,
        <>
            <Code>h1</Code> ({fontSize.display}px) for the amount due and the order total.
        </>,
        <>
            <Code>body2</Code> ({fontSize.body2}px) and <Code>caption</Code> ({fontSize.caption}px) for supporting lines only: a timestamp,
            a hint.
        </>,
        <>Roboto Mono for prices, quantities and receipt columns, so digits line up.</>,
    ],
    dontUseFor: [
        <>
            14px body text. It is unreadable at counter distance; use <Code>body1</Code>.
        </>,
        <>ALL CAPS on buttons or headings. The overline is the one uppercase style, for small section labels.</>,
        <>
            A caption for anything the operator must act on. If it matters, it is <Code>body1</Code>.
        </>,
    ],
    inBirdie: [
        {
            label: "Sign in, tablet proposal",
            caption: <>One heading, 16px field values, a sentence-case button. Supporting lines use body2, never the caption.</>,
            shot: "prototypes-tablet-sign-in-log-in--default",
            storyId: "prototypes-tablet-sign-in-log-in--default",
        },
        {
            label: "Quick order, as shipped",
            caption: (
                <>
                    The shipping app&rsquo;s type: ALL CAPS buttons and 12–14px tile labels. This is the replica, kept as-is; it is what the
                    16px floor is fixing.
                </>
            ),
            shot: "prototypes-tablet-quick-order-counter-orders--empty-order",
            storyId: "prototypes-tablet-quick-order-counter-orders--empty-order",
        },
    ],
    tokens: [
        { token: <Code>fontSize.display</Code>, value: `${fontSize.display}px`, role: "h1: amount due, order total." },
        { token: <Code>fontSize.h3</Code>, value: `${fontSize.h3}px`, role: "h2: page titles, rarely used on a working screen." },
        { token: <Code>fontSize.h4 / h5</Code>, value: `${fontSize.h4} / ${fontSize.h5}px`, role: "h3, h4: dialog and panel titles." },
        {
            token: <Code>fontSize.h6 / subtitle</Code>,
            value: `${fontSize.h6} / ${fontSize.subtitle}px`,
            role: "h5, h6, subtitle1: section heads.",
        },
        {
            token: <Code>fontSize.body1</Code>,
            value: `${fontSize.body1}px`,
            role: "body1, subtitle2, button: the floor for anything read to act.",
        },
        { token: <Code>fontSize.body2</Code>, value: `${fontSize.body2}px`, role: "body2: supporting text; small buttons." },
        { token: <Code>fontSize.caption</Code>, value: `${fontSize.caption}px`, role: "caption, overline: timestamps, small labels." },
        { token: <Code>fontFamily.sans / mono</Code>, value: "Roboto / Roboto Mono", role: "Everything / prices, quantities, receipts." },
    ],
    decisions: [
        {
            decision: "Body text starts at 16px, never 14.",
            why: "Read at arm's length, standing, often in glare (CLAUDE.md, THE CONSTRAINT rule 3; tokens.ts fontSize).",
        },
        {
            decision: "Buttons are sentence case.",
            why: "ALL CAPS costs legibility at a glance, and POS buttons are read in a hurry (CLAUDE.md rule 3; birdie-theme.ts typography.button).",
        },
        {
            decision: "Roboto, not a brand face.",
            why: "It is the Android system face, so the web reference matches what the Expo app will render (tokens.ts fontFamily).",
        },
    ],
    dos: [
        "Use the Typography variants, not a fontSize in sx.",
        "Set money in tabular figures (Roboto Mono or font-variant-numeric: tabular-nums).",
        "Write labels in sentence case: Issue raincheck, not Issue Raincheck.",
    ],
    donts: [
        "Shrink text to fit a row. Make the row taller or cut words.",
        "Use bold to make a caption important. Use a bigger variant.",
        "Copy the replica's uppercase buttons into a design-system screen.",
    ],
    a11y: [
        "16px body and 1.5 line height keep text readable at counter distance; captions stay supporting, never required reading.",
        "Do not rely on weight alone to mark a state; pair it with a word or colour change.",
    ],
    engineering: {
        import: 'import Typography from "@mui/material/Typography";',
        themeOverride: "birdie-theme.ts → typography",
        notes: [
            <>
                MUI&rsquo;s h1–h6 are shifted down one step: <Code>h1</Code> is the {fontSize.display}px display size and <Code>h2</Code> is{" "}
                {fontSize.h3}px. Pick the variant by its size and job, not by heading level; set <Code>component</Code> for the HTML level.
            </>,
        ],
        snippet: `<Typography variant="h1" sx={{ fontVariantNumeric: "tabular-nums" }}>$84.20</Typography>
<Typography variant="body1">2 items · Table 4</Typography>`,
    },
    related: [
        { name: "Colors", id: "design-system-styles-colors" },
        { name: "Spacing", id: "design-system-styles-spacing" },
        { name: "Button", id: "design-system-components-actions-button" },
    ],
};

export default doc;
