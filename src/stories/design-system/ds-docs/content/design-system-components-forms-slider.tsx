import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

const doc: DsDoc = {
    summary: (
        <>
            A track with a thumb you drag to set a value. It trades precision for speed, and most POS numbers (money, quantities) need
            precision. Birdie uses it <strong>sparingly</strong>, for fuzzy settings only: screen brightness, a tip percentage, a date range
            on a report.
        </>
    ),
    statusNote: (
        <>
            In the raincheck concepts only, and on its way out there: the Nov 12 version replaced the group slider with one button per hole.
        </>
    ),
    mui: ["Slider"],
    useFor: [
        <>A setting where close enough is fine: brightness, volume.</>,
        <>A range on a report, with two thumbs.</>,
        <>A few fixed stops, with marks the thumb snaps to.</>,
    ],
    dontUseFor: [
        <>Money or anything that becomes money: use buttons or a stepper.</>,
        <>Small counts: use a stepper.</>,
        <>An exact choice from a few values: use Toggle Button.</>,
    ],
    inBirdie: [
        {
            label: "The old group slider, raincheck concept",
            caption: (
                <>Where did play stop, set with a stepper and a slider together. The number decides the money each player gets back.</>
            ),
            shot: "reviews-nov-12-rainchecks-the-settled-screen-1-the-screen-as-settled--the-old-slider",
            storyId: "reviews-nov-12-rainchecks-the-settled-screen-1-the-screen-as-settled--the-old-slider",
        },
        {
            label: "Hole buttons, Nov 12 raincheck concept",
            caption: <>The same question answered with one button per hole, 0 to 17. A tap lands exactly on the number.</>,
            shot: "reviews-nov-12-rainchecks-the-settled-screen-1-the-screen-as-settled--the-screen",
            storyId: "reviews-nov-12-rainchecks-the-settled-screen-1-the-screen-as-settled--the-screen",
        },
    ],
    anatomy: [
        { part: "Rail", description: "8px tall, the full range." },
        { part: "Track", description: "8px, the chosen part, in the primary colour." },
        { part: "Thumb", description: "28px, big enough to see under a fingertip." },
        { part: "Marks (discrete)", description: "Stops the thumb snaps to, with labels where they help." },
    ],
    variants: [
        { name: "Continuous", use: "Brightness, volume.", avoid: "Anything exact." },
        { name: "Range", use: "Two thumbs for a report's from and to.", avoid: "Thumbs closer than about 44px: they collide." },
        { name: "Discrete", use: "Snaps to marks; step={null} allows only the marks.", avoid: "More than about eight stops." },
        { name: "Vertical", use: "Rare: a volume control beside content.", avoid: "Anything in the main flow." },
    ],
    behavior: [
        <>Snapping forgives a sloppy finger: use marks whenever the values are known.</>,
        <>Show the value next to the slider, not only in a tooltip on the thumb.</>,
    ],
    dos: [<>Pair a slider with a visible value.</>, <>Use discrete marks when only some values make sense.</>],
    donts: [<>Don&rsquo;t use a slider for money.</>, <>Don&rsquo;t ship the default 12px thumb.</>],
    a11y: [
        <>MUI renders a slider role with aria-valuenow; set aria-label or aria-labelledby, and getAriaValueText for units.</>,
        <>Arrow keys move one step for a hardware keyboard.</>,
    ],
    decisions: [
        {
            decision: "Thumb 28px, track 8px",
            why: "The default 12px thumb is a desktop size and disappears under a fingertip (Slider story; birdie-theme.ts, MuiSlider).",
        },
        {
            decision: "Raincheck holes: buttons, not a slider",
            why: "The build found the slider would not work as built, and a tap chooses the exact hole where a drag lands near it, on a number that is money (Nov 12 call, Weston; Reviews › Nov 12).",
        },
    ],
    engineering: {
        import: 'import Slider from "@mui/material/Slider";',
        themeOverride: (
            <>
                <Code>birdie-theme.ts</Code> → <Code>MuiSlider</Code>: thumb 28 × 28, rail and track 8 tall.
            </>
        ),
        snippet: `<Slider
    value={tip}
    onChange={(_, v) => setTip(v as number)}
    step={null}
    marks={[{ value: 15, label: "15%" }, { value: 18, label: "18%" }, { value: 20, label: "20%" }, { value: 25, label: "25%" }]}
    min={15}
    max={25}
    aria-label="Tip"
/>`,
    },
    related: [
        { name: "Toggle Button", id: "design-system-components-actions-toggle-button" },
        { name: "Number Field", id: "design-system-components-forms-number-field" },
        { name: "Touch Targets", id: "design-system-styles-touch-targets" },
    ],
};

export default doc;
