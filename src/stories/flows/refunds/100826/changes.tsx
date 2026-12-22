/**
 * Reviews › Oct 8: Weston's four notes on Option A, before and after. Read by `ChangeCards` on the
 * Before and after page. Every fact here is from the Oct 8 Summary; before is the Oct 6 Option A.
 */
import type { Change, ChangeArea } from "../../../reviews/change-cards";

const A = "reviews-oct-6-create-a-refund-as-a-modal-option-a-one-pane";
const R = "reviews-oct-8-the-chosen-refund-issue-refund";
const SOURCE = "Weston, Oct 7 walkthrough";

export const AREAS: ChangeArea[] = [
    { id: "notes", title: "His notes on Option A", intro: "Three notes that tidy the chosen option. Built Oct 8." },
    {
        id: "multi",
        title: "Refunding an order more than once",
        intro: "His fourth note, and the one genuinely new capability. Birdie cannot do this today. Built Oct 8.",
    },
];

export const CHANGES: Change[] = [
    {
        id: "no-amount",
        area: "notes",
        title: "No amount refunds: the ITEMS / AMOUNT tabs are gone",
        source: SOURCE,
        status: { tone: "done", label: "Built" },
        origin: (
            <>
                Weston: “Remove this amount option and the items, and bump everything up. We can’t really do amount right now — that would
                require a pretty big back-end change.”
            </>
        ),
        before: { id: `${A}--amount-instead`, caption: "Before: Option A on Oct 6, with an amount refund beside the items." },
        after: { id: `${R}--opens`, caption: "After: the basket starts at the top of the pane." },
        why: ["Amount refunds would need a big back-end change.", "Without the tabs, everything moves up the pane."],
        decisions: [{ what: "Amount refunds are out of this design entirely.", by: "Weston, Oct 7" }],
    },
    {
        id: "one-total",
        area: "notes",
        title: "One figure while composing, bottom left",
        source: SOURCE,
        status: { tone: "done", label: "Built" },
        origin: (
            <>
                Weston: “We have the total here and the refund total here and items, and they all tell the same number… I think we could
                just keep this one on the bottom left.”
            </>
        ),
        before: { id: `${A}--partial`, caption: "Before: Option A on Oct 6, composing a partial refund." },
        after: { id: `${R}--partial`, caption: "After: one figure, bottom left." },
        why: ["Three figures telling the same number while the basket changes."],
        decisions: [
            { what: "One figure while composing, bottom left.", by: "Weston, Oct 7" },
            {
                what: "The Items / Tax / Refund total breakdown survives on the confirmation, where it is read once rather than watched changing. It matters on an order carrying tax, where the three are not the same number.",
                by: "Oct 8 write-up",
            },
        ],
    },
    {
        id: "back-not-cancel",
        area: "notes",
        title: "Back, not Cancel",
        source: SOURCE,
        status: { tone: "done", label: "Built" },
        origin: <>Weston: “Change this cancel button to be a back button… you have the X here to get out of it.”</>,
        before: { id: `${A}--confirm`, caption: "Before: Option A’s confirmation on Oct 6." },
        after: { id: `${R}--confirm`, caption: "After: BACK goes to the basket; the header X is the way out." },
        why: ["The header X already gets you out, so a second way out was a duplicate."],
        decisions: [
            { what: "No Cancel while composing; the header X is the way out.", by: "Weston, Oct 7" },
            { what: "On the confirmation the left button is BACK, to the basket.", by: "Weston, Oct 7" },
        ],
    },
    {
        id: "second-refund",
        area: "multi",
        title: "A second refund on the same order",
        source: SOURCE,
        status: { tone: "now", label: "New" },
        origin: (
            <>
                Weston: “Support multiple refunds on the same order.” The design rests on one idea:{" "}
                <b>the order remembers what it gave back</b>, and every screen reads from that remainder.
            </>
        ),
        after: { id: `${R}--second-refund`, caption: "After: the second refund, showing what is left." },
        why: [
            "The operator is holding a receipt; a line that quietly vanished would read as a bug.",
            "A tender with nothing left in it should not be offered.",
        ],
        decisions: [
            { what: "A refunded line is shown, not hidden: greyed, with a Refunded chip and a dead checkbox.", by: "Oct 8 write-up" },
            { what: "A part-refunded line says 1 of 2 refunded, and its stepper is capped at what is left.", by: "Oct 8 write-up" },
            {
                what: "A tender that has given back everything it took is closed. Weston’s case: cash went back in full on the first refund, so the second can only go to the gift card ($21.62 left of $25.58).",
                by: "Weston, Oct 7",
            },
            { what: "Select all items means all of what is left, not all of what was sold.", by: "Oct 8 write-up" },
            {
                what: "Each refund writes its own reversal order. A second refund is a second reversal, never an edit of the first.",
                by: "Oct 8 write-up: the reporting model Weston wanted kept",
            },
        ],
    },
    {
        id: "order-between",
        area: "multi",
        title: "The order between refunds",
        source: SOURCE,
        status: { tone: "now", label: "New" },
        origin: (
            <>
                Weston asked: “does it look like now that these two items have been refunded?” The transaction screen gains three things and
                loses nothing.
            </>
        ),
        before: {
            id: "prototypes-flows-refunds-2-the-transaction--multi-tender-order",
            caption: "Before: Transaction Details as it ships.",
        },
        after: {
            id: `${R}--order-partly-refunded`,
            caption:
                "After: a status band (Partially refunded · $28.96 returned · $21.62 still on this order), per-line chips, per-tender state.",
        },
        why: ["That screen is what makes a second refund safe to start."],
        decisions: [
            {
                what: "An order with nothing left stops offering REFUND, on the transaction screen, before a refund is started. The modal refuses on its own terms too.",
                by: "Oct 8 write-up",
            },
        ],
    },
];
