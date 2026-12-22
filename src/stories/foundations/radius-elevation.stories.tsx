import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { radius } from "@/theme/tokens";
import { DocSection, Grid, Sheet, Token } from "../shared/doc-shell";

/**
 * Design System › Styles › Radius.
 *
 * Radii run larger than a desktop system because at arm's length a 4px corner reads as a hard
 * edge, and a softer tile reads as one thing to press. Elevation and motion moved to Effect
 * Styles (effect-styles.stories.tsx) on Dec 22. The write-up is
 * `src/stories/design-system/ds-docs/content/design-system-styles-radius.tsx`.
 */
const meta = {
    title: "Design System/Styles/Radius",
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const radiusUsage: Record<keyof typeof radius, string> = {
    none: "Full-bleed panels, table cells",
    sm: "Chips, badges, tooltips",
    md: "Buttons, inputs, menu items, alerts",
    lg: "Cards, product tiles",
    xl: "Dialogs, bottom sheets",
    pill: "Filter pills, status dots, avatars",
};

export const Shape: Story = {
    render: () => (
        <Sheet>
            <DocSection
                title="The scale"
                note="Six steps. Larger radii read as discrete, tappable objects at arm's length, which is exactly what a POS tile needs to be. theme.shape.borderRadius is radius.md (10)."
            >
                <Grid min={160}>
                    {(Object.keys(radius) as (keyof typeof radius)[]).map((key) => (
                        <Stack key={key} spacing={1}>
                            <Box
                                sx={{
                                    height: 88,
                                    borderRadius: `${radius[key]}px`,
                                    bgcolor: "primary.main",
                                    display: "grid",
                                    placeItems: "center",
                                    color: "primary.contrastText",
                                    fontWeight: 700,
                                }}
                            >
                                {radius[key]}
                            </Box>
                            <Token>radius.{key}</Token>
                            <Typography variant="caption" sx={{ color: "text.secondary" }}>
                                {radiusUsage[key]}
                            </Typography>
                        </Stack>
                    ))}
                </Grid>
            </DocSection>

            <DocSection
                title="On the things that carry it"
                note="The theme sets each of these, so a screen gets the right corner by using the component. Nested corners step down: a 14px card holds 10px buttons."
            >
                <Grid min={220}>
                    <Stack spacing={1.5}>
                        <Box sx={{ display: "flex", gap: 1, alignItems: "center", minHeight: 72 }}>
                            <Chip label="Paid" color="success" />
                            <Chip label="Held" variant="outlined" />
                        </Box>
                        <Token>radius.sm · 6 · MuiChip, MuiTooltip</Token>
                    </Stack>
                    <Stack spacing={1.5}>
                        <Box sx={{ display: "flex", gap: 1, alignItems: "center", minHeight: 72 }}>
                            <Button>Charge $48.00</Button>
                        </Box>
                        <Token>radius.md · 10 · MuiButton, MuiOutlinedInput, MuiAlert</Token>
                    </Stack>
                    <Stack spacing={1.5}>
                        <Paper variant="outlined" sx={{ borderRadius: `${radius.lg}px`, p: 2, minHeight: 72 }}>
                            <Typography variant="subtitle2">Range bucket, large</Typography>
                            <Typography variant="body2" sx={{ color: "text.secondary" }}>
                                $12.00
                            </Typography>
                        </Paper>
                        <Token>radius.lg · 14 · MuiCard</Token>
                    </Stack>
                    <Stack spacing={1.5}>
                        <Paper elevation={8} sx={{ borderRadius: `${radius.xl}px`, p: 2, minHeight: 72 }}>
                            <Typography variant="subtitle2">Void this ticket?</Typography>
                            <Typography variant="body2" sx={{ color: "text.secondary" }}>
                                4 items, $86.50
                            </Typography>
                        </Paper>
                        <Token>radius.xl · 20 · MuiDialog paper</Token>
                    </Stack>
                </Grid>
            </DocSection>
        </Sheet>
    ),
};
