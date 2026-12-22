import type { ReactNode } from "react";

import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";
import AddIcon from "@mui/icons-material/Add";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import CloseIcon from "@mui/icons-material/Close";
import DoNotDisturbOnOutlinedIcon from "@mui/icons-material/DoNotDisturbOnOutlined";
import PaymentIcon from "@mui/icons-material/Payment";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import RemoveIcon from "@mui/icons-material/Remove";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";

import { appColors } from "@/theme/app-replica-tokens";
import {
    type DetachedOrder,
    type LiveTable,
    NOW,
    ROOM,
    formatSeated,
    formatSeatedLong,
    hasNoOrder,
    isOpen,
    isStool,
    longLevel,
    money,
    roomCounts,
    servers,
    sinceLabel,
    surname,
    tableName,
} from "./tables-data";
import { type FloorPalette, type StatusTone, floorStatus, pillTone, thresholds } from "./tables-tokens";

/**
 * **The side panel.** 320px on the right of the floor.
 *
 * It is the panel `Prototypes/Tablet/Table Chart/Laid out` already has: same
 * width, same white surface, same small uppercase headings. On Dec 22 Matt
 * called it probably better than a floating overlay, because it works on a
 * tablet and on a desktop, and Weston agreed it is better for a tablet. So the
 * live floor borrows it instead of inventing a popover.
 *
 * What changes from the editor's panel is what it is for. There it edits a
 * table's shape. Here it answers "what is going on at this table" without
 * opening the order, and puts the next action under the thumb.
 *
 * ## Sizes
 *
 * Every button and every tappable row is 48px or taller, and stacked buttons
 * have 8px between them. The editor's panel does not meet that (its stepper is
 * 36×32); this one is the proposal, so it does.
 */

export const PANEL_W = 320;

export const PanelShell = ({ children }: { children: ReactNode }) => (
    <Box
        component="aside"
        aria-label="Table details"
        data-floor-panel
        sx={{
            width: PANEL_W,
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            minHeight: 0,
            bgcolor: appColors.surface,
            borderLeft: `1px solid ${appColors.divider}`,
            overflow: "hidden",
        }}
    >
        {children}
    </Box>
);

export const PanelHeading = ({ children }: { children: ReactNode }) => (
    <Typography sx={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: appColors.textSecondary, mb: 0.75 }}>
        {children}
    </Typography>
);

export const PanelSection = ({
    heading,
    children,
    grow,
    flush,
}: {
    heading?: ReactNode;
    children: ReactNode;
    grow?: boolean;
    flush?: boolean;
}) => (
    <Box
        sx={{
            px: flush ? 0 : 2.5,
            py: 2,
            borderBottom: `1px solid ${appColors.divider}`,
            ...(grow ? { flex: 1, minHeight: 0, overflow: "hidden" } : { flexShrink: 0 }),
        }}
    >
        {heading && <Box sx={{ px: flush ? 2.5 : 0 }}>{<PanelHeading>{heading}</PanelHeading>}</Box>}
        {children}
    </Box>
);

/** A label and its value. Not tappable, so it can be shorter than 48. */
export const PanelRow = ({ label, children }: { label: ReactNode; children: ReactNode }) => (
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1.5, minHeight: 36 }}>
        <Typography sx={{ fontSize: 15, color: appColors.textSecondary, flexShrink: 0 }}>{label}</Typography>
        <Box sx={{ fontSize: 15, color: appColors.textPrimary, textAlign: "right", display: "flex", alignItems: "center", gap: 0.75 }}>
            {children}
        </Box>
    </Box>
);

export const TimePill = ({ tone, children }: { tone: keyof typeof pillTone; children: ReactNode }) => (
    <Box
        component="span"
        sx={{
            px: "7px",
            borderRadius: 999,
            bgcolor: pillTone[tone].bg,
            color: pillTone[tone].text,
            fontSize: 12,
            fontWeight: 700,
            lineHeight: "18px",
            whiteSpace: "nowrap",
        }}
    >
        {children}
    </Box>
);

