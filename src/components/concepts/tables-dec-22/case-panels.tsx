import type { ReactNode } from "react";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";

import { appColors } from "@/theme/app-replica-tokens";
import {
    PanelActions,
    PanelButton,
    PanelButtonRow,
    PanelHeading,
    PanelListRow,
    PanelNotice,
    PanelRow,
    PanelSection,
    PanelShell,
    PanelStepper,
    PanelTitle,
    TimePill,
} from "./floor-panel";
import type { TokenFit } from "./table-token";
import {
    type Furniture,
    type LiveTable,
    formatSeated,
    isOpen,
    isStool,
    longLevel,
    money,
    servers,
    surname,
    tableName,
} from "./tables-data";
import { floorStatus } from "./tables-tokens";

/**
 * Panels for the host and server cases. Each is the same 320px panel as
 * `floor-panel.tsx`, holding one job: seat a party, move one, hand tables to
 * another server. They are built from the same rows and buttons so that none
 * of them is a new thing to learn.
 */

const nameOf = (initials?: string) => servers[initials ?? ""]?.name ?? initials ?? "";

const Muted = ({ children }: { children: ReactNode }) => (
    <Typography sx={{ fontSize: 14, color: appColors.textSecondary, lineHeight: 1.4 }}>{children}</Typography>
);

/* ------------------------------------------------------------ host: seat */

/**
 * **Seat a party.** The host sets the party size once. The floor fades every
 * table that cannot take them and outlines the ones that can, and this list
 * puts them in order: the smallest table that fits first, so a party of five
 * does not take the eight-top while a six-top is free.
 */
export const SeatPartyPanel = ({
    party,
    tables,
    fit,
    chosenId,
}: {
    party: number;
    tables: LiveTable[];
    fit: Record<string, TokenFit>;
    chosenId?: string;
}) => {
    const options = tables.filter((t) => fit[t.id]).sort((a, b) => a.seats - b.seats);
    const chosen = options.find((t) => t.id === chosenId) ?? options[0];
    return (
        <PanelShell>
            <PanelTitle status={<PanelHeading>Seat a party</PanelHeading>} title={`Party of ${party}`} sub="Walk-in, no name yet" />
            <PanelSection>
                <PanelRow label="Guests">
                    <PanelStepper value={party} />
                </PanelRow>
            </PanelSection>
            <PanelSection heading={`${options.length} free tables fit`} flush grow>
                {options.map((t) => (
                    <PanelListRow
                        key={t.id}
                        selected={t.id === chosen?.id}
                        primary={tableName(t)}
                        secondary={`${t.seats} seats · ${t.seats - party === 0 ? "exact" : `${t.seats - party} to spare`}`}
                        trailing={
                            fit[t.id] === "best" ? (
                                <Box
                                    component="span"
                                    sx={{ fontSize: 12, fontWeight: 700, color: floorStatus.seated.fill, whiteSpace: "nowrap" }}
                                >
                                    BEST FIT
                                </Box>
                            ) : undefined
                        }
                    />
                ))}
                <Box sx={{ px: 2.5, pt: 1 }}>
                    <Muted>Faded tables are taken or seat fewer than {party}.</Muted>
                </Box>
            </PanelSection>
            <PanelActions>
                <PanelButton tone="primary">Seat at {chosen ? tableName(chosen) : "a table"}</PanelButton>
                <PanelButton tone="outline">Cancel</PanelButton>
            </PanelActions>
        </PanelShell>
    );
};

/* ------------------------------------------------------------ move / merge */

/**
 * **Move a party.** Chosen from a seated table's panel. Free tables stay lit
 * and occupied ones fade, because an occupied table cannot be picked. The whole
 * order goes with the party: seats, items, the server.
 */
