import type { ReactNode } from "react";

import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";
import AspectRatioIcon from "@mui/icons-material/AspectRatio";
import RotateLeftIcon from "@mui/icons-material/RotateLeft";
import RotateRightIcon from "@mui/icons-material/RotateRight";

import { AppShell } from "@/components/app-chrome/app-shell";
import type { TableShape } from "@/components/screens/restaurant/floor-plan";
import { SaveConfirmationBanner } from "@/components/screens/restaurant/table-chart-canvas";
import { ChartActionBar } from "@/components/screens/restaurant/table-chart-chrome";
import { appColors } from "@/theme/app-replica-tokens";
import {
    PanelActions,
    PanelButton,
    PanelHeading,
    PanelListRow,
    PanelNotice,
    PanelRow,
    PanelSection,
    PanelShell,
    PanelStepper,
    PanelTitle,
} from "./floor-panel";
import { LiveFloor } from "./live-floor";
import { StoryFlag } from "./tables-screen";
import { type Furniture, type LiveTable, ROOM, emptyRoom, furniture as roomFurniture, isStool } from "./tables-data";
import { type DataNeed, floorInk, floorStatus } from "./tables-tokens";

/**
 * **The room builder.** Table Chart, with the new shapes.
 *
 * It starts from `Prototypes/Tablet/Table Chart/Laid out`: the room on a grid,
 * a 320px panel on the right, and V1's own bottom row (TABLES, the room, SAVE).
 * Three things are added, all from Birdie V2's Table Chart:
 *
 * - **A palette on the left.** Five table shapes (round, square, long, oval,
 *   diamond) and three items that are not tables (barrier, region, label). Tap
 *   one and it lands in the middle of the room. Today a table is added from NEW
 *   TABLE in the app bar, through a dialog that asks for a number and a seat
 *   count and offers no shape.
 * - **An inspector that edits.** The panel in Laid out shows a table's shape,
 *   seats and position. This one changes them, with controls a thumb can hit:
 *   every chip, stepper button and action is 48px or taller.
 * - **Saved and unsaved are different states.** Nothing reaches the live floor
 *   until SAVE. An amber band says so while there are changes, and SAVE is grey
 *   when there are none.
 *
 * Tables are drawn the way V2's editor draws them: a white body with a grey
 * outline, no status, because status is the live floor's business.
 *
 * ## What it does not do
 *
 * Nothing here depends on right-click or on hover. On Dec 22 Matt said
 * right-click and long press are the same thing, so the context menu is a long
 * press on a tablet and a right-click with a mouse, and everything in it is
 * also in the inspector. He also said there are no assets to dress tables up
 * with: they are generated from a few shapes and sizes, which is what this
 * draws.
 */

const PALETTE_W = 88;

/* ------------------------------------------------------------- glyphs */

const dot = (cx: number, cy: number) => (
    <rect key={`${cx}-${cy}`} x={cx - 2.5} y={cy - 2.5} width={5} height={5} rx={1} fill={floorStatus.chair} />
);

/** A shape as the palette draws it: the body, and a chair on each side. */
export const ShapeGlyph = ({ kind }: { kind: TableShape | "barrier" | "region" | "label" }) => {
    const line = { fill: "#fff", stroke: floorInk.editorLine, strokeWidth: 1.75 };
    return (
        <Box component="svg" viewBox="0 0 44 32" sx={{ width: 44, height: 32, display: "block" }}>
            {kind === "circle" && (
                <>
                    {[dot(22, 2.5), dot(22, 29.5), dot(8.5, 16), dot(35.5, 16)]}
                    <circle cx={22} cy={16} r={9} {...line} />
                </>
            )}
            {kind === "square" && (
                <>
                    {[dot(22, 2.5), dot(22, 29.5), dot(8.5, 16), dot(35.5, 16)]}
                    <rect x={13} y={7} width={18} height={18} rx={3} {...line} />
                </>
            )}
            {kind === "rectangle" && (
                <>
                    {[dot(15, 2.5), dot(29, 2.5), dot(15, 29.5), dot(29, 29.5)]}
                    <rect x={6} y={8} width={32} height={16} rx={3} {...line} />
                </>
            )}
            {kind === "oval" && (
                <>
                    {[dot(22, 2.5), dot(22, 29.5), dot(3, 16), dot(41, 16)]}
                    <ellipse cx={22} cy={16} rx={15} ry={9} {...line} />
                </>
            )}
            {kind === "diamond" && (
                <>
                    {[dot(11, 5), dot(33, 5), dot(11, 27), dot(33, 27)]}
                    <rect x={14} y={8} width={16} height={16} rx={2.5} transform="rotate(45 22 16)" {...line} />
                </>
            )}
            {kind === "barrier" && <rect x={5} y={13} width={34} height={6} rx={2} fill={floorInk.barrier} />}
            {kind === "region" && (
                <rect
                    x={7}
                    y={6}
                    width={30}
                    height={20}
                    rx={4}
                    fill={floorInk.regionFill}
                    stroke={floorInk.regionLine}
                    strokeDasharray="3 2"
                />
            )}
            {kind === "label" && (
                <>
                    <rect x={5} y={8} width={34} height={16} rx={8} fill="#fff" stroke={floorInk.editorLine} strokeDasharray="3 2" />
                    <text x={22} y={20} textAnchor="middle" fontSize={9} fontWeight={700} fill={floorInk.label}>
                        Aa
                    </text>
                </>
            )}
        </Box>
    );
};