/** A tappable row in a list: 56px, full width. */
export const PanelListRow = ({
    lead,
    primary,
    secondary,
    trailing,
    selected,
    onClick,
}: {
    lead?: ReactNode;
    primary: ReactNode;
    secondary?: ReactNode;
    trailing?: ReactNode;
    selected?: boolean;
    onClick?: () => void;
}) => (
    <ButtonBase
        onClick={onClick}
        sx={{
            width: "100%",
            minHeight: 56,
            px: 2.5,
            gap: 1.5,
            justifyContent: "flex-start",
            textAlign: "left",
            bgcolor: selected ? appColors.canvas : undefined,
            borderLeft: `3px solid ${selected ? floorStatus.seated.fill : "transparent"}`,
        }}
    >
        {lead}
        <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
                sx={{
                    fontSize: 15,
                    fontWeight: 500,
                    color: appColors.textPrimary,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                }}
            >
                {primary}
            </Typography>
            {secondary && (
                <Typography
                    sx={{
                        fontSize: 13,
                        color: appColors.textSecondary,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                    }}
                >
                    {secondary}
                </Typography>
            )}
        </Box>
        {trailing}
    </ButtonBase>
);

export const PanelNotice = ({
    tone = "warn",
    title,
    icon,
    children,
}: {
    tone?: "warn" | "info" | "alert";
    title?: ReactNode;
    icon?: ReactNode;
    children?: ReactNode;
}) => {
    const c = {
        warn: { bg: "#fef3c7", rule: "#d97706", text: "#78350f" },
        info: { bg: "#eef2ff", rule: "#4f46e5", text: "#312e81" },
        alert: { bg: "#fee2e2", rule: "#b91c1c", text: "#7f1d1d" },
    }[tone];
    return (
        <Box
            sx={{
                mt: 1.5,
                px: 1.5,
                py: 1.25,
                display: "flex",
                gap: 1,
                bgcolor: c.bg,
                color: c.text,
                borderLeft: `3px solid ${c.rule}`,
                borderRadius: "4px",
            }}
        >
            {icon}
            <Box>
                {title && <Typography sx={{ fontSize: 14, fontWeight: 700, color: c.text, lineHeight: 1.35 }}>{title}</Typography>}
                {children && <Typography sx={{ fontSize: 13.5, color: c.text, lineHeight: 1.4 }}>{children}</Typography>}
            </Box>
        </Box>
    );
};

/** The panel's buttons: always at the bottom, where a thumb holding the tablet already is. */
export const PanelActions = ({ children }: { children: ReactNode }) => (
    <Box
        sx={{
            mt: "auto",
            flexShrink: 0,
            p: 2,
            display: "flex",
            flexDirection: "column",
            gap: 1,
            borderTop: `1px solid ${appColors.divider}`,
        }}
    >
        {children}
    </Box>
);

export const PanelButton = ({
    children,
    tone = "default",
    icon,
    disabled,
    onClick,
}: {
    children: ReactNode;
    /** `default` is V1's slate, the dark button. `primary` is V1's green. */
    tone?: "primary" | "default" | "outline" | "danger";
    icon?: ReactNode;
    disabled?: boolean;
    onClick?: () => void;
}) => {
    const c = {
        primary: { bg: appColors.green, fg: "#fff", line: appColors.green },
        default: { bg: appColors.slate, fg: "#fff", line: appColors.slate },
        outline: { bg: appColors.surface, fg: appColors.textPrimary, line: appColors.textSecondary },
        danger: { bg: appColors.surface, fg: "#b91c1c", line: "#b91c1c" },
    }[tone];
    return (
        <ButtonBase
            onClick={onClick}
            disabled={disabled}
            sx={{
                width: "100%",
                height: 56,
                flexShrink: 0,
                borderRadius: "4px",
                bgcolor: disabled ? appColors.greyLight : c.bg,
                color: disabled ? "rgba(255,255,255,0.85)" : c.fg,
                border: `1px solid ${disabled ? appColors.greyLight : c.line}`,
                gap: 0.75,
                px: 1,
                fontSize: 14,
                fontWeight: 500,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                whiteSpace: "nowrap",
            }}
        >
            {icon}
            {children}
        </ButtonBase>
    );
};

/** A count with a minus and a plus, each a full 48px. */
export const PanelStepper = ({ value, unit }: { value: number; unit?: string }) => (
    <Box
        sx={{
            display: "flex",
            alignItems: "center",
            border: `1px solid ${appColors.textSecondary}`,
            borderRadius: "4px",
            overflow: "hidden",
        }}
    >
        <ButtonBase aria-label="One fewer" sx={{ width: 48, height: 48, color: appColors.textPrimary }}>
            <RemoveIcon sx={{ fontSize: 22 }} />
        </ButtonBase>
        <Typography sx={{ minWidth: 56, px: 1, textAlign: "center", fontSize: 18, fontWeight: 500 }}>
            {value}
            {unit ? ` ${unit}` : ""}
        </Typography>
        <ButtonBase aria-label="One more" sx={{ width: 48, height: 48, color: appColors.textPrimary }}>
            <AddIcon sx={{ fontSize: 22 }} />
        </ButtonBase>
    </Box>
);