export const MovePanel = ({ from, to }: { from: LiveTable; to?: LiveTable }) => {
    const tooSmall = to ? to.seats < (from.guests ?? 0) : false;
    return (
        <PanelShell>
            <PanelTitle
                status={<PanelHeading>Move a party</PanelHeading>}
                title={`${surname(from.party ?? "")}, party of ${from.guests}`}
                sub={`From ${tableName(from)}`}
            />
            <PanelSection>
                <PanelRow label="From">
                    {tableName(from)} · {from.seats} seats
                </PanelRow>
                <PanelRow label="To">{to ? `${tableName(to)} · ${to.seats} seats` : "Tap a free table"}</PanelRow>
                <PanelRow label="Goes with them">
                    {from.items} items · {money(from.total ?? 0)}
                </PanelRow>
                {tooSmall && to && (
                    <PanelNotice title={`${tableName(to)} seats ${to.seats}. This party is ${from.guests}.`}>
                        You can still move them. The table will show one chair extra.
                    </PanelNotice>
                )}
                {!to && (
                    <PanelNotice tone="info" title="Free tables are lit.">
                        A table with a party on it cannot be picked.
                    </PanelNotice>
                )}
            </PanelSection>
            <PanelActions>
                <PanelButton tone="primary" disabled={!to}>
                    {to ? `Move to ${tableName(to)}` : "Move"}
                </PanelButton>
                <PanelButton tone="outline">Cancel</PanelButton>
            </PanelActions>
        </PanelShell>
    );
};

/** **Push two tables together.** One order, two tables, the seats of both. */
export const MergePanel = ({ from, add, party }: { from: LiveTable; add: LiveTable; party: number }) => (
    <PanelShell>
        <PanelTitle
            status={<PanelHeading>Add a table</PanelHeading>}
            title={`${tableName(from)} + ${add.num}`}
            sub={`${from.party}, party of ${party}`}
        />
        <PanelSection>
            <PanelRow label={tableName(from)}>{from.seats} seats</PanelRow>
            <PanelRow label={tableName(add)}>{add.seats} seats</PanelRow>
            <PanelRow label="Together">
                <Box component="b" sx={{ fontWeight: 500 }}>
                    {from.seats + add.seats} seats for {party}
                </Box>
            </PanelRow>
            <PanelNotice tone="info" title="One order, two tables.">
                Both tables show as one until they are split. Nothing moves in Table Chart.
            </PanelNotice>
        </PanelSection>
        <PanelActions>
            <PanelButton tone="primary">Join tables</PanelButton>
            <PanelButton tone="outline">Cancel</PanelButton>
        </PanelActions>
    </PanelShell>
);

/* ---------------------------------------------------------------- hand off */

/**
 * **Hand tables to another server.** Shift change: every table the leaving
 * server holds is ticked, and one tap gives them all to whoever is taking
 * over. Unticking leaves a table with the person who wants to close it out.
 */
export const HandoffPanel = ({ from, to, tables }: { from: string; to: string; tables: LiveTable[] }) => {
    const mine = tables.filter((t) => isOpen(t) && t.server === from);
    const others = Object.keys(servers).filter((s) => s !== from && s !== "BT");
    return (
        <PanelShell>
            <PanelTitle status={<PanelHeading>Hand off tables</PanelHeading>} title={nameOf(from)} sub={`${mine.length} open tables`} />
            <PanelSection heading="Tables" flush>
                {mine.map((t) => (
                    <PanelListRow
                        key={t.id}
                        lead={<CheckBoxIcon sx={{ color: floorStatus.seated.fill }} />}
                        primary={`${tableName(t)} · ${surname(t.party ?? "")}`}
                        secondary={`${t.guests} guests · ${money(t.total ?? 0)}`}
                        trailing={<Muted>{formatSeated(t.seatedMin ?? 0)}</Muted>}
                    />
                ))}
            </PanelSection>
            <PanelSection heading="Give them to" flush grow>
                {others.map((s) => (
                    <PanelListRow
                        key={s}
                        selected={s === to}
                        lead={
                            s === to ? (
                                <RadioButtonCheckedIcon sx={{ color: floorStatus.seated.fill }} />
                            ) : (
                                <RadioButtonUncheckedIcon sx={{ color: appColors.textSecondary }} />
                            )
                        }
                        primary={nameOf(s)}
                        secondary={`${tables.filter((t) => isOpen(t) && t.server === s).length} tables now`}
                    />
                ))}
            </PanelSection>
            <PanelActions>
                <PanelButtonRow>
                    <PanelButton tone="outline">Cancel</PanelButton>
                    <PanelButton tone="primary">Hand off {mine.length}</PanelButton>
                </PanelButtonRow>
            </PanelActions>
        </PanelShell>
    );
};

