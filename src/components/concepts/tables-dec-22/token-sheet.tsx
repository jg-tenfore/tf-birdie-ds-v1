import type { ReactNode } from "react";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import { appColors } from "@/theme/app-replica-tokens";
import { PanelButton, PanelListRow, PanelStepper } from "./floor-panel";
import { TableToken } from "./table-token";
import { type LiveTable, emptyRoom } from "./tables-data";
import {
    type DataNeed,
    type FloorPalette,
    type StatusTone,
    type TableState,
    TOUCH_FLOOR,
    contrast,
    dataNeed,
    floorInk,
    floorStatus,
    pillTone,
    thresholds,
    v1Greens,
    v2Status,
} from "./tables-tokens";

/**
 * **The table token, as a spec.** Five sheets, each 1280×800, each answering
 * one question a developer or a reviewer asks about the token:
 *
 * - what does it look like in every state, and which states can ship;
 * - which shapes and sizes does it come in;
 * - how small can it get before a line has to go;
 * - how big is the thing a finger hits;
 * - what colours is it, and can the text on them be read.
 *
 * The tokens on these sheets are the same `TableToken` the floor mockups draw.
 * Nothing here is a picture of one.
 */

/* ---------------------------------------------------------------- frame */

export const NeedTag = ({ need, small }: { need: DataNeed; small?: boolean }) => (
    <Box
        component="span"
        data-need={need}
        sx={{
            display: "inline-block",
            px: small ? 0.75 : 1,
            borderRadius: 999,
            bgcolor: dataNeed[need].bg,
            color: dataNeed[need].text,
            fontSize: small ? 11.5 : 12.5,
            fontWeight: 700,
            lineHeight: small ? "18px" : "22px",
            whiteSpace: "nowrap",
        }}
    >
        {dataNeed[need].label}
    </Box>
);

/** A spec sheet: V1's slate bar with the sheet's name, and the floor's canvas under it. */
export const SheetFrame = ({ title, sub, right, children }: { title: string; sub: string; right?: ReactNode; children: ReactNode }) => (
    <Box sx={{ width: 1280, height: 800, display: "flex", flexDirection: "column", bgcolor: floorInk.canvas, overflow: "hidden" }}>
        <Box
            sx={{
                height: 64,
                flexShrink: 0,
                px: 3,
                display: "flex",
                alignItems: "center",
                gap: 2,
                bgcolor: appColors.slate,
                color: "#fff",
            }}
        >
            <Typography sx={{ fontSize: 20, fontWeight: 500 }}>{title}</Typography>
            <Typography sx={{ fontSize: 15, color: "rgba(255,255,255,0.78)", flex: 1 }}>{sub}</Typography>
            {right}
        </Box>
        <Box sx={{ flex: 1, minHeight: 0, p: 3, display: "flex", flexDirection: "column" }}>{children}</Box>
    </Box>
);

const Card = ({ children, sx }: { children: ReactNode; sx?: object }) => (
    <Box sx={{ bgcolor: appColors.surface, border: `1px solid ${appColors.divider}`, borderRadius: "4px", ...sx }}>{children}</Box>
);

const Name = ({ children }: { children: ReactNode }) => (
    <Typography sx={{ fontSize: 15, fontWeight: 500, color: appColors.textPrimary, lineHeight: 1.3 }}>{children}</Typography>
);

const Small = ({ children, sx }: { children: ReactNode; sx?: object }) => (
    <Typography sx={{ fontSize: 13, color: appColors.textSecondary, lineHeight: 1.35, ...sx }}>{children}</Typography>
);

/* ------------------------------------------------------------ specimens */

const four = (patch: Partial<LiveTable>): LiveTable => ({
    id: `spec-${patch.num ?? "4"}-${patch.state ?? "free"}-${patch.seatedMin ?? 0}-${patch.guests ?? 0}`,
    num: "4",
    shape: "square",
    seats: 4,
    x: 0,
    y: 0,
    w: 124,
    h: 124,
    state: "free",
    ...patch,
});

const seated = (patch: Partial<LiveTable>): LiveTable =>
    four({ state: "seated", party: "Marissa Chen", guests: 3, server: "SC", seatedMin: 24, items: 5, total: 67, ...patch });