const TABLE_KINDS: { kind: TableShape; label: string }[] = [
    { kind: "circle", label: "Round" },
    { kind: "square", label: "Square" },
    { kind: "rectangle", label: "Long" },
    { kind: "oval", label: "Oval" },
    { kind: "diamond", label: "Diamond" },
];

const ITEM_KINDS: { kind: "barrier" | "region" | "label"; label: string }[] = [
    { kind: "barrier", label: "Barrier" },
    { kind: "region", label: "Region" },
    { kind: "label", label: "Label" },
];

const PaletteHeading = ({ children }: { children: string }) => (
    <Typography
        sx={{
            px: 1.25,
            pt: 1.25,
            pb: 0.25,
            fontSize: 11,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: appColors.textSecondary,
        }}
    >
        {children}
    </Typography>
);

/** The left column: tap a kind and one lands in the middle of the room. */
export const BuilderPalette = ({ active }: { active?: string }) => (
    <Box
        data-builder-palette
        sx={{
            width: PALETTE_W,
            flexShrink: 0,
            bgcolor: appColors.surface,
            borderRight: `1px solid ${appColors.divider}`,
            overflow: "hidden",
        }}
    >
        <PaletteHeading>Tables</PaletteHeading>
        {TABLE_KINDS.map((k) => (
            <PaletteTile key={k.kind} kind={k.kind} label={k.label} on={k.kind === active} />
        ))}
        <PaletteHeading>Items</PaletteHeading>
        {ITEM_KINDS.map((k) => (
            <PaletteTile key={k.kind} kind={k.kind} label={k.label} on={k.kind === active} />
        ))}
    </Box>
);

const PaletteTile = ({ kind, label, on }: { kind: TableShape | "barrier" | "region" | "label"; label: string; on?: boolean }) => (
    <ButtonBase
        aria-label={`Add ${label}`}
        sx={{
            width: "100%",
            height: 68,
            flexDirection: "column",
            gap: 0.25,
            bgcolor: on ? "#dcfce7" : undefined,
            borderLeft: `3px solid ${on ? floorStatus.seated.fill : "transparent"}`,
        }}
    >
        <ShapeGlyph kind={kind} />
        <Typography sx={{ fontSize: 12, fontWeight: 500, color: appColors.textPrimary }}>{label}</Typography>
    </ButtonBase>
);

/* ---------------------------------------------------------- inspector */

const shapeName = (s: TableShape) => TABLE_KINDS.find((k) => k.kind === s)?.label ?? "Square";

const ShapeChips = ({ value }: { value: TableShape }) => (
    <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1, mt: 0.5, mb: 1 }}>
        {TABLE_KINDS.map((k) => {
            const on = k.kind === value;
            return (
                <ButtonBase
                    key={k.kind}
                    aria-pressed={on}
                    sx={{
                        height: 48,
                        borderRadius: "4px",
                        border: `1px solid ${on ? floorStatus.seated.fill : appColors.textSecondary}`,
                        bgcolor: on ? floorStatus.seated.fill : appColors.surface,
                        color: on ? "#fff" : appColors.textPrimary,
                        fontSize: 14,
                        fontWeight: 500,
                    }}
                >
                    {k.label}
                </ButtonBase>
            );
        })}
    </Box>
);

const Field = ({ label, value }: { label: string; value: string }) => (
    <Box sx={{ mb: 1.5 }}>
        <Typography sx={{ fontSize: 13, color: appColors.textSecondary, mb: 0.5 }}>{label}</Typography>
        <Box
            sx={{
                height: 48,
                px: 1.5,
                display: "flex",
                alignItems: "center",
                bgcolor: appColors.fieldFill,
                borderBottom: `2px solid ${appColors.textSecondary}`,
                borderRadius: "4px 4px 0 0",
            }}
        >
            <Typography sx={{ fontSize: 17, color: appColors.textPrimary }}>{value}</Typography>
        </Box>
    </Box>
);