export const PanelTitle = ({ status, title, sub }: { status?: ReactNode; title: ReactNode; sub?: ReactNode }) => (
    <Box sx={{ px: 2.5, pt: 2.5, pb: 2, borderBottom: `1px solid ${appColors.divider}`, flexShrink: 0 }}>
        {status}
        <Typography sx={{ fontSize: 22, color: appColors.textPrimary, mt: status ? 0.5 : 0, lineHeight: 1.25 }}>{title}</Typography>
        {sub && <Typography sx={{ fontSize: 15, color: appColors.textSecondary, mt: 0.25 }}>{sub}</Typography>}
    </Box>
);

/* ------------------------------------------------------------ right now */

/**
 * Nothing selected. The panel is never empty: it says how full the room is and
 * names the tables that need someone, which is the question a host or a manager
 * walks up to this screen with.
 */
export const RightNowPanel = ({
    tables,
    detached = [],
    onSelect,
}: {
    tables: LiveTable[];
    detached?: DetachedOrder[];
    onSelect?: (id: string) => void;
}) => {
    const c = roomCounts(tables);
    const waiting = tables.filter(hasNoOrder);
    const long = tables
        .filter((t) => longLevel(t) !== "ok")
        .sort((a, b) => (b.seatedMin ?? 0) - (a.seatedMin ?? 0))
        .slice(0, 4);

    return (
        <PanelShell>
            <PanelTitle
                status={<PanelHeading>Right now · {NOW.label}</PanelHeading>}
                title={ROOM.name}
                sub={`${c.open} of ${c.tables} open · ${c.guests} guests · ${money(c.total)}`}
            />

            <PanelSection heading={`Seated over ${thresholds.long} minutes`} flush>
                {long.length === 0 && <Typography sx={{ px: 2.5, fontSize: 15, color: appColors.textSecondary }}>Nobody.</Typography>}
                {long.map((t) => (
                    <PanelListRow
                        key={t.id}
                        onClick={() => onSelect?.(t.id)}
                        primary={`${tableName(t)} · ${surname(t.party ?? "")}`}
                        secondary={`${servers[t.server ?? ""]?.name ?? t.server} · ${money(t.total ?? 0)}`}
                        trailing={<TimePill tone={longLevel(t) === "alert" ? "alert" : "warn"}>{formatSeated(t.seatedMin ?? 0)}</TimePill>}
                    />
                ))}
            </PanelSection>

            <PanelSection heading="Seated, nothing ordered" flush>
                {waiting.length === 0 && <Typography sx={{ px: 2.5, fontSize: 15, color: appColors.textSecondary }}>Nobody.</Typography>}
                {waiting.map((t) => (
                    <PanelListRow
                        key={t.id}
                        onClick={() => onSelect?.(t.id)}
                        primary={`${tableName(t)} · ${surname(t.party ?? "")}`}
                        secondary={servers[t.server ?? ""]?.name ?? t.server}
                        trailing={<TimePill tone="warn">{formatSeated(t.seatedMin ?? 0)}</TimePill>}
                    />
                ))}
            </PanelSection>

            {detached.length > 0 && (
                <PanelSection heading="Not on a table">
                    <Typography sx={{ fontSize: 15, color: appColors.textPrimary }}>
                        {detached.length} orders, {detached.reduce((n, o) => n + o.guests, 0)} guests
                    </Typography>
                </PanelSection>
            )}

            <Box sx={{ mt: "auto", px: 2.5, py: 2 }}>
                <Typography sx={{ fontSize: 14, color: appColors.textSecondary }}>
                    Tap a table to see it. Tap it again, or OPEN ORDER, to go to its order.
                </Typography>
            </Box>
        </PanelShell>
    );
};

/* ---------------------------------------------------------- one table */

/** The status, as a pill beside the table's name: the table's own fill, border and word. */
export const StatusPillChip = ({ tone, children }: { tone: StatusTone; children?: ReactNode }) => {
    const light = tone.fill.toLowerCase() === "#ffffff";
    return (
        <Box
            component="span"
            sx={{
                px: 1,
                borderRadius: 999,
                bgcolor: tone.fill,
                border: `1.5px ${tone.dashed ? "dashed" : "solid"} ${tone.border}`,
                // Green on white at this size needs the darker green to be readable.
                color: light ? floorStatus.seated.fill : tone.text,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.06em",
                lineHeight: "20px",
                textTransform: "uppercase",
                whiteSpace: "nowrap",
            }}
        >
            {children ?? tone.label}
        </Box>
    );
};

