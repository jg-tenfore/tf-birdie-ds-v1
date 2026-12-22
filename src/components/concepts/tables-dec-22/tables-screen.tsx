import { type ReactNode, useState } from "react";

import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import BoltIcon from "@mui/icons-material/Bolt";
import CategoryIcon from "@mui/icons-material/Category";
import CreditCardIcon from "@mui/icons-material/CreditCard";

import { ActionButton, AppShell } from "@/components/app-chrome/app-shell";
import { OrderLineRow, OrderPanel, SeatBand, type OrderLineItem } from "@/components/app-chrome/order-panel";
import { type FloorTable, RestaurantTablesFloor } from "@/components/screens/restaurant/tables-floor";
import { foodTile } from "@/components/screens/restaurant/tables-food-image";
import { TablesProductBrowser } from "@/components/screens/restaurant/tables-product-browser";
import { EdgeLabel } from "@/components/screens/restaurant/tables-shared-parts";
import { appColors } from "@/theme/app-replica-tokens";
import { DetachedPanel, RightNowPanel, TablePanel } from "./floor-panel";
import { DetachedTray, FloorClock, FloorLegend, FloorStrip, LegendPill, LiveFloor } from "./live-floor";
import type { TokenDetail, TokenFit } from "./table-token";
import {
    type DetachedOrder,
    type Furniture,
    type LiveTable,
    ROOM,
    fitFor,
    furniture as roomFurniture,
    isOpen,
    isStool,
    money,
    tableName,
} from "./tables-data";
import { type DataNeed, type FloorPalette, type TableState, dataNeed, floorStatus, pillTone, thresholds } from "./tables-tokens";

/**
 * **Restaurant Tables, proposed.** The live floor inside the chrome V1 ships.
 *
 * Nothing about the frame is new. The dark app bar, the hamburger, the title
 * and the bottom row of four big buttons (BACK, the room, TABS, QUICK ORDER)
 * are `AppShell` and `ActionButton`, the same components the as-is replica of
 * this screen uses. Weston said on Dec 22 that the bottom row stays for now, so
 * it does. What changes is everything between the two bars.
 *
 * The screen is a real component, not a picture: tap a table and it is
 * selected, tap OPEN ORDER and it goes to the seat-by-seat order view V1
 * already has. That view is not redrawn. It is the existing screen.
 */

/* ------------------------------------------------------------ the flag */

/**
 * A note pinned over the app bar. It is not part of the screen. It says
 * whether what the mockup shows can be built from data V1 has today, which is
 * the first thing Matt needs to know about each one.
 */
export const StoryFlag = ({ need, children }: { need: DataNeed; children?: ReactNode }) => (
    <Box
        data-story-flag={need}
        sx={{
            position: "fixed",
            top: 14,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1250,
            height: 36,
            px: 1.75,
            display: "flex",
            alignItems: "center",
            gap: 1,
            borderRadius: 999,
            bgcolor: dataNeed[need].bg,
            color: dataNeed[need].text,
            border: `1.5px dashed ${dataNeed[need].text}`,
            fontSize: 13,
            fontWeight: 700,
            whiteSpace: "nowrap",
            pointerEvents: "none",
        }}
    >
        {dataNeed[need].label}
        {children && (
            <Box component="span" sx={{ fontWeight: 400 }}>
                {children}
            </Box>
        )}
    </Box>
);

/* ------------------------------------------------------- the bottom bar */

/** V1's own bottom row for this screen, in V1's order. BACK is dead because this is the entry point. */
export const FloorActionBar = ({ room = ROOM.name, onBack }: { room?: string; onBack?: () => void }) => (
    <>
        <ActionButton tone={onBack ? "default" : "disabled"} onClick={onBack}>
            Back
        </ActionButton>
        <ActionButton>
            <EdgeLabel transform="none">{room}</EdgeLabel>
        </ActionButton>
        <ActionButton>
            <EdgeLabel icon={<CreditCardIcon sx={{ fontSize: 24 }} />}>Tabs</EdgeLabel>
        </ActionButton>
        <ActionButton>
            <EdgeLabel icon={<BoltIcon sx={{ fontSize: 24 }} />}>Quick Order</EdgeLabel>
        </ActionButton>
    </>
);

/* -------------------------------------------- the existing order view */

const line = (id: string, name: string, price: string, tile: string, extra: Partial<OrderLineItem> = {}): OrderLineItem => ({
    id,
    name,
    qty: 1,
    price,
    meta: ["25", "25"],
    image: foodTile(tile),
    ...extra,
});

/**
 * Where OPEN ORDER goes: the seat-by-seat order view V1 has today, with the
 * point of sale on the right. Composed from the same parts as
 * `Prototypes/Tablet/Tables/Floor service`, and deliberately not improved.
 * Weston's scope for now is that a tap on a table opens this, with no new
 * popover in between.
 */