interface StateSpec {
    table: LiveTable;
    name: string;
    says: string;
    need: DataNeed;
}

const STATES: StateSpec[] = [
    { table: four({}), name: "Free", says: "White, green outline, grey chairs.", need: "have" },
    { table: seated({}), name: "Seated", says: "An order is open. Server, seats taken, minutes, total.", need: "have" },
    {
        table: seated({ seatedMin: 12, items: 0, total: 0, guests: 2 }),
        name: "Seated, no order",
        says: `${thresholds.noOrder} minutes in and nothing ordered.`,
        need: "confirm",
    },
    { table: seated({ seatedMin: 71 }), name: "Long table", says: `Past ${thresholds.long} minutes. Amber pill.`, need: "confirm" },
    { table: seated({ seatedMin: 94 }), name: "Very long", says: `Past ${thresholds.veryLong} minutes. Red pill.`, need: "confirm" },
    { table: seated({ guests: 5 }), name: "One chair extra", says: "Five on a four-top. The fifth chair is amber.", need: "have" },
    {
        table: seated({ guests: 2, closedSeats: 1 }),
        name: "A guest left early",
        says: "A closed seat is a dashed, empty chair.",
        need: "have",
    },
    {
        table: {
            ...seated({ num: "9", guests: 10, seatedMin: 6, items: 2, total: 38 }),
            shape: "rectangle",
            w: 216,
            h: 124,
            seats: 12,
            mergedFrom: ["9", "10"],
        },
        name: "Two tables joined",
        says: "One order across two tables. The seam stays.",
        need: "confirm",
    },
    { table: seated({ state: "check", seatedMin: 58 }), name: "Check requested", says: "Orange. The check is down.", need: "confirm" },
    { table: seated({ state: "paid", seatedMin: 63 }), name: "Paid, still sitting", says: "Pale green. Nearly free.", need: "new" },
    {
        table: four({ state: "bussing", note: "Left at 12:36" }),
        name: "Needs bussing",
        says: "Grey, dashed. Empty, not ready.",
        need: "new",
    },
    {
        table: four({ state: "out", note: "Wobbly leg" }),
        name: "Out of service",
        says: "Grey hatch. Taken off the floor.",
        need: "confirm",
    },
    {
        table: four({ state: "reserved", hold: { time: "1:00", name: "Okonkwo", size: 4 } }),
        name: "Reserved",
        says: "Held for a booking. V1 has no bookings.",
        need: "new",
    },
];

const Specimen = ({ spec }: { spec: StateSpec }) => (
    <Card sx={{ px: 1.25, pt: 0.5, pb: 1, display: "flex", flexDirection: "column", alignItems: "center", minWidth: 0 }}>
        <Box sx={{ height: 122, display: "grid", placeItems: "center" }}>
            <TableToken table={spec.table} scale={spec.table.w > 124 ? 0.86 : 0.92} inline />
        </Box>
        <Box sx={{ width: "100%", textAlign: "center" }}>
            <Name>{spec.name}</Name>
            <Small sx={{ minHeight: 35 }}>{spec.says}</Small>
            <Box sx={{ mt: 0.25 }}>
                <NeedTag need={spec.need} small />
            </Box>
        </Box>
    </Card>
);

/** **Every state.** Thirteen drawings of the same table, and what each would need to exist. */
export const StatesSheet = () => (
    <SheetFrame
        title="The table token"
        sub="Every state, on the same four-top"
        right={
            <Box sx={{ display: "flex", gap: 1 }}>
                <NeedTag need="have" />
                <NeedTag need="confirm" />
                <NeedTag need="new" />
            </Box>
        }
    >
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: 1.25 }}>
            {STATES.map((s) => (
                <Specimen key={s.name} spec={s} />
            ))}
            <Card sx={{ p: 2, gridColumn: "span 2", display: "flex", flexDirection: "column", justifyContent: "center", gap: 0.75 }}>
                <Name>How to read a seated table</Name>
                <Small>
                    <b>4</b> is the table. <b>SC · 3/4</b> is the server, and seats taken of seats there. <b>24m · $67</b> is minutes since
                    the order opened, and the total. Filled chairs are the seats active on the order.
                </Small>
                <Small>
                    Seated means an order is open on the table. A green tag can be drawn from what V1 stores today. An amber tag cannot, and
                    is not in the Jan 22 set.
                </Small>
            </Card>
        </Box>
    </SheetFrame>
);

