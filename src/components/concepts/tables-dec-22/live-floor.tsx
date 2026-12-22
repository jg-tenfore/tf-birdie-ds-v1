import { type ReactNode, useLayoutEffect, useRef, useState } from "react";

import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import { appColors } from "@/theme/app-replica-tokens";
import { LegendSwatch, TableToken, type TokenDetail, type TokenFit } from "./table-token";
import {
    type DetachedOrder,
    type Furniture,
    type LiveTable,
    type RoomTab,
    NOW,
    ROOM,
    formatSeated,
    money,
    statusCounts,
} from "./tables-data";
import { type FloorPalette, type TableState, floorInk, floorStatus } from "./tables-tokens";

/**
 * **The live floor.** The room Table Chart laid out, fitted to whatever the
 * screen leaves it, with a token on every table.
 *
 * ## Fitting
 *
 * The room is measured in floor units and scaled to the canvas, the way V1's
 * `TableChartRoom` does it: `clientWidth`, not a bounding rect, so a scaled
 * Storybook viewport does not shrink it twice. What differs is that the scale
 * is handed to each token instead of being applied as one CSS transform, so
 * the tokens can keep their text at a readable size while everything else
 * shrinks. See `table-token.tsx`.
 *
 * The scale is capped just over 1. A room with four tables in it should not
 * blow up to fill a tablet.
 */

const PAD = 18;
const MAX_SCALE = 1.04;

export interface LiveFloorProps {
    tables: LiveTable[];
    furniture?: Furniture[];
    palette?: FloorPalette;
    detail?: TokenDetail;
    selectedId?: string;
    onSelect?: (id: string) => void;
    /** Tables to fade back: not mine, too small for the party, not a place to move to. */
    dim?: (t: LiveTable) => boolean;
    fit?: Record<string, TokenFit>;
    /** The editor's grid. The live floor is plain. */
    grid?: boolean;
    editor?: boolean;
    /** Where a table used to be: a dashed outline, for a move or a split. */
    ghosts?: LiveTable[];
    /** Drawn over the room, in the room's own box. Gets the scale to place things in floor units. */
    children?: (scale: number) => ReactNode;
    room?: { w: number; h: number };
}

export const LiveFloor = ({
    tables,
    furniture = [],
    palette = floorStatus,
    detail = "info",
    selectedId,
    onSelect,
    dim,
    fit,
    grid,
    editor,
    ghosts = [],
    children,
    room = ROOM,
}: LiveFloorProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const [box, setBox] = useState({ w: 0, h: 0 });
    useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return;
        const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    const scale = box.w && box.h ? Math.min((box.w - PAD * 2) / room.w, (box.h - PAD * 2) / room.h, MAX_SCALE) : 0;

    return (
        <Box
            ref={ref}
            data-floor
            sx={{
                flex: 1,
                minWidth: 0,
                minHeight: 0,
                position: "relative",
                overflow: "hidden",
                bgcolor: floorInk.canvas,
                backgroundImage: grid
                    ? `linear-gradient(${floorInk.grid} 1px, transparent 1px), linear-gradient(90deg, ${floorInk.grid} 1px, transparent 1px)`
                    : undefined,
                backgroundSize: grid ? `${24 * (scale || 1)}px ${24 * (scale || 1)}px` : undefined,
                backgroundPosition: grid ? `${(box.w - room.w * scale) / 2}px ${(box.h - room.h * scale) / 2}px` : undefined,
            }}
        >
            {scale > 0 && (
                <Box
                    sx={{
                        position: "absolute",
                        left: (box.w - room.w * scale) / 2,
                        top: (box.h - room.h * scale) / 2,
                        width: room.w * scale,
                        height: room.h * scale,
                    }}
                >
                    {furniture.map((f) => (
                        <FurnitureView key={f.id} item={f} scale={scale} />
                    ))}

                    {ghosts.map((g) => (
                        <Box
                            key={`ghost-${g.id}`}
                            aria-hidden
                            sx={{
                                position: "absolute",
                                left: (g.x + 16) * scale,
                                top: (g.y + 16) * scale,
                                width: (g.w - 32) * scale,
                                height: (g.h - 32) * scale,
                                border: `2px dashed ${floorInk.editorLine}`,
                                borderRadius: g.shape === "circle" || g.shape === "oval" ? "50%" : "8px",
                                display: "grid",
                                placeItems: "center",
                                color: floorInk.label,
                                fontSize: 14,
                                fontWeight: 700,
                            }}
                        >
                            {g.num}
                        </Box>
                    ))}

                    {tables.map((t) => (
                        <TableToken
                            key={t.id}
                            table={t}
                            scale={scale}
                            palette={palette}
                            detail={detail}
                            editor={editor}
                            selected={t.id === selectedId}
                            dimmed={dim?.(t)}
                            fit={fit?.[t.id]}
                            onSelect={onSelect ? () => onSelect(t.id) : undefined}
                        />
                    ))}

                    {children?.(scale)}
                </Box>
            )}
        </Box>
    );
};

