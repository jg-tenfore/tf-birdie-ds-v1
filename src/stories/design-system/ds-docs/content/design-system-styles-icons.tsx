import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

/**
 * Icons: the Material icon set, the sizes, and the labelling rule. The reference sheet is
 * src/stories/foundations/icons.stories.tsx (export Library).
 */
const doc: DsDoc = {
    art: "ds-icons",
    artNote: "Banner: an icon construction sheet: keyline grids with a flag, a ball, a tee, a cart and a cup, one stroke weight.",
    summary: (
        <>
            Icons come from <Code>@mui/icons-material</Code>, the same Material set the Android app draws. <strong>Outlined</strong> is the
            house style; a filled icon means selected. 24px is the default. <strong>An icon is never alone</strong> on anything that costs
            money or can&rsquo;t be undone: it carries a text label, because under time pressure a glyph is a guess.
        </>
    ),
    status: "core",
    statusNote: <>Used across both themes: the replicas use the same icon set at the shipping app&rsquo;s sizes.</>,
    useFor: [
        "Helping a label get found faster: Print receipt, Remove line, Add to order.",
        "Drawer destinations, each with its label.",
        "Status the operator must notice, with words: WifiOff and Offline.",
    ],
    dontUseFor: [
        "Replacing a word on a money action (Charge, Void, Refund). Use a labelled button.",
        "Decoration in rows or headings.",
        <>
            The legacy <Code>*Outline</Code> exports: MUI v9 removed them. Use <Code>*Outlined</Code>.
        </>,
    ],
    inBirdie: [
        {
            label: "The drawer, as shipped",
            caption: <>Every destination is an icon plus a label. The replica, kept as-is; the design system keeps the same rule.</>,
            shot: "prototypes-tablet-global-nav-navigation-drawer--open",
            storyId: "prototypes-tablet-global-nav-navigation-drawer--open",
        },
    ],
    sizing: [
        { size: "small", height: "20px", use: "Inline with body text, dense rows." },
        { size: "medium (default)", height: "24px", use: "Buttons, list items, drawer destinations, the app bar." },
        { size: "large", height: "32px", use: "Empty states, featured icons." },
        { size: "xlarge", height: "40px", use: "Tender keys, product tiles." },
    ],
    decisions: [
        {
            decision: "Material icons, outlined.",
            why: "The Expo app will draw Android's own set; matching it keeps the reference honest. Fill is kept for the selected state so it means something (icons.stories.tsx).",
        },
        {
            decision: "Icon plus label on anything that matters.",
            why: "An icon alone is ambiguous under time pressure, and hover can't explain it on a touch screen (CLAUDE.md rule 4).",
        },
    ],
    dos: [
        "Import from the deep path: @mui/icons-material/PrintOutlined.",
        "Give an icon-only button an aria-label.",
        "Use the Outlined variant.",
    ],
    donts: ["Mix icon sets.", "Rely on a tooltip to explain an icon.", "Shrink an icon button's target below 48dp to fit the glyph."],
    a11y: [
        <>
            A decorative icon next to a label gets <Code>aria-hidden</Code>; an icon-only IconButton needs an <Code>aria-label</Code>.
        </>,
        "Icons in a status colour still need the word next to them.",
    ],
    engineering: {
        import: 'import PrintOutlinedIcon from "@mui/icons-material/PrintOutlined";',
        notes: [<>Deep imports keep Storybook&rsquo;s dev bundle fast (CLAUDE.md, Imports).</>],
        snippet: `<Button startIcon={<PrintOutlinedIcon />}>Print receipt</Button>`,
    },
    related: [
        { name: "Logos", id: "design-system-styles-logos" },
        { name: "Button", id: "design-system-components-actions-button" },
        { name: "Drawer", id: "design-system-components-navigation-drawer" },
    ],
};

export default doc;