/* --------------------------------------------------------------- shapes */

const pick = (num: string) => emptyRoom.find((t) => t.num === num) as LiveTable;

const SHAPES: { table: LiveTable; name: string; note: string; guests: number; span: number }[] = [
    { table: pick("B1"), name: "Bar stool", note: "One seat. The stool is the seat.", guests: 1, span: 3 },
    { table: pick("13"), name: "Two-top", note: "Square, chairs top and bottom.", guests: 2, span: 4 },
    { table: pick("1"), name: "Four-top", note: "Square.", guests: 3, span: 4 },
    { table: pick("5"), name: "Round four", note: "Round.", guests: 2, span: 4 },
    { table: pick("17"), name: "Booth", note: "Long, seats on the two long sides only.", guests: 4, span: 4 },
    { table: pick("19"), name: "Diamond four", note: "A square turned 45°. The text stays level.", guests: 4, span: 6 },
    { table: pick("12"), name: "Oval six", note: "Oval.", guests: 5, span: 5 },
    { table: pick("15"), name: "Round six", note: "Round.", guests: 6, span: 5 },
    { table: pick("9"), name: "Long six", note: "Long.", guests: 4, span: 6 },
    { table: pick("11"), name: "Long eight", note: "Long. Room for the party’s name.", guests: 7, span: 8 },
];

const SHAPE_SCALE = 0.72;

const ShapePair = ({ s }: { s: (typeof SHAPES)[number] }) => {
    const free = { ...s.table, x: 0, y: 0 };
    const taken: LiveTable = {
        ...free,
        id: `${free.id}-on`,
        state: "seated",
        party: "Priya Raman",
        guests: s.guests,
        server: "JL",
        seatedMin: 38,
        items: 5,
        total: 112,
    };
    return (
        <Card sx={{ p: 1.5, gridColumn: `span ${s.span}`, minWidth: 0, display: "flex", flexDirection: "column", gap: 0.75 }}>
            {/* A diamond is wider than its box once turned, so it gets more room between the pair. */}
            <Box
                sx={{
                    height: 146,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: free.shape === "diamond" ? 7 : 2,
                }}
            >
                <TableToken table={free} scale={SHAPE_SCALE} inline />
                <TableToken table={taken} scale={SHAPE_SCALE} inline />
            </Box>
            <Box>
                <Name>
                    {s.name}{" "}
                    <Box component="span" sx={{ fontWeight: 400, color: appColors.textSecondary }}>
                        · {s.table.seats} {s.table.seats === 1 ? "seat" : "seats"}
                    </Box>
                </Name>
                <Small>{s.note}</Small>
            </Box>
        </Card>
    );
};

const ShapeNote = ({ span, title, children }: { span: number; title: string; children: ReactNode }) => (
    <Card
        sx={{ p: 2, gridColumn: `span ${span}`, minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 0.5 }}
    >
        <Name>{title}</Name>
        <Small>{children}</Small>
    </Card>
);

/** **Shapes and sizes.** The five shapes and the sizes a room uses, free and seated. */
export const ShapesSheet = () => (
    <SheetFrame
        title="The table token"
        sub="Shapes and sizes, free and seated, near the size the floor draws them"
        right={<NeedTag need="have" />}
    >
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(20, minmax(0, 1fr))", gap: 1.5 }}>
            {SHAPES.slice(0, 4).map((s) => (
                <ShapePair key={s.name} s={s} />
            ))}
            <ShapeNote span={5} title="Generated, not drawn">
                Every table is one of five shapes at a width and a height, with a seat count. Chairs are placed by a rule, so there is
                nothing to illustrate and no library of pictures to keep.
            </ShapeNote>
            {SHAPES.slice(4, 8).map((s) => (
                <ShapePair key={s.name} s={s} />
            ))}
            {SHAPES.slice(8).map((s) => (
                <ShapePair key={s.name} s={s} />
            ))}
            <ShapeNote span={6} title="The chair count is the capacity">
                A table set to six in Table Chart has six chairs here. Chairs fill as seats become active on the order, so a host reads
                three of four without reading a number.
            </ShapeNote>
        </Box>
    </SheetFrame>
);

