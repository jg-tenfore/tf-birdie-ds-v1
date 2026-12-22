import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

import { motion } from "@/theme/tokens";

/**
 * Effect Styles: elevation, the scrim behind overlays, and motion. Split out of Radius on Dec 22.
 * The reference sheet is src/stories/foundations/effect-styles.stories.tsx (export Effects).
 */
const doc: DsDoc = {
    art: "ds-effect-styles",
    artNote: "Banner: three cards stacked in layers, each shadow widening and fading with its height.",
    summary: (
        <>
            <strong>Shadows mean floating.</strong> Cards and panels sit flat (elevation 0) with a 1px border; only things that float over
            the screen get a shadow: menus at 4, popovers and snackbars at 8, dialogs at 16. Modals dim the screen behind them; menus
            don&rsquo;t. Motion is short: {motion.fast}ms in, {motion.instant}ms out, so nothing makes the operator wait.
        </>
    ),
    status: "core",
    statusNote: <>A foundation. The theme maps MUI&rsquo;s transition durations to the motion tokens and flattens Card and Button.</>,
    useFor: [
        "Elevation 4 for menus, selects and autocomplete lists anchored to a control.",
        "Elevation 8 for popovers, the speed dial and snackbars.",
        "Elevation 16 and the scrim for dialogs and bottom sheets.",
        <>
            <Code>motion.fast</Code> for things appearing, <Code>motion.instant</Code> for things leaving.
        </>,
    ],
    dontUseFor: [
        "A shadow on a card, a tile or a button. They are flat (disableElevation on Button).",
        "Slow or decorative animation. A tender tap that waits on an animation is a slower checkout.",
        "A scrim behind a menu. Tapping outside closes it; the screen stays readable.",
    ],
    inBirdie: [
        {
            label: "Order notes dialog, as shipped",
            caption: (
                <>
                    The shipping app&rsquo;s dialog over a dimmed screen. The replica, kept as-is; the design system uses the same idea at
                    elevation 16 with 20px corners.
                </>
            ),
            shot: "prototypes-tablet-quick-order-counter-orders--order-notes-dialog",
            storyId: "prototypes-tablet-quick-order-counter-orders--order-notes-dialog",
        },
        {
            label: "Overflow menu, as shipped",
            caption: <>A menu anchored to the app bar, no scrim: the screen behind stays readable and a tap outside closes it.</>,
            shot: "prototypes-tablet-quick-order-counter-orders--overflow-menu",
            storyId: "prototypes-tablet-quick-order-counter-orders--overflow-menu",
        },
    ],
    tokens: [
        { token: <Code>motion.instant</Code>, value: `${motion.instant}ms`, role: "transitions.shortest, leavingScreen." },
        { token: <Code>motion.fast</Code>, value: `${motion.fast}ms`, role: "transitions.shorter, enteringScreen." },
        { token: <Code>motion.normal</Code>, value: `${motion.normal}ms`, role: "transitions.short and standard." },
        { token: <Code>motion.slow</Code>, value: `${motion.slow}ms`, role: "transitions.complex: the longest anything takes." },
        { token: <Code>elevation 0 / 4 / 8 / 16</Code>, value: "MUI shadows", role: "Flat / anchored / floating / modal." },
        { token: <Code>Backdrop</Code>, value: "rgba(0, 0, 0, 0.5)", role: "MUI's default scrim behind dialogs." },
    ],
    decisions: [
        {
            decision: "Flat cards, shadows only for layers that float.",
            why: "On a dense screen a shadow should answer one question: is this above the screen? (birdie-theme.ts, MuiCard elevation 0).",
        },
        {
            decision: "Leaving is faster than entering.",
            why: "The operator has already decided; the closing layer should get out of the way (tokens.ts motion; birdie-theme.ts transitions).",
        },
    ],
    dos: ["Let the component pick its elevation; the theme defaults are right.", "Keep every transition at or under 240ms."],
    donts: ["Add boxShadow to a card in sx.", "Animate a total or a price while the guest is reading it."],
    a11y: [
        "Respect the system's reduced-motion setting for anything longer than a fade.",
        "A scrim is not a way out: every dialog has a visible Cancel.",
    ],
    engineering: {
        themeOverride: "birdie-theme.ts → transitions.duration, MuiCard elevation 0, MuiButton disableElevation",
        snippet: `<Paper elevation={8} sx={{ borderRadius: \`\${radius.lg}px\` }}>…</Paper>`,
    },
    related: [
        { name: "Border", id: "design-system-styles-border" },
        { name: "Radius", id: "design-system-styles-radius" },
        { name: "Dialog", id: "design-system-components-feedback-status-dialog" },
        { name: "Menu", id: "design-system-components-navigation-menu" },
    ],
};

export default doc;
