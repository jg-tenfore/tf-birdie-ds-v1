import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

/**
 * Images: store and food photography, generated scenes, avatars and the placeholder tile, and how
 * each is framed. The reference sheet is src/stories/foundations/images.stories.tsx (export Library).
 */
const doc: DsDoc = {
    art: "ds-images",
    artNote: "Banner: frames of three proportions with crop marks, and a tiny contour picture inside one.",
    summary: (
        <>
            Birdie shows <strong>product photos, food photos and a few generated scenes</strong>, all served from <Code>/store-images</Code>
            , plus one avatar in <Code>/avatars</Code>. Products are framed <strong>contain on white</strong> so a sleeve of balls and a
            polo line up; food and scenes are framed <strong>cover</strong>. When there is no photo, a tile shows a tinted placeholder with
            its label: an obvious placeholder beats a wrong photo that reads as real data.
        </>
    ),
    status: "in-use",
    statusNote: (
        <>
            Used by the replica screens today (pro shop, quick order, checkout, events, the handheld&rsquo;s customer chip). No
            design-system proposal shows a photo yet.
        </>
    ),
    useFor: [
        <>
            Product tiles and order lines: <Code>storeImage(product.path)</Code> from <Code>store-catalog.ts</Code>.
        </>,
        <>
            Food and drink: <Code>food-photo.ts</Code>, which resolves a label to a photo or returns null.
        </>,
        <>
            Line items with no product photo (a green fee, a cart): <Code>generated/*.jpg</Code>.
        </>,
        <>
            A customer&rsquo;s face: <Code>avatarImage(file)</Code> in an MUI Avatar.
        </>,
    ],
    dontUseFor: [
        "Guessing. A fuzzy match once put a chili dog on Potato Skins; food-photo.ts now matches strictly and falls back (food-photo.ts).",
        "Third-party logos from store/images/logos. Keep brand marks off Birdie screens.",
        "Product names on a design page. The catalog's titles are scraped from real stores; label by category.",
    ],
    inBirdie: [
        {
            label: "Pro shop, as shipped",
            caption: <>Category tiles: product photos contained on white, tinted placeholders where no photo fits.</>,
            shot: "prototypes-tablet-pro-shop-register-order--items-in-order",
            storyId: "prototypes-tablet-pro-shop-register-order--items-in-order",
            tabletHash: "#/proshop",
        },
        {
            label: "Quick order, as shipped",
            caption: <>Food tiles framed cover, edge to edge, with the label under the photo.</>,
            shot: "prototypes-tablet-quick-order-counter-orders--category-products",
            storyId: "prototypes-tablet-quick-order-counter-orders--category-products",
        },
        {
            label: "Checkout, as shipped",
            caption: <>Line thumbnails: the generated tee box and cart photos for a green fee and a cart.</>,
            shot: "prototypes-tablet-checkout-payment--credit",
            storyId: "prototypes-tablet-checkout-payment--credit",
            tabletHash: "#/checkout",
        },
    ],
    tokens: [
        { token: <Code>storeImage(path)</Code>, value: "/store-images/…", role: "Products, food, generated scenes." },
        { token: <Code>avatarImage(file)</Code>, value: "/avatars/…", role: "Profile photos. Square files, clipped to a circle." },
        { token: <Code>placeholderTile(label)</Code>, value: "inline SVG", role: "A tinted tile with its label, when there is no photo." },
        { token: <Code>objectFit: contain</Code>, value: "on #fff", role: "Products: tiles, order lines, checkout rows." },
        { token: <Code>objectFit: cover</Code>, value: "edge to edge", role: "Food and scenes." },
    ],
    decisions: [
        {
            decision: "Products contain on white, not cover.",
            why: "The catalog mixes wide boxes with tall garments; cover cropped each differently and order rows stopped lining up (order-panel.tsx).",
        },
        {
            decision: "A placeholder rather than a near-miss photo.",
            why: "A plausible wrong photo reads as real data, which is worse than an obvious placeholder (food-photo.ts).",
        },
        {
            decision: "Catalogs are generated; never hand-edit them.",
            why: "store-catalog.ts and food-catalog.ts are rebuilt from the image folders by npm scripts (CLAUDE.md, Product imagery).",
        },
    ],
    dos: [
        "Resolve every image through storeImage or avatarImage.",
        "Give a product box a fixed size so rows line up.",
        "Fall back to placeholderTile when nothing matches.",
    ],
    donts: ["Hard-code /store-images paths.", "Crop a product with cover.", "Show a third-party logo."],
    a11y: [
        <>
            A photo next to its label is decorative: <Code>alt=&quot;&quot;</Code>. A photo with no label needs alt text that names the
            item.
        </>,
    ],
    engineering: {
        import: 'import { storeImage, avatarImage } from "@/utils/asset-url";',
        notes: [
            <>
                CLAUDE.md still says there is no food photography; <Code>food-catalog.ts</Code> and <Code>food-photo.ts</Code> show there
                now is. The note in CLAUDE.md is out of date.
            </>,
        ],
        snippet: `<Box component="img" src={storeImage(product.path)} alt="" sx={{ width: 64, height: 64, objectFit: "contain", bgcolor: "#fff" }} />`,
    },
    related: [
        { name: "Logos", id: "design-system-styles-logos" },
        { name: "Avatar", id: "design-system-components-media-visuals-avatar" },
        { name: "Image List", id: "design-system-components-media-visuals-image-list" },
        { name: "Card", id: "design-system-components-layout-structure-card" },
    ],
};

export default doc;
