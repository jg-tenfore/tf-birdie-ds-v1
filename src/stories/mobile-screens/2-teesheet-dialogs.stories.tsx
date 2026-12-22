import type { Meta, StoryObj } from "@storybook/react-vite";

import { busyNotes, busyReservationHistory } from "@/components/screens/tee-sheet/tee-sheet-busy-day";
import { MobileNotes, MobileReservationHistory } from "@/components/mobile/screens/mobile-tee-time";

/**
 * **Tee sheet dialogs on the phone.** The tablet opens reservation history and the three kinds of
 * note as dialogs over the sheet. A dialog that size has no room at 402px, so each becomes a full
 * screen with its own back arrow.
 */
const meta = {
    title: "Prototypes/Mobile/Tee Sheet/Dialogs",
    parameters: { layout: "fullscreen", replica: true },
    globals: { viewport: { value: "mobile", isRotated: false } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * **Dialog — reservation history.** A centred card on tablet; a screen here.
 *
 * Shown with the reservation's full trail — booked online, a player added, the
 * rate changed, the cart assigned — rather than the single line the tablet
 * capture happened to hold.
 */
export const ReservationHistory: Story = {
    name: "Reservation history",
    render: () => <MobileReservationHistory history={busyReservationHistory} />,
};

/**
 * **Dialog — customer notes.**
 *
 * A dialog whose whole purpose is a text area cannot afford to be a card inside
 * 402px, so it takes the screen and the text area gets the full width.
 */
export const CustomerNotes: Story = {
    name: "Customer notes",
    render: () => <MobileNotes title="Customer Notes" text={busyNotes["Customer Notes"]} />,
};

/** **Dialog — group notes.** */
export const GroupNotes: Story = {
    name: "Group notes",
    render: () => <MobileNotes title="Group Notes" text={busyNotes["Group Notes"]} />,
};

/** **Dialog — tee time notes.** */
export const TeeTimeNotes: Story = {
    name: "Tee time notes",
    render: () => <MobileNotes title="Tee Time Notes" text={busyNotes["Tee Time Notes"]} />,
};
