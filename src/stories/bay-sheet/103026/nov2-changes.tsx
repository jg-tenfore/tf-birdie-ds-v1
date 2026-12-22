/**
 * Reviews › Nov 2 – Bay sheet for Cody: every change from the Nov 2 review and the Nov 3 check-in,
 * before and after. Read by `ChangeCards` on the Before and after page. Every fact here is from the
 * Nov 2 Summary and the Nov 3 follow-up.
 *
 * The Oct 30 stories render today's components, so they cannot show what a screen looked like
 * before. A "before" is a picture only where a story was kept for that purpose (Option B, the 420
 * and 480 panels); everywhere else it is a sentence.
 */
import type { Change, ChangeArea } from "../../reviews/change-cards";

const OCT30 = "reviews-oct-30-bay-sheet-screens";
const NOV2 = "reviews-nov-2-bay-sheet-for-cody-screens";
const NO_SHOT = "No screen kept";

export const AREAS: ChangeArea[] = [
    { id: "nov2", title: "From the Nov 2 review", intro: "Weston and Cody, on the Oct 30 bay sheet. The five things, plus the layout." },
    { id: "nov3", title: "From the Nov 3 check-in", intro: "Weston, a day later. Two of these replace things Nov 2 asked for." },
];

export const CHANGES: Change[] = [
    {
        id: "calendar-grid",
        area: "nov2",
        title: "The calendar grid, with a coloured edge instead of a coloured tile",
        source: "Nov 2 review",
        status: { tone: "done", label: "Chosen" },
        origin: <>Oct 30 drew the day two ways. The Nov 2 review with Weston and Cody picked Option A, the calendar grid.</>,
        before: { id: `${OCT30}--sheet-rows`, caption: "Option B: the day in the tee sheet’s language, one card per half hour." },
        after: { id: `${OCT30}--sheet`, caption: "Option A, now simply 1 — The day. Minutes are pixels; a chip’s height is its duration." },
        why: [
            "Cody wanted to get away from the paradigm Option B has.",
            "Less visual noise: a flag for the colour instead of the whole tile being the colour.",
            "You read down a column, and the length of a booking is visible.",
        ],
        decisions: [
            { what: "Option A, picked unanimously.", by: "Weston and Cody, Nov 2 review" },
            {
                what: "Option B is kept as the record of what was weighed, marked not chosen. Nothing from Nov 2 was applied to it.",
                by: "Nov 2 write-up",
            },
            {
                what: "The bay sheet and the tee sheet look different for a while, on purpose. The tee sheet’s elements move over gradually, its detail view becoming a slide-over first.",
                by: "Nov 2 review",
            },
        ],
    },
    {
        id: "ribbon",
        area: "nov2",
        title: "The ribbon reports the membership, not the bay",
        source: "Nov 2 review",
        status: { tone: "now", label: "Rebuilt Nov 3" },
        origin: <>Weston’s argument for the ribbon was the tee sheet: it already draws a membership bar under each cell.</>,
        before: { placeholder: NO_SHOT, caption: "Before: the colour on a booking said which bay it was in." },
        after: {
            id: `${NOV2}--ribbon`,
            caption: "After: a 4px ribbon in the membership’s own colour, and a legend naming the memberships on today’s sheet.",
        },
        why: ["It is the pattern already adopted on the tee sheet, and staff should not have to learn it twice."],
        decisions: [
            {
                what: "Nov 2: three statuses, Simulator Member / Member / Public, with invented colours.",
                by: "Weston named them out loud, Nov 2",
            },
            {
                what: "Nov 3: there is no fixed set. A course creates unlimited memberships and picks each one’s colour on the plan; the ribbon reads the membership record. WJ-169 answered.",
                by: "Weston, Nov 3",
            },
            { what: "The colour is drawn exactly as the course chose it: no darkening, no contrast floor.", by: "Nov 3 write-up" },
        ],
    },
    {
        id: "full-card",
        area: "nov2",
        title: "Full-card colour, kept as a fallback",
        source: "Nov 2 review",
        status: { tone: "parked", label: "For spec" },
        origin: <>For the first course that says it cannot tell 4px ribbons apart.</>,
        after: { id: `${NOV2}--full-card`, caption: "The whole card in the membership colour, with black or white ink chosen per chip." },
        why: ["Ship the ribbon; keep this in a back pocket until someone complains."],
        decisions: [
            { what: "A course-level preference, not a per-user toggle.", by: "Nov 2 review" },
            {
                what: "The card keeps the colour exactly and moves the ink instead: black or white per chip, by luminance.",
                by: "Nov 3 write-up",
            },
            { what: "Where a course would set the preference is still open.", by: "Cody raised it, Nov 2" },
        ],
    },
    {
        id: "multi-bay",
        area: "nov2",
        title: "Block several bays at once",
        source: "Nov 2 review",
        status: { tone: "done", label: "Build it" },
        origin: <>A checkbox per bay, in the dropdown that was already there.</>,
        before: { placeholder: NO_SHOT, caption: "Before: a block covered the one bay the dropdown picked." },
        after: {
            id: `${NOV2}--block-multi-bay`,
            caption: "After: tick every bay it applies to. The field names the bays while they fit, then counts them.",
        },
        why: ["This is the one field that can block four bays in one press, so naming them matters more here than anywhere."],
        decisions: [
            { what: "Build it.", by: "Nov 2 review" },
            {
                what: "It fans out on edit as well as create: ticking extra bays on a block moves that one and creates the rest.",
                by: "Settled since the review",
            },
            { what: "Confirmed; only the swatches went, with the bay colours.", by: "Weston, Nov 3" },
        ],
    },
    {
        id: "edit-aligned",
        area: "nov2",
        title: "The edit dialog rebuilt to match the booking dialog",
        source: "Nov 2 review",
        status: { tone: "done", label: "Build it" },
        origin: <>Editing a booking should ask the same questions as making one.</>,
        before: { placeholder: NO_SHOT, caption: "Before: the edit dialog did not match the booking dialog." },
        after: {
            id: `${NOV2}--dialog-edit-aligned`,
            caption: "After: same controls, same order, an inline customer picker, the occasion on both.",
        },
        why: [],
        decisions: [{ what: "Build it.", by: "Nov 2 review" }],
    },
    {
        id: "panel-width",
        area: "nov2",
        title: "The slide-over is 560 wide",
        source: "Nov 2 review",
        status: { tone: "done", label: "Build it" },
        origin: <>Three widths were built to compare: 420, 480 and 560.</>,
        before: { id: `${NOV2}--peek-snug`, caption: "420, the narrowest of the three compared (480 is its own story)." },
        after: { id: `${NOV2}--peek-wide`, caption: "560, the default." },
        why: [],
        decisions: [{ what: "560 is the default, subject to the keyboard test.", by: "Settled since the review" }],
    },
    {
        id: "bay-colour",
        area: "nov3",
        title: "Bay colour is gone everywhere",
        source: "Nov 3 check-in",
        status: { tone: "done", label: "Build it" },
        origin: (
            <>
                A bay is an activity resource on the backend and a resource has no colour field, so the sheet was inventing it. Ticket
                WJ-229.
            </>
        ),
        before: { id: `${OCT30}--sheet-rows`, caption: "Bay colours, still drawn on the not-chosen Option B as the Oct 30 record." },
        after: { id: `${OCT30}--sheet`, caption: "Column headings are names, with an alternating neutral wash to keep them trackable." },
        why: [
            "Some courses use colour names, others name bays after people.",
            "Removed from all five places it was drawn: both bay pickers, the column headings, the bay filter and the rows variant’s headings.",
        ],
        decisions: [
            { what: "A bay is identified by its name.", by: "Nov 3 write-up" },
            { what: "color stays on the bay record, unread, because Weston wants it eventually.", by: "Nov 3 write-up" },
        ],
    },
    {
        id: "fees",
        area: "nov3",
        title: "Fees are conditional, not peak and off-peak",
        source: "Nov 3 check-in",
        status: { tone: "done", label: "Build it" },
        origin: <>Weston answered the Nov 2 rate question by showing the fee screen. Ticket WJ-238.</>,
        before: { placeholder: NO_SHOT, caption: "Before: off-peak and peak rates per status. The Nov 2 rate table is withdrawn." },
        after: { id: `${NOV2}--peek-wide`, caption: "After: a named fee resolves, so a 1pm gold member books at Gold Afternoon, $50." },
        why: [
            "A fee is a record: a name, a price, a window, weekdays, memberships and a priority.",
            "An order line now reads Gold Afternoon.",
        ],
        decisions: [
            { what: "Price stays off the chips until feedback says otherwise.", by: "Weston, Nov 3" },
            {
                what: "Open: does a membership-specific fee outrank a general one? The prototype assumes most specific first.",
                by: "WJ-238",
            },
        ],
    },
    {
        id: "capacity",
        area: "nov3",
        title: "The party size can’t pass the bay’s capacity",
        source: "Found while shooting",
        status: { tone: "done", label: "Fixed" },
        origin: <>Surfaced while shooting the screens against Weston’s own configuration pages. It did not come up in the call.</>,
        before: { placeholder: NO_SHOT, caption: "Before: a flat 1–12 for every bay, so twelve people fit a one-person porch sim." },
        after: { id: `${OCT30}--booking`, caption: "After: pick East Porch Sim and the stepper pins to 1, with a hint saying why." },
        why: ["The same shape of guard as the overlap check: refuse the impossible booking where it is made."],
        decisions: [{ what: "Moving a booking to a smaller bay clamps the party down rather than failing on save.", by: "Nov 3 write-up" }],
    },
    {
        id: "punch-card",
        area: "nov3",
        title: "A punch card comes from a membership",
        source: "Found while shooting",
        status: { tone: "done", label: "Fixed" },
        origin: <>Weston, on the call: simulator memberships grant punch cards automatically, to track hours.</>,
        before: { placeholder: NO_SHOT, caption: "Before: a punch card floated on the golfer, unconnected to any plan." },
        after: { id: `${NOV2}--dialog-edit-aligned`, caption: "After: Gold Punch Membership · Sim 10-Pack: 6 left, under the customer." },
        why: ["The sample data lined up by luck rather than by rule."],
        decisions: [
            {
                what: "A plan declares the card it grants. The balance stays on the golfer, so a walk-up can buy a 10-pack too.",
                by: "Nov 3 write-up",
            },
        ],
    },
];
