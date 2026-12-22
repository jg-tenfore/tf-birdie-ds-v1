import type { ReactNode } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { radius } from "@/theme/tokens";
import { DocSection, Sheet, Token } from "../shared/doc-shell";

/**
 * Design System › Styles › Border.
 *
 * The lines Birdie draws, each on the kind of thing that carries it, from `birdie-theme.ts` and the
 * screens that use the theme (the sign-in proposals). Added Dec 22 to match tf-birdie-ds-v2. The
 * write-up is `src/stories/design-system/ds-docs/content/design-system-styles-border.tsx`.
 */
const meta = {
    title: "Design System/Styles/Border",
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const box = {
    width: 170,
    height: 56,
    borderRadius: `${radius.md}px`,
    bgcolor: "background.paper",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 13,
    fontWeight: 600,
    color: "text.secondary",
} as const;

const ROWS: { sample: ReactNode; line: string; use: string }[] = [
    {
        sample: <Box sx={{ ...box, borderRadius: `${radius.lg}px`, border: "1px solid", borderColor: "divider" }}>Card · panel</Box>,
        line: "1px solid palette.divider",
        use: "The default line around a thing: every Card (MuiCard), the app bar's bottom edge (MuiAppBar), dividers between rows and sections. neutral-200 in light, 24% neutral-400 in dark.",
    },
    {
        sample: <TextField size="small" label="Work email" sx={{ width: 170 }} />,
        line: "1px outline, MUI default",
        use: "A text field at rest. MuiOutlinedInput keeps MUI's outline; the theme only sets the 10px corner, the 56dp height and a paper fill.",
    },
    {
        sample: <TextField size="small" label="Work email" focused sx={{ width: 170 }} />,
        line: "2px palette.primary.main",
        use: "The focused field: the only place a line gets thicker to say where you are typing.",
    },
    {
        sample: <TextField size="small" label="Work email" error sx={{ width: 170 }} />,
        line: "2px palette.error.main",
        use: "A field with a problem. Always with helper text that says what to fix, never colour alone.",
    },
    {
        sample: (
            <Button variant="outlined" sx={{ width: 170 }}>
                Cancel
            </Button>
        ),
        line: "1px primary, 50% alpha",
        use: "Outlined buttons (MUI default on the themed palette). Destructive ones take the error colour: Void, Refund.",
    },
    {
        sample: (
            <Stack direction="row" spacing={1}>
                {["4", "9", ""].map((d, i) => (
                    <Box
                        key={i}
                        sx={{
                            width: 48,
                            height: 56,
                            borderRadius: `${radius.md}px`,
                            border: "2px solid",
                            borderColor: i === 2 ? "primary.main" : "primary.light",
                            display: "grid",
                            placeItems: "center",
                            fontSize: 22,
                            fontWeight: 600,
                            color: "text.primary",
                        }}
                    >
                        {d}
                    </Box>
                ))}
            </Stack>
        ),
        line: "2px: divider, primary.light, primary.main, error.main",
        use: "Code boxes on the verification screen: empty, filled, active and wrong. The colour carries the state; the 2px keeps it readable at arm's length.",
    },
    {
        sample: (
            <Box
                sx={{
                    ...box,
                    justifyContent: "flex-start",
                    pl: 2,
                    borderRadius: 0,
                    borderLeft: "4px solid",
                    borderLeftColor: "primary.main",
                }}
            >
                Selected row
            </Box>
        ),
        line: "4px left accent",
        use: "Which row is picked in a list you choose from: the raincheck listing and the tender's credit rows (concepts). Paired with a tint, so it isn't colour alone.",
    },
];

export const Lines: Story = {
    render: () => (
        <Sheet>
            <DocSection
                title="The lines"
                note="1px around a thing or between things. A line only gets thicker or takes a colour when it means something: focused, wrong, or selected."
            >
                <Stack spacing={0} sx={{ border: "1px solid", borderColor: "divider", borderRadius: `${radius.lg}px`, overflow: "hidden" }}>
                    {ROWS.map((r, i) => (
                        <Stack
                            key={r.line}
                            direction="row"
                            spacing={3}
                            sx={{
                                alignItems: "center",
                                p: 2,
                                bgcolor: i % 2 ? "background.default" : "background.paper",
                                borderTop: i ? "1px solid" : "none",
                                borderColor: "divider",
                            }}
                        >
                            <Box sx={{ width: 200, flexShrink: 0, display: "flex" }}>{r.sample}</Box>
                            <Box sx={{ width: 220, flexShrink: 0 }}>
                                <Token>{r.line}</Token>
                            </Box>
                            <Typography variant="body2" sx={{ flex: 1 }}>
                                {r.use}
                            </Typography>
                        </Stack>
                    ))}
                </Stack>
            </DocSection>
        </Sheet>
    ),
};
