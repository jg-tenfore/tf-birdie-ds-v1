import type { ReactNode } from "react";

/**
 * The content of one Design System page — a style (Colors, Typography…) or a component (Button,
 * Text Field…) — written once, rendered by `DsDocsPage` in a fixed order. Same shape as
 * tf-birdie-ds-v2's, with Birdie V1's three surfaces (tablet, handheld, concepts).
 *
 * ## Who reads these pages
 *
 * - **Designers and PMs** read the top: what it is, whether a Birdie screen uses it, where it
 *   shows up, when to reach for it and when not to, and the decisions behind it.
 * - **Engineers** read the bottom: the import, the theme override in `birdie-theme.ts`, the
 *   tokens from `tokens.ts`, a snippet, and the files that use it today.
 *
 * ## The rule for content
 *
 * Describe Birdie, not MUI. Say what the Birdie theme changed and why, which screens use it, and
 * what to use instead. Usage counts are generated (`scripts/gen-ds-usage.mjs`), never typed.
 *
 * ## Two themes
 *
 * These pages document `birdieTheme`, the target. The tablet and handheld prototypes are as-is
 * replicas of the shipping app on `appReplicaTheme` (ALL CAPS buttons, 4px corners). A page may
 * show a replica screen to say where a pattern lives today; label it as the shipping app.
 */

/** How settled a component is in Birdie. Defaults from the usage scan; set it to say more. */
export type DsStatus =
    /** Used by the tablet and the handheld screens — the default choice. */
    | "core"
    /** Used by some screens: one surface, or the concept work. */
    | "in-use"
    /** Themed and documented, but no screen uses it yet. Fine to adopt. */
    | "available"
    /** Documented so nobody reaches for it: Birdie does this another way. */
    | "avoid";

export type DsSurface = "tablet" | "handheld";

export interface DsExample {
    /** Short label for the card ("Raincheck listing, Aug 31"). */
    label: ReactNode;
    /** What to notice — one or two sentences. */
    caption: ReactNode;
    /** A screenshot in .storybook/static/docs/screens (a story id, without extension), shown framed. */
    shot?: string;
    frame?: "terminal" | "handheld";
    /** A story or docs id to open in place. */
    storyId?: string;
    /** A tablet prototype hash route ('#/teesheet'). Opens on the PIN pad, then lands on #/proshop. */
    tabletHash?: string;
    /** A handheld prototype hash route. */
    handheldRoute?: string;
}

export interface DsBirdieComponent {
    /** The Birdie component or composition ("ActionButton", "QuantityStepper"). */
    name: string;
    /** Its file, from the repo root. */
    file: string;
    /** When to use it rather than the raw MUI component. */
    use: ReactNode;
    surface?: DsSurface | "both";
}

export interface DsDoc {
    /** One or two sentences: what it is and the job it does in Birdie. Read first by everyone. */
    summary: ReactNode;
    /** Banner illustration, a name in .storybook/static/docs without the extension ('ds-colors'). */
    art?: string;
    /** One muted line naming the banner art's metaphor. */
    artNote?: ReactNode;
    /** Overrides the status the usage scan implies. Give a reason in `statusNote`. */
    status?: DsStatus;
    statusNote?: ReactNode;
    /** MUI component names this page documents, for the usage scan ("Button", "IconButton"). */
    mui?: string[];
    /** Use it for… (2–4 short lines). */
    useFor?: ReactNode[];
    /** Don't use it for… — and what to use instead (2–4 short lines). */
    dontUseFor?: ReactNode[];
    /** Where it lives in the product: screenshots and links. */
    inBirdie?: DsExample[];
    /** Birdie's own components built on it, or used instead of it. */
    birdie?: DsBirdieComponent[];
    /** Numbered parts. */
    anatomy?: { part: ReactNode; description: ReactNode }[];
    /** Variants and when each is right. */
    variants?: { name: ReactNode; use: ReactNode; avoid?: ReactNode }[];
    /** States and how each looks. */
    states?: { state: ReactNode; looks: ReactNode }[];
    /** Sizes, against the touch tiers. */
    sizing?: { size: ReactNode; height: ReactNode; use: ReactNode }[];
    /** Interaction rules. */
    behavior?: ReactNode[];
    /** Writing guidance: labels, tone, numbers, money. */
    content?: ReactNode[];
    dos?: ReactNode[];
    donts?: ReactNode[];
    /** Touch, roles, labels, contrast. */
    a11y?: ReactNode[];
    /** Decisions and their reasons, each with its source. */
    decisions?: { decision: ReactNode; why: ReactNode }[];
    /** Design tokens it consumes, from src/theme/tokens.ts. */
    tokens?: { token: ReactNode; value: ReactNode; role: ReactNode }[];
    engineering?: {
        /** The import line. */
        import?: string;
        /** Where the theme overrides it ("birdie-theme.ts → MuiButton"). */
        themeOverride?: ReactNode;
        notes?: ReactNode[];
        /** A short, real-looking snippet. */
        snippet?: string;
    };
    /** Other Design System pages, by meta id ('design-system-components-actions-button'). */
    related?: { name: string; id: string }[];
}