const RotateRow = ({ degrees }: { degrees: number }) => (
    <Box
        sx={{
            display: "flex",
            alignItems: "center",
            border: `1px solid ${appColors.textSecondary}`,
            borderRadius: "4px",
            overflow: "hidden",
        }}
    >
        <ButtonBase aria-label="Rotate left" sx={{ width: 48, height: 48 }}>
            <RotateLeftIcon sx={{ fontSize: 22 }} />
        </ButtonBase>
        <Typography sx={{ minWidth: 56, textAlign: "center", fontSize: 17 }}>{degrees}°</Typography>
        <ButtonBase aria-label="Rotate right" sx={{ width: 48, height: 48 }}>
            <RotateRightIcon sx={{ fontSize: 22 }} />
        </ButtonBase>
    </Box>
);

export const BuilderInspector = ({
    tables,
    selected,
    item,
    refuseDelete,
}: {
    tables: LiveTable[];
    selected?: LiveTable;
    /** A barrier, region or label is selected instead of a table. */
    item?: Furniture;
    /** The table has an open order on the live floor. */
    refuseDelete?: boolean;
}) => {
    const real = tables.filter((t) => !isStool(t));
    const seats = tables.reduce((n, t) => n + t.seats, 0);

    if (item) {
        return (
            <PanelShell>
                <PanelTitle
                    status={<PanelHeading>Selected</PanelHeading>}
                    title={item.kind === "label" ? "Label" : item.kind === "region" ? "Region" : "Barrier"}
                    sub={ROOM.name}
                />
                <PanelSection>
                    {item.kind !== "barrier" && <Field label="Text" value={item.text ?? ""} />}
                    <PanelRow label="Rotate">
                        <RotateRow degrees={0} />
                    </PanelRow>
                    <PanelRow label="Size">
                        {item.w} × {item.h}
                    </PanelRow>
                </PanelSection>
                <PanelActions>
                    <PanelButton tone="outline">Duplicate</PanelButton>
                    <PanelButton tone="danger">Delete</PanelButton>
                </PanelActions>
            </PanelShell>
        );
    }

    if (!selected) {
        return (
            <PanelShell>
                <PanelTitle
                    status={<PanelHeading>Room</PanelHeading>}
                    title={ROOM.name}
                    sub={`${real.length} tables · ${tables.length - real.length} stools · ${seats} seats`}
                />
                <PanelSection heading="Tables" flush grow>
                    {real.slice(0, 8).map((t) => (
                        <PanelListRow
                            key={t.id}
                            primary={`Table ${t.num}`}
                            secondary={shapeName(t.shape)}
                            trailing={<Typography sx={{ fontSize: 14, color: appColors.textSecondary }}>{t.seats} seats</Typography>}
                        />
                    ))}
                </PanelSection>
            </PanelShell>
        );
    }

    return (
        <PanelShell>
            <PanelTitle
                status={<PanelHeading>Selected</PanelHeading>}
                title={`Table ${selected.num}`}
                sub={`${shapeName(selected.shape)} · ${selected.seats} seats`}
            />
            <PanelSection>
                <Field label="Number" value={selected.num} />
                <Typography sx={{ fontSize: 13, color: appColors.textSecondary }}>Shape</Typography>
                <ShapeChips value={selected.shape} />
                <PanelRow label="Seats">
                    <PanelStepper value={selected.seats} />
                </PanelRow>
                <Box sx={{ height: 8 }} />
                <PanelRow label="Rotate">
                    <RotateRow degrees={selected.shape === "diamond" ? 45 : 0} />
                </PanelRow>
                {refuseDelete && (
                    <PanelNotice tone="alert" title={`Table ${selected.num} has an open order.`}>
                        It can be moved or reshaped. It cannot be deleted until the order is closed or moved to another table.
                    </PanelNotice>
                )}
            </PanelSection>
            <PanelActions>
                <PanelButton tone="outline">Duplicate</PanelButton>
                <PanelButton tone="danger" disabled={refuseDelete}>
                    Delete
                </PanelButton>
            </PanelActions>
        </PanelShell>
    );
};

/* ------------------------------------------------------------- overlays */

