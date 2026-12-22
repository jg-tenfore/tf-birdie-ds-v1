import { useState, type ReactNode } from "react";

import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import AddIcon from "@mui/icons-material/Add";
import BlockIcon from "@mui/icons-material/Block";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";

import { MobileFilterTabs } from "@/components/mobile/mobile-parts";
import {
    MobileActionArea,
    MobileAppBar,
    MobilePrimary,
    MobileScreen,
    MobileSecondary,
    MobileSecondaryRow,
} from "@/components/mobile/mobile-shell";
import { MobileTableOrder, MobileTables } from "@/components/mobile/screens/mobile-tables";
import { posCategory } from "@/data/pos-inventory";
import { appColors } from "@/theme/app-replica-tokens";
import {
    formatSeated,
    formatSeatedLong,
    hasNoOrder,
    isOpen,
    isStool,
    longLevel,
    ME,
    money,
    otherRooms,
    ROOM,
    roomCounts,
    servers,
    sinceLabel,
    surname,
    tableName,
    type LiveTable,
} from "./tables-data";
import { floorStatus, pillTone, type FloorPalette, type StatusTone } from "./tables-tokens";

/**
 * **Tables on the phone: a list, not a floor.**
 *
 * The floor plan does not narrow. Shrink the room to 402px and every table is
 * too small to hit; crop it and half the room is off screen. Development set
 * the same limit on the Dec 22 call: no floor map and no editor on a phone, a
 * list instead. So the phone gets the tables as rows, grouped the way a server
 * thinks about them: mine first, everyone else's after.
 *
 * This is the step V1's phone is missing today. `Prototypes/Mobile/Tables`
 * opens on the menu and assumes you arrived with a table in hand. Here you pick
 * the table, look at it, and only then go on to the order screen that already
 * exists.
 *
 * Everything on a row is something an open order already carries: the table,
 * who holds it, what is on it, how many seats are active, how long it has been
 * open, and the total. The status colours are the review's floor palette, so a
 * table is the same colour on the phone as on the tablet.
 */

/* ------------------------------------------------------------------ data */

const MENU = ["Grill", "Sandwiches", "Beer & Wine", "Beverages"].flatMap((l) => posCategory(l)?.items ?? []).map((i) => i.name);

const FALLBACK = ["Miller Lite", "Club Sandwich", "Fries", "Caesar Salad", "Iced Tea", "Burger"];

/** A few real menu names for a table, picked the same way every time. */
export const orderLines = (t: LiveTable): string[] => {
    const pool = MENU.length > 0 ? MENU : FALLBACK;
    const seed = [...t.id].reduce((a, c) => a + c.charCodeAt(0), 0);
    const names: string[] = [];
    for (let i = 0; names.length < Math.min(t.items ?? 0, 6) && i < pool.length; i += 1) {
        const name = pool[(seed * 7 + i * 5) % pool.length];
        if (!names.includes(name)) names.push(name);
    }
    return names;
};

/** "Mateo R", as a server's name is short on a row. */
const shortServer = (initials?: string) => {
    const name = servers[initials ?? ""]?.name;
    if (!name) return initials ?? "";
    const [first, last] = name.split(" ");
    return `${first} ${last?.[0] ?? ""}`.trim();
};

/** Check first, then the table that has been open longest. */
const byAttention = (a: LiveTable, b: LiveTable) =>
    Number(b.state === "check") - Number(a.state === "check") || (b.seatedMin ?? 0) - (a.seatedMin ?? 0);

/** How much of the path a screen shows: what an open order carries today, or where the path ends. */
export type PhoneScope = "jan22" | "later";

/* ----------------------------------------------------------------- token */

const HATCH = "repeating-linear-gradient(45deg, rgba(107,114,128,0.3) 0 3px, transparent 3px 7px)";

/**
 * The table, small: its shape, its number, and its status as a fill. The same
 * five shapes the room builder draws, so a diamond on the floor is a diamond in
 * the list.
 */
