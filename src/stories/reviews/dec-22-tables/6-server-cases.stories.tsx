import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChecksList, HandoffPanel, MovePanel, MyTablesPanel } from "@/components/concepts/tables-dec-22/case-panels";
import { PanelNotice, TablePanel } from "@/components/concepts/tables-dec-22/floor-panel";
import { FloorClock, SegmentedToggle } from "@/components/concepts/tables-dec-22/live-floor";
import { type LiveTable, ME, everyStatus, isOpen, lunch, withTables } from "@/components/concepts/tables-dec-22/tables-data";
import { TablesScreen } from "@/components/concepts/tables-dec-22/tables-screen";

/**
 * **6. Server cases.** What the person carrying the plates needs from the floor.
 *
 * One story per case. A server's questions are about their own tables: which
 * are mine, who have I left too long, who is ready to pay. Each story is the
 * live floor answering one of them, with the same panel as everywhere else.
 *
 * The handheld is its own component: see **7. Phone list view**. Matt's limit
 * is that a phone gets the list, not the plan.
 */
const meta = {
    title: "Reviews/Dec 22 – Tables for Birdie V1/6. Server cases",
    parameters: { replica: true, layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const byNum = (tables: LiveTable[], num: string) => tables.find((t) => t.num === num) as LiveTable;

const Mine = () => (
    <>
        <SegmentedToggle options={["My tables", "All tables"]} value="My tables" />
        <FloorClock />
    </>
);

/**
 * **My tables.** Mateo is signed in. His tables stay lit and everyone else's
 * fade, without leaving the floor. The panel lists his, longest seated first.
 * ALL TABLES brings the room back. It needs the server on the order.
 */
export const MyTables: Story = {
    name: "My tables, and everyone else’s",
    render: () => (
        <TablesScreen
            tables={lunch()}
            dim={(t) => t.server !== ME}
            stripRight={<Mine />}
            legendPills={false}
            panel={({ tables, select }) => <MyTablesPanel tables={tables} me={ME} onSelect={select} />}
            flag={{ need: "confirm", text: "needs the server on the order" }}
        />
    ),
};

/**
 * **Seated, and nothing ordered.** Table 19 sat down twelve minutes ago and
 * the order is empty. The table wears an amber pill, the panel says who their
 * server is, and Right now lists it for whoever is looking. Ten minutes is a
 * placeholder.
 */
export const NothingOrdered: Story = {
    name: "Seated ten minutes, nothing ordered",
    render: () => <TablesScreen tables={lunch()} selectedId="t19" flag={{ need: "confirm", text: "needs when the order opened" }} />,
};

/**
 * **A long table.** Past 60 minutes the time goes amber, past 90 red. Table 12
 * is at 1 hr 34. Nothing is wrong with a long lunch. The colour is so a server
 * notices, which is what Weston asked a timer for on Dec 22. Both thresholds
 * are placeholders.
 */
export const LongTable: Story = {
    name: "A long table: 60 and 90 minutes",
    render: () => <TablesScreen tables={lunch()} selectedId="t12" flag={{ need: "confirm", text: "needs when the order opened" }} />,
};

/**
 * **The check is down.** Table 12 has asked for the check. It turns orange and
 * says CHECK, so the server sees it from across the room, and the host knows
 * it will turn soon.
 */
export const CheckRequested: Story = {
    name: "Check requested",
    render: () => (
        <TablesScreen
            tables={everyStatus()}
            selectedId="t12"
            panelScope="full"
            legendStates={["free", "seated", "check", "paid"]}
            legendPills={false}
            flag={{ need: "confirm", text: "needs a check-requested flag" }}
        />
    ),
};

/**
 * **Paid, and still sitting.** Table 8 has paid and is finishing coffee. Today
 * a paid order is a closed order, so the table would look free while people
 * are at it. Here it is pale green and says PAID until someone marks it clear.
 */
export const PaidStillSitting: Story = {
    name: "Paid, but still sitting",
    render: () => (
        <TablesScreen
            tables={everyStatus()}
            selectedId="t8"
            panelScope="full"
            legendStates={["free", "seated", "check", "paid"]}
            legendPills={false}
            flag={{ need: "new", text: "not in the Jan 22 set" }}
        />
    ),
};

/**
 * **Moving a party.** The Vance party wants the table by the bar. Move is
 * chosen from their panel. Free tables stay lit, occupied ones fade because
 * they cannot be picked, and the dashed outline is where the party was. The
 * whole order goes with them.
 */
export const MoveAParty: Story = {
    name: "Moving a party to another table",
    render: () => (
        <TablesScreen
            tables={lunch()}
            selectedId="t1"
            fit={{ t2: "best" }}
            dim={(t) => isOpen(t) && t.num !== "1"}
            legendPills={false}
            panel={({ tables }) => <MovePanel from={byNum(tables, "1")} to={byNum(tables, "2")} />}
            flag={{ need: "confirm", text: "Move is later" }}
        />
    ),
};

/**
 * **Handing off at shift change.** Sienna is leaving. Her open tables are
 * ticked, the person taking over is chosen, and one tap moves them all.
 * Everyone else's tables fade so hers can be seen.
 */
export const HandOff: Story = {
    name: "Handing tables to another server",
    render: () => (
        <TablesScreen
            tables={lunch()}
            dim={(t) => t.server !== "SC"}
            legendPills={false}
            panel={({ tables }) => <HandoffPanel from="SC" to="MR" tables={tables} />}
            flag={{ need: "confirm", text: "needs the server on the order" }}
        />
    ),
};

const oneLeft = withTables(lunch(), { "1": { guests: 2, closedSeats: 1 } });

/**
 * **One guest leaves early.** Three sat at Table 1 and one has paid and gone.
 * Their chair is a dashed outline: not taken, and not free either, because the
 * table is still in use. The count drops to 2/4. This is the seat being closed
 * on the order.
 */
export const GuestLeavesEarly: Story = {
    name: "One guest leaves early",
    render: () => (
        <TablesScreen
            tables={oneLeft}
            panel={({ selected, open, select, tables }) => {
                const t = selected ?? byNum(tables, "1");
                return (
                    <TablePanel table={t} onOpen={() => open(t.id)} onClose={() => select(undefined)}>
                        <PanelNotice tone="info" title="Seat 3 is closed.">
                            Paid and left at 12:31 PM. Its items stay on the order.
                        </PanelNotice>
                    </TablePanel>
                );
            }}
            selectedId="t1"
            flag={{ need: "have", text: "seats active on the order" }}
        />
    ),
};

/**
 * **Separate checks.** Six at Table 9, paying three ways. The table still
 * shows one total. The panel lists the checks, which seats are on each and
 * which are paid, so nobody opens the order to find out.
 */
export const SeparateChecks: Story = {
    name: "Separate checks on one table",
    render: () => (
        <TablesScreen
            tables={lunch()}
            selectedId="t9"
            panel={({ selected, open, select, tables }) => {
                const t = selected ?? byNum(tables, "9");
                return (
                    <TablePanel table={t} onOpen={() => open(t.id)} onClose={() => select(undefined)}>
                        <ChecksList
                            checks={[
                                { label: "Check 1", seats: "Seats 1, 2", total: 131.5, paid: true },
                                { label: "Check 2", seats: "Seats 3, 4", total: 148.25 },
                                { label: "Check 3", seats: "Seats 5, 6", total: 133 },
                            ]}
                        />
                    </TablePanel>
                );
            }}
            flag={{ need: "confirm", text: "checks per order: Matt to confirm" }}
        />
    ),
};

/**
 * **An order with no seat on it.** Two items at Table 10 were rung in without
 * a seat. They are on the order and on nobody's plate. The panel says so
 * before the kitchen has to ask.
 */
export const NoSeatAssigned: Story = {
    name: "Items with no seat assigned",
    render: () => (
        <TablesScreen
            tables={lunch()}
            selectedId="t10"
            panel={({ selected, open, select, tables }) => {
                const t = selected ?? byNum(tables, "10");
                return (
                    <TablePanel table={t} onOpen={() => open(t.id)} onClose={() => select(undefined)}>
                        <PanelNotice title="2 of 6 items are not on a seat.">Open the order to put them on one.</PanelNotice>
                    </TablePanel>
                );
            }}
            flag={{ need: "have", text: "items and seats are on the order" }}
        />
    ),
};

/**
 * **Bar stools.** Each stool is one seat and one order. A stool has no chairs
 * drawn, because the stool is the seat, and it stays over 48px so it can be
 * hit. Bar 8 has been there 1 hr 6.
 */
export const BarStools: Story = {
    name: "Bar stools as single seats",
    render: () => <TablesScreen tables={lunch()} selectedId="b8" flag={{ need: "have" }} />,
};