const FurnitureView = ({ item, scale }: { item: Furniture; scale: number }) => {
    const at = { position: "absolute" as const, left: item.x * scale, top: item.y * scale };

    if (item.kind === "barrier") {
        return (
            <Box
                aria-hidden
                sx={{ ...at, width: item.w * scale, height: item.h * scale, bgcolor: floorInk.barrier, borderRadius: "3px" }}
            />
        );
    }

    if (item.kind === "region") {
        return (
            <Box
                sx={{
                    ...at,
                    width: item.w * scale,
                    height: item.h * scale,
                    bgcolor: item.tint ?? floorInk.regionFill,
                    border: `1px dashed ${floorInk.regionLine}`,
                    borderRadius: "10px",
                }}
            >
                {item.text && (
                    <Typography sx={{ position: "absolute", left: 8, top: 4, fontSize: 12, fontWeight: 700, color: floorInk.label }}>
                        {item.text}
                    </Typography>
                )}
            </Box>
        );
    }

    return (
        <Box
            sx={{
                ...at,
                minWidth: item.w * scale,
                height: 22,
                px: 1,
                display: "grid",
                placeItems: "center",
                border: "1px dashed rgba(0,0,0,0.35)",
                borderRadius: "3px",
            }}
        >
            <Typography sx={{ fontSize: 12, lineHeight: 1, color: floorInk.label }}>{item.text}</Typography>
        </Box>
    );
};

/* ---------------------------------------------------------------- strip */

/**
 * The one band this proposal adds above the floor: 56px, between the app bar
 * and the room. Height is the scarce thing on a 1280×800 tablet, so it carries
 * everything at once (the legend or the room tabs on the left, a filter and the
 * clock on the right) and nothing else is added anywhere.
 */
