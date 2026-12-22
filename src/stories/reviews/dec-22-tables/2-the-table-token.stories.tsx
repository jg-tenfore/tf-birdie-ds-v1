import type { Meta, StoryObj } from "@storybook/react-vite";

import { ColourSheet, MinimumSizeSheet, ShapesSheet, StatesSheet, TouchSheet } from "@/components/concepts/tables-dec-22/token-sheet";

/**
 * **2. The table token.** One table, as a spec.
 *
 * Everything on the floor is this one drawing: a body in one of five shapes, a
 * chair for every seat, a number, and up to two short lines. These sheets are
 * what a developer builds from and what a reviewer says yes or no to.
 *
 * - **Every state** on the same four-top, each tagged with the data it needs.
 * - **Shapes and sizes**: the five shapes, from a bar stool to an eight-top.
 * - **Minimum size**: what a table drops as the room gets bigger.
 * - **Touch**: the target a finger hits, and what each gesture does.
 * - **Colours and contrast**: V2's palette, what was changed, and V1's greens.
 *
 * The tags mean: **Have today** can be drawn from what V1 stores, per Matt on
 * Dec 22. **Matt to confirm** looks like it is already on the order, and nobody
 * confirmed it on the call. **Needs new data** is not in the Jan 22 set.
 */
const meta = {
    title: "Reviews/Dec 22 – Tables for Birdie V1/2. The table token",
    parameters: { replica: true, layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Thirteen drawings of the same four-top. The first two are the Jan 22 set on
 * their own: free and seated. The time pills, the joined table, the check and
 * out of service are probably one field each and wait on Matt. Paid, bussing
 * and reserved need something V1 does not store.
 */
export const EveryState: Story = { name: "Every state", render: () => <StatesSheet /> };

/**
 * The five shapes the builder offers (round, square, long, oval, diamond) at
 * the sizes a room uses. Each is shown free and seated. Nothing is illustrated:
 * a table is a shape, a width, a height and a seat count, and the chairs are
 * placed by a rule V1 already has.
 */
export const ShapesAndSizes: Story = { name: "Shapes and sizes", render: () => <ShapesSheet /> };

/**
 * The drawing scales to fit the room. The text does not scale: it stays the
 * same size and a line is dropped when it stops fitting. The floor stops
 * shrinking when a bar stool would go under 48px, and scrolls instead.
 */
export const MinimumSize: Story = { name: "Minimum size", render: () => <MinimumSizeSheet /> };

/**
 * The whole token is the tap target, chairs included, so even a bar stool is
 * over 48px with the panel open. The table on the right is what each gesture
 * does on the live floor and in the builder. Nothing needs hover, and a long
 * press opens the same menu a right-click does.
 */
export const TouchTargets: Story = { name: "Touch targets", render: () => <TouchSheet /> };

/**
 * Three palettes, with the contrast of the text on each fill worked out by the
 * page. V2's seated green and check orange both fail AA with white text at this
 * size, so the mockups use the next step darker. The third column is the same
 * set in colours V1 already ships.
 */
export const ColoursAndContrast: Story = { name: "Colours and contrast", render: () => <ColourSheet /> };