/* --------------------------------------------------------------- lists */

/** How soon a table is likely to come free: the check is down, or they have been there longest. */
const freeingOrder = (tables: LiveTable[]) =>
    tables
        .filter((t) => isOpen(t) && !isStool(t))
        .sort((a, b) => {
            const rank = (t: LiveTable) => (t.state === "paid" ? 0 : t.state === "check" ? 1 : 2);
            return rank(a) - rank(b) || (b.seatedMin ?? 0) - (a.seatedMin ?? 0);
        });

/**
 * **Who frees up next.** A host with a party waiting does not need every
 * table. They need the two or three that are about to turn. Paid tables come
 * first, then a table whose check is down, then whoever has been sitting
 * longest. A guess, clearly a guess: the list says why each one is where it is.
 */
export const NextUpPanel = ({ tables, waiting }: { tables: LiveTable[]; waiting: number }) => {
    const order = freeingOrder(tables).slice(0, 6);
    return (
        <PanelShell>
            <PanelTitle
                status={<PanelHeading>Free up next</PanelHeading>}
                title={`Party of ${waiting} waiting`}
                sub="No free table seats them"
            />
            <PanelSection heading="Likely to turn, soonest first" flush grow>
                {order.map((t) => {
                    const small = t.seats < waiting;
                    return (
                        <PanelListRow
                            key={t.id}
                            primary={`${tableName(t)} · ${t.seats} seats`}
                            secondary={
                                small
                                    ? `Too small for ${waiting}`
                                    : t.state === "paid"
                                      ? "Paid, still sitting"
                                      : t.state === "check"
                                        ? "Check is down"
                                        : "Longest seated"
                            }
                            trailing={
                                t.state === "seated" ? (
                                    <TimePill tone={longLevel(t) === "alert" ? "alert" : "warn"}>{formatSeated(t.seatedMin ?? 0)}</TimePill>
                                ) : (
                                    <Muted>{formatSeated(t.seatedMin ?? 0)}</Muted>
                                )
                            }
                        />
                    );
                })}
            </PanelSection>
            <PanelActions>
                <PanelButton tone="outline">Done</PanelButton>
            </PanelActions>
        </PanelShell>
    );
};

/** Which table belongs to which server's section, by number. Invented for the sections case. */
export const sectionOf: Record<string, string> = {
    "1": "SC",
    "2": "SC",
    "5": "SC",
    "6": "SC",
    "3": "MR",
    "4": "MR",
    "7": "MR",
    "8": "MR",
    "19": "JL",
    "12": "JL",
    "9": "JL",
    "10": "JL",
    "11": "JL",
    "13": "AK",
    "14": "AK",
    "15": "AK",
    "16": "AK",
    "17": "AK",
    "18": "AK",
};

export const sectionRegions: Furniture[] = [
    { id: "sec-bt", kind: "region", x: 14, y: 36, w: 1212, h: 82, tint: servers.BT.tint },
    { id: "sec-bt-label", kind: "label", x: 452, y: 120, w: 96, h: 22, text: "Bea’s section" },
    { id: "sec-sc", kind: "region", x: 14, y: 140, w: 306, h: 316, tint: servers.SC.tint, text: "Sienna" },
    { id: "sec-mr", kind: "region", x: 326, y: 140, w: 300, h: 316, tint: servers.MR.tint, text: "Mateo" },
    { id: "sec-jl-a", kind: "region", x: 652, y: 124, w: 178, h: 332, tint: servers.JL.tint, text: "Jada" },
    { id: "sec-jl-b", kind: "region", x: 14, y: 476, w: 816, h: 156, tint: servers.JL.tint, text: "Jada" },
    { id: "sec-ak", kind: "region", x: 860, y: 140, w: 366, h: 492, tint: servers.AK.tint, text: "Arjun" },
];

/**
 * **Sections.** Who has how much right now, so the next party goes to the
 * server with the least on. Tables in a section are a setting; the load is the
 * guests on that section's open orders.
 */