export const MiniToken = ({ table: t, tone, size = 44 }: { table: LiveTable; tone: StatusTone; size?: number }) => {
    const wide = t.shape === "rectangle" || t.shape === "oval";
    const diamond = t.shape === "diamond";
    const round = t.shape === "circle" || t.shape === "oval";
    const w = diamond ? size * 0.74 : wide ? size * 1.2 : isStool(t) ? size * 0.84 : size;
    const h = diamond ? size * 0.74 : wide ? size * 0.8 : isStool(t) ? size * 0.84 : size;
    return (
        <Box sx={{ width: size * 1.2, height: size, display: "grid", placeItems: "center", flexShrink: 0 }}>
            <Box
                sx={{
                    width: w,
                    height: h,
                    display: "grid",
                    placeItems: "center",
                    bgcolor: tone.fill,
                    backgroundImage: tone.hatched ? HATCH : undefined,
                    border: `2px ${tone.dashed ? "dashed" : "solid"} ${tone.border}`,
                    borderRadius: round ? "50%" : diamond ? "6px" : "8px",
                    transform: diamond ? "rotate(45deg)" : undefined,
                }}
            >
                <Typography
                    component="span"
                    sx={{
                        fontSize: t.num.length > 2 ? 13 : 15,
                        fontWeight: 700,
                        lineHeight: 1,
                        color: tone.text,
                        transform: diamond ? "rotate(-45deg)" : undefined,
                    }}
                >
                    {t.num}
                </Typography>
            </Box>
        </Box>
    );
};

const StatusPill = ({ tone, children }: { tone: StatusTone; children: ReactNode }) => (
    <Box
        component="span"
        sx={{
            display: "inline-flex",
            alignItems: "center",
            px: 1,
            minHeight: 22,
            borderRadius: 999,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            bgcolor: tone.fill,
            color: tone.text,
            border: `1.5px ${tone.dashed ? "dashed" : "solid"} ${tone.border}`,
        }}
    >
        {children}
    </Box>
);

const Seated = ({ table: t }: { table: LiveTable }) => {
    const level = longLevel(t);
    const pill = level === "ok" ? undefined : pillTone[level];
    return (
        <Stack
            direction="row"
            sx={{
                alignItems: "center",
                gap: 0.5,
                flexShrink: 0,
                px: pill ? 0.75 : 0,
                borderRadius: 999,
                bgcolor: pill?.bg,
                color: pill?.text ?? appColors.textSecondary,
            }}
        >
            <AccessTimeIcon sx={{ fontSize: 16 }} />
            <Typography sx={{ fontSize: 14, fontWeight: pill ? 700 : 400, lineHeight: "22px" }}>
                {formatSeated(t.seatedMin ?? 0)}
            </Typography>
        </Stack>
    );
};

/* ------------------------------------------------------------------- row */

/**
 * One table, as a row. The whole card is the target, 92px tall.
 *
 * Another server's table is quieter, not disabled: a server covers for a
 * colleague often enough that it has to open.
 */
