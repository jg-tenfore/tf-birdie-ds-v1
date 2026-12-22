import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

const doc: DsDoc = {
    summary: (
        <>
            The unit the POS canvas is built from: a product tile, a ticket, a summary panel. On the Birdie theme a card is{" "}
            <strong>flat, with a 1px border and 14px corners</strong>. On a screen of twenty tiles, shadows stop separating anything and
            just add grain.
        </>
    ),
    statusNote: (
        <>
            No screen imports MUI Card yet. The shipping pro shop grid draws its own tiles with shadows; the ticket and tile patterns on
            this page are what replaces them.
        </>
    ),
    mui: ["Card", "CardContent", "CardActionArea", "CardActions"],
    useFor: [
        <>A product tile in a grid, where the whole card is the target.</>,
        <>A ticket summary: number, guest, lines, total and its Charge button.</>,
        <>A panel that groups a few related facts on a busy screen.</>,
    ],
    dontUseFor: [
        <>Rows in a long list: use List, which is denser and scrolls well.</>,
        <>Columns of figures to compare: use Table.</>,
        <>Something that floats over the page: use Dialog or Menu, which carry elevation.</>,
        <>Wrapping a whole screen: the screen is already a surface.</>,
    ],
    inBirdie: [
        {
            label: "Pro shop grid, as shipped",
            caption: (
                <>
                    The shipping app&rsquo;s category tiles: a photo or colour block with its name underneath, on a drop shadow. Kept as-is
                    in the replica. The design system draws the same grid with flat, bordered cards, as in the Product tiles story.
                </>
            ),
            shot: "prototypes-tablet-pro-shop-register-order--empty-order",
            storyId: "prototypes-tablet-pro-shop-register-order--empty-order",
            tabletHash: "#/proshop",
        },
    ],
    anatomy: [
        { part: "Container", description: "Elevation 0, 1px divider border, 14px corners (radius.lg)." },
        { part: "Action area (optional)", description: "CardActionArea makes the whole card one target, at least 120px tall for a tile." },
        { part: "Content", description: "Name at the top, supporting detail under it, price at the bottom right." },
        { part: "Actions (optional)", description: "One full-width button at the bottom: Charge $306.00." },
    ],
    variants: [
        {
            name: "Product tile",
            use: "A grid of things to add. Whole card tappable, price bottom right.",
            avoid: "Two buttons inside a tile.",
        },
        {
            name: "Ticket card",
            use: "One open ticket: header with status chip, lines, total, Charge.",
            avoid: "More lines than fit; link to the full ticket.",
        },
        { name: "Summary panel", use: "Read-only facts grouped on a screen.", avoid: "Nesting a card inside a card." },
    ],
    sizing: [
        { size: "Product tile", height: "120px min", use: "Well past the 64dp tier, because the operator hits it without looking." },
        { size: "Ticket card", height: "content", use: "Ends with a 64dp Charge button." },
    ],
    behavior: [
        <>A tile is one target. Do not put a second button inside it.</>,
        <>Pressed state is MUI&rsquo;s ripple on the action area. No hover state is relied on.</>,
        <>Cards in a grid share one size so the eye lands in the same place on each.</>,
    ],
    content: [
        <>Product name in sentence case, then the price in monospaced figures at the bottom right.</>,
        <>Ticket header: number, then guest, party size and time on one line.</>,
        <>Put the amount in the button: Charge $306.00.</>,
    ],
    dos: [
        <>Keep cards flat; let the border do the separating.</>,
        <>Put the price in the same place on every tile.</>,
        <>Keep 16px between tiles in a grid.</>,
    ],
    donts: [
        <>Don&rsquo;t add elevation to a card on the page; it turns twenty tiles into grain.</>,
        <>Don&rsquo;t nest cards.</>,
        <>Don&rsquo;t make a tile shorter than 120px.</>,
    ],
    a11y: [
        <>A tappable card is one button (CardActionArea); its name and price are its accessible name.</>,
        <>The 1px border is a divider, not the only cue: the content and spacing separate tiles too.</>,
        <>Status on a ticket card is a word in a chip, not a coloured edge.</>,
    ],
    decisions: [
        {
            decision: "Elevation 0 with a 1px border",
            why: "On a screen showing twenty cards, drop shadows stop separating anything and just add grain (Card story; birdie-theme.ts, MuiCard).",
        },
        {
            decision: "Tiles at least 120px, price bottom right",
            why: "The whole card is the target and the operator hits it without looking; a fixed price position keeps the eye steady across the grid (Card story, Product tiles).",
        },
        {
            decision: "14px corners",
            why: "At arm's length a 4px corner reads as a hard edge, and softer tiles are easier to see as separate targets (tokens.ts, radius).",
        },
    ],
    tokens: [
        { token: <Code>radius.lg</Code>, value: "14", role: "corner" },
        { token: <Code>touchTarget.large</Code>, value: "64", role: "the tier a tile clears" },
        { token: <Code>fontFamily.mono</Code>, value: "Roboto Mono", role: "price" },
    ],
    engineering: {
        import: 'import Card from "@mui/material/Card";',
        themeOverride: (
            <>
                <Code>src/theme/birdie-theme.ts</Code> → <Code>MuiCard</Code>: default elevation 0, radius 14, 1px divider border,
                backgroundImage none (so dark mode does not lighten it).
            </>
        ),
        snippet: `<Card>
    <CardActionArea sx={{ minHeight: 120, p: 2 }} onClick={() => add(product)}>
        <Typography variant="subtitle1">{product.name}</Typography>
        <Typography variant="h5" sx={{ fontFamily: fontFamily.mono }}>
            {money(product.price)}
        </Typography>
    </CardActionArea>
</Card>`,
    },
    related: [
        { name: "Surfaces", id: "design-system-components-layout-structure-surfaces" },
        { name: "Image List", id: "design-system-components-media-visuals-image-list" },
        { name: "List", id: "design-system-components-layout-structure-list" },
        { name: "Radius", id: "design-system-styles-radius" },
    ],
};

export default doc;
