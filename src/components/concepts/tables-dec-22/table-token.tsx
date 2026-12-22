import type { ReactNode } from "react";

import Box from "@mui/material/Box";

import { chairPositions, clampSeats } from "@/components/screens/restaurant/floor-plan";
import { type LiveTable, formatSeated, hasNoOrder, isStool, longLevel, moneyShort, surname } from "./tables-data";
import { type FloorPalette, type StatusTone, floorInk, floorStatus, pillTone } from "./tables-tokens";

/**
 * **The table token.** One table on the floor: its body, its chairs, and as
 * much about the party as the body has room for.
 *
 * ## Why it is not `FloorElementView`
 *
 * V1's `FloorElementView` (in `floor-plan.tsx`) draws one flat fill and a
 * number, which is all an editor needs. This draws a status fill and border,
 * chairs that fill as seats are taken, and up to three lines of text. The seat
 * geometry is still V1's: `chairPositions` is imported, not copied, so a
 * six-top here has its chairs exactly where Table Chart puts them.
 *
 * ## Geometry scales, text does not
 *
 * The room is fitted to whatever the screen leaves it, so a table's size in
 * pixels changes when the side panel opens. The body and chairs scale with the
 * room. The text does not: it is always 11.5px or larger, and when the body
 * gets too small for a line, **the line is dropped** rather than shrunk.
 *
 * - **Three lines** (body about 56px across or more): number, server and
 *   seats taken, time seated. A body 76px across adds the total after the time,
 *   and a group table adds the party's surname.
 * - **Two lines**: number and time.
 * - **One line**: the number. Nothing smaller than that is tappable anyway.
 *
 * Whatever was dropped is one tap away in the side panel.
 *
 * ## Chairs are the capacity
 *
 * Chair count is the table's seat count from the builder. A filled chair is a
 * seat active on the order, which is the one piece of seating data Matt said
 * exists today (Dec 22). A hollow chair is a seat that was opened and closed.
 * A chair past the table's capacity is drawn in amber: somebody pulled one up.
 */

export type TokenDetail = "shapes" | "info";
export type TokenFit = "best" | "fits";

const CHAIR = 12;
const CHAIR_R = 2.5;
const INSET = 16;

const NUM = { fontSize: 16, fontWeight: 800, lineHeight: "18px" } as const;
const LINE = { fontSize: 11.5, fontWeight: 700, lineHeight: "14px", whiteSpace: "nowrap" } as const;

const Pill = ({ tone, children }: { tone: keyof typeof pillTone; children: ReactNode }) => (
    <Box
        component="span"
        sx={{
            ...LINE,
            display: "inline-block",
            px: "5px",
            borderRadius: 999,
            bgcolor: pillTone[tone].bg,
            color: pillTone[tone].text,
        }}
    >
        {children}
    </Box>
);

/** How much of a body's bounding box text can use: a circle's chord is shorter away from its middle. */
const usable = (shape: LiveTable["shape"]) => (shape === "circle" ? 0.8 : shape === "oval" ? 0.8 : shape === "diamond" ? 0.68 : 0.94);

interface TokenLine {
    text: string;
    kind?: "number" | "small-number";
    pill?: keyof typeof pillTone;
}

/** The lines a table shows, top to bottom, for the room it has. */
function tokenLines(t: LiveTable, detail: TokenDetail, uw: number, uh: number): TokenLine[] {
    const tier = uw >= 56 && uh >= 50 ? 3 : uw >= 40 && uh >= 34 ? 2 : 1;
    const open = t.state === "seated" || t.state === "check" || t.state === "paid";
    const number: TokenLine = {
        text: t.mergedFrom ? t.mergedFrom.join(" + ") : t.num,
        kind: tier === 1 && uw < 40 ? "small-number" : "number",
    };
    if (tier === 1) return [number];

    // Step 1 says what today's box says, and no more: the name and the total.
    if (detail === "shapes") {
        if (!open || !t.party) return [number];
        const total = { text: moneyShort(t.total ?? 0) };
        return tier === 3 ? [number, { text: surname(t.party) }, total] : [number, total];
    }

    const who = `${t.server} · ${t.guests}/${t.seats}`;
    const time = formatSeated(t.seatedMin ?? 0);
    const long = longLevel(t);

    switch (t.state) {
        case "seated": {
            const clock: TokenLine = hasNoOrder(t)
                ? { text: tier === 3 ? "No order" : time, pill: "warn" }
                : long !== "ok"
                  ? { text: time, pill: long }
                  : { text: uw >= 76 && !isStool(t) ? `${time} · ${moneyShort(t.total ?? 0)}` : time };
            if (tier === 2) return [number, clock];
            return [number, { text: uw >= 124 && t.party ? `${surname(t.party)} · ${who}` : who }, clock];
        }
        case "check":
            return tier === 3 ? [number, { text: who }, { text: `CHECK · ${time}` }] : [number, { text: "CHECK" }];
        case "paid":
            return tier === 3 ? [number, { text: who }, { text: "PAID" }] : [number, { text: "PAID" }];
        case "bussing":
            return [number, { text: "BUS" }];
        case "out":
            return [number, { text: "OUT" }];
        case "reserved":
            if (!t.hold) return [number];
            return tier === 3
                ? [number, { text: t.hold.time }, { text: `${t.hold.name} · ${t.hold.size}` }]
                : [number, { text: t.hold.time }];
        default:
            return [number];
    }
}

