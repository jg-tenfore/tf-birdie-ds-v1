import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { placeholderTile } from "@/components/screens/pro-shop/category-tile";
import { foodItems } from "@/data/food-catalog";
import { accessoriesAndTraining, bags, golfBalls, golfShoes, headwear, mens, tees, womens } from "@/data/store-catalog";
import { radius } from "@/theme/tokens";
import { avatarImage, storeImage } from "@/utils/asset-url";
import { DocSection, Grid, Sheet, Token } from "../shared/doc-shell";

/**
 * Design System › Styles › Images.
 *
 * The pictures the screens show: store product photos, food photos, a few generated scene photos,
 * the one avatar, and the tinted placeholder a tile falls back to. Added Dec 22 to match
 * tf-birdie-ds-v2. Products are labelled by category only, never by their scraped product names.
 * The write-up is `src/stories/design-system/ds-docs/content/design-system-styles-images.tsx`.
 */
const meta = {
    title: "Design System/Styles/Images",
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const PRODUCTS = [
    { label: "Men's apparel", path: mens[0]?.path },
    { label: "Women's apparel", path: womens[0]?.path },
    { label: "Shoes", path: golfShoes[0]?.path },
    { label: "Golf balls", path: golfBalls[3]?.path },
    { label: "Accessories", path: accessoriesAndTraining[2]?.path },
    { label: "Bags", path: bags[0]?.path },
    { label: "Headwear", path: headwear[1]?.path },
    { label: "Tees", path: tees[0]?.path },
].filter((p): p is { label: string; path: string } => Boolean(p.path));

/** Picked by name: the snack, beer, wine and bottled drink rows carry real brand names or packaging, so they stay off this page. */
const FOOD = ["Chili Dog", "Chicken Tenders", "Crispy Chicken Sandwich", "Clubhouse Cheeseburger", "Basket of Fries"]
    .map((name) => foodItems.find((f) => f.name === name))
    .filter((f): f is (typeof foodItems)[number] => Boolean(f));

const GENERATED = [
    { label: "Green fee", file: "generated/teebox.jpg" },
    { label: "Cart", file: "generated/cart.jpg" },
    { label: "Lager", file: "generated/lager.jpg" },
    { label: "IPA", file: "generated/ipa.jpg" },
    { label: "Pilsner", file: "generated/pilsner.jpg" },
];

const Caption = ({ title, note }: { title: string; note?: string }) => (
    <Stack spacing={0.25} sx={{ pt: 1 }}>
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {title}
        </Typography>
        {note && (
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
                {note}
            </Typography>
        )}
    </Stack>
);

/** A product photo the way the screens frame it: contained on white, inside a fixed box. */
const ProductFrame = ({ src }: { src: string }) => (
    <Box
        sx={{
            height: 150,
            bgcolor: "#fff",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: `${radius.md}px`,
            overflow: "hidden",
        }}
    >
        <Box
            component="img"
            src={src}
            alt=""
            loading="lazy"
            sx={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
        />
    </Box>
);

/** A food or scene photo the way the screens frame it: covering the box, cropped. */
const CoverFrame = ({ src }: { src: string }) => (
    <Box sx={{ height: 130, borderRadius: `${radius.md}px`, overflow: "hidden", bgcolor: "action.hover" }}>
        <Box component="img" src={src} alt="" loading="lazy" sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
    </Box>
);

const RULES = [
    {
        fit: "contain on white",
        where: "Products: category tiles, order lines, checkout rows",
        why: "The catalog mixes wide boxes (a sleeve of balls) with tall garments (a polo). Cover cropped each one differently and rows stopped lining up; contain letterboxes them into the same box.",
    },
    {
        fit: "cover",
        where: "Food and scene photos: quick order tiles, menu rows",
        why: "These are photographed edge to edge, so filling the box reads better than a letterbox.",
    },
    {
        fit: "circle, cover",
        where: "Avatars: the customer chip on the handheld",
        why: "Square source files, clipped to a circle by MUI Avatar.",
    },
    {
        fit: "tinted placeholder",
        where: "Any tile with no photo",
        why: "A plain tint with the label in white. An obvious placeholder is better than a wrong photo that reads as real data.",
    },
];

export const Library: Story = {
    render: () => (
        <Sheet>
            <DocSection
                title="Store products"
                note="Served from /store-images and resolved with storeImage(product.path) from src/data/store-catalog.ts (generated, don't edit by hand). Labelled here by category only."
            >
                <Grid min={170}>
                    {PRODUCTS.map((p) => (
                        <Box key={p.label}>
                            <ProductFrame src={storeImage(p.path)} />
                            <Caption title={p.label} />
                        </Box>
                    ))}
                </Grid>
            </DocSection>

            <DocSection
                title="Food and drink"
                note="From src/data/food-catalog.ts (generated). Names and prices are invented; the restaurant screens resolve a label to a photo with food-photo.ts and fall back to a placeholder when nothing matches."
            >
                <Grid min={170}>
                    {FOOD.map((f) => (
                        <Box key={f.id}>
                            <CoverFrame src={storeImage(f.path)} />
                            <Caption title={f.name} note={f.category} />
                        </Box>
                    ))}
                </Grid>
            </DocSection>

            <DocSection
                title="Generated scenes"
                note="store/images/generated: made for line items that have no product photo, such as a green fee, a cart, or beer on tap. Used by the checkout fixtures and food-photo.ts."
            >
                <Grid min={170}>
                    {GENERATED.map((g) => (
                        <Box key={g.file}>
                            <CoverFrame src={storeImage(g.file)} />
                            <Caption title={g.label} note={g.file} />
                        </Box>
                    ))}
                </Grid>
            </DocSection>

            <DocSection
                title="Avatars"
                note="Served from /avatars and resolved with avatarImage(file). One file today, used on the handheld's attached-customer chip."
            >
                <Stack direction="row" spacing={3} sx={{ alignItems: "center" }}>
                    <Avatar src={avatarImage("weston-farnsworth.jpg")} alt="" sx={{ width: 64, height: 64 }} />
                    <Avatar src={avatarImage("weston-farnsworth.jpg")} alt="" sx={{ width: 48, height: 48 }} />
                    <Avatar sx={{ width: 48, height: 48 }}>JM</Avatar>
                    <Typography variant="body2" sx={{ color: "text.secondary", maxWidth: 420 }}>
                        64 and 48. With no photo, the avatar shows initials on the theme&apos;s neutral fill.
                    </Typography>
                </Stack>
            </DocSection>

            <DocSection
                title="Placeholder tiles"
                note="placeholderTile(label) in category-tile.tsx: an inline SVG, so there is nothing to load and nothing to break."
            >
                <Grid min={170}>
                    {["Gift Cards", "Rentals", "Lessons", "Range"].map((label) => (
                        <Box key={label}>
                            <Box sx={{ height: 130, borderRadius: `${radius.md}px`, overflow: "hidden" }}>
                                <Box
                                    component="img"
                                    src={placeholderTile(label)}
                                    alt=""
                                    sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                                />
                            </Box>
                            <Caption title={label} />
                        </Box>
                    ))}
                </Grid>
            </DocSection>

            <DocSection title="How to frame a picture" note="Pick the fit by what the picture is, not by the tile.">
                <Stack sx={{ border: "1px solid", borderColor: "divider", borderRadius: `${radius.lg}px`, overflow: "hidden" }}>
                    {RULES.map((r, i) => (
                        <Stack
                            key={r.fit}
                            direction="row"
                            spacing={3}
                            sx={{
                                p: 2,
                                bgcolor: i % 2 ? "background.default" : "background.paper",
                                borderTop: i ? "1px solid" : "none",
                                borderColor: "divider",
                            }}
                        >
                            <Box sx={{ width: 170, flexShrink: 0 }}>
                                <Token>{r.fit}</Token>
                            </Box>
                            <Typography variant="body2" sx={{ width: 300, flexShrink: 0, fontWeight: 600 }}>
                                {r.where}
                            </Typography>
                            <Typography variant="body2" sx={{ flex: 1, color: "text.secondary" }}>
                                {r.why}
                            </Typography>
                        </Stack>
                    ))}
                </Stack>
            </DocSection>
        </Sheet>
    ),
};