/* --------------------------------------------------------- minimum size */

const LADDER: { scale: number; where: string; shows: string }[] = [
    { scale: 1, where: "A small room", shows: "Number, server and seats, time and total" },
    { scale: 0.87, where: "Main Dining, no panel", shows: "Number, server and seats, time and total" },
    { scale: 0.745, where: "Main Dining, panel open", shows: "Number, server and seats, time" },
    { scale: 0.6, where: "A room half again as big", shows: "Number and time" },
    { scale: 0.48, where: "A room twice as big", shows: "Number and time" },
    { scale: 0.36, where: "Too far", shows: "Number only" },
];

const ladderTable = seated({ seatedMin: 38, total: 143 });
const ladderEight: LiveTable = {
    ...seated({ num: "11", guests: 7, party: "Priya Raman", total: 413 }),
    shape: "rectangle",
    w: 250,
    h: 126,
    seats: 8,
};
const ladderStool: LiveTable = {
    ...pick("B1"),
    x: 0,
    y: 0,
    state: "seated",
    party: "Fiona Doyle",
    guests: 1,
    server: "BT",
    seatedMin: 18,
    items: 2,
    total: 24,
};

/**
 * **Minimum size.** The drawing scales with the room. The text does not: it
 * stays 11.5px and 16px, and a line is dropped when it no longer fits.
 */
export const MinimumSizeSheet = () => (
    <SheetFrame title="The table token" sub="Minimum size: the drawing shrinks, the text does not" right={<NeedTag need="have" />}>
        <Card sx={{ p: 2, flex: 1, display: "flex", flexDirection: "column" }}>
            <Box sx={{ display: "grid", gridTemplateColumns: "130px repeat(6, 1fr)", alignItems: "center", rowGap: 1, flex: 1 }}>
                <Small>Room scale</Small>
                {LADDER.map((l) => (
                    <Box key={l.scale} sx={{ textAlign: "center" }}>
                        <Name>{Math.round(l.scale * 100)}%</Name>
                        <Small>{l.where}</Small>
                    </Box>
                ))}

                <Name>Long eight</Name>
                {LADDER.map((l) => (
                    <Box key={l.scale} sx={{ display: "grid", placeItems: "center", height: 100 }}>
                        <TableToken table={ladderEight} scale={l.scale * 0.66} inline />
                    </Box>
                ))}

                <Name>Four-top</Name>
                {LADDER.map((l) => (
                    <Box key={l.scale} sx={{ display: "grid", placeItems: "center", height: 130 }}>
                        <TableToken table={ladderTable} scale={l.scale} inline />
                    </Box>
                ))}

                <Name>Bar stool</Name>
                {LADDER.map((l) => (
                    <Box key={l.scale} sx={{ display: "grid", placeItems: "center", height: 78 }}>
                        <TableToken table={ladderStool} scale={l.scale} inline />
                    </Box>
                ))}

                <Small>Four-top shows</Small>
                {LADDER.map((l) => (
                    <Small key={l.scale} sx={{ textAlign: "center", px: 0.75 }}>
                        {l.shows}
                    </Small>
                ))}

                <Small>Stool is</Small>
                {LADDER.map((l) => {
                    const px = Math.round(72 * l.scale);
                    const under = px < TOUCH_FLOOR;
                    return (
                        <Small
                            key={l.scale}
                            sx={{ textAlign: "center", color: under ? "#b91c1c" : appColors.textSecondary, fontWeight: under ? 700 : 400 }}
                        >
                            {px}px{under ? ` · under ${TOUCH_FLOOR}` : ""}
                        </Small>
                    );
                })}
            </Box>
        </Card>
        <Box sx={{ mt: 1.5, display: "flex", gap: 1.5 }}>
            <Card sx={{ p: 2, flex: 1 }}>
                <Name>Text never goes under 11.5px</Name>
                <Small>
                    When a line stops fitting it is dropped, in this order: the party’s name, the total, the server and seats, the time. The
                    long eight is drawn at two thirds here so six fit across.
                </Small>
            </Card>
            <Card sx={{ p: 2, flex: 1 }}>
                <Name>The floor stops shrinking at {TOUCH_FLOOR}px</Name>
                <Small>
                    A bar stool is the smallest thing on a floor. Once a room would make it smaller than {TOUCH_FLOOR}px, the room scrolls
                    instead of shrinking further.
                </Small>
            </Card>
        </Box>
    </SheetFrame>
);

