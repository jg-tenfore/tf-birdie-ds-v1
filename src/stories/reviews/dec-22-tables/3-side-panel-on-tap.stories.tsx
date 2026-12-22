import type { Meta, StoryObj } from "@storybook/react-vite";

import { FloorClock, FloorLegend, RoomTabs } from "@/components/concepts/tables-dec-22/live-floor";
import { detachedOrders, everyStatus, lunch, otherRooms, overflowRooms, roomCounts } from "@/components/concepts/tables-dec-22/tables-data";
import { FloorNote, TablesScreen } from "@/components/concepts/tables-dec-22/tables-screen";

/**
 * **3. Side panel on tap.** The step before the order screen.
 *
 * Today a tap on a table goes straight to its order. The proposal puts one step
 * in between: tap a table and a panel opens on the right with who is there, who
 * has them, since when and how much. **Open order** then goes to the order
 * screen V1 already has, unchanged.
 *
 * The panel is the 320px one Table Chart already has. On Dec 22 Matt said the
 * right panel is probably better than a floating overlay, and Weston agreed it
 * is better on a tablet. Its layout follows V2's right panel: the table's name
 * with its status as a pill, the room and seat count, a close button, rows of
 * label and value, then the buttons.
 *
 * - **Jan 22** stories draw only what an open order already carries.
 * - **Where it ends** stories add Move, the check request, bookings and out of
 *   service. Each needs something V1 does not have yet.
 * - **Tap goes straight to the table** is today's behaviour on the new floor,
 *   the scope Weston described, so the two can be compared.
 */
const meta = {
    title: "Reviews/Dec 22 – Tables for Birdie V1/3. Side panel on tap",
    parameters: { replica: true, layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const rooms = () => {
    const c = roomCounts(lunch());
    return [{ name: "Main Dining", open: c.open, tables: c.tables, guests: c.guests }, ...otherRooms.slice(0, 2)];
};

/**
 * **The flow, working.** Tap any table: the panel opens and the floor stays
 * where it is. Tap **Open order** (or the table again) and the screen swaps to
 * the seat-by-seat order view V1 has today, built from the existing components
 * with nothing changed. **Done** comes back to the floor.
 */
export const TapLookThenOpen: Story = {
    name: "Tap, look, then open the order",
    render: () => (
        <TablesScreen
            tables={lunch()}
            flag={{ need: "have", text: "try it: tap a table, then OPEN ORDER" }}
            floorOverlay={() => <FloorNote>Tap a table. The panel opens. OPEN ORDER goes to the order screen V1 has today.</FloorNote>}
        />
    ),
};

/**
 * Nothing selected. The panel is not empty: it says how full the room is and
 * names the tables that need someone. It is the same question a host or a
 * manager walks up to the screen with.
 */
export const NothingSelected: Story = {
    name: "Nothing selected. Right now",
    render: () => <TablesScreen tables={lunch()} flag={{ need: "have", text: "times: Matt to confirm" }} />,
};

/**
 * **Jan 22: a seated table.** Server, guests of seats, time seated, items and
 * total are all on the open order. Two buttons: **Open order** first and dark,
 * then **Pay** in green. The selected table is outlined on the floor.
 */
export const Seated: Story = {
    name: "Jan 22. A seated table",
    render: () => <TablesScreen tables={lunch()} selectedId="t3" flag={{ need: "have", text: "server and time: Matt to confirm" }} />,
};

/**
 * **Jan 22: a free table.** There is no seating data, so there is one thing to
 * do: open an order, which is what seats the table. The panel says how many it
 * seats.
 */
export const Free: Story = {
    name: "Jan 22. A free table",
    render: () => <TablesScreen tables={lunch()} selectedId="t2" flag={{ need: "have" }} />,
};

/**
 * **Where it ends: a seated table.** The same panel with **Move** beside Pay,
 * and room tabs with counts above the floor. This table has been seated 71
 * minutes, so its time is in an amber pill here as it is on the floor.
 */
export const SeatedFull: Story = {
    name: "Where it ends. A seated table",
    render: () => (
        <TablesScreen
            tables={lunch()}
            selectedId="t6"
            panelScope="full"
            stripLeft={<RoomTabs rooms={rooms()} active="Main Dining" more={overflowRooms.length + 2} />}
            stripRight={<FloorLegend tables={lunch()} states={["free", "seated"]} />}
            flag={{ need: "confirm", text: "Move is later" }}
        />
    ),
};

/**
 * **Where it ends: the check is down.** The table is orange on the floor and
 * the panel says why. Open order is still first. Pay is beside Move, and
 * **Clear check request** undoes the flag. This needs a check-requested flag on
 * the order.
 */
export const CheckRequested: Story = {
    name: "Where it ends. Check requested",
    render: () => (
        <TablesScreen
            tables={everyStatus()}
            selectedId="t12"
            panelScope="full"
            legendStates={["free", "seated", "check"]}
            legendPills={false}
            flag={{ need: "confirm", text: "needs a check-requested flag" }}
        />
    ),
};

/**
 * **Where it ends: a free table.** Open an order, or seat a booking here: a
 * server to give it to, the bookings due soon, and **Take out of service**
 * under them. None of the lower half can be built yet. V1 has no bookings.
 */
export const FreeFull: Story = {
    name: "Where it ends. A free table",
    render: () => (
        <TablesScreen
            tables={lunch()}
            selectedId="t2"
            panelScope="full"
            flag={{ need: "new", text: "bookings and out of service: not in the Jan 22 set" }}
        />
    ),
};

/**
 * **An order with no table.** Today these are the boxes that pile into the
 * corner of `[Detached Tables]`. Here they sit in a tray under the floor. Tap
 * one and the panel shows it, and the free tables that seat the party are
 * outlined.
 */
export const DetachedOrder: Story = {
    name: "An order with no table",
    render: () => <TablesScreen tables={lunch()} tray={detachedOrders} trayId="d1" stripRight={<FloorClock />} flag={{ need: "have" }} />,
};

/**
 * **The alternative: no panel.** The scope Weston described on Dec 22: the new
 * floor, and a tap goes straight to the table's order as it does today. Cheaper
 * by one panel, and the floor is 320px wider. What is lost is the look before
 * the leap, and a place for Pay.
 */
export const StraightToTheTable: Story = {
    name: "Alternative. Tap goes straight to the table",
    render: () => (
        <TablesScreen
            tables={lunch()}
            panel="none"
            flag={{ need: "have", text: "try it: tap a table" }}
            floorOverlay={() => <FloorNote>No panel. A tap opens the order, as it does today.</FloorNote>}
        />
    ),
};
