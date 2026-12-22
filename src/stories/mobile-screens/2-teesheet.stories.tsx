import type { Meta, StoryObj } from "@storybook/react-vite";

import { MobileTeeSheet } from "@/components/mobile/screens/mobile-tee-sheet";
import { busyDay } from "@/components/screens/tee-sheet/tee-sheet-busy-day";

/**
 * **Mobile Screens — 2-teesheet.** Compare against `App Screens → 2-teesheet`.
 *
 * The hardest screen in the app to narrow. A tee sheet row is one tee time with
 * **four playing positions across**: ~290px each on a 1280px tablet, **~95px
 * each** at 402 — narrower than the price alone.
 *
 * So the grid **transposes**. The tee time becomes a full-width band and its
 * positions stack beneath it, and consecutive open positions collapse to a
 * single row so an empty sheet is not four times taller than a full one.
 *
 * **What the phone gives up:** Multi view and Back 9 exist on tablet to compare
 * courses, or the front and back nine, *at a glance*. Three columns cannot exist
 * in 402px — that is 32px per position — so both become switchers. The data
 * survives; the comparison does not, and no layout recovers it at this width.
 *
 * **The day is a busy one.** The tablet stories draw the transcribed May 12
 * evening, which was quiet — mostly open times. These draw the same course on a
 * full Tuesday afternoon (`tee-sheet-busy-day.ts`): foursomes, the Women's
 * League block, an outing, riders and walkers, paid and unpaid, a few positions
 * still open. Same names as the customer records, and the 5:58 PM and 6:54 PM
 * times are the transcribed ones, so the detail screens still match.
 */
const meta = {
    title: "Prototypes/Mobile/Tee Sheet/Sheet views",
    parameters: { layout: "fullscreen", replica: true },
    globals: { viewport: { value: "mobile", isRotated: false } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * **List view** — the transposed agenda, and the primary view.
 *
 * Each foursome reads top to bottom instead of left to right, each position
 * keeping its tone stripe, its glyphs and its price. The odd open position left
 * on a busy afternoon collapses to one row rather than taking a row each.
 */
export const ListView: Story = { name: "List view", render: () => <MobileTeeSheet view="list" day={busyDay} /> };

/**
 * **List view — tee time menu.** Squeeze, Clear, Clone, Move Player(s).
 *
 * The tablet anchors this to a gear in the row's right-hand column. Six options
 * anchored to a row at this width covers the row, so it comes up as a sheet —
 * with `Clear Time` in the app's own red, because it is the one that destroys
 * something.
 */
export const TeeTimeMenu: Story = {
    name: "List view — tee time menu",
    render: () => <MobileTeeSheet view="list" overlay="menu" day={busyDay} />,
};

/**
 * **List view — course picker.** Three courses, from the date bar.
 *
 * A dropdown on tablet, a sheet here. Same three options, same order.
 */
export const CoursePicker: Story = {
    name: "List view — course picker",
    render: () => <MobileTeeSheet view="list" overlay="course" day={busyDay} />,
};

/**
 * **Grid view** — the phone's version of "denser".
 *
 * Grid exists on tablet to trade detail for density. A phone cannot show *more*
 * detail than List already does, so the honest phone version of denser is
 * **less per row**: one row per tee time, a four-segment occupancy bar, the
 * count, and the money. A whole evening fits without scrolling.
 *
 * Shrinking the type instead would have produced a grid nobody can tap.
 */
export const GridView: Story = { name: "Grid view", render: () => <MobileTeeSheet view="grid" day={busyDay} /> };

/**
 * **Multi view — three courses.** A course switcher.
 *
 * Three columns of tee times cannot exist in 402px, and this is not a close
 * call: three columns of four positions is **32px per position**. The phone
 * shows one course at a time and names which, with the banner saying so rather
 * than leaving a reviewer to wonder where the other two went.
 */
export const MultiView: Story = { name: "Multi view — three courses", render: () => <MobileTeeSheet view="multi" day={busyDay} /> };

/**
 * **Back 9 view — front and back.** A Front / Back toggle.
 *
 * Same impossibility as Multi, one column fewer. The toggle keeps both nines
 * reachable and loses the side-by-side read, which on tablet is the entire
 * reason the view exists.
 */
export const BackNineView: Story = { name: "Back 9 view — front and back", render: () => <MobileTeeSheet view="back9" day={busyDay} /> };
