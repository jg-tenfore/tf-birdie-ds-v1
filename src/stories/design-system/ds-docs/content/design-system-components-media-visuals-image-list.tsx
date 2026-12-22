import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

const doc: DsDoc = {
    summary: (
        <>
            A grid of photos with a name and price on each: the pro shop when merchandise has photography. Photos are slower to scan than
            words for an operator who knows the catalogue, so imagery belongs on <strong>merchandise</strong>, where colour and style
            matter, and not on green fees or range buckets. The text tile is the default.
        </>
    ),
    statusNote: (
        <>
            No screen imports MUI ImageList yet. The shipping pro shop grid mixes product photos with coloured category blocks in its own
            tiles; the repo&rsquo;s product photos live in <Code>store/</Code>.
        </>
    ),
    mui: ["ImageList", "ImageListItem", "ImageListItemBar"],
    useFor: [
        <>Apparel and accessories, where the operator picks by colour or style: polos, caps, quarter-zips.</>,
        <>A featured shelf of merchandise, in the quilted layout.</>,
    ],
    dontUseFor: [
        <>Green fees, carts, range buckets and rentals: use text tiles (Card).</>,
        <>A long catalogue the operator knows by name: use text tiles or search.</>,
        <>Ragged layouts (woven, masonry): the price moves on every tile.</>,
    ],
    inBirdie: [
        {
            label: "Pro shop grid, as shipped",
            caption: (
                <>
                    Category tiles with a product photo where there is one (golf balls, hats, shoes) and a coloured block with the name
                    where there is not. Every tile has its name under the picture. Kept as-is in the replica.
                </>
            ),
            shot: "prototypes-tablet-pro-shop-register-order--empty-order",
            storyId: "prototypes-tablet-pro-shop-register-order--empty-order",
            tabletHash: "#/proshop",
        },
    ],
    anatomy: [
        { part: "Tile", description: "Square photo, 14px corners, about 200px wide at four columns." },
        { part: "Image", description: "The product photo, object-fit cover, with alt text naming the product." },
        { part: "Item bar", description: "Name, and the price in monospaced figures, in the same place on every tile." },
    ],
    variants: [
        {
            name: "Standard",
            use: "The working merchandise grid. Four columns at 1280px.",
            avoid: "Mixing with text-only tiles in one grid.",
        },
        {
            name: "Quilted",
            use: "A featured shelf: one large tile and smaller ones.",
            avoid: "A working catalogue; uneven tiles break the scan.",
        },
        { name: "Woven, masonry", use: "Not used in Birdie.", avoid: "Always: the price sits somewhere different on each tile." },
    ],
    sizing: [
        { size: "4 columns", height: "≈200px tiles", use: "The default at 1280px; big enough to tell garments apart." },
        { size: "Quilted feature", height: "2 × 2 tiles", use: "One hero item on a featured shelf." },
    ],
    behavior: [
        <>The whole tile is one target, well over the 64dp tier.</>,
        <>Images load lazily; the tile keeps its size while loading, so the grid does not move.</>,
        <>
            Product photos resolve through <Code>storeImage(product.path)</Code>.
        </>,
    ],
    content: [
        <>Name in sentence case on the bar: Quarter-zip. Size and colour go in the next step, not the tile.</>,
        <>Price in monospaced figures, two decimals.</>,
        <>Alt text is the product name.</>,
    ],
    dos: [
        <>Use photos where colour or style is how the operator chooses.</>,
        <>Keep every tile the same size in a working grid.</>,
        <>Keep the price in the same corner on every tile.</>,
    ],
    donts: [
        <>Don&rsquo;t add photos to green fees or range buckets.</>,
        <>Don&rsquo;t use woven or masonry.</>,
        <>
            Don&rsquo;t hand-edit <Code>src/data/store-catalog.ts</Code>; it is generated.
        </>,
    ],
    a11y: [
        <>Every image has alt text with the product name.</>,
        <>The item bar&rsquo;s text sits on a dark scrim, so it reads on any photo.</>,
        <>A tappable tile is one button named by its product and price.</>,
    ],
    decisions: [
        {
            decision: "Photos on merchandise only",
            why: "A repeat operator looks for a name, and photos are slower to scan than text; colour matters on apparel (Image List story).",
        },
        {
            decision: "Standard grid, never ragged",
            why: "A ragged grid puts the price in a different place on every tile, so the eye has to find it again each time (Image List story, Woven & masonry).",
        },
        {
            decision: "Real product photos from store/",
            why: "The repo holds the product photos and generates the catalogue from them; resolve with storeImage (CLAUDE.md, Product imagery).",
        },
    ],
    tokens: [
        { token: <Code>radius.lg</Code>, value: "14", role: "tile corner" },
        { token: <Code>fontFamily.mono</Code>, value: "Roboto Mono", role: "price" },
        { token: <Code>touchTarget.large</Code>, value: "64", role: "the tier a tile clears" },
    ],
    engineering: {
        import: 'import ImageList from "@mui/material/ImageList";',
        themeOverride: (
            <>
                No override in <Code>src/theme/birdie-theme.ts</Code>. Round the tiles with <Code>radius.lg</Code> in px and overflow
                hidden; a bare <Code>borderRadius: 2</Code> in sx multiplies the 10px theme shape to 20px.
            </>
        ),
        notes: [
            <>
                The stories use inline SVG swatches. Real screens use the photos in <Code>store/</Code>, served at{" "}
                <Code>/store-images</Code>.
            </>,
        ],
        snippet: `<ImageList cols={4} gap={16}>
    {items.map((item) => (
        <ImageListItem key={item.id} sx={{ borderRadius: \`\${radius.lg}px\`, overflow: "hidden" }}>
            <img src={storeImage(item.path)} alt={item.name} loading="lazy" />
            <ImageListItemBar title={item.name} subtitle={money(item.price)} />
        </ImageListItem>
    ))}
</ImageList>`,
    },
    related: [
        { name: "Card", id: "design-system-components-layout-structure-card" },
        { name: "Avatar", id: "design-system-components-media-visuals-avatar" },
        { name: "Spacing", id: "design-system-styles-spacing" },
    ],
};

export default doc;
