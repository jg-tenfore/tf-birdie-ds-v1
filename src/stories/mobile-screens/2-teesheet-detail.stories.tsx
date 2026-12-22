import type { Meta, StoryObj } from "@storybook/react-vite";

import { MobileTeeTimeDetail } from "@/components/mobile/screens/mobile-tee-time";

/**
 * **Tee time detail on the phone.** One tee time opened from the sheet: its players as full-width
 * rows, each with its fee, its notes and its actions. Same bookings as the tablet's
 * `Tee Sheet › Tee time detail`, so the two can be read side by side.
 */
const meta = {
    title: "Prototypes/Mobile/Tee Sheet/Tee time detail",
    parameters: { layout: "fullscreen", replica: true },
    globals: { viewport: { value: "mobile", isRotated: false } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * **Tee time detail — foursome.**
 *
 * Four players, mixed paid and unpaid, one carrying a raincheck bolt. Tap any
 * row for its actions.
 *
 * The meta line — holes, both fee names, the reservation id, the points — wraps
 * to two lines rather than truncating. The fee names are how a starter checks
 * the right rate was applied, so the horizontal alignment is what gives, not
 * the content.
 */
export const Foursome: Story = { render: () => <MobileTeeTimeDetail variant="foursome" /> };

/**
 * **Tee time detail — the action sheet.**
 *
 * Seven actions in a row need ~700px. They move into a per-player sheet, and
 * the set is **not trimmed** — which actions a reservation offers is meaningful,
 * since a paid round offers Clone and Print where an unpaid one offers Cancel
 * and No Show.
 */
export const PlayerActions: Story = {
    name: "Player actions",
    render: () => <MobileTeeTimeDetail variant="foursome" sheetOpen />,
};

/** **Tee time detail — paid pair.** Both rows carry Customer and Group notes. */
export const PaidPair: Story = { name: "Paid pair", render: () => <MobileTeeTimeDetail variant="paid-pair" /> };

/**
 * **Tee time detail — open time.** Nobody booked.
 *
 * The screen keeps its full chrome, as the tablet does, so a starter can book
 * into it rather than backing out to find another way in.
 */
export const OpenTime: Story = { name: "Open time", render: () => <MobileTeeTimeDetail variant="open-time" /> };
