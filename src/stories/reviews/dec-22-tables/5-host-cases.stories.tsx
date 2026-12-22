import type { Meta, StoryObj } from "@storybook/react-vite";

import { MergePanel, NextUpPanel, SeatPartyPanel, SectionsPanel, sectionRegions } from "@/components/concepts/tables-dec-22/case-panels";
import { PanelButton, PanelNotice, TablePanel } from "@/components/concepts/tables-dec-22/floor-panel";
import { FloorClock, RoomTabs } from "@/components/concepts/tables-dec-22/live-floor";
import {
    type LiveTable,
    busyLunch,
    detachedOrders,
    everyStatus,
    fitFor,
    freeUp,
    isOpen,
    joinTables,
    lunch,
    otherRooms,
    overflowRooms,
    roomCounts,
    withTables,
} from "@/components/concepts/tables-dec-22/tables-data";
import { TablesScreen } from "@/components/concepts/tables-dec-22/tables-screen";

/**
 * **5. Host cases.** What the person at the stand needs from the floor.
 *
 * One story per case. A host's questions are about room: where is there space
 * for this party, what is about to open up, which table is not really
 * available. Each story is the live floor answering one of them.
 *
 * The pill over the app bar says what each needs. Cases marked **Needs new
 * data** are drawn so the path is visible. They are not in the Jan 22 set.
 */