/* -------------------------------------------------------- touch targets */

const TouchBox = ({ table, scale, label }: { table: LiveTable; scale: number; label: string }) => {
    const w = Math.round(table.w * scale);
    const h = Math.round(table.h * scale);
    return (
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
            <Box sx={{ height: 150, display: "grid", placeItems: "center" }}>
                <Box sx={{ position: "relative" }}>
                    <TableToken table={table} scale={scale} inline />
                    {/* The whole token is the target: body and chairs. */}
                    <Box
                        sx={{ position: "absolute", inset: 0, border: "1.5px dashed #2563eb", borderRadius: "4px", pointerEvents: "none" }}
                    />
                    {/* 48×48, centred, for comparison. */}
                    <Box
                        sx={{
                            position: "absolute",
                            left: "50%",
                            top: "50%",
                            width: TOUCH_FLOOR,
                            height: TOUCH_FLOOR,
                            transform: "translate(-50%, -50%)",
                            border: "1.5px solid #db2777",
                            pointerEvents: "none",
                        }}
                    />
                </Box>
            </Box>
            <Name>{label}</Name>
            <Small>
                {w} × {h}px
            </Small>
        </Box>
    );
};

const GESTURES: { gesture: string; floor: string; builder: string }[] = [
    { gesture: "Tap", floor: "Select the table. The panel shows it.", builder: "Select the table. The inspector shows it." },
    { gesture: "Tap again", floor: "Open the table’s order. OPEN ORDER does the same.", builder: "Nothing." },
    { gesture: "Drag", floor: "Nothing. Tables do not move on the live floor.", builder: "Move the table. It snaps to the grid." },
    { gesture: "Long press", floor: "Nothing in the Jan 22 set.", builder: "The same menu a right-click opens." },
    { gesture: "Hover", floor: "Nothing, anywhere.", builder: "Nothing, anywhere." },
];