/** The panel's header when a table is selected: name, status pill, room and seats, and a way out. */
export const PanelHeader = ({
    title,
    pill,
    sub,
    onClose,
}: {
    title: ReactNode;
    pill?: ReactNode;
    sub?: ReactNode;
    onClose?: () => void;
}) => (
    <Box
        sx={{
            pl: 2.5,
            pr: 0.5,
            pt: 0.75,
            pb: 1.5,
            display: "flex",
            alignItems: "flex-start",
            borderBottom: `1px solid ${appColors.divider}`,
            flexShrink: 0,
        }}
    >
        <Box sx={{ flex: 1, minWidth: 0, pt: 1.25 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
                <Typography component="h2" sx={{ fontSize: 22, fontWeight: 700, color: appColors.textPrimary, lineHeight: 1.2 }}>
                    {title}
                </Typography>
                {pill}
            </Box>
            {sub && <Typography sx={{ fontSize: 15, color: appColors.textSecondary, mt: 0.25 }}>{sub}</Typography>}
        </Box>
        <ButtonBase aria-label="Close the panel" onClick={onClose} sx={{ width: 48, height: 48, borderRadius: "50%", flexShrink: 0 }}>
            <CloseIcon sx={{ fontSize: 24, color: appColors.textSecondary }} />
        </ButtonBase>
    </Box>
);

const Value = ({ children }: { children: ReactNode }) => (
    <Box component="b" sx={{ fontWeight: 700 }}>
        {children}
    </Box>
);

/** Two buttons side by side, each still 56px tall. */
export const PanelButtonRow = ({ children }: { children: ReactNode }) => (
    <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1 }}>{children}</Box>
);

/** Bookings that could be seated here. Invented, and only drawn where the panel shows where the path ends. */
const bookings = [
    { name: "Okonkwo, Ada", line: "1:00 PM · 4 · in 20 min" },
    { name: "Lindqvist, Tor", line: "1:15 PM · 2 · in 35 min · set aside Table 14" },
];

export interface TablePanelProps {
    table: LiveTable;
    palette?: FloorPalette;
    /**
     * `jan22` draws only what an open order already carries. `full` is where
     * the path ends: move, the check request, bookings, out of service.
     */
    scope?: "jan22" | "full";
    onOpen?: () => void;
    onClose?: () => void;
    /** Extra rows or notices under the summary. */
    children?: ReactNode;
    /** Replaces the buttons the state would offer. */
    actions?: ReactNode;
}

/**
 * **One table, before its order.** Tap a table and this is what opens: who is
 * there, who has them, since when and how much, with the next action under
 * the thumb. **Open order** goes to the order screen V1 already has. Today the
 * tap goes straight there.
 *
 * The layout is V2's right panel, in V1's type and colours: the name with its
 * status as a pill beside it, the room and seat count under it, a close button,
 * then label and value rows, then the buttons. Open order is always first and
 * always dark. Pay is green.
 */
