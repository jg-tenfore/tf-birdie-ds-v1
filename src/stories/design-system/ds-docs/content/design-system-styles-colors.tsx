import { Code } from "../../../docs-kit/docs-kit";
import { Contrast, Hex } from "../styles-kit";
import type { DsDoc } from "../types";

import { brand, neutral, status } from "@/theme/tokens";

/**
 * Colors: the brand and neutral ramps, the four status colours, what each palette slot does in
 * birdieTheme, and the contrast of the pairs that carry text. The reference sheet is
 * src/stories/foundations/colors.stories.tsx.
 */
const doc: DsDoc = {
    art: "ds-colors",
    artNote: "Banner: a putting green's contour map, its bands stepping through the greens to sand: a colour scale in line art.",
    summary: (
        <>
            Birdie&rsquo;s colour is <strong>one green ramp, one cool grey ramp and four status colours</strong>, all in{" "}
            <Code>src/theme/tokens.ts</Code> and mapped to MUI&rsquo;s palette slots in <Code>birdie-theme.ts</Code>. Pick a colour by its
            slot (<Code>primary.main</Code>, <Code>text.secondary</Code>, <Code>divider</Code>), never by its hex. A colour never carries
            meaning alone: a word or an icon goes with it. The theme has a light and a dark scheme.
        </>
    ),
    status: "core",
    statusNote: (
        <>
            A foundation: every design-system screen reads it through the theme. The tablet and handheld replicas use the shipping
            app&rsquo;s own palette (<Code>app-replica-tokens.ts</Code>) and are not on this page.
        </>
    ),
    useFor: [
        <>
            Go, selected and focus: <Code>primary.main</Code> (<Hex c={brand[600]}>brand 600</Hex>).
        </>,
        <>
            Text: <Code>text.primary</Code> for content, <Code>text.secondary</Code> for labels and supporting lines.
        </>,
        <>
            State: <Code>success</Code>, <Code>warning</Code>, <Code>error</Code>, <Code>info</Code>, always with a word (Paid, Expires
            today, Declined).
        </>,
        <>
            Lines: <Code>divider</Code> for every 1px border and rule.
        </>,
    ],
    dontUseFor: [
        "Decoration. On a working screen every colour means something.",
        "Meaning on its own. A red row with no word is invisible to a colour-blind operator.",
        <>
            White text on <Code>success.main</Code> or <Code>warning.main</Code>: both fail 4.5:1 (see Accessibility). Use the{" "}
            <Code>.dark</Code> shade under white text.
        </>,
        <>
            A new hex in a component. A colour that recurs goes in <Code>tokens.ts</Code> first.
        </>,
    ],
    inBirdie: [
        {
            label: "Sign in, tablet proposal",
            caption: (
                <>
                    A brand panel (a gradient from brand 700 to 950) beside the form. On the form side, green only on the one action and the
                    focused field, and secondary text for the help line.
                </>
            ),
            shot: "prototypes-tablet-sign-in-log-in--default",
            storyId: "prototypes-tablet-sign-in-log-in--default",
        },
        {
            label: "Wrong code, tablet proposal",
            caption: (
                <>
                    <Code>error.main</Code> on the code boxes and the message under them. The words say what went wrong; the red only points
                    at it.
                </>
            ),
            shot: "prototypes-tablet-sign-in-verification--invalid-code",
            storyId: "prototypes-tablet-sign-in-verification--invalid-code",
        },
        {
            label: "Checkout, as shipped",
            caption: (
                <>
                    The shipping app&rsquo;s palette: slate bars, a green confirm, a red POP. It is the replica, kept as-is, and it uses{" "}
                    <Code>app-replica-tokens.ts</Code>, not these tokens.
                </>
            ),
            shot: "prototypes-tablet-checkout-payment--credit",
            storyId: "prototypes-tablet-checkout-payment--credit",
            tabletHash: "#/checkout",
        },
    ],
    tokens: [
        {
            token: <Code>brand[25…950]</Code>,
            value: <Hex c={brand[600]}>600 {brand[600]}</Hex>,
            role: "The green ramp. 600 is primary in light mode, 400 in dark.",
        },
        {
            token: <Code>neutral[25…950]</Code>,
            value: <Hex c={neutral[900]}>900 {neutral[900]}</Hex>,
            role: "The grey ramp: text, grounds, dividers.",
        },
        { token: <Code>status.success</Code>, value: <Hex c={status.success.main} />, role: "Paid, saved, done." },
        {
            token: <Code>status.warning</Code>,
            value: <Hex c={status.warning.main} />,
            role: "Needs attention soon: expires today, low stock.",
        },
        { token: <Code>status.error</Code>, value: <Hex c={status.error.main} />, role: "Failed, declined, destructive (Void, Refund)." },
        { token: <Code>status.info</Code>, value: <Hex c={status.info.main} />, role: "Neutral news: a sync finished, a note." },
        {
            token: <Code>background.default</Code>,
            value: <Hex c={neutral[100]}>neutral 100</Hex>,
            role: "The app ground. Cards and panels are paper (white) on it.",
        },
        { token: <Code>divider</Code>, value: <Hex c={neutral[200]}>neutral 200</Hex>, role: "Every 1px line. 24% neutral 400 in dark." },
    ],
    decisions: [
        {
            decision: "One brand green shared with the sibling systems.",
            why: "Birdie shares the TenFore brand palette with the web systems but none of their component stack (CLAUDE.md, Sibling systems).",
        },
        {
            decision: "Text is never pure black: text.primary is neutral 900.",
            why: "Softer on a bright tablet at the counter while staying far above 4.5:1 (birdie-theme.ts, colorSchemes.light).",
        },
        {
            decision: "Colour is never the only signal.",
            why: "Operators work fast, in sun and glare, and some are colour-blind. Every state pairs a word or icon with its colour (CLAUDE.md, the touch and type rules).",
        },
    ],
    dos: [
        'Read colours from the theme (sx color: "text.secondary") so the dark scheme works for free.',
        "Put a word next to every status colour.",
        "Use .dark shades for small text in a status colour.",
    ],
    donts: [
        "Hard-code a hex in a screen.",
        "Copy the replica's slate and ALL CAPS colours into a design-system screen.",
        "Use green for anything but go, selected and focus.",
    ],
    a11y: [
        <>
            Body text on paper: <Contrast fg={neutral[900]} bg="#ffffff" /> Secondary text on paper:{" "}
            <Contrast fg={neutral[600]} bg="#ffffff" /> Secondary text on the ground: <Contrast fg={neutral[600]} bg={neutral[100]} />
        </>,
        <>
            White on primary (a contained button): <Contrast fg="#ffffff" bg={brand[600]} /> Primary as small text on paper:{" "}
            <Contrast fg={brand[600]} bg="#ffffff" />
        </>,
        <>
            White on the status mains, as a filled Chip draws them: success <Contrast fg="#ffffff" bg={status.success.main} /> warning{" "}
            <Contrast fg="#ffffff" bg={status.warning.main} /> error <Contrast fg="#ffffff" bg={status.error.main} /> info{" "}
            <Contrast fg="#ffffff" bg={status.info.main} />. The success and warning chips fail; an open decision is to draw filled status
            chips on the <Code>.dark</Code> shade.
        </>,
        <>
            White on the dark shades: success <Contrast fg="#ffffff" bg={status.success.dark} /> warning{" "}
            <Contrast fg="#ffffff" bg={status.warning.dark} />
        </>,
    ],
    engineering: {
        import: 'import { brand, neutral, status } from "@/theme/tokens";',
        themeOverride: "birdie-theme.ts → colorSchemes.light / colorSchemes.dark → palette",
        notes: [
            <>
                The theme uses CSS variables, so <Code>var(--mui-palette-divider)</Code> works in plain CSS and follows the scheme.
            </>,
            <>
                Prefer the palette path in <Code>sx</Code> over importing a ramp step. Import ramps only for things the palette does not
                name (a chart series, a tint).
            </>,
        ],
        snippet: `<Typography sx={{ color: "text.secondary" }}>Last synced 2 min ago</Typography>
<Chip color="success" label="Paid" />`,
    },
    related: [
        { name: "Typography", id: "design-system-styles-typography" },
        { name: "Border", id: "design-system-styles-border" },
        { name: "Chip", id: "design-system-components-feedback-status-chip" },
        { name: "Alert", id: "design-system-components-feedback-status-alert" },
    ],
};

export default doc;
