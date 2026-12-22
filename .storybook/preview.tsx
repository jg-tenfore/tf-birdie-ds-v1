import { useEffect } from "react";

import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider, useColorScheme } from "@mui/material/styles";
import type { Preview } from "@storybook/react-vite";

import { appReplicaTheme } from "../src/theme/app-replica-theme";
import { birdieTheme } from "../src/theme/birdie-theme";
import { devices } from "../src/theme/tokens";

// Roboto is the Android system face — loading the real weights keeps the
// Storybook's metrics honest against the device.
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import "@fontsource/roboto-mono/400.css";
import "@fontsource/roboto-mono/500.css";

/**
 * The counter devices are all landscape — the POS proper is fixed-orientation,
 * and offering a portrait viewport for those screens would invite layouts that
 * can never ship.
 *
 * The one portrait entry is `mobile` (402x797), added Sept 4 for the
 * `Mobile Screens` category. It is scoped by **story**, not offered as a global
 * default: those stories set it on their meta's `globals`, everything else stays
 * on `tablet10` via `initialGlobals` below. So the portrait canvas is reachable
 * from the toolbar but nothing lands on it by accident.
 */
const viewportOptions = Object.fromEntries(
    Object.entries(devices).map(([key, device]) => [
        key,
        {
            name: device.name,
            styles: { width: `${device.width}px`, height: `${device.height}px` },
            // Portrait phone vs counter tablet — the toolbar labels them apart.
            type: device.height > device.width ? ("mobile" as const) : ("tablet" as const),
        },
    ]),
);

/** Bridges the Storybook toolbar's theme global to MUI's color-scheme state. */
const ColorSchemeSync = ({ mode }: { mode: "light" | "dark" }) => {
    const { setMode } = useColorScheme();

    useEffect(() => {
        setMode(mode);
    }, [mode, setMode]);

    return null;
};