/** **Touch targets.** The whole token is tappable, and the smallest one is still over 48px. */
export const TouchSheet = () => (
    <SheetFrame
        title="The table token"
        sub={`Touch: ${TOUCH_FLOOR}px or more, no hover, long press where a mouse would right-click`}
        right={<NeedTag need="have" />}
    >
        <Box sx={{ display: "flex", gap: 1.5, flex: 1, minHeight: 0 }}>
            <Card sx={{ p: 2, width: 520, display: "flex", flexDirection: "column" }}>
                <Name>What a finger hits</Name>
                <Small>
                    At the size the floor draws them with the panel open. Blue dashes are the tap target. The pink square is {TOUCH_FLOOR} ×{" "}
                    {TOUCH_FLOOR}.
                </Small>
                <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", alignItems: "center", mb: 1 }}>
                    <TouchBox table={ladderStool} scale={0.745} label="Bar stool" />
                    <TouchBox table={{ ...pick("13"), x: 0, y: 0 }} scale={0.745} label="Two-top" />
                    <TouchBox table={ladderTable} scale={0.745} label="Four-top" />
                </Box>
                <Box sx={{ mt: 1.5, pt: 2, borderTop: `1px solid ${appColors.divider}`, flex: 1 }}>
                    <Name>The panel’s controls, at real size</Name>
                    <Small>A button is 56px tall, a list row 56px, each stepper button 48 × 48.</Small>
                    <Box sx={{ mt: 1.5, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, alignItems: "center" }}>
                        <PanelButton>Open order</PanelButton>
                        <Box sx={{ justifySelf: "start" }}>
                            <PanelStepper value={4} />
                        </Box>
                    </Box>
                    <Box
                        sx={{ mt: 1, mx: -2, borderTop: `1px solid ${appColors.divider}`, borderBottom: `1px solid ${appColors.divider}` }}
                    >
                        <PanelListRow primary="Table 6 · Finch" secondary="Mateo Ruiz · $287.00" trailing={<Small>1h 11</Small>} />
                    </Box>
                </Box>
                <Small>
                    Stools sit {Math.round(27 * 0.745)}px apart, so two neighbours never share a target. The bottom row of buttons is 72px.
                </Small>
            </Card>
            <Card sx={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
                <Box sx={{ p: 2, pb: 1 }}>
                    <Name>What each gesture does</Name>
                    <Small>
                        Nothing depends on hover or on a right-click. Everything a long press offers is also a button in the panel.
                    </Small>
                </Box>
                <Box sx={{ display: "grid", gridTemplateColumns: "120px 1fr 1fr", borderTop: `1px solid ${appColors.divider}` }}>
                    {["Gesture", "Live floor", "Room builder"].map((h) => (
                        <Typography
                            key={h}
                            sx={{
                                px: 2,
                                py: 1,
                                fontSize: 12,
                                letterSpacing: "0.08em",
                                textTransform: "uppercase",
                                color: appColors.textSecondary,
                                bgcolor: appColors.canvas,
                            }}
                        >
                            {h}
                        </Typography>
                    ))}
                    {GESTURES.flatMap((g) =>
                        [g.gesture, g.floor, g.builder].map((cell, i) => (
                            <Typography
                                key={`${g.gesture}-${i}`}
                                sx={{
                                    px: 2,
                                    py: 1.5,
                                    fontSize: 14.5,
                                    lineHeight: 1.35,
                                    fontWeight: i === 0 ? 500 : 400,
                                    color: cell.startsWith("Nothing") ? appColors.textSecondary : appColors.textPrimary,
                                    borderTop: `1px solid ${appColors.divider}`,
                                }}
                            >
                                {cell}
                            </Typography>
                        )),
                    )}
                </Box>
                <Box sx={{ p: 2, mt: "auto", bgcolor: "#eef2ff", borderTop: "1px solid #c7d2fe" }}>
                    <Typography sx={{ fontSize: 14, color: "#312e81", lineHeight: 1.4 }}>
                        <b>From the Dec 22 call.</b> Matt said a right-click and a long press are the same thing, so one menu serves a mouse
                        and a finger, and that nothing should need hover.
                    </Typography>
                </Box>
            </Card>
        </Box>
    </SheetFrame>
);

/* --------------------------------------------------------------- colour */

const Chip = ({ tone }: { tone?: StatusTone }) => {
    if (!tone) return <Small>Not in V2</Small>;
    const ratio = contrast(tone.fill, tone.text);
    const ok = ratio >= 4.5;
    return (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
            <Box
                sx={{
                    width: 92,
                    height: 44,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: "8px",
                    bgcolor: tone.fill,
                    border: `2px ${tone.dashed ? "dashed" : "solid"} ${tone.border}`,
                    color: tone.text,
                    fontSize: 11.5,
                    fontWeight: 700,
                }}
            >
                SC · 3/4
            </Box>
            <Box>
                <Typography sx={{ fontSize: 13, fontFamily: "Roboto Mono, monospace", color: appColors.textPrimary, lineHeight: 1.3 }}>
                    {tone.fill.toLowerCase()}
                </Typography>
                <Typography sx={{ fontSize: 13, fontWeight: 700, color: ok ? "#15803d" : "#b91c1c", lineHeight: 1.3 }}>
                    {ratio.toFixed(1)}:1 {ok ? "passes" : "fails"}
                </Typography>
            </Box>
        </Box>
    );
};

const ROWS: { state: TableState; need: DataNeed }[] = [
    { state: "free", need: "have" },
    { state: "seated", need: "have" },
    { state: "check", need: "confirm" },
    { state: "paid", need: "new" },
    { state: "bussing", need: "new" },
    { state: "out", need: "confirm" },
    { state: "reserved", need: "new" },
];

const PillChip = ({ bg, text, label }: { bg: string; text: string; label: string }) => (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Box
            component="span"
            sx={{ px: "7px", borderRadius: 999, bgcolor: bg, color: text, fontSize: 11.5, fontWeight: 700, lineHeight: "18px" }}
        >
            {label}
        </Box>
        <Typography sx={{ fontSize: 13, color: appColors.textSecondary }}>{contrast(bg, text).toFixed(1)}:1</Typography>
    </Box>
);

/**
 * **Colours and contrast.** Three palettes side by side, with the contrast of
 * the text on each fill worked out by the page rather than typed in. AA for
 * text this small is 4.5:1.
 */
export const ColourSheet = () => {
    const palettes: { name: string; note: string; get: (s: TableState) => StatusTone | undefined }[] = [
        {
            name: "V2, as it is",
            note: "Copied from V2’s floor style",
            get: (s) => (v2Status as Partial<FloorPalette>)[s] as StatusTone | undefined,
        },
        { name: "Used in these mockups", note: "V2, with two fills darkened", get: (s) => floorStatus[s] },
        { name: "V1’s own greens", note: "From colours V1 already ships", get: (s) => v1Greens[s] },
    ];
    const cell = {
        px: 2,
        py: 0.75,
        borderTop: `1px solid ${appColors.divider}`,
        alignSelf: "stretch",
        display: "flex",
        alignItems: "center",
    };
    return (
        <SheetFrame title="The table token" sub="Colours, and whether the text on them can be read (AA is 4.5:1 at this size)">
            <Card sx={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
                <Box sx={{ display: "grid", gridTemplateColumns: "200px repeat(3, 1fr)", alignItems: "center", flex: 1 }}>
                    <Box sx={{ bgcolor: appColors.canvas, alignSelf: "stretch" }} />
                    {palettes.map((p) => (
                        <Box key={p.name} sx={{ px: 2, py: 1, bgcolor: appColors.canvas, alignSelf: "stretch" }}>
                            <Name>{p.name}</Name>
                            <Small>{p.note}</Small>
                        </Box>
                    ))}
                    {ROWS.flatMap((r) => [
                        <Box key={`${r.state}-name`} sx={{ ...cell, gap: 1, justifyContent: "space-between" }}>
                            <Name>{floorStatus[r.state].label}</Name>
                            <NeedTag need={r.need} small />
                        </Box>,
                        ...palettes.map((p) => (
                            <Box key={`${r.state}-${p.name}`} sx={cell}>
                                <Chip tone={p.get(r.state)} />
                            </Box>
                        )),
                    ])}
                </Box>
            </Card>
            <Box sx={{ mt: 1.5, display: "flex", gap: 1.5 }}>
                <Card sx={{ p: 2, flex: 1.3 }}>
                    <Name>Why two of V2’s fills were darkened</Name>
                    <Small>
                        White text on V2’s seated green is {contrast(v2Status.seated.fill, "#ffffff").toFixed(1)}:1 and on its check orange{" "}
                        {contrast(v2Status.check.fill, "#ffffff").toFixed(1)}:1. Both are under 4.5:1 for text this small. One step darker
                        in the same family gives {contrast(floorStatus.seated.fill, "#ffffff").toFixed(1)}:1 and{" "}
                        {contrast(floorStatus.check.fill, "#ffffff").toFixed(1)}:1. V2 would want the same fix.
                    </Small>
                </Card>
                <Card sx={{ p: 2, flex: 1, display: "flex", flexDirection: "column", gap: 0.75 }}>
                    <Name>Time pills</Name>
                    <PillChip {...pillTone.warn} label={`1h 11 · past ${thresholds.long} min`} />
                    <PillChip {...pillTone.alert} label={`1h 34 · past ${thresholds.veryLong} min`} />
                </Card>
                <Card sx={{ p: 2, flex: 1 }}>
                    <Name>Colour is never the only signal</Name>
                    <Small>
                        Check, paid, bussing and out each carry a word. Out is hatched and bussing is dashed, so they differ in grey too.
                    </Small>
                </Card>
            </Box>
        </SheetFrame>
    );
};
