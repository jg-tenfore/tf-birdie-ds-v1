import type { Meta, StoryObj } from "@storybook/react-vite";

import { MobileTables } from "@/components/mobile/screens/mobile-tables";
import { PhoneTableList, PhoneTablesFlow } from "@/components/concepts/tables-dec-22/phone-table-list";
import { busyLunch, emptyRoom, everyStatus, lunch, withTables } from "@/components/concepts/tables-dec-22/tables-data";

/**
 * **7. Phone list view.** Tables on the handheld, as a list.
 *
 * Development's limit from the Dec 22 call: no floor map and no table editor on
 * a phone, a list instead. These screens are that list, on V1's phone shell,
 * with the review's status colours. Tapping a table brings up a sheet (the
 * phone's version of the tablet's side panel) before going on to the order
 * screen that exists today.
 *
 * `Jan 22` stories hold only what an open order already carries. `Where it
 * ends` stories add what needs new data or a decision from development.
 */
const meta = {
    title: "Reviews/Dec 22 – Tables for Birdie V1/7. Phone list view",
    parameters: { layout: "fullscreen", replica: true },
    globals: { viewport: { value: "mobile", isRotated: false } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** Today. The phone's Tables screen opens on the menu: there is nowhere to see or pick a table. */
export const Today: Story = { name: "Today: no table to pick", render: () => <MobileTables /> };

/** Weekday lunch. Mine first, longest open at the top; everyone else's below, quieter but still tappable. */
export const MyTables: Story = { name: "My tables", render: () => <PhoneTableList tables={lunch()} /> };

/** Tap a table: the facts an open order already carries, then Open order or Pay. */
export const TableSheetSeated: Story = { name: "Tap a table: seated", render: () => <PhoneTableList tables={lunch()} selected="6" /> };

/** A table whose order has been open more than 90 minutes: the time is red on the row and in the sheet. */
export const TableSheetLong: Story = {
    name: "Tap a table: open a long time",
    render: () => <PhoneTableList tables={lunch()} selected="12" />,
};

/** Open a table: the free ones by size, since a list of open orders cannot show the tables nobody is at. */
export const OpenATable: Story = { name: "Open a table", render: () => <PhoneTableList tables={lunch()} picking /> };

/** A free table, Jan 22: one thing to do. */
export const TableSheetFree: Story = { name: "Tap a table: free", render: () => <PhoneTableList tables={lunch()} selected="2" /> };

/** The peak of lunch: a long list, and three free tables left. */
export const BusyLunch: Story = { name: "Busy lunch", render: () => <PhoneTableList tables={busyLunch()} /> };

/** Before the first order of the day. */
export const EmptyAtOpen: Story = { name: "Empty at open", render: () => <PhoneTableList tables={emptyRoom} /> };

/** The server has nothing open while the room is busy: a cover shift, or the first minute of one. */
export const NoneOfMine: Story = {
    name: "None of mine",
    render: () => <PhoneTableList tables={withTables(lunch(), { "3": { server: "SC" }, "6": { server: "JL" }, "12": { server: "AK" } })} />,
};

/** Where it ends: every status in the list, with the ones that wait for new data. */
export const EveryStatus: Story = {
    name: "Where it ends: every status",
    render: () => <PhoneTableList tables={everyStatus()} scope="later" />,
};

/** Where it ends: the check was asked for. Move and Clear check request join Open order and Pay. */
export const TableSheetCheck: Story = {
    name: "Where it ends: check requested",
    render: () => <PhoneTableList tables={everyStatus()} scope="later" selected="12" />,
};

/** Where it ends: a free table can take a reservation or go out of service. */
export const TableSheetFreeLater: Story = {
    name: "Where it ends: free table",
    render: () => <PhoneTableList tables={everyStatus()} scope="later" selected="2" />,
};

/** Playable: list, sheet, then the order screen that exists today. The circle at the top left of that screen comes back. */
export const Flow: Story = { name: "The flow: list, sheet, order", render: () => <PhoneTablesFlow tables={lunch()} /> };