const preview: Preview = {
    parameters: {
        // Fullscreen is the right default for a POS system: nearly every story is
        // a panel, a rail, or a whole screen that needs the real device canvas.
        layout: "fullscreen",

        viewport: { options: viewportOptions },

        options: {
            /**
             * Only **title segments** belong in `order` — folders and component
             * names. Story names do nothing here.
             *
             * `storySort` ignores story names unless `includeNames: true`, and
             * turning that on is not an option: with `method: "alphabetical"`
             * it would alphabetise the stories of the 40 components that have
             * no array of their own, breaking deliberate sequences like Forgot
             * password's Request → Check email → Set new password → Password
             * reset.
             *
             * **Story order within a component comes from export order in the
             * file.** To reorder stories, move the exports. Arrays of story
             * names here are inert and only mislead the next person, so they
             * were removed rather than left as documentation of an intent the
             * sidebar does not honour.
             */
            storySort: {
                method: "alphabetical",
                order: [
                    "Start Here",
                    [
                        "Overview",
                        "Prototypes",
                        "Style guide",
                        "Devices",
                        "Buck and Birdie",
                        "Process & roadmap",
                        "How to review",
                        "Deep links",
                        "*",
                    ],
                    "Prototypes",
                    [
                        "Tablet",
                        [
                            "Screen index",
                            "Global Nav",
                            [
                                "Navigation drawer",
                                "*",
                            ],
                            "Pro Shop",
                            [
                                "Empty order",
                                "Scan Mode on",
                                "Items in order",
                                "Overflow menu",
                                "*",
                            ],
                            "Tee Sheet",
                            [
                                "List view",
                                "List view — tee time menu",
                                "List view — course picker",
                                "Grid view",
                                "Multi view — three courses",
                                "Back 9 view — front and back",
                                "Tee time detail — foursome",
                                "Tee time detail — paid pair",
                                "Tee time detail — open time",
                                "Dialog — reservation history",
                                "Dialog — customer notes",
                                "Dialog — group notes",
                                "Dialog — tee time notes",
                                "Edit reservation — fees",
                                "Cart sign out",
                                "Create raincheck",
                                "*",
                            ],
                            "Court Sheet",
                            "Bay Sheet",
                            "Quick Order",
                            [
                                "Empty order",
                                "Category products",
                                "Line item menu",
                                "Item modifiers — cheeses",
                                "Item modifiers — toppings",
                                "Order notes dialog",
                                "Screen overflow menu",
                                "*",
                            ],
                            "Tabs",
                            [
                                "Tab listing",
                                "Tab detail",
                                "Tab detail — line menu",
                                "Tab detail — combos",
                                "Tab detail — open food",
                                "*",
                            ],
                            "Tables",
                            "Reservations",
                            "Orders & Tips",
                            "Table Chart",
                            [
                                "Detached tables",
                                "Room picker",
                                "Empty room",
                                "Create table",
                                "Layout saved",
                                "*",
                            ],
                            "Customer Search",
                            [
                                "Empty search",
                                "Search results",
                                "Customer record",
                                "Customer record — sections expanded",
                                "Customer profile",
                                [
                                    "Default",
                                    "Sections collapsed",
                                    "On the sheet today",
                                    "*",
                                ],
                                "*",
                            ],
                            "Order Lookup",
                            "Time Clock",
                            "Gift Cards",
                            "Events",
                            "Inventory",
                            "Shift",
                            "Checkout",
                            "Sign-in",
                            [
                                "PIN Sign In",
                                "Log in",
                                "Sign up",
                                "Forgot password",
                                "Verification",
                                "*",
                            ],
                            "*",
                        ],
                        "Mobile",
                        [
                            "Screen index",
                            "PIN lock",
                            "Pro Shop",
                            "Tee Sheet",
                            "Court Sheet",
                            "Bay Sheet",
                            "Quick Order",
                            "Tabs",
                            "Tables",
                            "Reservations",
                            "Orders & Tips",
                            "Table Chart",
                            "Customer Search",
                            "Order Lookup",
                            "Time Clock",
                            "Gift Cards",
                            "Events",
                            "Inventory",
                            "Shift",
                            "Checkout",
                            "Tipping",
                            "*",
                        ],
                        "Flows",
                        [
                            "Overview",
                            "Rainchecks",
                            [
                                "Overview",
                                "1 — Booking with a raincheck",
                                "2 — Create raincheck",
                                "3 — The credit on the record",
                                "4 — Redeem at the register",
                                "5 — Order complete",
                                "*",
                            ],
                            "Refunds",
                            [
                                "Overview",
                                "1 — Find the order",
                                "2 — The transaction",
                                "3 — Create a refund",
                                "4 — The reason",
                                "5 — The result",
                                "6 — End to end",
                                "*",
                            ],
                            "Clinics",
                            [
                                "Overview",
                                "Screens",
                                "End to end",
                                "*",
                            ],
                            "Gift Cards",
                            [
                                "Overview",
                                "Screens",
                                "End to end",
                                "*",
                            ],
                            "Memberships",
                            [
                                "Overview",
                                "Screens",
                                "End to end",
                                "*",
                            ],
                            "*",
                        ],
                        "*",
                    ],
                    "Design System",
                    [
                        "Overview",
                        "Styles",
                        [
                            "Colors",
                            "Typography",
                            "Spacing",
                            "Radius",
                            "Touch Targets",
                            "Icons",
                            "Logos",
                            "Overview",
                            "*",
                        ],
                        "Components",
                        [
                            "Actions",
                            "Navigation",
                            "Forms",
                            "Feedback & Status",
                            "Layout & Structure",
                            "Media & Visuals",
                            "*",
                        ],
                        "Prototype seam",
                        "*",
                    ],
                    "Reviews",
                    [
                        "Nov 12 – Rainchecks, the settled screen",
                        [
                            "Summary",
                            "*",
                        ],
                        "Nov 11 – Rainchecks, the opening default",
                        [
                            "Summary",
                            "*",
                        ],
                        "Nov 2 – Bay sheet for Cody",
                        [
                            "Summary",
                            "Nov 3 follow-up",
                            "Screens",
                            "*",
                        ],
                        "Oct 30 – Bay sheet",
                        [
                            "Summary",
                            "Screens",
                            "Components",
                            "End to end",
                            "*",
                        ],
                        "Oct 22 – Gift cards, cleanup and reload",
                        [
                            "Summary",
                            "Option A — Mode switch",
                            [
                                "Screens",
                                "End to end",
                                "*",
                            ],
                            "Option B — Two paths",
                            [
                                "Screens",
                                "End to end",
                                "*",
                            ],
                            "Option C — Card first",
                            [
                                "Screens",
                                "End to end",
                                "*",
                            ],
                            "*",
                        ],
                        "Oct 22 – Clinics, one registration",
                        [
                            "Summary",
                            "Option A — Clinic by clinic",
                            [
                                "Screens",
                                "End to end",
                                "*",
                            ],
                            "Option B — One page per player",
                            [
                                "Screens",
                                "End to end",
                                "*",
                            ],
                            "Option C — Confirm first",
                            [
                                "Screens",
                                "End to end",
                                "*",
                            ],
                            "*",
                        ],
                        "Oct 21 – Clinics, the party question",
                        [
                            "Summary",
                            "Option A — One at a time",
                            [
                                "Screens",
                                "End to end",
                                "*",
                            ],
                            "Option B — Party up front",
                            [
                                "Screens",
                                "End to end",
                                "*",
                            ],
                            "*",
                        ],
                        "Oct 20 – Fixing the clinic screens",
                        [
                            "Summary",
                            "Option A — Counts in place",
                            [
                                "Screens",
                                "End to end",
                                "*",
                            ],
                            "Option B — Roster first",
                            [
                                "Screens",
                                "End to end",
                                "*",
                            ],
                            "Option C — Guest first",
                            [
                                "Screens",
                                "End to end",
                                "*",
                            ],
                            "*",
                        ],
                        "Oct 8 – The chosen refund",
                        [
                            "Summary",
                            "Issue refund",
                            "End to end",
                            "Flow storyboards",
                            "*",
                        ],
                        "Oct 6 – Create a refund as a modal",
                        [
                            "Summary",
                            "Option A — One pane",
                            "Option B — Stepped",
                            "*",
                        ],
                        "Aug 31 – Rainchecks, the chosen solution",
                        [
                            "Summary",
                            "1 — The RAIN tender",
                            "2 — The searchable listing",
                            "3 — The payment result",
                            "4 — Start to finish",
                            "5 — Issue the group",
                            "Components",
                            [
                                "Tabs & badge",
                                "Credit row",
                                "Empty state & hand-off",
                                "Search & scope",
                                "State, origin & activity",
                                "*",
                            ],
                            "Build notes",
                            "*",
                        ],
                        "Aug 24 – The raincheck nobody can find",
                        [
                            "Summary",
                            "1 — The counter moment",
                            "2 — The searchable listing",
                            [
                                "Getting there — where it lives in the drawer",
                                "*",
                            ],
                            "3 — The payment result",
                            "4 — Start to finish",
                            "*",
                        ],
                        "Aug 20 – Rainchecks for the whole group",
                        [
                            "Summary",
                            "Option A — Row per player",
                            "Option B — One stop for the group",
                            "End to end",
                            "*",
                        ],
                        "*",
                    ],
                    "Archive",
                    [
                        "About the archive",
                        "Rainchecks, record and register",
                        "*",
                    ],
                    "*",
                ],
            },
        },

        controls: {
            matchers: { color: /(background|color)$/i, date: /Date$/i },
        },

        a11y: {
            // 'todo' surfaces violations in the test UI without failing CI yet.
            test: "todo",
        },
    },

    globalTypes: {
        theme: {
            description: "Color scheme",
            toolbar: {
                title: "Theme",
                icon: "contrast",
                items: [
                    { value: "light", title: "Light", icon: "sun" },
                    { value: "dark", title: "Dark", icon: "moon" },
                ],
                dynamicTitle: true,
            },
        },
    },

    initialGlobals: {
        theme: "light",
        // The 10" landscape tablet is the primary device — stories open on it.
        // `Mobile Screens` overrides this per-meta with the portrait canvas; see
        // the note on `viewportOptions`.
        viewport: { value: "tablet10", isRotated: false },
    },

    decorators: [
        (Story, context) => {
            const mode = (context.globals.theme as "light" | "dark") ?? "light";

            // As-is replicas of the shipping app render on the replica theme
            // (MD2, ALL-CAPS, 4px radii); everything else is the Birdie design
            // system on `birdieTheme`. See CLAUDE.md.
            //
            // The tablet replica screens (files under `src/stories/screens/`,
            // shown as `Prototypes/Tablet/*` since the Dec 22 regroup) opt in
            // by default. Keyed on the file, not the title, because
            // `Prototypes/Tablet` also holds Global Nav and Sign-in, which were
            // never replicas. The flag is a parameter so a replica can live
            // elsewhere.
            const file = String(context.parameters.fileName ?? "");
            const isReplica = (context.parameters.replica as boolean | undefined) ?? file.includes("/stories/screens/");

            if (isReplica) {
                return (
                    <ThemeProvider theme={appReplicaTheme}>
                        <CssBaseline />
                        <Story />
                    </ThemeProvider>
                );
            }

            return (
                <ThemeProvider theme={birdieTheme} defaultMode={mode}>
                    <ColorSchemeSync mode={mode} />
                    <CssBaseline />
                    <Story />
                </ThemeProvider>
            );
        },
    ],
};

export default preview;