export const TableRow = ({
    table: t,
    palette = floorStatus,
    quiet,
    onClick,
}: {
    table: LiveTable;
    palette?: FloorPalette;
    quiet?: boolean;
    onClick?: () => void;
}) => {
    const tone = palette[t.state];
    const open = isOpen(t);
    const lines = orderLines(t);
    const ink = quiet ? appColors.textSecondary : appColors.textPrimary;
    const checks = t.checks ?? 1;

    const second = open
        ? `${t.guests} ${t.guests === 1 ? "guest" : "guests"} · ${checks} ${checks === 1 ? "check" : "checks"}`
        : t.state === "reserved" && t.hold
          ? `${t.hold.time} PM · ${t.hold.name}, party of ${t.hold.size}`
          : (t.note ?? `${t.seats} ${t.seats === 1 ? "seat" : "seats"}`);

    return (
        <ButtonBase
            onClick={onClick}
            aria-label={`${tableName(t)}, ${tone.label}`}
            sx={{
                display: "flex",
                alignItems: "stretch",
                textAlign: "left",
                width: "100%",
                minHeight: 92,
                bgcolor: quiet ? "transparent" : appColors.surface,
                border: `1px solid ${appColors.divider}`,
                borderRadius: "10px",
                overflow: "hidden",
            }}
        >
            <Stack sx={{ width: 92, flexShrink: 0, alignItems: "center", justifyContent: "center", gap: 0.5, py: 1 }}>
                <MiniToken table={t} tone={tone} />
                <Stack direction="row" sx={{ alignItems: "center", gap: 0.25, color: appColors.textSecondary, maxWidth: 88 }}>
                    <PersonOutlineIcon sx={{ fontSize: 14 }} />
                    <Typography
                        sx={{ fontSize: 12.5, lineHeight: "16px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
                    >
                        {open ? shortServer(t.server) : "No server"}
                    </Typography>
                </Stack>
            </Stack>

            <Box sx={{ width: "1px", my: 1.5, bgcolor: appColors.divider, flexShrink: 0 }} />

            <Stack sx={{ flex: 1, minWidth: 0, px: 1.5, py: 1.25, justifyContent: "space-between", gap: 0.5 }}>
                <Stack direction="row" sx={{ alignItems: "flex-start", gap: 1 }}>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Stack direction="row" sx={{ alignItems: "center", gap: 0.75 }}>
                            <Typography
                                sx={{
                                    fontSize: 15,
                                    fontWeight: 600,
                                    lineHeight: "20px",
                                    color: ink,
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                }}
                            >
                                {open ? t.party : tableName(t)}
                            </Typography>
                            {t.state !== "seated" && <StatusPill tone={tone}>{tone.label}</StatusPill>}
                        </Stack>
                        <Typography
                            sx={{
                                fontSize: 13.5,
                                lineHeight: "18px",
                                color: open && hasNoOrder(t) ? pillTone.warn.text : appColors.textSecondary,
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                            }}
                        >
                            {open ? (lines.length > 0 ? lines.join(", ") : "Nothing on the order yet") : tone.label}
                        </Typography>
                    </Box>
                    {open && <Seated table={t} />}
                </Stack>

                <Stack direction="row" sx={{ alignItems: "baseline", justifyContent: "space-between", gap: 1 }}>
                    <Typography
                        sx={{
                            fontSize: 13.5,
                            lineHeight: "18px",
                            color: appColors.textSecondary,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                        }}
                    >
                        {second}
                    </Typography>
                    {open && (
                        <Typography sx={{ fontSize: 15, fontWeight: 600, lineHeight: "20px", color: ink, flexShrink: 0 }}>
                            {money(t.total ?? 0)}
                        </Typography>
                    )}
                </Stack>
            </Stack>
        </ButtonBase>
    );
};

const SectionHead = ({ title, aside }: { title: string; aside?: string }) => (
    <Stack direction="row" sx={{ alignItems: "baseline", justifyContent: "space-between", px: 1.5, pt: 2, pb: 0.75 }}>
        <Typography sx={{ fontSize: 15, color: appColors.textPrimary }}>{title}</Typography>
        {aside && <Typography sx={{ fontSize: 13.5, color: appColors.textSecondary }}>{aside}</Typography>}
    </Stack>
);

/* ----------------------------------------------------------------- sheets */

/**
 * The sheet takes the height its content needs, up to the whole screen less a
 * 48dp strip of scrim to tap out on, and scrolls past that. A fixed share of
 * the screen cut the last button off on the shortest handheld (360×720), where
 * the check-requested sheet needs all but that strip.
 */
const Sheet = ({ children, onDismiss }: { children: ReactNode; onDismiss?: () => void }) => (
    <Box sx={{ position: "absolute", inset: 0, zIndex: 30, display: "flex", flexDirection: "column" }}>
        <Box onClick={onDismiss} sx={{ flex: 1, minHeight: 48, bgcolor: "rgba(0,0,0,0.5)" }} />
        <Stack
            sx={{
                bgcolor: appColors.surface,
                borderRadius: "14px 14px 0 0",
                mt: "-14px",
                maxHeight: "calc(100% - 34px)",
                overflowY: "auto",
            }}
        >
            <Box sx={{ width: 32, height: 4, borderRadius: 2, bgcolor: appColors.divider, mx: "auto", mt: 1 }} />
            {children}
        </Stack>
    </Box>
);

const SheetHeader = ({ title, pill, sub, onClose }: { title: string; pill?: ReactNode; sub: string; onClose?: () => void }) => (
    <Stack direction="row" sx={{ alignItems: "center", pl: 2, pr: 0.5, pt: 0.5, pb: 1, borderBottom: `1px solid ${appColors.divider}` }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>
            <Stack direction="row" sx={{ alignItems: "center", gap: 1 }}>
                <Typography sx={{ fontSize: 20, fontWeight: 600, lineHeight: "26px", color: appColors.textPrimary }}>{title}</Typography>
                {pill}
            </Stack>
            <Typography sx={{ fontSize: 13.5, lineHeight: "18px", color: appColors.textSecondary }}>{sub}</Typography>
        </Box>
        <ButtonBase onClick={onClose} aria-label="Close" sx={{ width: 48, height: 48, borderRadius: "50%", color: appColors.textPrimary }}>
            <CloseIcon sx={{ fontSize: 22 }} />
        </ButtonBase>
    </Stack>
);

const Fact = ({ label, children }: { label: string; children: ReactNode }) => (
    <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", gap: 2, minHeight: 34 }}>
        <Typography sx={{ fontSize: 15, color: appColors.textSecondary }}>{label}</Typography>
        <Typography component="div" sx={{ fontSize: 15, fontWeight: 600, color: appColors.textPrimary, textAlign: "right" }}>
            {children}
        </Typography>
    </Stack>
);

const SheetOutline = ({ children, icon, onClick }: { children: ReactNode; icon?: ReactNode; onClick?: () => void }) => (
    <ButtonBase
        onClick={onClick}
        sx={{
            width: "100%",
            minHeight: 48,
            gap: 1,
            border: `1px solid ${appColors.grey}`,
            borderRadius: "4px",
            color: appColors.textPrimary,
            fontSize: 14,
            letterSpacing: "0.05em",
            textTransform: "uppercase",
        }}
    >
        {icon}
        {children}
    </ButtonBase>
);

/** Reservations a host could seat at a free table. Invented, and it needs data V1 does not have. */
const arriving = [
    { name: "Okonkwo, Adaeze", line: "1:00 PM · 4 · in 20 min · set aside Table 4" },
    { name: "Lindqvist, Per", line: "1:15 PM · 2 · in 35 min" },
];

/**
 * **The table, before the order.** The phone's version of the tablet's side
 * panel: the same facts in the same order, as a sheet that comes up from the
 * bottom, where the thumb is.
 *
 * `Open order` is the way on to the order screen that exists today. With
 * `scope="jan22"` the sheet holds only what an open order already carries. With
 * `scope="later"` it adds what needs new data or a decision: moving the order,
 * the check request, seating a reservation, taking a table out of service.
 */
export const TableSheet = ({
    table: t,
    palette = floorStatus,
    scope = "jan22",
    onOpen,
    onDismiss,
}: {
    table: LiveTable;
    palette?: FloorPalette;
    scope?: PhoneScope;
    onOpen?: () => void;
    onDismiss?: () => void;
}) => {
    const tone = palette[t.state];
    const open = isOpen(t);
    const later = scope === "later";
    const seats = isStool(t) ? "1 stool" : `${t.seats} seats`;
    return (
        <Sheet onDismiss={onDismiss}>
            <SheetHeader
                title={tableName(t)}
                pill={<StatusPill tone={tone}>{tone.label}</StatusPill>}
                sub={`${ROOM.name} · ${seats}`}
                onClose={onDismiss}
            />

            {open && (
                <Box sx={{ px: 2, pt: 1.5 }}>
                    <Typography sx={{ fontSize: 17, fontWeight: 600, color: appColors.textPrimary, mb: 0.5 }}>
                        {tableName(t)} · {surname(t.party ?? "")}
                    </Typography>
                    <Fact label="Server">{servers[t.server ?? ""]?.name ?? t.server}</Fact>
                    <Fact label="Guests">
                        {t.guests} of {t.seats}
                    </Fact>
                    <Fact label="Seated">
                        {formatSeatedLong(t.seatedMin ?? 0)} · since {sinceLabel(t.seatedMin ?? 0)}
                    </Fact>
                    <Fact label="Items">{t.items ? t.items : "None yet"}</Fact>
                    <Fact label="Total">{money(t.total ?? 0)}</Fact>
                    {orderLines(t).length > 0 && (
                        <Typography sx={{ fontSize: 13.5, lineHeight: "19px", color: appColors.textSecondary, mt: 0.5 }}>
                            {orderLines(t).join(", ")}
                        </Typography>
                    )}
                    {t.state === "check" && (
                        <Stack
                            direction="row"
                            sx={{
                                alignItems: "center",
                                gap: 1,
                                mt: 1.5,
                                px: 1.5,
                                minHeight: 44,
                                borderRadius: "8px",
                                bgcolor: pillTone.warn.bg,
                                color: pillTone.warn.text,
                            }}
                        >
                            <ReceiptLongOutlinedIcon sx={{ fontSize: 18 }} />
                            <Typography sx={{ fontSize: 14 }}>The table has asked for its check.</Typography>
                        </Stack>
                    )}
                </Box>
            )}

            {!open && t.state !== "free" && (
                <Box sx={{ px: 2, pt: 1.5 }}>
                    {t.state === "reserved" && t.hold && (
                        <>
                            <Fact label="Held for">{t.hold.time} PM</Fact>
                            <Fact label="Party">
                                {t.hold.name}, {t.hold.size}
                            </Fact>
                        </>
                    )}
                    {t.note && <Fact label={t.state === "out" ? "Why" : "Since"}>{t.note}</Fact>}
                </Box>
            )}

            {t.state === "free" && (
                <Stack sx={{ px: 2, pt: 2, gap: 1.5 }}>
                    <MobilePrimary tone="default" icon={<ReceiptLongOutlinedIcon sx={{ fontSize: 20 }} />} onClick={onOpen}>
                        Open an order
                    </MobilePrimary>
                    {later && (
                        <>
                            <Box>
                                <Typography
                                    sx={{
                                        fontSize: 12,
                                        letterSpacing: "0.08em",
                                        textTransform: "uppercase",
                                        color: appColors.textSecondary,
                                        mb: 0.75,
                                    }}
                                >
                                    Seat a reservation here
                                </Typography>
                                <Stack sx={{ gap: 1 }}>
                                    {arriving.map((r) => (
                                        <Stack
                                            key={r.name}
                                            direction="row"
                                            sx={{
                                                alignItems: "center",
                                                gap: 1,
                                                pl: 1.5,
                                                pr: 1,
                                                minHeight: 60,
                                                border: `1px solid ${appColors.divider}`,
                                                borderRadius: "8px",
                                            }}
                                        >
                                            <Box sx={{ flex: 1, minWidth: 0 }}>
                                                <Typography sx={{ fontSize: 15, fontWeight: 600, color: appColors.textPrimary }}>
                                                    {r.name}
                                                </Typography>
                                                <Typography
                                                    sx={{
                                                        fontSize: 13,
                                                        color: appColors.textSecondary,
                                                        whiteSpace: "nowrap",
                                                        overflow: "hidden",
                                                        textOverflow: "ellipsis",
                                                    }}
                                                >
                                                    {r.line}
                                                </Typography>
                                            </Box>
                                            <ButtonBase
                                                sx={{
                                                    minWidth: 64,
                                                    minHeight: 48,
                                                    px: 1.5,
                                                    borderRadius: "4px",
                                                    bgcolor: appColors.green,
                                                    color: "#fff",
                                                    fontSize: 14,
                                                    letterSpacing: "0.05em",
                                                    textTransform: "uppercase",
                                                }}
                                            >
                                                Seat
                                            </ButtonBase>
                                        </Stack>
                                    ))}
                                </Stack>
                            </Box>
                            <SheetOutline icon={<BlockIcon sx={{ fontSize: 18 }} />}>Take out of service</SheetOutline>
                        </>
                    )}
                </Stack>
            )}

            <Stack sx={{ p: 2, gap: 1 }}>
                {open && (
                    <>
                        <MobilePrimary tone="default" icon={<ReceiptLongOutlinedIcon sx={{ fontSize: 20 }} />} onClick={onOpen}>
                            Open order
                        </MobilePrimary>
                        <MobileSecondaryRow>
                            {later && <MobileSecondary tone="muted">Move</MobileSecondary>}
                            <Box sx={{ flex: later ? 1.4 : 1, display: "flex" }}>
                                <MobilePrimary icon={<CheckIcon sx={{ fontSize: 20 }} />}>Pay {money(t.total ?? 0)}</MobilePrimary>
                            </Box>
                        </MobileSecondaryRow>
                        {later && t.state === "check" && <SheetOutline>Clear check request</SheetOutline>}
                    </>
                )}

                {t.state === "reserved" && (
                    <>
                        <MobilePrimary>Seat {t.hold?.name ?? "the party"}</MobilePrimary>
                        <SheetOutline>Seat a walk-in anyway</SheetOutline>
                    </>
                )}
                {t.state === "bussing" && <MobilePrimary>Table is clean</MobilePrimary>}
                {t.state === "out" && <MobilePrimary>Back in service</MobilePrimary>}
            </Stack>
        </Sheet>
    );
};

/** Free tables, by how many they seat. The answer to "where can I put them?" without a map. */
export const FreeTablesSheet = ({
    tables,
    palette = floorStatus,
    onPick,
    onDismiss,
}: {
    tables: LiveTable[];
    palette?: FloorPalette;
    onPick?: (t: LiveTable) => void;
    onDismiss?: () => void;
}) => {
    const free = tables.filter((t) => t.state === "free");
    const groups = [
        { label: "Seats 2", list: free.filter((t) => t.seats === 2) },
        { label: "Seats 4", list: free.filter((t) => t.seats >= 3 && t.seats <= 4) },
        { label: "Seats 6 or more", list: free.filter((t) => t.seats >= 5) },
        { label: "Bar stools", list: free.filter(isStool) },
    ].filter((g) => g.list.length > 0);
    return (
        <Sheet onDismiss={onDismiss}>
            <SheetHeader title="Open a table" sub={`${free.length} free in ${ROOM.name}`} onClose={onDismiss} />
            <Box sx={{ px: 2, pb: 2 }}>
                {groups.map((g) => (
                    <Box key={g.label}>
                        <Typography sx={{ fontSize: 13.5, color: appColors.textSecondary, pt: 1.5, pb: 0.5 }}>{g.label}</Typography>
                        <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
                            {g.list.map((t) => (
                                <ButtonBase
                                    key={t.id}
                                    onClick={() => onPick?.(t)}
                                    aria-label={`${tableName(t)}, free, ${t.seats} seats`}
                                    sx={{ width: 64, height: 56, borderRadius: "8px", bgcolor: appColors.canvas }}
                                >
                                    <MiniToken table={t} tone={palette.free} size={40} />
                                </ButtonBase>
                            ))}
                        </Stack>
                    </Box>
                ))}
            </Box>
        </Sheet>
    );
};

/* ---------------------------------------------------------------- screen */

export interface PhoneTableListProps {
    tables: LiveTable[];
    palette?: FloorPalette;
    scope?: PhoneScope;
    /** A table number whose sheet is open. */
    selected?: string;
    /** Open on the free-table picker. */
    picking?: boolean;
    /** Called when a sheet's Open order is pressed. Without it the sheet just closes. */
    onOpenOrder?: (t: LiveTable) => void;
}

/**
 * The Tables screen on the phone.
 *
 * Rooms are the tab row, as the menu sets are on the phone's menu screen. Under
 * it, `My tables` and `Other tables`, check requests first and then the table
 * that has been open longest. `Open a table` is pinned at the bottom because it
 * is the one thing a list cannot show by itself: the tables nobody is at.
 */
export const PhoneTableList = ({
    tables,
    palette = floorStatus,
    scope = "jan22",
    selected,
    picking = false,
    onOpenOrder,
}: PhoneTableListProps) => {
    const [room, setRoom] = useState<string>(ROOM.name);
    const [sheet, setSheet] = useState<string | undefined>(selected);
    const [pick, setPick] = useState(picking);

    const counts = roomCounts(tables);
    const open = tables.filter(isOpen);
    const mine = open.filter((t) => t.server === ME).sort(byAttention);
    const others = open.filter((t) => t.server !== ME).sort(byAttention);
    const idle = tables.filter((t) => t.state === "reserved" || t.state === "bussing" || t.state === "out");
    const current = tables.find((t) => t.num === sheet);
    const sum = (list: LiveTable[]) =>
        `$${list.reduce((n, t) => n + (t.total ?? 0), 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    return (
        <MobileScreen
            appBar={
                <MobileAppBar
                    title="Tables"
                    subtitle={`${counts.open} open · ${counts.free} free · ${counts.guests} guests`}
                    leading="menu"
                    showSearch
                />
            }
            actions={
                <MobileActionArea>
                    <MobilePrimary icon={<AddIcon sx={{ fontSize: 20 }} />} onClick={() => setPick(true)}>
                        Open a table · {counts.free} free
                    </MobilePrimary>
                </MobileActionArea>
            }
            overlay={
                current ? (
                    <TableSheet
                        table={current}
                        palette={palette}
                        scope={scope}
                        onDismiss={() => setSheet(undefined)}
                        onOpen={() => {
                            setSheet(undefined);
                            onOpenOrder?.(current);
                        }}
                    />
                ) : pick ? (
                    <FreeTablesSheet
                        tables={tables}
                        palette={palette}
                        onDismiss={() => setPick(false)}
                        onPick={(t) => {
                            setPick(false);
                            setSheet(t.num);
                        }}
                    />
                ) : undefined
            }
        >
            <MobileFilterTabs tabs={[ROOM.name, ...otherRooms.map((r) => r.name)]} active={room} onChange={setRoom} />

            <SectionHead title="My tables" aside={mine.length > 0 ? `${mine.length} · ${sum(mine)}` : undefined} />
            <Stack sx={{ px: 1.5, gap: 1 }}>
                {mine.map((t) => (
                    <TableRow key={t.id} table={t} palette={palette} onClick={() => setSheet(t.num)} />
                ))}
                {mine.length === 0 && (
                    <Box sx={{ px: 2, py: 3, border: `1px dashed ${appColors.grey}`, borderRadius: "10px", textAlign: "center" }}>
                        <Typography sx={{ fontSize: 15, color: appColors.textPrimary }}>You have no open tables.</Typography>
                        <Typography sx={{ fontSize: 13.5, color: appColors.textSecondary }}>Open one and it shows up here.</Typography>
                    </Box>
                )}
            </Stack>

            {others.length > 0 && (
                <>
                    <SectionHead title="Other tables" aside={`${others.length} · ${sum(others)}`} />
                    <Stack sx={{ px: 1.5, gap: 1 }}>
                        {others.map((t) => (
                            <TableRow key={t.id} table={t} palette={palette} quiet onClick={() => setSheet(t.num)} />
                        ))}
                    </Stack>
                </>
            )}

            {idle.length > 0 && (
                <>
                    <SectionHead title="Held or closed" aside={`${idle.length}`} />
                    <Stack sx={{ px: 1.5, gap: 1 }}>
                        {idle.map((t) => (
                            <TableRow key={t.id} table={t} palette={palette} quiet onClick={() => setSheet(t.num)} />
                        ))}
                    </Stack>
                </>
            )}
            <Box sx={{ height: 16 }} />
        </MobileScreen>
    );
};

/* ------------------------------------------------------------------ flow */

/**
 * The whole step, playable: the list, the sheet, and then the screens that
 * exist today. A seated table goes on to the existing table order; a free one
 * goes on to the existing menu. Neither of those screens is changed, so their
 * sample data is their own (the order is `Table 55`).
 *
 * The existing screens have no way back wired, so a clear target sits over
 * their leading button and returns to the list.
 */
export const PhoneTablesFlow = ({ tables, scope = "jan22" }: { tables: LiveTable[]; scope?: PhoneScope }) => {
    const [at, setAt] = useState<"list" | "order" | "menu">("list");
    if (at === "list") return <PhoneTableList tables={tables} scope={scope} onOpenOrder={(t) => setAt(isOpen(t) ? "order" : "menu")} />;
    return (
        <Box sx={{ position: "relative", width: "fit-content" }}>
            {at === "order" ? <MobileTableOrder /> : <MobileTables />}
            <ButtonBase
                onClick={() => setAt("list")}
                aria-label="Back to tables"
                sx={{ position: "absolute", top: 28, left: 0, width: 56, height: 56, borderRadius: "50%", zIndex: 50 }}
            />
        </Box>
    );
};