export const SectionsPanel = ({ tables }: { tables: LiveTable[] }) => {
    const rows = ["SC", "MR", "JL", "AK"].map((s) => {
        const mine = tables.filter((t) => sectionOf[t.num] === s);
        const open = mine.filter(isOpen);
        return { s, tables: mine.length, open: open.length, guests: open.reduce((n, t) => n + (t.guests ?? 0), 0) };
    });
    const most = Math.max(...rows.map((r) => r.guests));
    const next = [...rows].sort((a, b) => a.guests - b.guests)[0];
    return (
        <PanelShell>
            <PanelTitle status={<PanelHeading>Sections</PanelHeading>} title="Who has what" sub="Guests on open orders, by section" />
            <PanelSection grow>
                {rows.map((r) => (
                    <Box key={r.s} sx={{ mb: 2 }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                            <Typography sx={{ fontSize: 15, fontWeight: 500, color: appColors.textPrimary }}>{nameOf(r.s)}</Typography>
                            <Typography sx={{ fontSize: 14, color: appColors.textSecondary }}>
                                {r.guests} guests · {r.open}/{r.tables} tables
                            </Typography>
                        </Box>
                        <Box sx={{ mt: 0.75, height: 8, borderRadius: 999, bgcolor: appColors.canvasAlt, overflow: "hidden" }}>
                            <Box sx={{ width: `${(r.guests / most) * 100}%`, height: "100%", bgcolor: servers[r.s].ink }} />
                        </Box>
                    </Box>
                ))}
                <PanelNotice tone="info" title={`Next party: ${nameOf(next.s)}’s section.`}>
                    Fewest guests right now ({next.guests}).
                </PanelNotice>
            </PanelSection>
            <PanelActions>
                <PanelButton tone="outline">Hide sections</PanelButton>
            </PanelActions>
        </PanelShell>
    );
};

/** **My tables.** The signed-in server's tables as a list, longest seated first. */
export const MyTablesPanel = ({ tables, me, onSelect }: { tables: LiveTable[]; me: string; onSelect?: (id: string) => void }) => {
    const mine = tables.filter((t) => isOpen(t) && t.server === me).sort((a, b) => (b.seatedMin ?? 0) - (a.seatedMin ?? 0));
    return (
        <PanelShell>
            <PanelTitle
                status={<PanelHeading>My tables</PanelHeading>}
                title={nameOf(me)}
                sub={`${mine.length} tables · ${mine.reduce((n, t) => n + (t.guests ?? 0), 0)} guests · ${money(mine.reduce((n, t) => n + (t.total ?? 0), 0))}`}
            />
            <PanelSection heading="Longest seated first" flush grow>
                {mine.map((t) => (
                    <PanelListRow
                        key={t.id}
                        onClick={() => onSelect?.(t.id)}
                        primary={`${tableName(t)} · ${surname(t.party ?? "")}`}
                        secondary={`${t.guests} of ${t.seats} seats · ${money(t.total ?? 0)}`}
                        trailing={
                            longLevel(t) === "ok" ? (
                                <Muted>{formatSeated(t.seatedMin ?? 0)}</Muted>
                            ) : (
                                <TimePill tone={longLevel(t) === "alert" ? "alert" : "warn"}>{formatSeated(t.seatedMin ?? 0)}</TimePill>
                            )
                        }
                    />
                ))}
                <Box sx={{ px: 2.5, pt: 1 }}>
                    <Muted>Everyone else’s tables are faded, not hidden. ALL TABLES brings them back.</Muted>
                </Box>
            </PanelSection>
        </PanelShell>
    );
};

/** **Separate checks.** One table, one order, three ways of paying it. */
export const ChecksList = ({ checks }: { checks: { label: string; seats: string; total: number; paid?: boolean }[] }) => (
    <Box sx={{ mt: 1.5, mx: -2.5 }}>
        <Box sx={{ px: 2.5 }}>
            <PanelHeading>{checks.length} checks</PanelHeading>
        </Box>
        {checks.map((c) => (
            <PanelListRow
                key={c.label}
                primary={`${c.label} · ${c.seats}`}
                secondary={c.paid ? "Paid" : "Open"}
                trailing={
                    <Typography
                        sx={{
                            fontSize: 15,
                            color: c.paid ? appColors.textSecondary : appColors.textPrimary,
                            textDecoration: c.paid ? "line-through" : undefined,
                        }}
                    >
                        {money(c.total)}
                    </Typography>
                }
            />
        ))}
    </Box>
);