export const TablePanel = ({ table: t, palette = floorStatus, scope = "jan22", onOpen, onClose, children, actions }: TablePanelProps) => {
    const tone = palette[t.state];
    const long = longLevel(t);
    const over = (t.guests ?? 0) > t.seats;
    const full = scope === "full";
    const seatsLine = isStool(t) ? "1 stool" : `${t.seats} seats`;
    const pay = `Pay ${money(t.total ?? 0)}`;

    const buttons = actions ?? (
        <>
            {(t.state === "seated" || t.state === "check") && (
                <>
                    <PanelButton onClick={onOpen}>Open order</PanelButton>
                    {full ? (
                        <PanelButtonRow>
                            <PanelButton tone="outline" icon={<SwapHorizIcon sx={{ fontSize: 20 }} />}>
                                Move
                            </PanelButton>
                            <PanelButton tone="primary" icon={<PaymentIcon sx={{ fontSize: 20 }} />}>
                                {pay}
                            </PanelButton>
                        </PanelButtonRow>
                    ) : (
                        <PanelButton tone="primary" icon={<PaymentIcon sx={{ fontSize: 20 }} />}>
                            {pay}
                        </PanelButton>
                    )}
                    {t.state === "check" && <PanelButton tone="outline">Clear check request</PanelButton>}
                </>
            )}
            {t.state === "paid" && (
                <>
                    <PanelButton onClick={onOpen}>Open order</PanelButton>
                    <PanelButton tone="primary">Table is clear</PanelButton>
                </>
            )}
            {t.state === "free" && (
                <>
                    {!full && <PanelButton onClick={onOpen}>Open an order</PanelButton>}
                    {full && (
                        <PanelButton tone="outline" icon={<DoNotDisturbOnOutlinedIcon sx={{ fontSize: 20 }} />}>
                            Take out of service
                        </PanelButton>
                    )}
                </>
            )}
            {t.state === "out" && <PanelButton tone="primary">Back in service</PanelButton>}
            {t.state === "bussing" && <PanelButton tone="primary">Table is clean</PanelButton>}
            {t.state === "reserved" && (
                <>
                    <PanelButton>Seat {t.hold?.name ?? "the party"}</PanelButton>
                    <PanelButton tone="outline">Open an order for a walk-in</PanelButton>
                </>
            )}
        </>
    );

    return (
        <PanelShell>
            <PanelHeader title={tableName(t)} pill={<StatusPillChip tone={tone} />} sub={`${ROOM.name} · ${seatsLine}`} onClose={onClose} />

            <PanelSection grow>
                {isOpen(t) && (
                    <>
                        <Typography sx={{ fontSize: 16, fontWeight: 500, color: appColors.textPrimary, mb: 0.5 }}>
                            {tableName(t)} · {surname(t.party ?? "")}
                        </Typography>
                        <PanelRow label="Server">
                            <Value>{servers[t.server ?? ""]?.name ?? t.server}</Value>
                        </PanelRow>
                        <PanelRow label="Guests">
                            {over && <TimePill tone="warn">1 extra chair</TimePill>}
                            <Value>
                                {t.guests} of {t.seats} {t.seats === 1 ? "seat" : "seats"}
                            </Value>
                        </PanelRow>
                        <PanelRow label="Seated">
                            {long === "ok" ? (
                                <Value>{formatSeatedLong(t.seatedMin ?? 0)}</Value>
                            ) : (
                                <TimePill tone={long}>{formatSeatedLong(t.seatedMin ?? 0)}</TimePill>
                            )}
                            <Value>· since {sinceLabel(t.seatedMin ?? 0)}</Value>
                        </PanelRow>
                        <PanelRow label="Items">
                            <Value>{t.items ? t.items : "None yet"}</Value>
                        </PanelRow>
                        <PanelRow label="Total">
                            <Box component="b" sx={{ fontSize: 18, fontWeight: 700 }}>
                                {money(t.total ?? 0)}
                            </Box>
                        </PanelRow>
                    </>
                )}

                {t.state === "check" && (
                    <PanelNotice icon={<ReceiptLongIcon sx={{ fontSize: 20, mt: "1px" }} />} title="The table has asked for its check." />
                )}

                {t.state === "paid" && <PanelNotice tone="info" title="Paid in full. The party is still at the table." />}

                {t.state === "free" && !full && (
                    <>
                        <PanelRow label="Seats">
                            <Value>{isStool(t) ? "1" : t.seats}</Value>
                        </PanelRow>
                        <PanelRow label="Open orders">
                            <Value>None</Value>
                        </PanelRow>
                        <Typography sx={{ mt: 1.5, fontSize: 14, color: appColors.textSecondary, lineHeight: 1.4 }}>
                            Opening an order is what seats a table. The table turns green when the order is saved.
                        </Typography>
                    </>
                )}

                {t.state === "free" && full && (
                    <>
                        <PanelButton onClick={onOpen}>Open an order</PanelButton>
                        <Box sx={{ mt: 2.5 }}>
                            <PanelHeading>Seat a reservation here</PanelHeading>
                        </Box>
                        <ButtonBase
                            aria-label="Server"
                            sx={{
                                width: "100%",
                                height: 52,
                                px: 1.5,
                                mb: 1,
                                justifyContent: "space-between",
                                bgcolor: appColors.canvas,
                                borderBottom: `2px solid ${appColors.textSecondary}`,
                                borderRadius: "4px 4px 0 0",
                                textAlign: "left",
                            }}
                        >
                            <Box>
                                <Typography sx={{ fontSize: 11.5, color: appColors.textSecondary, lineHeight: 1.2 }}>Server</Typography>
                                <Typography sx={{ fontSize: 16, color: appColors.textPrimary, lineHeight: 1.3 }}>
                                    {servers.SC.name}
                                </Typography>
                            </Box>
                            <ArrowDropDownIcon sx={{ color: appColors.textSecondary }} />
                        </ButtonBase>
                        {bookings.map((b) => (
                            <Box
                                key={b.name}
                                sx={{
                                    mb: 1,
                                    pl: 1.5,
                                    pr: 0.75,
                                    minHeight: 60,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                    border: `1px solid ${appColors.divider}`,
                                    borderRadius: "4px",
                                }}
                            >
                                <Box sx={{ flex: 1, minWidth: 0 }}>
                                    <Typography sx={{ fontSize: 15, fontWeight: 700, color: appColors.textPrimary }}>{b.name}</Typography>
                                    <Typography sx={{ fontSize: 12.5, color: appColors.textSecondary, lineHeight: 1.3 }}>
                                        {b.line}
                                    </Typography>
                                </Box>
                                <ButtonBase
                                    sx={{
                                        height: 48,
                                        px: 2,
                                        borderRadius: 999,
                                        bgcolor: floorStatus.seated.fill,
                                        color: "#fff",
                                        fontSize: 14,
                                        fontWeight: 700,
                                    }}
                                >
                                    Seat
                                </ButtonBase>
                            </Box>
                        ))}
                    </>
                )}

                {t.state === "reserved" && t.hold && (
                    <>
                        <Typography sx={{ fontSize: 16, fontWeight: 500, color: appColors.textPrimary, mb: 0.5 }}>
                            {t.hold.name}, party of {t.hold.size}
                        </Typography>
                        <PanelRow label="Held for">
                            <Value>{t.hold.time} PM</Value>
                        </PanelRow>
                        <PanelRow label="Seats">
                            <Value>{t.seats}</Value>
                        </PanelRow>
                    </>
                )}

                {(t.state === "out" || t.state === "bussing") && (
                    <>
                        <PanelRow label="Seats">
                            <Value>{t.seats}</Value>
                        </PanelRow>
                        {t.note && (
                            <PanelRow label={t.state === "out" ? "Why" : "Since"}>
                                <Value>{t.note}</Value>
                            </PanelRow>
                        )}
                    </>
                )}

                {t.state === "seated" && hasNoOrder(t) && (
                    <PanelNotice title={`Seated ${formatSeatedLong(t.seatedMin ?? 0)} ago and nothing is on the order.`}>
                        Their server is {servers[t.server ?? ""]?.name ?? t.server}.
                    </PanelNotice>
                )}
                {children}
            </PanelSection>

            <PanelActions>{buttons}</PanelActions>
        </PanelShell>
    );
};

