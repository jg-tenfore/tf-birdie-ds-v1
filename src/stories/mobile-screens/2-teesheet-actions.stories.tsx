import type { Meta, StoryObj } from "@storybook/react-vite";

import { MobileCartSignOut, MobileCreateRaincheck, MobileEditReservation } from "@/components/mobile/screens/mobile-tee-time";

/**
 * **Reservation actions on the phone.** What staff do to a booking once it is open: change its
 * fees, sign carts out, and issue a raincheck.
 */
const meta = {
    title: "Prototypes/Mobile/Tee Sheet/Reservation actions",
    parameters: { layout: "fullscreen", replica: true },
    globals: { viewport: { value: "mobile", isRotated: false } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * **Edit reservation — fees.**
 *
 * Two fee groups side by side on tablet is 2 × 200px here, so they stack — and
 * because they stack, each group's subtotal now sits directly under the options
 * that produce it, which is arguably clearer than the original.
 *
 * `SAVE FEES TO ALL` stays separate from `SAVE`: it applies the selection to
 * every player on the tee time, which is a different act.
 */
export const EditReservationFees: Story = { name: "Edit reservation — fees", render: () => <MobileEditReservation /> };

/**
 * **Cart sign out.**
 *
 * The one screen the phone arguably does *better*. The waiver is 60 words that
 * the tablet sets beside a signature box; here it gets the full width above one.
 *
 * The commit stays disabled until both the cart number and the tick are in, and
 * says which is missing rather than just greying out.
 */
export const CartSignOut: Story = { name: "Cart sign out", render: () => <MobileCartSignOut /> };

/** The same screen once both are in. */
export const CartSignOutComplete: Story = { name: "Cart sign out — ready", render: () => <MobileCartSignOut complete /> };

/**
 * **Create raincheck.**
 *
 * The tablet puts **eighteen hole radios in two ragged rows**. Eighteen ~32px
 * targets do not survive 402px, and this number sets a refund amount.
 *
 * So the holes become a stepper — the same control the raincheck work settled
 * on for the same value in
 * [Aug 31 → 5](?path=/story/reviews-aug-31-rainchecks-the-chosen-solution-5-issue-the-group--the-screen)
 * — with the credit and the percentage directly above it, so the money is
 * always visible beside the number producing it.
 *
 * Move the stepper and watch $72.22 change.
 */
export const CreateRaincheck: Story = { name: "Create raincheck", render: () => <MobileCreateRaincheck /> };