export const FloorStrip = ({ left, right }: { left?: ReactNode; right?: ReactNode }) => (
    <Box
        sx={{
            flexShrink: 0,
            height: 56,
            px: 2,
            display: "flex",
            alignItems: "center",
            gap: 2,
            bgcolor: appColors.surface,
            borderBottom: `1px solid ${appColors.divider}`,
        }}
    >
        <Box sx={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center", gap: 2.5, overflow: "hidden" }}>{left}</Box>
        {right}
    </Box>
);

export const FloorClock = () => (
    <Typography sx={{ fontSize: 14, fontWeight: 500, color: appColors.textSecondary, whiteSpace: "nowrap" }}>{NOW.label}</Typography>
);

/** Each status in the room, with how many tables are in it. Only statuses asked for are shown. */
export const FloorLegend = ({
    tables,
    states,
    palette = floorStatus,
    extra,
}: {
    tables: LiveTable[];
    states: TableState[];
    palette?: FloorPalette;
    extra?: ReactNode;
}) => {
    const counts = statusCounts(tables);
    return (
        <Box data-floor-legend sx={{ display: "flex", alignItems: "center", gap: 2.5, flexWrap: "nowrap" }}>
            {states.map((s) => (
                <Box key={s} sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                    <LegendSwatch tone={palette[s]} />
                    <Typography sx={{ fontSize: 14, color: appColors.textSecondary, whiteSpace: "nowrap" }}>
                        {palette[s].label}{" "}
                        <Box component="b" sx={{ color: appColors.textPrimary }}>
                            {counts[s]}
                        </Box>
                    </Typography>
                </Box>
            ))}
            {extra}
        </Box>
    );
};

/** A legend entry that is not a table status: a pill, and what it means. */
export const LegendPill = ({ bg, text, sample, label }: { bg: string; text: string; sample: string; label: ReactNode }) => (
    <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
        <Box
            component="span"
            sx={{ px: "6px", borderRadius: 999, bgcolor: bg, color: text, fontSize: 11.5, fontWeight: 700, lineHeight: "16px" }}
        >
            {sample}
        </Box>
        <Typography sx={{ fontSize: 14, color: appColors.textSecondary, whiteSpace: "nowrap" }}>{label}</Typography>
    </Box>
);

/**
 * Rooms as tabs, each with how full it is.
 *
 * Today the room is the middle button of the bottom bar and its list is a sheet
 * of eleven names, eight of them rooms nobody laid out. A host choosing where
 * to send a party needs the count beside the name. Rooms that will not fit go
 * behind **More**, which opens the same sheet V1 already has.
 */
export const RoomTabs = ({ rooms, active, more }: { rooms: RoomTab[]; active: string; more?: number }) => (
    <Box role="tablist" aria-label="Rooms" sx={{ display: "flex", alignItems: "stretch", gap: 1, height: 56 }}>
        {rooms.map((r) => {
            const on = r.name === active;
            const full = r.open === r.tables;
            return (
                <ButtonBase
                    key={r.name}
                    role="tab"
                    aria-selected={on}
                    sx={{
                        minWidth: 112,
                        px: 1.5,
                        flexDirection: "column",
                        alignItems: "flex-start",
                        justifyContent: "center",
                        borderBottom: `3px solid ${on ? floorStatus.seated.fill : "transparent"}`,
                        borderTop: "3px solid transparent",
                    }}
                >
                    <Typography sx={{ fontSize: 14, fontWeight: on ? 700 : 500, color: appColors.textPrimary, whiteSpace: "nowrap" }}>
                        {r.name}
                    </Typography>
                    <Typography sx={{ fontSize: 12, color: full ? "#b91c1c" : appColors.textSecondary, whiteSpace: "nowrap" }}>
                        {r.open} of {r.tables} open{full ? " · full" : ""}
                    </Typography>
                </ButtonBase>
            );
        })}
        {more ? (
            <ButtonBase sx={{ px: 1.5, gap: 0.25, borderTop: "3px solid transparent", borderBottom: "3px solid transparent" }}>
                <Typography sx={{ fontSize: 14, fontWeight: 500, color: appColors.textSecondary, whiteSpace: "nowrap" }}>
                    {more} more
                </Typography>
                <ExpandMoreIcon sx={{ fontSize: 20, color: appColors.textSecondary }} />
            </ButtonBase>
        ) : null}
    </Box>
);

/** Two choices, one of them on. 48px tall, like every other target here. */
export const SegmentedToggle = ({ options, value }: { options: string[]; value: string }) => (
    <Box
        role="group"
        sx={{ display: "flex", border: `1px solid ${appColors.textSecondary}`, borderRadius: "4px", overflow: "hidden", flexShrink: 0 }}
    >
        {options.map((o) => {
            const on = o === value;
            return (
                <ButtonBase
                    key={o}
                    aria-pressed={on}
                    sx={{
                        height: 48,
                        px: 2,
                        bgcolor: on ? appColors.slate : appColors.surface,
                        color: on ? "#fff" : appColors.textPrimary,
                        fontSize: 13,
                        fontWeight: 500,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        whiteSpace: "nowrap",
                    }}
                >
                    {o}
                </ButtonBase>
            );
        })}
    </Box>
);

/* ----------------------------------------------------------------- tray */

/**
 * **Orders with no table.** Today these are the `Detached 27699` boxes that
 * pile into the corner of a room called `[Detached Tables]`. Here they are a
 * tray along the bottom of every room: a party waiting for a table, or a tab
 * that never sat down. Nothing about the data changes. It is the same order
 * with no table on it, shown where the host is already looking.
 */
export const DetachedTray = ({
    orders,
    selectedId,
    onSelect,
}: {
    orders: DetachedOrder[];
    selectedId?: string;
    onSelect?: (id: string) => void;
}) => (
    <Box
        data-detached-tray
        sx={{
            flexShrink: 0,
            height: 80,
            px: 2,
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            bgcolor: appColors.surface,
            borderTop: `1px solid ${appColors.divider}`,
        }}
    >
        <Box sx={{ width: 104, flexShrink: 0 }}>
            <Typography
                sx={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: appColors.textSecondary, lineHeight: 1.3 }}
            >
                Not on a table
            </Typography>
            <Typography sx={{ fontSize: 20, color: appColors.textPrimary, lineHeight: 1.2 }}>{orders.length}</Typography>
        </Box>
        {orders.map((o) => {
            const on = o.id === selectedId;
            return (
                <ButtonBase
                    key={o.id}
                    onClick={() => onSelect?.(o.id)}
                    aria-pressed={on}
                    sx={{
                        height: 56,
                        minWidth: 208,
                        px: 1.5,
                        gap: 1.5,
                        justifyContent: "space-between",
                        borderRadius: "4px",
                        border: `2px ${on ? "solid" : "dashed"} ${on ? floorInk.selection : floorStatus.seated.fill}`,
                        bgcolor: on ? "#dcfce7" : appColors.surface,
                        textAlign: "left",
                    }}
                >
                    <Box sx={{ minWidth: 0 }}>
                        <Typography sx={{ fontSize: 15, fontWeight: 500, color: appColors.textPrimary, whiteSpace: "nowrap" }}>
                            {o.party}
                        </Typography>
                        <Typography sx={{ fontSize: 12, color: appColors.textSecondary, whiteSpace: "nowrap" }}>
                            {o.guests} {o.guests === 1 ? "guest" : "guests"} · {formatSeated(o.minutes)} · {o.server}
                        </Typography>
                    </Box>
                    <Typography sx={{ fontSize: 15, color: appColors.textPrimary }}>{o.total ? money(o.total) : "No items"}</Typography>
                </ButtonBase>
            );
        })}
    </Box>
);
