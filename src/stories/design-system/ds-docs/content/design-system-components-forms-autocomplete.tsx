import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

import { touchTarget } from "@/theme/tokens";

const doc: DsDoc = {
    summary: (
        <>
            A text field that filters a list as you type. Its main job in a POS is <strong>member lookup</strong>: the operator types a few
            letters and picks the person in front of them. Birdie makes each option row 72px tall, with the avatar, tier and available
            credit, because the operator is matching a face, not scanning text.
        </>
    ),
    status: "available",
    statusNote: (
        <>
            No screen imports <Code>Autocomplete</Code> yet. The shipping app&rsquo;s Customer Search is a plain search field over a results
            list.
        </>
    ),
    mui: ["Autocomplete"],
    useFor: [
        <>Finding one member or guest from a long list.</>,
        <>Building a group, such as a foursome, with removable chips.</>,
        <>A field that accepts a name not on the list (free solo), because most people at the counter aren&rsquo;t members.</>,
    ],
    dontUseFor: [
        <>Six options or fewer: use Toggle Button.</>,
        <>A fixed list the operator should browse: use Select.</>,
        <>Search that fills the whole screen with results: use a search field over a List.</>,
    ],
    anatomy: [
        { part: "Field", description: "A themed TextField: 56dp, 16px, outlined." },
        { part: "Option row", description: "72px: a 44px avatar, the name, the tier, and the available credit on the right." },
        { part: "Chips (multiple)", description: "One per chosen person, 48dp tall, with a remove button." },
        { part: "Group header (grouped)", description: "Sticky header over each group, such as Members and Guests." },
    ],
    variants: [
        { name: "Single", use: "Attach one member to a ticket.", avoid: "—" },
        { name: "Multiple", use: "Build a group of up to four.", avoid: "Long sets: the chips wrap and push the form down." },
        { name: "Free solo", use: "Accept a typed name when there is no match.", avoid: "Fields that must match a record." },
        { name: "Grouped", use: "Members first, then guests, under headers.", avoid: "One-group lists." },
    ],
    sizing: [
        { size: "Field", height: `${touchTarget.comfortable}dp`, use: "Every input." },
        { size: "Option row", height: "72px", use: "Member rows with avatar, tier and credit." },
        { size: "Chip", height: `${touchTarget.min}dp`, use: "Chosen people in a multiple field." },
    ],
    behavior: [
        <>Filter from the first letter; don&rsquo;t wait for three.</>,
        <>Match first name, last name and member number.</>,
        <>When nothing matches, offer to add the typed name as a guest.</>,
    ],
    content: [<>Put the money on the right and in tabular figures, so credits line up down the list.</>],
    dos: [<>Show the avatar: the operator is matching a face.</>, <>Show available credit in the row.</>],
    donts: [
        <>Don&rsquo;t use the MUI default row height; it is too short for a finger and for three facts.</>,
        <>Don&rsquo;t use small chips; a remove button under 48dp gets missed.</>,
    ],
    a11y: [
        <>MUI gives the field role=combobox and the list role=listbox; keep the label on the field.</>,
        <>The remove button on each chip needs a label that names the person (Remove Ana Silva).</>,
    ],
    decisions: [
        {
            decision: "Option rows at 72px with avatar, tier and credit",
            why: "The operator is face-matching a person at the counter and needs all three at a glance (Autocomplete story).",
        },
        {
            decision: "Free solo allowed",
            why: "Most people at the counter aren't members, so the field must take a name it doesn't know (Autocomplete story, Free solo).",
        },
    ],
    tokens: [
        { token: <Code>touchTarget.comfortable</Code>, value: String(touchTarget.comfortable), role: "field height" },
        { token: <Code>touchTarget.min</Code>, value: String(touchTarget.min), role: "chip height" },
    ],
    engineering: {
        import: 'import Autocomplete from "@mui/material/Autocomplete";',
        themeOverride: (
            <>
                No <Code>MuiAutocomplete</Code> override. The field picks up <Code>MuiTextField</Code> and <Code>MuiOutlinedInput</Code>{" "}
                from <Code>birdie-theme.ts</Code>; the 72px rows are set in <Code>renderOption</Code>.
            </>
        ),
        snippet: `<Autocomplete
    options={members}
    getOptionLabel={(m) => m.name}
    renderOption={({ key, ...props }, m) => (
        <Box component="li" key={key} {...props} sx={{ minHeight: 72, gap: 2 }}>
            <Avatar>{m.initials}</Avatar>
            {m.name}
        </Box>
    )}
    renderInput={(params) => <TextField {...params} label="Member" />}
/>`,
    },
    related: [
        { name: "Text Field", id: "design-system-components-forms-text-field" },
        { name: "Select", id: "design-system-components-forms-select" },
        { name: "Avatar", id: "design-system-components-media-visuals-avatar" },
        { name: "Chip", id: "design-system-components-feedback-status-chip" },
    ],
};

export default doc;
