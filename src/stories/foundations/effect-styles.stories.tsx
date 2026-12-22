import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { motion, radius } from "@/theme/tokens";
import { Card, DocSection, Grid, Sheet, Token } from "../shared/doc-shell";

/**
 * Design System › Styles › Effect Styles.
 *
 * Elevation, the scrim behind overlays, and motion — split out of Radius on Dec 22 to match
 * tf-birdie-ds-v2. Each level is shown with the kind of thing that uses it. The write-up is
 * `src/stories/design-system/ds-docs/content/design-system-styles-effect-styles.tsx`.
 */
const meta = {
    title: "Design System/Styles/Effect Styles",
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const LEVELS: { level: number; use: string; example: string }[] = [
    { level: 0, use: "Cards and panels: flat, with a 1px divider border.", example: "MuiCard default, the order panel, list containers" },
    { level: 1, use: "A raised row or a sticky header over scrolling content.", example: "A table header pinned over its rows" },
    { level: 2, use: "The same, one step stronger.", example: "A selected tile lifted off a grid" },
    { level: 4, use: "Things anchored to a control.", example: "Menus, select lists, autocomplete results" },
    { level: 8, use: "Floating layers over the screen.", example: "Popovers, the speed dial, snackbars" },
    { level: 16, use: "Modal layers.", example: "Dialogs, bottom sheets" },
];

export const Effects: Story = {
    render: () => (
        <Sheet>
            <DocSection
                title="Elevation"
                note="Cards default to elevation 0 with a 1px border. On a dense POS screen a dozen drop shadows read as visual static, so real elevation is kept for things that float above the canvas."
            >
                <Grid min={200}>
                    {LEVELS.map(({ level, use, example }) => (
                        <Stack key={level} spacing={1}>
                            <Paper
                                elevation={level}
                                sx={{
                                    height: 88,
                                    display: "grid",
                                    placeItems: "center",
                                    borderRadius: `${radius.md}px`,
                                    border: level === 0 ? "1px solid" : "none",
                                    borderColor: "divider",
                                }}
                            >
                                <Typography variant="subtitle2">elevation {level}</Typography>
                            </Paper>
                            <Typography variant="body2">{use}</Typography>
                            <Typography variant="caption" sx={{ color: "text.secondary" }}>
                                {example}
                            </Typography>
                        </Stack>
                    ))}
                </Grid>
            </DocSection>

            <DocSection
                title="Scrim"
                note="The dim behind a modal says the screen behind is paused. Birdie keeps MUI's Backdrop at 50% black; the shipping app's own drawers and dialogs use the same 50% (mobile-shell.tsx, mobile-drawer.tsx, gift-card-screens.tsx)."
            >
                <Grid min={260}>
                    {[
                        { a: 0.5, where: "Dialogs, drawers, bottom sheets: the one modal scrim." },
                        { a: 0, where: "Menus and popovers: no scrim. Tap outside closes them; the screen isn't paused." },
                    ].map((s) => (
                        <Stack key={s.a} spacing={1}>
                            <Box
                                sx={{
                                    position: "relative",
                                    height: 120,
                                    borderRadius: `${radius.lg}px`,
                                    overflow: "hidden",
                                    bgcolor: "background.paper",
                                    border: "1px solid",
                                    borderColor: "divider",
                                }}
                            >
                                <Box
                                    sx={{ position: "absolute", inset: 12, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1 }}
                                >
                                    {Array.from({ length: 8 }, (_, i) => (
                                        <Box
                                            key={i}
                                            sx={{ borderRadius: `${radius.sm}px`, bgcolor: i % 3 ? "primary.main" : "primary.light" }}
                                        />
                                    ))}
                                </Box>
                                <Box sx={{ position: "absolute", inset: 0, bgcolor: `rgba(0,0,0,${s.a})` }} />
                                <Paper
                                    elevation={s.a ? 16 : 4}
                                    sx={{
                                        position: "absolute",
                                        left: "50%",
                                        top: "50%",
                                        transform: "translate(-50%, -50%)",
                                        width: 140,
                                        height: 64,
                                        borderRadius: `${s.a ? radius.xl : radius.md}px`,
                                    }}
                                />
                            </Box>
                            <Token>{s.a ? `rgba(0,0,0,${s.a})` : "none"}</Token>
                            <Typography variant="body2">{s.where}</Typography>
                        </Stack>
                    ))}
                </Grid>
            </DocSection>

            <DocSection
                title="Motion"
                note="An operator repeats the same interaction hundreds of times a shift. Above roughly 200ms a transition stops reading as polish and starts reading as lag. The theme maps MUI's transition durations onto these four."
            >
                <Card>
                    <Stack spacing={1.5}>
                        {(
                            [
                                ["instant", "shortest; leaving the screen"],
                                ["fast", "shorter; entering the screen"],
                                ["normal", "short and standard: most transitions"],
                                ["slow", "complex: a drawer or a sheet"],
                            ] as const
                        ).map(([key, use]) => (
                            <Stack key={key} direction="row" spacing={2} sx={{ alignItems: "center" }}>
                                <Box sx={{ minWidth: 150 }}>
                                    <Token>motion.{key}</Token>
                                </Box>
                                <Box sx={{ width: motion[key], height: 12, bgcolor: "primary.main", borderRadius: 999, flexShrink: 0 }} />
                                <Typography variant="body2" sx={{ minWidth: 56 }}>
                                    {motion[key]}ms
                                </Typography>
                                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                                    {use}
                                </Typography>
                            </Stack>
                        ))}
                    </Stack>
                </Card>
            </DocSection>
        </Sheet>
    ),
};
