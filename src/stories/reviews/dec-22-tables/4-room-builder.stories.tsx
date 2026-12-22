import type { Meta, StoryObj } from "@storybook/react-vite";

import { BuilderTooSmall, LongPressMenu, PressRing, RoomBuilderScreen } from "@/components/concepts/tables-dec-22/room-builder";
import { type Furniture, type LiveTable, emptyRoom, furniture } from "@/components/concepts/tables-dec-22/tables-data";
import { FloorNote } from "@/components/concepts/tables-dec-22/tables-screen";

/**
 * **4. Room builder.** Table Chart, with the new shapes.
 *
 * This starts from `Prototypes/Tablet/Table Chart/Floor plan editor/Laid out`:
 * the room on a grid, the 320px panel on the right, and V1's bottom row
 * (TABLES, the room, SAVE). It adds a palette of shapes and items on the left,
 * an inspector that edits with controls a thumb can hit, and a clear line
 * between saved and unsaved.
 *
 * Tables in the builder are white with a grey outline. Status is the live
 * floor's business, not the builder's.
 */
const meta = {
    title: "Reviews/Dec 22 – Tables for Birdie V1/4. Room builder",
    parameters: { replica: true, layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const table = (num: string) => emptyRoom.find((t) => t.num === num) as LiveTable;

/**
 * The room as saved, nothing selected. The palette on the left has the five
 * table shapes and the three items that are not tables. The panel lists the
 * room. SAVE is grey because there is nothing to save.
 */
export const Saved: Story = {
    name: "The room, as saved",
    render: () => <RoomBuilderScreen flag={{ need: "have" }} />,
};

/**
 * A table selected. Handles to resize it, a handle above to turn it, and the
 * inspector on the right: number, shape, seats, rotation. Every chip, stepper
 * button and action is 48px or taller.
 */
export const TableSelected: Story = {
    name: "A table selected",
    render: () => <RoomBuilderScreen selectedId="t12" flag={{ need: "have" }} />,
};

const newDiamond: LiveTable = { ...table("19"), id: "t20", num: "20", x: 664, y: 478 };
const shorterEleven = emptyRoom.map((t) => (t.num === "11" ? { ...t, w: 172, seats: 6 } : t));

/**
 * **Adding a shape.** Tap Diamond in the palette and one lands in the room,
 * selected, with the next free number. Today a table is added from NEW TABLE in
 * the app bar, through a dialog that offers no shape.
 */
export const AddingAShape: Story = {
    name: "Adding a shape",
    render: () => (
        <RoomBuilderScreen
            tables={[...shorterEleven, newDiamond]}
            selectedId="t20"
            paletteActive="diamond"
            unsaved={1}
            flag={{ need: "have" }}
        />
    ),
};

const windowSide: Furniture = { id: "region-window", kind: "region", x: 862, y: 132, w: 364, h: 510, text: "Window side" };

/**
 * **Barrier, region and label.** The three things in a room that are not
 * tables. A barrier is a wall or a rail. A region tints an area and names it.
 * A label is a word on the floor. Here the region is selected, and the
 * inspector edits its text.
 */
export const BarrierRegionLabel: Story = {
    name: "Barrier, region and label",
    render: () => (
        <RoomBuilderScreen
            furniture={[windowSide, ...furniture.filter((f) => f.id !== "window-label")]}
            selectedItem={windowSide}
            paletteActive="region"
            unsaved={1}
            flag={{ need: "confirm", text: "regions are new to Table Chart" }}
        />
    ),
};

const moved: LiveTable = { ...table("8"), x: 492, y: 324 };
const withMoved = emptyRoom.map((t) => (t.num === "8" ? moved : t));

/**
 * **Dragging snaps to the grid.** Table 8 is being dragged. The dashed outline
 * is where it was, and the table sits on the nearest grid line, so rows line up
 * without anyone trying.
 */
export const SnapToGrid: Story = {
    name: "Dragging snaps to the grid",
    render: () => (
        <RoomBuilderScreen
            tables={withMoved}
            ghosts={[table("8")]}
            selectedId="t8"
            unsaved={1}
            overlay={() => <FloorNote>Snapped to the grid. The dashed outline is where Table 8 was.</FloorNote>}
            flag={{ need: "have" }}
        />
    ),
};

/**
 * **Unsaved changes.** An amber band says how many, and that none of them has
 * reached the live floor. SAVE is green. DISCARD puts the room back. A server
 * on the floor never sees a half-moved room.
 */
export const Unsaved: Story = {
    name: "Unsaved changes",
    render: () => (
        <RoomBuilderScreen
            tables={[...withMoved.filter((t) => t.num !== "11"), ...shorterEleven.filter((t) => t.num === "11"), newDiamond]}
            unsaved={3}
            flag={{ need: "have" }}
        />
    ),
};

/** **Just saved.** V1’s own green band, and SAVE is grey again. The live floor now draws this room. */
export const JustSaved: Story = {
    name: "Just saved",
    render: () => (
        <RoomBuilderScreen
            tables={[...withMoved.filter((t) => t.num !== "11"), ...shorterEleven.filter((t) => t.num === "11"), newDiamond]}
            justSaved
            flag={{ need: "have" }}
        />
    ),
};

/**
 * **Long press is right-click.** Hold a finger on a table, or right-click it
 * with a mouse, and the same menu opens. Everything in it is also in the
 * inspector, so nobody has to find the gesture to do the job.
 */
export const LongPress: Story = {
    name: "Long press is right-click",
    render: () => (
        <RoomBuilderScreen
            selectedId="t7"
            overlay={(scale) => (
                <>
                    <PressRing x={400} y={381} scale={scale} />
                    <LongPressMenu
                        x={440}
                        y={300}
                        scale={scale}
                        title="Table 7"
                        items={["Duplicate", "Rotate 45°", "Bring to front", "Delete"]}
                    />
                </>
            )}
            flag={{ need: "have" }}
        />
    ),
};

/**
 * **A table with an open order cannot be deleted.** Table 6 has a party on it.
 * It can be moved or reshaped, and Delete is off until the order is closed or
 * moved. This uses the one thing the builder knows about the live floor: which
 * tables have an order open.
 */
export const CannotDelete: Story = {
    name: "A table with an open order cannot be deleted",
    render: () => <RoomBuilderScreen selectedId="t6" refuseDelete flag={{ need: "have" }} />,
};

/**
 * **A screen too small for the builder.** Matt’s limit from Dec 22: the editor
 * has a minimum size and there is none on a phone. Below the minimum the
 * builder says so and offers what does work: the live floor and the table list.
 * The minimum Matt named, roughly a 14-inch tablet, is bigger than the 1280×800
 * tablet these mockups are drawn on. That is an open question on the Summary.
 */
export const TooSmall: Story = {
    name: "A screen too small for the builder",
    render: () => <BuilderTooSmall flag={{ need: "have", text: "Matt’s limit, Dec 22" }} />,
};