/** An order with no table: the same summary, and the one thing a table cannot offer: a seat. */
export const DetachedPanel = ({ order, onOpen, onClose }: { order: DetachedOrder; onOpen?: () => void; onClose?: () => void }) => (
    <PanelShell>
        <PanelHeader
            title={order.party}
            pill={
                <StatusPillChip
                    tone={{ fill: appColors.canvas, border: appColors.textSecondary, text: appColors.textPrimary, label: "No table" }}
                />
            }
            sub={order.why}
            onClose={onClose}
        />
        <PanelSection grow>
            <PanelRow label="Server">
                <Value>{servers[order.server]?.name ?? order.server}</Value>
            </PanelRow>
            <PanelRow label="Guests">
                <Value>{order.guests}</Value>
            </PanelRow>
            <PanelRow label="Opened">
                <Value>
                    {formatSeatedLong(order.minutes)} · since {sinceLabel(order.minutes)}
                </Value>
            </PanelRow>
            <PanelRow label="Items">
                <Value>{order.items ? order.items : "None yet"}</Value>
            </PanelRow>
            <PanelRow label="Total">
                <Box component="b" sx={{ fontSize: 18, fontWeight: 700 }}>
                    {money(order.total)}
                </Box>
            </PanelRow>
            <PanelNotice tone="info" title={`Tables that seat ${order.guests} are outlined.`}>
                Tap one to put this order on it.
            </PanelNotice>
        </PanelSection>
        <PanelActions>
            <PanelButton onClick={onOpen}>Open order</PanelButton>
            <PanelButton tone="primary" icon={<PaymentIcon sx={{ fontSize: 20 }} />}>
                Pay {money(order.total)}
            </PanelButton>
        </PanelActions>
    </PanelShell>
);