export const SeatedOrderView = ({ table, onDone }: { table: LiveTable; onDone?: () => void }) => {
    const seats = Math.max(1, Math.min(table.guests ?? 2, 4));
    return (
        <AppShell
            title={`${tableName(table)} | Order ID 42521${table.num.replace(/\D/g, "").padStart(2, "0")} | ${table.party ?? "Walk-in"}`}
            active="tables"
            orderPanel={
                <OrderPanel>
                    {Array.from({ length: seats }, (_, i) => (
                        <Box key={i}>
                            {i > 0 && <Divider />}
                            <SeatBand label={`Seat ${i + 1}`} color={appColors.seat[i % appColors.seat.length]} collapsible={i === 0} />
                            {(table.items ?? 0) > 0 && i !== 1 && (
                                <OrderLineRow
                                    line={line(
                                        `l${i}`,
                                        i === 0 ? "Open Burger" : "Club Sandwich",
                                        i === 0 ? "$14.50" : "$13.00",
                                        i === 0 ? "Hamburgers" : "Sandwiches",
                                    )}
                                />
                            )}
                        </Box>
                    ))}
                </OrderPanel>
            }
            actionBar={
                <>
                    <ActionButton onClick={onDone}>Done</ActionButton>
                    <ActionButton>
                        <EdgeLabel icon={<CategoryIcon sx={{ fontSize: 22 }} />}>Combos</EdgeLabel>
                    </ActionButton>
                    <ActionButton>Open Food</ActionButton>
                    <ActionButton tone="primary">Save</ActionButton>
                    <ActionButton tone="primary">Pay</ActionButton>
                </>
            }
        >
            <TablesProductBrowser
                chips={[{ label: "All" }, { label: "Lunch", active: true }, { label: "19th Hole Menu" }]}
                tiles={["Beer", "Appetizers", "Sandwiches", "Hamburgers"]}
            />
        </AppShell>
    );
};

/* ------------------------------------------------------------ the screen */

export interface PanelContext {
    selected?: LiveTable;
    order?: DetachedOrder;
    tables: LiveTable[];
    select: (id?: string) => void;
    open: (id: string) => void;
    scope: "jan22" | "full";
}

export interface TablesScreenProps {
    tables: LiveTable[];
    detail?: TokenDetail;
    palette?: FloorPalette;
    /** The band above the floor. `legend` is the default once tables carry status. */
    strip?: "legend" | "none";
    /** Replaces the legend on the left of the strip, e.g. with room tabs. */
    stripLeft?: ReactNode;
    stripRight?: ReactNode;
    legendStates?: TableState[];
    /** Adds the time pills to the legend. */
    legendPills?: boolean;
    /**
     * `auto`: "Right now" with nothing selected, the table's summary with one selected.
     * `none`: no panel, and a tap goes straight to the order. A function draws its own.
     */
    panel?: "auto" | "none" | ((ctx: PanelContext) => ReactNode);
    /** What the table panel offers: only what an open order carries, or everything the path ends with. */
    panelScope?: "jan22" | "full";
    selectedId?: string;
    tray?: DetachedOrder[];
    trayId?: string;
    dim?: (t: LiveTable) => boolean;
    fit?: Record<string, TokenFit>;
    ghosts?: LiveTable[];
    extraFurniture?: Furniture[];
    floorOverlay?: (scale: number) => ReactNode;
    flag?: { need: DataNeed; text?: ReactNode };
    roomLabel?: string;
    title?: string;
}

