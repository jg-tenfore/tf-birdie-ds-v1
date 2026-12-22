import type { Meta, StoryObj } from "@storybook/react-vite";

import { busyLunch, emptyRoom, everyStatus, lunch } from "@/components/concepts/tables-dec-22/tables-data";
import { TablesScreen, TodayFloor } from "@/components/concepts/tables-dec-22/tables-screen";
import { todayTeal, v1Greens } from "@/components/concepts/tables-dec-22/tables-tokens";

/**
 * **1. Tables that say something.** The live floor, on the chrome V1 ships.
 *
 * The complaint this answers is that today's tables are plain boxes: no shape,
 * no sign of how many they seat, nothing about who is there or for how long.
 * These are the steps from that to a floor a host can read, in the order they
 * can be built. Each step only adds; none needs the step after it.
 *
 * - **Today** is the shipping screen with a full lunch on it, for comparison.
 * - **Step 1** changes the drawing and nothing else: real shapes, real seats.
 * - **Step 2** puts the order's information on the table, in the new colours.
 * - **Later** adds the statuses that need data V1 does not store yet.
 *
 * Every mockup is 1280×800, in V1's replica theme, with V1's app bar and bottom
 * row of buttons. The room is `bigroom`, which Table Chart already draws.
 *
 * The pill over the app bar is a note, not part of the screen. It says whether
 * the mockup can be built from data V1 has today.
 */
const meta = {
    title: "Reviews/Dec 22 – Tables for Birdie V1/1. Tables that say something",
    parameters: { replica: true, layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The screen as it ships, with the Dec 22 lunch on it. Every open table is the
 * same 99×76 teal box: a name, a customer and a total. A two-top and an
 * eight-top look alike, a table with nobody on it is not drawn, and nothing
 * says how long anyone has been sitting.
 */
export const Today: Story = {
    render: () => <TodayFloor tables={lunch()} flag={{ need: "have", text: "the screen as it ships" }} />,
};

/**
 * **Step 1: shapes and seats.** The same information as today (table, name,
 * total), drawn on the table's real shape with a chair for every seat. Free
 * tables appear for the first time, outlined, so a host can see what is open.
 *
 * No new colour: an open table keeps today's teal. No new data: shape and seat
 * count come from Table Chart, and the name and total are what the box shows
 * now. A tap still goes straight to the table, as it does today.
 */
export const StepOne: Story = {
    name: "Step 1. Shapes and seats",
    render: () => (
        <TablesScreen
            tables={lunch()}
            detail="shapes"
            palette={todayTeal}
            strip="none"
            panel="none"
            flag={{ need: "have", text: "visual only" }}
        />
    ),
};

/**
 * **Step 2: the order's information, on the table.** Filled chairs are the
 * seats active on the order, so `3/4` is visible before it is read. Under the
 * number: the server's initials and seats taken, then minutes since the order
 * opened. Big tables have room for the total and the party's name.
 *
 * The colours are V2's: white with a green outline for free, solid green for
 * seated. A table past 60 minutes wears an amber pill, past 90 a red one, and
 * one that was seated ten minutes ago with nothing ordered says so. The legend
 * counts each.
 *
 * Seated here means **an order is open on the table**. That is the only
 * seating data there is today.
 */
export const StepTwo: Story = {
    name: "Step 2. Information on the table",
    render: () => <TablesScreen tables={lunch()} panel="none" flag={{ need: "have", text: "server and time: Matt to confirm" }} />,
};

/**
 * Step 2 at the top of the rush: three tables left, all small. The floor still
 * reads, because colour carries the first answer (where is there room) and the
 * pills carry the second (who has been here too long).
 */
export const BusyLunch: Story = {
    name: "A busy lunch",
    render: () => <TablesScreen tables={busyLunch()} panel="none" flag={{ need: "have" }} />,
};

/**
 * Step 2 at open. Every table is free and outlined, every chair is grey, and
 * the legend says so. The room is not blank the way today's is before the
 * first order: the tables are there to be seated.
 */
export const EmptyAtOpen: Story = {
    name: "An empty room at open",
    render: () => <TablesScreen tables={emptyRoom} panel="none" legendPills={false} flag={{ need: "have" }} />,
};

/**
 * **Where the path ends.** The same floor with every status on it: check
 * requested (orange), paid and still sitting, needs bussing, held for a
 * reservation, out of service. None of these ship on Jan 22. Each needs a flag
 * or a link that V1 does not store, and reservations need data Matt said
 * plainly is not there.
 */
export const EveryStatus: Story = {
    name: "Later. Every status",
    render: () => (
        <TablesScreen
            tables={everyStatus()}
            panel="none"
            legendStates={["free", "seated", "check", "paid", "bussing", "reserved", "out"]}
            legendPills={false}
            flag={{ need: "new", text: "not in the Jan 22 set" }}
        />
    ),
};

/**
 * **The same floor in V1's own greens.** Step 2 again, with the status colours
 * taken from what V1 already ships: the tee sheet's paid green for seated and
 * its outline for free. One story, so Justin and Matt can put it beside Step 2
 * and choose.
 */
export const VOneGreens: Story = {
    name: "The same floor in V1’s own greens",
    render: () => <TablesScreen tables={lunch()} palette={v1Greens} panel="none" flag={{ need: "have", text: "colour comparison" }} />,
};
