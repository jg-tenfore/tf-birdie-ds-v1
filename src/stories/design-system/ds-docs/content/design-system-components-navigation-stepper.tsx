import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

const doc: DsDoc = {
    summary: (
        <>
            A numbered row of steps that shows where the operator is in a flow and how much is left. Register close-out is the classic case.
            Birdie uses the <strong>horizontal</strong> stepper by default: it costs about 72px of height, and height is the scarce axis on
            a landscape tablet.
        </>
    ),
    status: "available",
    statusNote: (
        <>
            No screen imports MUI&rsquo;s <Code>Stepper</Code>. The clinic concepts draw their own two-step bar, below, in the shipping
            app&rsquo;s colours.
        </>
    ),
    mui: ["Stepper", "Step", "StepLabel"],
    useFor: [
        <>A flow of three to five steps that must happen in order: close out the register, sell a clinic.</>,
        <>Showing that a finished step can be revisited.</>,
    ],
    dontUseFor: [
        <>Two views the operator switches between freely: use Tabs.</>,
        <>A single form, however long: split it with headings instead.</>,
        <>Progress of a background job: use a progress bar.</>,
    ],
    inBirdie: [
        {
            label: "Sell a clinic, Oct 20 concept",
            caption: (
                <>
                    Two steps, Guest then Dates, named and numbered. The finished step keeps its place and gets a check, with what was
                    chosen under it. Drawn in the shipping app&rsquo;s style.
                </>
            ),
            shot: "reviews-oct-20-fixing-the-clinic-screens-option-c-guest-first-screens--c-dates",
            storyId: "reviews-oct-20-fixing-the-clinic-screens-option-c-guest-first-screens--c-dates",
        },
    ],
    birdie: [
        {
            name: "ClinicStepper",
            file: "src/components/concepts/clinics/102026/clinic-stepper.tsx",
            use: "The concept's step bar. Slate for the step in hand, green with a check for a finished one.",
            surface: "tablet",
        },
    ],
    variants: [
        { name: "Horizontal", use: "The landscape default, across the top of the flow.", avoid: "More than five steps." },
        { name: "Alternative label", use: "Labels under the numbers, when the labels are long.", avoid: "Short labels: it wastes height." },
        { name: "Vertical", use: "Only beside content, in a side panel.", avoid: "As the main stepper: it eats hundreds of pixels." },
    ],
    states: [
        { state: "Done", looks: "A check in place of the number; still tappable to go back." },
        { state: "Current", looks: "Filled number, bold label." },
        { state: "To do", looks: "Outlined number, secondary label." },
        { state: "Error", looks: "Error colour, and the label carries the number: $12.40 short." },
    ],
    content: [
        <>Name each step for what it collects (Count drawer, Review voids), in sentence case.</>,
        <>An error label says what is wrong with the number in it, not just that something is.</>,
    ],
    dos: [<>Let the operator tap a finished step to go back.</>, <>Show what each finished step chose, under its label.</>],
    donts: [<>Don&rsquo;t use a vertical stepper as the main layout.</>, <>Don&rsquo;t use a stepper for a flow of one step.</>],
    a11y: [
        <>Mark the current step with aria-current step.</>,
        <>Errors show by icon and text as well as colour.</>,
        <>Tappable steps are at least 48dp tall.</>,
    ],
    decisions: [
        {
            decision: "Horizontal by default",
            why: "It costs about 72px of height where a vertical one costs several hundred, and height is the scarce axis (Stepper story; CLAUDE.md rule 2).",
        },
        {
            decision: "The error carries the number",
            why: "An operator fixing a drawer count needs the amount, not only a red step (Stepper story, With error).",
        },
    ],
    engineering: {
        import: 'import Stepper from "@mui/material/Stepper";\nimport Step from "@mui/material/Step";\nimport StepLabel from "@mui/material/StepLabel";',
        themeOverride: (
            <>
                No override in <Code>birdie-theme.ts</Code>. Labels pick up the 16px body text.
            </>
        ),
        snippet: `<Stepper activeStep={1}>
    {["Count drawer", "Reconcile card batch", "Review voids", "Print report"].map((label) => (
        <Step key={label}>
            <StepLabel>{label}</StepLabel>
        </Step>
    ))}
</Stepper>`,
    },
    related: [
        { name: "Tabs", id: "design-system-components-navigation-tabs" },
        { name: "Dialog", id: "design-system-components-feedback-status-dialog" },
        { name: "Spacing", id: "design-system-styles-spacing" },
    ],
};

export default doc;
