import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

import { touchTarget } from "@/theme/tokens";

const doc: DsDoc = {
    summary: (
        <>
            Checkbox, Radio and Switch: the three on/off controls. The rule for choosing is about <strong>when</strong> the change happens.
            A checkbox picks one or more and applies on submit. A radio picks exactly one and applies on submit. A switch takes effect the
            moment it is tapped. If nothing changes right away, it shouldn&rsquo;t be a switch.
        </>
    ),
    mui: ["Checkbox", "Radio", "Switch"],
    useFor: [
        <>Checkbox: permissions, players to include, terms to accept.</>,
        <>Radio: one of a few options in a form, when the choice applies on save.</>,
        <>Switch: a live setting, such as scan mode, that changes the screen at once.</>,
    ],
    dontUseFor: [
        <>A switch in a form with a Save button: use a checkbox.</>,
        <>Radios for more than about six options: use Select.</>,
        <>A choice of a few that should look like buttons: use Toggle Button.</>,
    ],
    inBirdie: [
        {
            label: "Permissions, tablet proposal",
            caption: <>Three checkboxes with their labels tappable too. They apply when Add employee is pressed.</>,
            shot: "prototypes-tablet-sign-in-sign-up--default",
            storyId: "prototypes-tablet-sign-in-sign-up--default",
        },
        {
            label: "Who gets a raincheck, Nov 12 concept",
            caption: <>A checkbox on each player row. Unticked rows dim, and the total in the bar counts only the ticked ones.</>,
            shot: "reviews-nov-12-rainchecks-the-settled-screen-1-the-screen-as-settled--the-screen",
            storyId: "reviews-nov-12-rainchecks-the-settled-screen-1-the-screen-as-settled--the-screen",
        },
        {
            label: "Scan Mode, handheld as shipped",
            caption: <>A switch, used correctly: turning it on swaps the category list for barcode input at once.</>,
            shot: "prototypes-mobile-pro-shop-register-order--scan-mode",
            frame: "handheld",
            storyId: "prototypes-mobile-pro-shop-register-order--scan-mode",
        },
    ],
    anatomy: [
        { part: "Control", description: "A 24px glyph inside a 48dp hit area (12px padding on every side)." },
        { part: "Label", description: "16px, to the right, and tappable: FormControlLabel makes the whole row the target." },
        { part: "Group label", description: "For radios and checkbox sets, a legend above the options." },
    ],
    states: [
        { state: "Off", looks: "Outline (checkbox, radio) or grey track (switch)." },
        { state: "On", looks: "Filled in the primary colour, with a check, a dot or the thumb to the right." },
        { state: "Indeterminate", looks: "Checkbox only: a dash, for a parent whose children are mixed." },
        { state: "Disabled", looks: "Dimmed and not tappable; say why nearby." },
    ],
    sizing: [
        { size: "Default", height: `${touchTarget.min}dp hit area`, use: "Every control." },
        { size: "small", height: `${touchTarget.min}dp hit area`, use: "Shrinks the glyph only; the hit area stays 48dp." },
    ],
    dos: [<>Wrap every control in FormControlLabel so the label is tappable.</>, <>Keep 8px between rows.</>],
    donts: [<>Don&rsquo;t use a switch where a Save button follows.</>, <>Don&rsquo;t place a bare control without a label.</>],
    a11y: [
        <>Native inputs underneath, so roles and states come for free.</>,
        <>Group radios and checkbox sets in a FormControl with a FormLabel, so the question is read before the options.</>,
        <>On and off differ by shape (check, dot, thumb position), not colour alone.</>,
    ],
    decisions: [
        {
            decision: "Switch only for changes that take effect at once",
            why: "It is the distinction teams get wrong (Selection Controls story).",
        },
        {
            decision: "48dp hit area from 12px padding",
            why: "A 24px glyph plus 24px of padding reaches the touch floor (birdie-theme.ts, MuiCheckbox and MuiRadio; CLAUDE.md rule 1).",
        },
    ],
    tokens: [
        { token: <Code>touchTarget.min</Code>, value: String(touchTarget.min), role: "hit area" },
        { token: <Code>touchTarget.minGap</Code>, value: String(touchTarget.minGap), role: "gap between rows" },
    ],
    engineering: {
        import: 'import Checkbox from "@mui/material/Checkbox";\nimport Radio from "@mui/material/Radio";\nimport Switch from "@mui/material/Switch";',
        themeOverride: (
            <>
                <Code>birdie-theme.ts</Code> → <Code>MuiCheckbox</Code> and <Code>MuiRadio</Code>: padding 12. <Code>MuiSwitch</Code>: size
                medium by default.
            </>
        ),
        snippet: `<FormControlLabel control={<Checkbox defaultChecked />} label="Can process refunds and voids" />
<FormControlLabel control={<Switch checked={scan} onChange={(_, on) => setScan(on)} />} label="Scan mode" />`,
    },
    related: [
        { name: "Toggle Button", id: "design-system-components-actions-toggle-button" },
        { name: "Select", id: "design-system-components-forms-select" },
        { name: "Transfer List", id: "design-system-components-forms-transfer-list" },
        { name: "Touch Targets", id: "design-system-styles-touch-targets" },
    ],
};

export default doc;
