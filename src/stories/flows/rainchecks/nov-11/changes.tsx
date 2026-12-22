/**
 * Reviews › Nov 11: the two answers drawn for the opening default, each against today’s screen.
 * Read by `ChangeCards` on the Before and after page. Every fact here is from the Nov 11 and
 * Nov 12 Summaries.
 */
import type { Change } from "../../../reviews/change-cards";

const S = "reviews-nov-11-rainchecks-the-opening-default-1-the-opening-default";

export const CHANGES: Change[] = [
    {
        id: "option-a",
        title: "Option A: the screen opens with nobody ticked",
        source: "Weston, Nov 11",
        status: { tone: "dropped", label: "Retired Nov 12" },
        origin: <>Proposed by Weston on the Nov 11 call, in the same minute as Option B. Drawn rather than decided.</>,
        before: {
            id: `${S}--today`,
            caption: "Before: every player ticked. The bar reads Issue 4 rainchecks · $206.18 when one was meant.",
        },
        after: { id: `${S}--option-a`, caption: "Option A: nothing selected until the operator ticks someone." },
        why: [
            "Nobody is handed a credit they did not ask for.",
            "A single walk-in costs 1 tap; a rained-off foursome 4 taps, or one on Select all.",
            "The risk: Select all quietly becomes the habit, and the problem moves one tap away.",
        ],
        decisions: [
            { what: "Not chosen. Option B was picked instead.", by: "Weston, Nov 12" },
            { what: "Kept in this folder as the record of how the choice was made.", by: "Nov 12 write-up" },
        ],
    },
    {
        id: "option-b",
        title: "Option B: only the player whose RAINCHECK was pressed",
        source: "Ryan, Nov 11",
        status: { tone: "done", label: "Chosen Nov 12" },
        origin: <>Ryan’s answer on the Nov 11 call: either none, or only default the player that was clicked.</>,
        before: { id: `${S}--today`, caption: "Before: every player ticked, already agreed to, three to notice and undo." },
        after: { id: `${S}--option-b`, caption: "Option B: the tapped player is ticked. The bar reads Issue 1 raincheck · $39.78." },
        why: [
            "One person coming in at a time is the more common case (Ryan, Nov 11).",
            "A single walk-in costs 0 taps; a rained-off foursome 3 taps, or one on Select all.",
            "The risk: the tap now means something it did not mean before. Press the nearest button and you have chosen that player.",
        ],
        decisions: [
            { what: "Chosen, looking at this comparison on screen.", by: "Weston, Nov 12" },
            { what: "A credited round is never ticked, in any mode: includeFor() checks that first.", by: "Nov 11 build" },
            { what: "The confirmation synopsis and Select all stay either way.", by: "Nov 11 write-up" },
        ],
    },
];
