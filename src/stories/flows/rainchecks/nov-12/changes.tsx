/**
 * Reviews › Nov 12: the two changes, before and after. Read by `ChangeCards` on the Before and
 * after page. Every fact here is from the Nov 12 Summary.
 */
import type { Change } from "../../../reviews/change-cards";

const NOV11 = "reviews-nov-11-rainchecks-the-opening-default-1-the-opening-default";
const NOV12 = "reviews-nov-12-rainchecks-the-settled-screen-1-the-screen-as-settled";

export const CHANGES: Change[] = [
    {
        id: "opening-default",
        title: "The screen opens with only the tapped player ticked",
        source: "Nov 12, with Weston",
        status: { tone: "done", label: "Chosen" },
        origin: (
            <>
                Nov 11 drew two answers to Nevo’s complaint without choosing. On Nov 12 Weston looked at the Nov 11 comparison on screen and
                picked Option B.
            </>
        ),
        before: { id: `${NOV11}--today`, caption: "Before: every player ticked, so the bar offers four rainchecks when one was meant." },
        after: { id: `${NOV12}--the-screen`, caption: "After: only the player whose RAINCHECK button was pressed is ticked." },
        why: [
            "Operators did not notice the other players were already ticked and issued four rainchecks by accident (Ryan, Nov 11).",
            "A single walk-in costs no taps; a rained-off foursome is one tap on Select all.",
        ],
        decisions: [
            { what: "Option B is chosen. Option A, nobody ticked, is retired.", by: "Weston, Nov 12" },
            {
                what: "Nov 11 stays as the record of how the choice was made, read as history rather than a decision waiting on anyone.",
                by: "Nov 12 write-up",
            },
            { what: "Select all stays in the header for the genuine rained-off foursome.", by: "Unchanged since Aug 31" },
        ],
    },
    {
        id: "hole-buttons",
        title: "The group’s hole count is a row of buttons, 0 to 17",
        source: "Back from the build",
        status: { tone: "done", label: "Built" },
        origin: (
            <>
                Not from the design side. Weston said on Nov 12 that the build had already swapped the slider for buttons after Cody tried
                it.
            </>
        ),
        before: { id: `${NOV12}--the-old-slider`, caption: "Before: the Aug 31 group slider, with its two end captions." },
        after: { id: `${NOV12}--the-screen`, caption: "After: one key per hole, 0 to 17, where the slider was." },
        why: [
            "The output is money: a value that is chosen beats one that is approximated and then checked.",
            "Every answer is on screen at once, and getting to 12 is one tap.",
            "It costs width, which a landscape tablet has.",
        ],
        decisions: [
            {
                what: "Buttons for the group control only. The rows keep the stepper: eighteen keys four times is a wall.",
                by: "Nov 12 write-up",
            },
            {
                what: "The end captions stay: 0 means never teed off and hands back every dollar; 17 means all but the last.",
                by: "Nov 12 write-up",
            },
            { what: "The row caption reads with the group under the buttons, matching the build.", by: "Nov 12 write-up" },
        ],
    },
];
