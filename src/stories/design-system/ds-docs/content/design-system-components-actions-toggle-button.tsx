import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

import { radius, touchTarget } from "@/theme/tokens";

const doc: DsDoc = {
    summary: (
        <>
            A row of buttons where one (or several) stay selected: the POS workhorse for <strong>pick one of a few</strong>. On a landscape
            tablet it beats a Select almost every time: every option is visible and one tap away, with no menu to open, scroll and dismiss.
            Reach for a Select only past about six options.
        </>
    ),
    status: "available",
    statusNote: (
        <>
            No screen imports <Code>ToggleButtonGroup</Code>. The Nov 12 raincheck screen draws the same idea by hand: one key per hole, the
            chosen one filled.
        </>
    ),
    mui: ["ToggleButton", "ToggleButtonGroup"],
    useFor: [
        <>Choosing one of two to six options: holes, tender, payment split.</>,
        <>Several on or off filters that read as one set (multiple).</>,
        <>A tender or split picker sized up to 64–72dp, where the group is the main control.</>,
    ],
    dontUseFor: [
        <>More than about six options, or labels of unpredictable length: use Select.</>,
        <>A setting that applies at once: use Switch.</>,
        <>An action: use Button.</>,
    ],
    inBirdie: [
        {
            label: "Where did play stop, Nov 12 raincheck",
            caption: (
                <>
                    One key per hole, 0 to 17, with the chosen one filled. It replaced the group slider: one tap lands exactly on the
                    number, and every answer is on screen at once.
                </>
            ),
            shot: "reviews-nov-12-rainchecks-the-settled-screen-1-the-screen-as-settled--the-screen",
            storyId: "reviews-nov-12-rainchecks-the-settled-screen-1-the-screen-as-settled--the-screen",
        },
    ],
    anatomy: [
        { part: "Group", description: "A row with an 8px gap between buttons (Birdie separates them; MUI joins them)." },
        { part: "Button", description: "56dp, radius 10, 1px outline, 16px sentence-case label; icon optional." },
        { part: "Selected state", description: "Tinted fill in the primary colour and a stronger label, so it reads across the counter." },
    ],
    variants: [
        { name: "Exclusive", use: "Exactly one stays on: holes, tender.", avoid: "Letting a second tap clear the only choice." },
        { name: "Multiple", use: "A set of independent filters.", avoid: "When the choices really are exclusive." },
        { name: "With icons", use: "Icon plus label, where the icon helps recognition.", avoid: "Icon-only toggles." },
    ],
    states: [
        { state: "Unselected", looks: "Outline, secondary text." },
        { state: "Selected", looks: "Primary tint and primary text." },
        { state: "Disabled", looks: "Greyed out and not tappable; say why nearby." },
    ],
    sizing: [
        { size: "Default", height: `${touchTarget.comfortable}dp`, use: "Forms and filters." },
        { size: "Large targets", height: "72dp, 88 wide", use: "Split by guest count, tender: the same treatment as a tender key." },
    ],
    behavior: [
        <>
            An exclusive group&rsquo;s <Code>onChange</Code> fires with <Code>null</Code> when the active button is tapped again. Guard it,
            or the operator can deselect into an invalid state.
        </>,
    ],
    dos: [<>Keep a text label beside every icon.</>, <>Keep 8px between buttons.</>],
    donts: [<>Don&rsquo;t use more than about six options.</>, <>Don&rsquo;t let an exclusive group end up with nothing selected.</>],
    a11y: [
        <>Each button is a toggle with aria-pressed; give the group an aria-label (Holes).</>,
        <>Selection shows by fill and text weight, not by colour alone.</>,
    ],
    decisions: [
        {
            decision: "Toggle group over Select up to about six options",
            why: "Every option visible and one tap away; no menu to open and dismiss (Toggle Button story).",
        },
        {
            decision: "Buttons, not a slider, for the raincheck hole count",
            why: "The build found the slider would not work, and a tap lands exactly where a drag lands near (Nov 12 call, Weston; Reviews › Nov 12).",
        },
    ],
    tokens: [
        { token: <Code>touchTarget.comfortable</Code>, value: String(touchTarget.comfortable), role: "button height" },
        { token: <Code>touchTarget.minGap</Code>, value: String(touchTarget.minGap), role: "gap between buttons" },
        { token: <Code>radius.md</Code>, value: String(radius.md), role: "corner" },
    ],
    engineering: {
        import: 'import ToggleButton from "@mui/material/ToggleButton";\nimport ToggleButtonGroup from "@mui/material/ToggleButtonGroup";',
        themeOverride: (
            <>
                <Code>birdie-theme.ts</Code> → <Code>MuiToggleButton</Code>: minHeight 56, radius 10, no uppercase, 16px, paddingInline 20.
                The 8px gap is set on the group with <Code>sx</Code>.
            </>
        ),
        snippet: `<ToggleButtonGroup exclusive value={holes} onChange={(_, v) => v && setHoles(v)} aria-label="Holes" sx={{ gap: 1 }}>
    <ToggleButton value="9">9 holes</ToggleButton>
    <ToggleButton value="18">18 holes</ToggleButton>
</ToggleButtonGroup>`,
    },
    related: [
        { name: "Select", id: "design-system-components-forms-select" },
        { name: "Button Group", id: "design-system-components-actions-button-group" },
        { name: "Slider", id: "design-system-components-forms-slider" },
        { name: "Selection Controls", id: "design-system-components-forms-selection-controls" },
    ],
};

export default doc;
