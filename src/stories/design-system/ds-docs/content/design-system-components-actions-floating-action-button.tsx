import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

import { touchTarget } from "@/theme/tokens";

const doc: DsDoc = {
    summary: (
        <>
            A round button that floats over the content, for the one action on a screen that has no action bar. Birdie uses it sparingly and{" "}
            <strong>never as the primary commit</strong>: every selling screen already has a bottom bar, and a floating button competing
            with it gives the operator two candidate main actions.
        </>
    ),
    status: "available",
    statusNote: <>No Birdie screen uses a FAB today. It is ready for list screens whose only action is to add one more.</>,
    mui: ["Fab"],
    useFor: [
        <>The single action on a screen with no action bar: Add member on a members list.</>,
        <>The extended variant, with its label, whenever there is room (there almost always is at 1280px).</>,
    ],
    dontUseFor: [
        <>Charge, Pay or any commit: those live in the action bar, in the same place on every screen.</>,
        <>A screen that already has an action bar.</>,
        <>Several actions: use an overflow Menu, or Speed Dial for an expert-only cluster.</>,
    ],
    anatomy: [
        { part: "Container", description: "A circle (or a pill when extended), primary fill, with MUI's resting shadow: it floats." },
        { part: "Icon", description: "24px, the verb as a glyph: a plus for add." },
        { part: "Label (extended)", description: "Sentence case, 16px. Costs about 100px of a 1280px canvas and removes the guess." },
    ],
    variants: [
        { name: "Extended", use: "The default in Birdie: icon plus label.", avoid: "—" },
        {
            name: "Circular",
            use: "Only when the icon is unmistakable and an aria-label is set.",
            avoid: "Anything an operator has to learn.",
        },
        { name: "Secondary colour", use: "A quieter floating action, such as Edit.", avoid: "Next to a primary FAB." },
    ],
    sizing: [
        {
            size: "All sizes",
            height: `${touchTarget.large}dp`,
            use: "The theme floors every Fab at 64, so even size small clears the touch minimum.",
        },
    ],
    behavior: [
        <>Bottom right of the content, 24px in from the edges, clear of where an action bar would sit.</>,
        <>It doesn&rsquo;t move or hide on scroll; the operator finds it in the same place every time.</>,
    ],
    dos: [<>Prefer the extended variant.</>, <>Use it only when it is the whole affordance on the screen.</>],
    donts: [
        <>Don&rsquo;t put a FAB on a screen with an action bar.</>,
        <>Don&rsquo;t use a bare icon for anything less obvious than add.</>,
    ],
    a11y: [
        <>A circular FAB has no text, so it needs an aria-label (New ticket, Add member).</>,
        <>64dp is above the 48dp floor and the 56dp default.</>,
    ],
    decisions: [
        {
            decision: "Never the primary commit",
            why: "A POS always has a persistent action bar; a second main action is the one thing a high-tempo screen can't afford (Floating Action Button story).",
        },
        {
            decision: "Floor every Fab at 64dp",
            why: "So size small still clears the touch floor (birdie-theme.ts, MuiFab; CLAUDE.md touch tiers).",
        },
    ],
    tokens: [{ token: <Code>touchTarget.large</Code>, value: String(touchTarget.large), role: "minimum width and height" }],
    engineering: {
        import: 'import Fab from "@mui/material/Fab";',
        themeOverride: (
            <>
                <Code>birdie-theme.ts</Code> → <Code>MuiFab</Code>: minHeight and minWidth 64.
            </>
        ),
        snippet: `<Fab variant="extended" color="primary" sx={{ position: "absolute", right: 24, bottom: 24 }}>
    <AddIcon sx={{ mr: 1 }} />
    Add member
</Fab>`,
    },
    related: [
        { name: "Button", id: "design-system-components-actions-button" },
        { name: "Speed Dial", id: "design-system-components-actions-speed-dial" },
        { name: "Menu", id: "design-system-components-navigation-menu" },
    ],
};

export default doc;