/** The selection box: an outline, four handles to resize and one above to rotate. */
export const SelectionBox = ({ x, y, w, h, scale }: { x: number; y: number; w: number; h: number; scale: number }) => {
    const handle = {
        position: "absolute" as const,
        width: 14,
        height: 14,
        bgcolor: floorStatus.free.border,
        border: "2px solid #fff",
        borderRadius: "3px",
    };
    return (
        <Box
            aria-hidden
            sx={{
                position: "absolute",
                left: x * scale - 4,
                top: y * scale - 4,
                width: w * scale + 8,
                height: h * scale + 8,
                border: `2px solid ${floorStatus.free.border}`,
                borderRadius: "6px",
                pointerEvents: "none",
            }}
        >
            <Box sx={{ ...handle, left: -8, top: -8 }} />
            <Box sx={{ ...handle, right: -8, top: -8 }} />
            <Box sx={{ ...handle, left: -8, bottom: -8 }} />
            <Box sx={{ ...handle, right: -8, bottom: -8 }} />
            <Box
                sx={{
                    position: "absolute",
                    left: "50%",
                    top: -26,
                    width: 2,
                    height: 22,
                    bgcolor: floorStatus.free.border,
                    transform: "translateX(-50%)",
                }}
            />
            <Box
                sx={{
                    ...handle,
                    left: "50%",
                    top: -36,
                    borderRadius: "50%",
                    bgcolor: "#fff",
                    border: `2px solid ${floorStatus.free.border}`,
                    transform: "translateX(-50%)",
                }}
            />
        </Box>
    );
};

/** The menu a long press raises. A right-click raises the same one. */
export const LongPressMenu = ({ x, y, scale, title, items }: { x: number; y: number; scale: number; title: string; items: string[] }) => (
    <Box
        role="menu"
        aria-label={title}
        sx={{
            position: "absolute",
            left: x * scale,
            top: y * scale,
            width: 232,
            bgcolor: appColors.surface,
            boxShadow: "0 6px 24px rgba(0,0,0,0.28)",
            zIndex: 5,
        }}
    >
        <Typography
            sx={{
                px: 2,
                py: 1.25,
                fontSize: 12,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: appColors.textSecondary,
                borderBottom: `1px solid ${appColors.divider}`,
            }}
        >
            {title}
        </Typography>
        {items.map((label, i) => (
            <ButtonBase
                key={label}
                role="menuitem"
                sx={{
                    width: "100%",
                    height: 52,
                    px: 2,
                    justifyContent: "flex-start",
                    fontSize: 16,
                    color: label === "Delete" ? "#b91c1c" : appColors.textPrimary,
                    borderTop: i === 0 ? "none" : `1px solid ${appColors.divider}`,
                }}
            >
                {label}
            </ButtonBase>
        ))}
    </Box>
);

/** Where a long press landed: a ring that fills while the finger is held down. */
export const PressRing = ({ x, y, scale }: { x: number; y: number; scale: number }) => (
    <Box
        aria-hidden
        sx={{
            position: "absolute",
            left: x * scale - 28,
            top: y * scale - 28,
            width: 56,
            height: 56,
            borderRadius: "50%",
            border: `3px solid ${floorInk.selection}`,
            bgcolor: "rgba(25,29,25,0.12)",
            zIndex: 4,
        }}
    />
);

/* --------------------------------------------------------------- screen */

const TopAction = ({ children, dim }: { children: string; dim?: boolean }) => (
    <ButtonBase sx={{ height: 48, px: 1.5, fontSize: 13, letterSpacing: "0.06em", color: dim ? "rgba(255,255,255,0.45)" : "#fff" }}>
        {children}
    </ButtonBase>
);

const UnsavedBand = ({ changes }: { changes: number }) => (
    <Box
        role="status"
        sx={{
            flexShrink: 0,
            minHeight: 48,
            pl: 2,
            display: "flex",
            alignItems: "center",
            gap: 1.25,
            bgcolor: "#fef3c7",
            borderBottom: "1px solid #d97706",
            color: "#78350f",
        }}
    >
        <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "#d97706", flexShrink: 0 }} />
        <Typography sx={{ fontSize: 15, flex: 1 }}>
            <b>
                {changes} unsaved {changes === 1 ? "change" : "changes"}.
            </b>{" "}
            Changes do not reach the live floor until saved.
        </Typography>
        <ButtonBase sx={{ height: 48, px: 2, fontSize: 13, fontWeight: 500, letterSpacing: "0.06em", color: "#78350f" }}>
            DISCARD
        </ButtonBase>
    </Box>
);