export const TablesScreen = ({
    tables,
    detail = "info",
    palette = floorStatus,
    strip = "legend",
    stripLeft,
    stripRight,
    legendStates = ["free", "seated"],
    legendPills = true,
    panel = "auto",
    panelScope = "jan22",
    selectedId: initialSelected,
    tray,
    trayId: initialTray,
    dim,
    fit,
    ghosts,
    extraFurniture = [],
    floorOverlay,
    flag,
    roomLabel = ROOM.name,
    title = "Restaurant Tables",
}: TablesScreenProps) => {
    const [selectedId, setSelectedId] = useState(initialSelected);
    const [trayId, setTrayId] = useState(initialTray);
    const [openId, setOpenId] = useState<string>();

    const selected = tables.find((t) => t.id === selectedId);
    const order = tray?.find((o) => o.id === trayId);
    const opened = tables.find((t) => t.id === openId);

    if (opened) {
        return (
            <>
                {flag && <StoryFlag need={flag.need}>{flag.text}</StoryFlag>}
                <SeatedOrderView table={opened} onDone={() => setOpenId(undefined)} />
            </>
        );
    }

    const select = (id?: string) => {
        setTrayId(undefined);
        setSelectedId(id);
    };
    const open = (id: string) => setOpenId(id);

    // With no panel there is nowhere to look before leaping: a tap opens the table, as it does today.
    const onTable = (id: string) => {
        if (panel === "none") return open(id);
        // A second tap on the selected table goes to its order.
        if (id === selectedId && isOpen(tables.find((t) => t.id === id) ?? tables[0])) return open(id);
        select(id);
    };

    // An order with no table outlines the tables that would take it.
    const trayFit = order ? fitFor(tables, order.guests) : undefined;
    const trayDim = order ? (t: LiveTable) => !trayFit?.[t.id] : undefined;

    const ctx: PanelContext = { selected, order, tables, select, open, scope: panelScope };
    const side =
        panel === "none" ? null : typeof panel === "function" ? (
            panel(ctx)
        ) : order ? (
            <DetachedPanel order={order} onClose={() => setTrayId(undefined)} />
        ) : selected ? (
            <TablePanel
                table={selected}
                palette={palette}
                scope={panelScope}
                onOpen={() => open(selected.id)}
                onClose={() => select(undefined)}
            />
        ) : (
            <RightNowPanel tables={tables} detached={tray} onSelect={select} />
        );

    return (
        <>
            {flag && <StoryFlag need={flag.need}>{flag.text}</StoryFlag>}
            <AppShell title={title} active="tables" actionBar={<FloorActionBar room={roomLabel} />}>
                <Box sx={{ display: "flex", height: "100%", minHeight: 0 }}>
                    <Box sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", minHeight: 0 }}>
                        {strip !== "none" && (
                            <FloorStrip
                                left={
                                    stripLeft ?? (
                                        <FloorLegend
                                            tables={tables}
                                            states={legendStates}
                                            palette={palette}
                                            extra={
                                                legendPills ? (
                                                    <>
                                                        <LegendPill {...pillTone.warn} sample={`${thresholds.long}m+`} label="long table" />
                                                        <LegendPill
                                                            bg={pillTone.alert.bg}
                                                            text={pillTone.alert.text}
                                                            sample={`${thresholds.veryLong}m+`}
                                                            label="very long"
                                                        />
                                                    </>
                                                ) : undefined
                                            }
                                        />
                                    )
                                }
                                right={stripRight ?? <FloorClock />}
                            />
                        )}
                        <LiveFloor
                            tables={tables}
                            furniture={[...roomFurniture, ...extraFurniture]}
                            palette={palette}
                            detail={detail}
                            selectedId={selectedId}
                            onSelect={onTable}
                            dim={dim ?? trayDim}
                            fit={fit ?? trayFit}
                            ghosts={ghosts}
                        >
                            {floorOverlay}
                        </LiveFloor>
                        {tray && (
                            <DetachedTray
                                orders={tray}
                                selectedId={trayId}
                                onSelect={(id) => {
                                    setSelectedId(undefined);
                                    setTrayId(id === trayId ? undefined : id);
                                }}
                            />
                        )}
                    </Box>
                    {side}
                </Box>
            </AppShell>
        </>
    );
};

/* ---------------------------------------------------------------- today */

/**
 * **Today, with the same lunch on.** V1's Restaurant Tables floor as it ships:
 * `RestaurantTablesFloor` and its teal `FloorTableCard`, imported untouched.
 *
 * The replica story shows one detached order in the corner, which is faithful
 * and makes for an unfair comparison. This puts the Dec 22 lunch on the same
 * screen, each open table a 99×76 box at its chart position, so before and
 * after are the same room at the same minute. A table with no order on it is
 * not drawn at all, because today nothing draws it.
 */
export const TodayFloor = ({ tables, flag }: { tables: LiveTable[]; flag?: { need: DataNeed; text?: ReactNode } }) => {
    // Chart positions, scaled so the room spans the canvas the way a saved chart does.
    const cards: FloorTable[] = tables.filter(isOpen).map((t) => ({
        name: isStool(t) ? `Bar ${t.num}` : `Table ${t.num}`,
        customer: t.party ?? "",
        total: money(t.total ?? 0),
        x: Math.round((t.x + t.w / 2) * 1.01 - 50),
        y: Math.round((t.y + t.h / 2) * 0.96 - 30),
    }));
    return (
        <>
            {flag && <StoryFlag need={flag.need}>{flag.text}</StoryFlag>}
            <AppShell title="Restaurant Tables" active="tables" actionBar={<FloorActionBar room="bigroom" />}>
                <RestaurantTablesFloor tables={cards} />
            </AppShell>
        </>
    );
};

/** A caption laid over the floor, for the few mockups that need a sentence on the screen itself. */
export const FloorNote = ({ children, at = "bottom" }: { children: ReactNode; at?: "bottom" | "top" }) => (
    <Box
        sx={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            [at]: 8,
            px: 2,
            py: 1,
            maxWidth: "92%",
            borderRadius: "4px",
            bgcolor: appColors.slate,
            color: "#fff",
            boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
        }}
    >
        <Typography sx={{ fontSize: 14, lineHeight: 1.35, whiteSpace: "nowrap" }}>{children}</Typography>
    </Box>
);