const TokenLineView = ({ line }: { line: TokenLine }) => {
    if (line.kind) return <Box sx={{ ...NUM, fontSize: line.kind === "small-number" ? 14 : 16 }}>{line.text}</Box>;
    if (line.pill) return <Pill tone={line.pill}>{line.text}</Pill>;
    return <Box sx={LINE}>{line.text}</Box>;
};

export interface TableTokenProps {
    table: LiveTable;
    /** Pixels per floor unit. */
    scale: number;
    palette?: FloorPalette;
    detail?: TokenDetail;
    /** Editor look: white body, grey outline, no status. */
    editor?: boolean;
    selected?: boolean;
    dimmed?: boolean;
    fit?: TokenFit;
    /** A tone that replaces the status tone, for one-off spec drawings. */
    tone?: StatusTone;
    /** Place it yourself: skips the absolute positioning the floor uses. */
    inline?: boolean;
    onSelect?: () => void;
}

export const TableToken = ({
    table: t,
    scale,
    palette = floorStatus,
    detail = "info",
    editor,
    selected,
    dimmed,
    fit,
    tone: toneOverride,
    inline,
    onSelect,
}: TableTokenProps) => {
    const bare = isStool(t);
    const tone: StatusTone = editor
        ? { fill: floorInk.editorBody, border: floorInk.editorLine, text: floorInk.selection, label: "" }
        : (toneOverride ?? palette[t.state]);

    const seats = clampSeats(t.seats);
    const taken = editor || detail === "shapes" ? 0 : Math.min(t.guests ?? 0, 16);
    const closed = editor ? 0 : (t.closedSeats ?? 0);
    const chairCount = Math.max(seats, taken + closed);
    const chairs = bare ? [] : chairPositions(t.shape, chairCount, t.w, t.h, t.seatOrientation);

    const inset = bare ? 0 : INSET;
    const bodyW = t.w - inset * 2;
    const bodyH = t.h - inset * 2;
    const k = usable(t.shape);
    const lines: TokenLine[] = editor ? [{ text: t.num, kind: "number" }] : tokenLines(t, detail, bodyW * scale * k, bodyH * scale * k);

    // On a light body a taken chair takes the status colour; on a filled body it matches the body.
    const takenFill = tone.fill.toLowerCase() === "#ffffff" ? palette.chairTaken : tone.border;
    const hatchId = `hatch-${t.id}`;
    const round = t.shape === "circle" || t.shape === "oval";
    const stroke = { stroke: tone.border, strokeWidth: 2, vectorEffect: "non-scaling-stroke" as const };
    const dash = tone.dashed ? { strokeDasharray: "6 4" } : {};
    const ring = selected ? floorInk.selection : fit ? floorInk.fit : undefined;

    return (
        <Box
            role={onSelect ? "button" : undefined}
            tabIndex={onSelect ? 0 : undefined}
            aria-label={`${bare ? "Bar" : "Table"} ${t.num}, ${tone.label || "table"}`}
            aria-pressed={onSelect ? Boolean(selected) : undefined}
            data-table={t.num}
            data-state={t.state}
            onClick={onSelect}
            onKeyDown={onSelect ? (e) => (e.key === "Enter" || e.key === " ") && onSelect() : undefined}
            sx={{
                position: inline ? "relative" : "absolute",
                left: inline ? undefined : t.x * scale,
                top: inline ? undefined : t.y * scale,
                width: t.w * scale,
                height: t.h * scale,
                flexShrink: 0,
                cursor: onSelect ? "pointer" : "default",
                opacity: dimmed ? 0.32 : 1,
                transform: t.shape === "diamond" ? "rotate(45deg)" : undefined,
                transition: "opacity 100ms linear",
                outline: "none",
                "&:focus-visible": { outline: `2px solid ${floorInk.selection}`, outlineOffset: 4 },
            }}
        >
            <Box
                component="svg"
                viewBox={`0 0 ${t.w} ${t.h}`}
                sx={{ display: "block", width: "100%", height: "100%", overflow: "visible" }}
            >
                {tone.hatched && (
                    <defs>
                        <pattern id={hatchId} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                            <rect width="10" height="10" fill={tone.fill} />
                            <rect width="4" height="10" fill="rgba(107,114,128,0.28)" />
                        </pattern>
                    </defs>
                )}

                {chairs.map((c, i) => {
                    const extra = i >= seats;
                    const isTaken = i < taken;
                    const isClosed = !isTaken && i < taken + closed;
                    const fill = extra
                        ? "#d97706"
                        : isTaken
                          ? takenFill
                          : isClosed
                            ? "none"
                            : t.state === "out"
                              ? "#d1d5db"
                              : palette.chair;
                    return (
                        <rect
                            key={i}
                            x={c.x - CHAIR / 2}
                            y={c.y - CHAIR / 2}
                            width={CHAIR}
                            height={CHAIR}
                            rx={CHAIR_R}
                            fill={fill}
                            stroke={isClosed ? palette.chairTaken : "none"}
                            strokeWidth={isClosed ? 1.5 : 0}
                            strokeDasharray={isClosed ? "3 2" : undefined}
                            transform={`rotate(${c.rotate} ${c.x} ${c.y})`}
                        />
                    );
                })}

                {round ? (
                    <ellipse
                        cx={t.w / 2}
                        cy={t.h / 2}
                        rx={bodyW / 2 - 1}
                        ry={bodyH / 2 - 1}
                        fill={tone.hatched ? `url(#${hatchId})` : tone.fill}
                        {...stroke}
                        {...dash}
                    />
                ) : (
                    <rect
                        x={inset + 1}
                        y={inset + 1}
                        width={bodyW - 2}
                        height={bodyH - 2}
                        rx={8}
                        fill={tone.hatched ? `url(#${hatchId})` : tone.fill}
                        {...stroke}
                        {...dash}
                    />
                )}

                {/* Two tables pushed together keep a seam, so the floor still shows there are two. */}
                {t.mergedFrom &&
                    [inset + 3, t.h - inset - 3 - (t.h - inset * 2) * 0.16].map((y) => (
                        <line
                            key={y}
                            x1={t.w / 2}
                            y1={y}
                            x2={t.w / 2}
                            y2={y + (t.h - inset * 2) * 0.16}
                            stroke={tone.text}
                            strokeOpacity={0.6}
                            strokeWidth={2}
                            vectorEffect="non-scaling-stroke"
                        />
                    ))}
            </Box>

            <Box
                sx={{
                    position: "absolute",
                    inset: inset * scale,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "1px",
                    color: tone.text,
                    textAlign: "center",
                    pointerEvents: "none",
                    transform: t.shape === "diamond" ? "rotate(-45deg)" : undefined,
                }}
            >
                {lines.map((line, i) => (
                    <TokenLineView key={i} line={line} />
                ))}
            </Box>

            {ring && (
                <Box
                    aria-hidden
                    sx={{
                        position: "absolute",
                        inset: bare ? -5 : inset * scale - 7,
                        border: `${fit === "fits" && !selected ? "2px dashed" : "3px solid"} ${ring}`,
                        borderRadius: round ? "50%" : "13px",
                        pointerEvents: "none",
                    }}
                />
            )}
        </Box>
    );
};

/** A status as it appears in the legend: the table's own fill and border, in miniature. */
export const LegendSwatch = ({ tone }: { tone: StatusTone }) => (
    <Box
        aria-hidden
        sx={{
            width: 16,
            height: 16,
            flexShrink: 0,
            borderRadius: "5px",
            bgcolor: tone.fill,
            border: `2px ${tone.dashed ? "dashed" : "solid"} ${tone.border}`,
            backgroundImage: tone.hatched
                ? "repeating-linear-gradient(45deg, rgba(107,114,128,0.3) 0 3px, transparent 3px 7px)"
                : undefined,
        }}
    />
);