export interface RoomBuilderProps {
    tables?: LiveTable[];
    furniture?: Furniture[];
    room?: { w: number; h: number };
    selectedId?: string;
    selectedItem?: Furniture;
    /** How many changes are waiting on SAVE. 0 is a saved room. */
    unsaved?: number;
    /** The green band V1 shows after SAVE. */
    justSaved?: boolean;
    refuseDelete?: boolean;
    paletteActive?: string;
    ghosts?: LiveTable[];
    overlay?: (scale: number) => ReactNode;
    flag?: { need: DataNeed; text?: ReactNode };
    /** A tap on a table. The stories are still; the tables prototype selects with it. */
    onSelect?: (id: string) => void;
}

export const RoomBuilderScreen = ({
    tables = emptyRoom,
    furniture = roomFurniture,
    room,
    selectedId,
    selectedItem,
    unsaved = 0,
    justSaved,
    refuseDelete,
    paletteActive,
    ghosts,
    overlay,
    flag,
    onSelect,
}: RoomBuilderProps) => {
    const selected = tables.find((t) => t.id === selectedId);
    return (
        <>
            {flag && <StoryFlag need={flag.need}>{flag.text}</StoryFlag>}
            <AppShell
                title="Table Chart"
                active="tablechart"
                topBarRight={
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                        <TopAction dim={unsaved === 0}>UNDO</TopAction>
                        <TopAction dim>REDO</TopAction>
                    </Box>
                }
                actionBar={<ChartActionBar room={ROOM.name} saveTone={unsaved > 0 ? "primary" : "disabled"} />}
            >
                <Box sx={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 0 }}>
                    {justSaved && <SaveConfirmationBanner message="Table layout saved successfully!" />}
                    {unsaved > 0 && <UnsavedBand changes={unsaved} />}
                    <Box sx={{ flex: 1, display: "flex", minHeight: 0 }}>
                        <BuilderPalette active={paletteActive} />
                        <LiveFloor tables={tables} furniture={furniture} room={room} editor grid ghosts={ghosts} onSelect={onSelect}>
                            {(scale) => (
                                <>
                                    {selected && <SelectionBox x={selected.x} y={selected.y} w={selected.w} h={selected.h} scale={scale} />}
                                    {selectedItem && (
                                        <SelectionBox
                                            x={selectedItem.x}
                                            y={selectedItem.y}
                                            w={selectedItem.w}
                                            h={selectedItem.h}
                                            scale={scale}
                                        />
                                    )}
                                    {overlay?.(scale)}
                                </>
                            )}
                        </LiveFloor>
                        <BuilderInspector tables={tables} selected={selected} item={selectedItem} refuseDelete={refuseDelete} />
                    </Box>
                </Box>
            </AppShell>
        </>
    );
};

/**
 * **A screen too small for the builder.** Matt set this limit on Dec 22: the
 * editor has a minimum size, there is no table editor on a phone, and nothing
 * smaller than roughly a 14-inch tablet should try. So below the minimum the
 * builder does not open half-working. It says why, and offers the two things
 * that do work at this size: the live floor, and the list of tables.
 */
export const BuilderTooSmall = ({ flag }: { flag?: { need: DataNeed; text?: ReactNode } }) => (
    <>
        {flag && <StoryFlag need={flag.need}>{flag.text}</StoryFlag>}
        <AppShell
            title="Table Chart"
            active="tablechart"
            topBarRight={null}
            actionBar={<ChartActionBar room={ROOM.name} saveTone="disabled" />}
        >
            <Box sx={{ height: "100%", display: "grid", placeItems: "center", bgcolor: floorInk.canvas }}>
                <Box
                    sx={{
                        width: 520,
                        p: 4,
                        bgcolor: appColors.surface,
                        border: `1px solid ${appColors.divider}`,
                        borderRadius: "4px",
                        textAlign: "center",
                    }}
                >
                    <AspectRatioIcon sx={{ fontSize: 56, color: appColors.textSecondary }} />
                    <Typography sx={{ fontSize: 24, color: appColors.textPrimary, mt: 1 }}>
                        The room builder needs a bigger screen
                    </Typography>
                    <Typography sx={{ fontSize: 16, color: appColors.textSecondary, mt: 1, mb: 3, lineHeight: 1.5 }}>
                        Moving and resizing tables takes more room than this screen has. Open Table Chart on a 14-inch tablet or a computer.
                        You can still see this room and its tables here.
                    </Typography>
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                        <PanelButton tone="primary">See the live floor</PanelButton>
                        <PanelButton tone="outline">See the table list</PanelButton>
                    </Box>
                </Box>
            </Box>
        </AppShell>
    </>
);