const meta = {
    title: "Reviews/Dec 22 – Tables for Birdie V1/5. Host cases",
    parameters: { replica: true, layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const byNum = (tables: LiveTable[], num: string) => tables.find((t) => t.num === num) as LiveTable;

/* A lunch with one six-top open, so a party of five has a real choice. */
const roomForFive = freeUp(lunch(), ["10"]);
const fiveFit = fitFor(roomForFive, 5);

/**
 * **A party of five walks in.** The host sets the size once. Tables that
 * cannot take five fade, the ones that can are outlined, and the panel lists
 * them smallest first, so five do not take the eight-top while a six-top is
 * free. Capacity is the seat count from Table Chart, and taken is an open
 * order. The party size is typed in and not stored.
 */
export const PartyOfFive: Story = {
    name: "A party of five: which tables fit",
    render: () => (
        <TablesScreen
            tables={roomForFive}
            fit={fiveFit}
            dim={(t) => !fiveFit[t.id]}
            legendPills={false}
            panel={({ tables }) => <SeatPartyPanel party={5} tables={tables} fit={fiveFit} />}
            flag={{ need: "have", text: "seat counts and open orders" }}
        />
    ),
};

/**
 * **Orders with no table.** A party waiting for a table, a tab that never sat
 * down. Today each is a box in the corner of a room called
 * `[Detached Tables]`. Here they wait in a tray under every room. Tap one and
 * the tables that seat the party are outlined.
 */
export const WalkInsTray: Story = {
    name: "Walk-ins with no table yet",
    render: () => (
        <TablesScreen tables={roomForFive} tray={detachedOrders} trayId="d2" stripRight={<FloorClock />} flag={{ need: "have" }} />
    ),
};

const twoFree = freeUp(lunch(), ["9", "10"]);

/**
 * **Two tables for a party of ten, step 1.** No table seats ten. The host
 * picks Table 9, chooses to add a table, and taps its neighbour. The panel does
 * the sum: twelve seats for ten.
 */
export const JoinTwoTables: Story = {
    name: "Two tables for a party of ten",
    render: () => (
        <TablesScreen
            tables={twoFree}
            selectedId="t9"
            fit={{ t10: "best" }}
            dim={(t) => isOpen(t) || !["9", "10"].includes(t.num)}
            legendPills={false}
            panel={({ tables }) => (
                <MergePanel from={{ ...byNum(tables, "9"), party: "Ostrander Group" }} add={byNum(tables, "10")} party={10} />
            )}
            flag={{ need: "confirm", text: "joining tables: Matt to confirm" }}
        />
    ),
};

const joined = joinTables(twoFree, "9", "10", {
    state: "seated",
    party: "Ostrander Group",
    guests: 10,
    server: "JL",
    seatedMin: 6,
    items: 2,
    total: 38,
});

/**
 * **Two tables, joined.** One table on the floor, twelve chairs, ten of them
 * filled, and a notch top and bottom where the two meet. One order. Nothing
 * moved in Table Chart: the room is the same, and this is only how tonight is
 * drawn.
 */
export const Joined: Story = {
    name: "Joined: one order across two tables",
    render: () => (
        <TablesScreen
            tables={joined}
            selectedId="t9"
            panelScope="full"
            flag={{ need: "confirm", text: "joining tables: Matt to confirm" }}
        />
    ),
};

const joinedEmpty = joinTables(twoFree, "9", "10");

/**
 * **Splitting them back.** The party has paid and gone. The joined table is
 * free, and the panel offers to put the two back. The dashed outlines are
 * where Tables 9 and 10 will be.
 */
export const SplitBack: Story = {
    name: "Splitting two tables back",
    render: () => (
        <TablesScreen
            tables={joinedEmpty}
            selectedId="t9"
            ghosts={[byNum(twoFree, "9"), byNum(twoFree, "10")]}
            legendPills={false}
            panel={({ selected }) =>
                selected && (
                    <TablePanel
                        table={selected}
                        actions={
                            <>
                                <PanelButton>Split into 9 and 10</PanelButton>
                                <PanelButton tone="outline">Keep them joined</PanelButton>
                            </>
                        }
                    >
                        <PanelNotice tone="info" title="Joined for the last party.">
                            Splitting puts both tables back where Table Chart has them.
                        </PanelNotice>
                    </TablePanel>
                )
            }
            flag={{ need: "confirm", text: "joining tables: Matt to confirm" }}
        />
    ),
};

const outOfService = withTables(lunch(), {
    "11": { state: "out", note: "Held for the 2:00 event" },
    "14": { state: "out", note: "Wobbly leg" },
});

/**
 * **A table out of service.** Table 11 is held for an event and Table 14 has a
 * wobbly leg. Both are grey and hatched, both say OUT, and neither is offered
 * when a party is being seated. The panel says why, and puts it back.
 */
export const OutOfService: Story = {
    name: "A table out of service",
    render: () => (
        <TablesScreen
            tables={outOfService}
            selectedId="t11"
            panelScope="full"
            legendStates={["free", "seated", "out"]}
            legendPills={false}
            flag={{ need: "confirm", text: "needs an out-of-service field" }}
        />
    ),
};

/**
 * **A table that needs bussing.** The party has left and the table is not
 * ready. It is empty, and it is not free. Grey and dashed, it says BUS, and it
 * is not offered to the next party until someone marks it clean.
 */
export const NeedsBussing: Story = {
    name: "A table that needs bussing",
    render: () => (
        <TablesScreen
            tables={everyStatus()}
            selectedId="t7"
            panelScope="full"
            legendStates={["free", "seated", "check", "paid", "bussing"]}
            legendPills={false}
            flag={{ need: "new", text: "not in the Jan 22 set" }}
        />
    ),
};

const mainRoom = () => {
    const c = roomCounts(busyLunch());
    return { name: "Main Dining", open: c.open, tables: c.tables, guests: c.guests };
};

/**
 * **How full each room is.** Rooms as tabs, each with open tables of tables.
 * Today the room is one button in the bottom row and its list is a sheet of
 * names with no numbers. A host sending a party to the lounge needs to know it
 * has room before walking them there. Rooms that do not fit go behind More.
 */
export const RoomsAtAGlance: Story = {
    name: "How full each room is",
    render: () => (
        <TablesScreen
            tables={busyLunch()}
            stripLeft={<RoomTabs rooms={[mainRoom(), ...otherRooms]} active="Main Dining" more={overflowRooms.length} />}
            stripRight={<FloorClock />}
            flag={{ need: "have", text: "open orders per room" }}
        />
    ),
};

const nearlyDone = withTables(busyLunch(), { "12": { state: "check" } });

/**
 * **Who frees up next.** A party of six is waiting and nothing free seats
 * them. The panel lists the tables most likely to turn: a check that is down,
 * then whoever has been sitting longest. It is a guess, and each row says why
 * it is where it is.
 */
export const WhoFreesUpNext: Story = {
    name: "Who frees up next",
    render: () => (
        <TablesScreen
            tables={nearlyDone}
            legendStates={["free", "seated", "check"]}
            panel={({ tables }) => <NextUpPanel tables={tables} waiting={6} />}
            flag={{ need: "confirm", text: "needs time opened and the check flag" }}
        />
    ),
};

/**
 * **Server sections.** Each server's tables are tinted, and the panel adds up
 * guests per section, so the next party goes where the load is lightest. This
 * needs sections stored against tables, which V1 does not have.
 */
export const ServerSections: Story = {
    name: "Server sections, so seating is fair",
    render: () => (
        <TablesScreen
            tables={lunch()}
            extraFurniture={sectionRegions}
            legendPills={false}
            panel={({ tables }) => <SectionsPanel tables={tables} />}
            flag={{ need: "new", text: "not in the Jan 22 set" }}
        />
    ),
};

const oneExtra = withTables(lunch(), { "3": { guests: 5 } });

/**
 * **A party bigger than its table.** Five on a four-top, because someone
 * pulled up a chair. The fifth chair is drawn, in amber, and the table says
 * 5/4. The count is the seats active on the order, so nothing new is stored.
 */
export const PartyLargerThanTable: Story = {
    name: "A party larger than the table",
    render: () => <TablesScreen tables={oneExtra} selectedId="t3" flag={{ need: "have" }} />,
};

/**
 * **A reservation due soon. Parked.** Table 4 is held for a 1:00 booking. It
 * is drawn so the end of the path is visible. Matt was plain on Dec 22 that
 * there are no active reservations in V1, so this waits.
 */
export const ReservationDueSoon: Story = {
    name: "Parked. A reservation due soon",
    render: () => (
        <TablesScreen
            tables={everyStatus()}
            selectedId="t4"
            panelScope="full"
            legendStates={["free", "seated", "check", "reserved"]}
            legendPills={false}
            flag={{ need: "new", text: "parked: there are no reservations in V1" }}
        />
    ),
};
