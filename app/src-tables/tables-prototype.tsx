import { useEffect, useState } from "react";

import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import ReplayIcon from "@mui/icons-material/Replay";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import CssBaseline from "@mui/material/CssBaseline";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { ThemeProvider } from "@mui/material/styles";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";

import { FloorLegend, RoomTabs } from "@/components/concepts/tables-dec-22/live-floor";
import { PhoneTablesFlow } from "@/components/concepts/tables-dec-22/phone-table-list";
import { RoomBuilderScreen } from "@/components/concepts/tables-dec-22/room-builder";
import {
    type Furniture,
    type LiveTable,
    detachedOrders,
    emptyRoom,
    everyStatus,
    furniture,
    lunch,
    otherRooms,
    roomCounts,
} from "@/components/concepts/tables-dec-22/tables-data";
import { TablesScreen } from "@/components/concepts/tables-dec-22/tables-screen";
import { appReplicaTheme } from "@/theme/app-replica-theme";
import { birdieTheme } from "@/theme/birdie-theme";
import { brand, neutral } from "@/theme/tokens";

import { embedHref, isEmbed } from "../src-presenter/device-choice";
import { DevicePresenter } from "../src-presenter/device-presenter";
import { DeviceStage } from "../src-presenter/device-stage";
import { DEFAULT_DEVICE, type DeviceForm, device } from "../src-presenter/devices";
import { PhoneFrameFromWindow } from "../src-presenter/phone-frame";
import { usePrototypeDevice } from "../src-presenter/use-prototype-device";

/**
 * **The tables prototypes.** The new tables experience for Birdie V1 and nothing else, as two
 * pages over one file, the way the full prototype is a terminal and a phone:
 *
 *  - `tables.html`, the **counter terminal**: the live floor with its side panel, and the room
 *    builder.
 *  - `tables-mobile.html`, the **handheld**: the list of tables a phone gets instead of a floor,
 *    its sheet, and the order screen V1 has today.
 *
 * Neither has a PIN, a store or routes. Both mount the components the Dec 22 review stories mount
 * (`src/components/concepts/tables-dec-22/`), so the prototype and the review cannot drift.
 *
 * The bar's dropdown, at the far right, is the **Scope**. **V1 scope** draws only what an open
 * order already carries. **V2 scope** is where the path ends: every status Birdie V2's floor has,
 * and Move, bookings and out of service. Still drawn in V1.
 *
 * The **device** is chosen the way it is on every other prototype here and in Birdie V2: the
 * presenter's panel, floating in the bottom right corner (`app/src-presenter/`). A device of the
 * other kind opens the other page on it.
 *
 * Everything on screen is in the address (`?view=`, `?scope=`, `?device=`), so a link opens the
 * same thing.
 *
 * Each page is two things. With no `embed` in the address it is the bar and the device stage. The
 * stage's frame is an iframe on the same page with `embed=1`, which is the screen alone (see
 * `device-stage.tsx` for why an iframe).
 */

type View = "floor" | "builder";
type Scope = "v1" | "v2";

const FILE: Record<DeviceForm, string> = { tablet: "tables.html", handheld: "tables-mobile.html" };

const VIEWS: { id: View; label: string }[] = [
    { id: "floor", label: "Floor" },
    { id: "builder", label: "Room builder" },
];

const SCOPES: { id: Scope; label: string; detail: string }[] = [
    { id: "v1", label: "V1 scope", detail: "What an open order already carries" },
    { id: "v2", label: "V2 scope", detail: "Everything Birdie V2’s tables do, drawn in V1" },
];

const TABLET_CAPTION: Record<View, Record<Scope, string>> = {
    floor: {
        v1: "Tap a table. The panel opens on the right. Open order goes to the order screen V1 has today. A table is free or open.",
        v2: "The same floor with every status, room tabs and orders with no table. The panel adds Move, the check request, bookings and out of service.",
    },
    builder: {
        v1: "Table Chart with the new shapes. Tap a table to select it and edit it in the panel.",
        v2: "The same builder with a named region in the room. Regions are new to Table Chart.",
    },
};

const HANDHELD_CAPTION: Record<Scope, string> = {
    v1: "No floor on a phone: tables are a list. Tap a row for the sheet, then Open order. Open a table at the foot starts a new one.",
    v2: "The list with every status. The sheet adds Move, Clear check request, bookings and out of service.",
};

const isView = (v: string | null): v is View => VIEWS.some((x) => x.id === v);
const isScope = (v: string | null): v is Scope => SCOPES.some((x) => x.id === v);

interface Address {
    view: View;
    scope: Scope;
}

const readAddress = (form: DeviceForm) => {
    const q = new URLSearchParams(window.location.search);
    const view = q.get("view");
    const scope = q.get("scope");
    return {
        embed: isEmbed(window.location.search),
        /** The phone list used to be a third view of the tablet page. Its links go to the handheld page. */
        oldPhoneLink: form === "tablet" && view === "phone",
        view: isView(view) ? view : "floor",
        scope: isScope(scope) ? scope : "v1",
    } as const;
};

/** This page's address with the view and the scope on screen. The device and the rest are kept. */
const withScreen = (form: DeviceForm, { view, scope }: Address) => {
    const url = new URL(window.location.href);
    if (form === "tablet") url.searchParams.set("view", view);
    else url.searchParams.delete("view");
    url.searchParams.set("scope", scope);
    return url.toString();
};

/** The review this prototype belongs to. Storybook is another server in dev and a sibling folder on Pages. */
const REVIEW_URL = `${
    import.meta.env.DEV ? "http://localhost:6025/" : "../storybook/"
}?path=/docs/reviews-dec-22-tables-for-birdie-v1-summary--overview`;

/* ------------------------------------------------------------ the screens */

const rooms = () => {
    const c = roomCounts(lunch());
    return [{ name: "Main Dining", open: c.open, tables: c.tables, guests: c.guests }, ...otherRooms.slice(0, 2)];
};

/**
 * The V2 floor. `everyStatus()` also carries a paid table and one being bussed, which the review
 * draws as ideas of its own. Birdie V2 has five statuses (free, reserved, seated, check, out of
 * service), so those two go back to seated and free here.
 */
const v2Tables = (): LiveTable[] =>
    everyStatus().map((t) => {
        if (t.state === "paid") return { ...t, state: "seated" };
        if (t.state === "bussing") return { ...t, state: "free", note: undefined };
        return t;
    });

const Floor = ({ scope }: { scope: Scope }) => {
    if (scope === "v1") return <TablesScreen tables={lunch()} />;

    const tables = v2Tables();
    return (
        <TablesScreen
            tables={tables}
            panelScope="full"
            tray={detachedOrders}
            stripLeft={<RoomTabs rooms={rooms()} active="Main Dining" />}
            stripRight={<FloorLegend tables={tables} states={["free", "reserved", "seated", "check", "out"]} />}
        />
    );
};

const windowSide: Furniture = { id: "region-window", kind: "region", x: 862, y: 132, w: 364, h: 510, text: "Window side" };
const withRegion = [windowSide, ...furniture.filter((f) => f.id !== "window-label")];

const Builder = ({ scope }: { scope: Scope }) => {
    const [selectedId, setSelectedId] = useState<string>();
    return (
        <RoomBuilderScreen
            tables={emptyRoom}
            furniture={scope === "v2" ? withRegion : furniture}
            selectedId={selectedId}
            onSelect={(id) => setSelectedId((was) => (was === id ? undefined : id))}
        />
    );
};

const Phone = ({ scope }: { scope: Scope }) =>
    scope === "v1" ? <PhoneTablesFlow tables={lunch()} scope="jan22" /> : <PhoneTablesFlow tables={v2Tables()} scope="later" />;

/** The screen alone, in the replica theme, filling the frame it is given. */
const Screen = ({ form, view, scope }: Address & { form: DeviceForm }) => (
    <ThemeProvider theme={appReplicaTheme}>
        <CssBaseline />
        {form === "handheld" ? (
            <PhoneFrameFromWindow>
                <Phone scope={scope} />
            </PhoneFrameFromWindow>
        ) : view === "builder" ? (
            <Builder scope={scope} />
        ) : (
            <Floor scope={scope} />
        )}
    </ThemeProvider>
);

/* ---------------------------------------------------------------- the bar */

/** Tall enough for the target theme's 56dp field, so the bar's controls keep the touch floor. */
const BAR = 72;

const barButton = { height: 48, px: 1.5, gap: 0.75, borderRadius: "8px", fontSize: 14, flexShrink: 0, whiteSpace: "nowrap" } as const;

const Chrome = ({ form }: { form: DeviceForm }) => {
    const start = readAddress(form);
    const [at, setAt] = useState<Address>({ view: start.view, scope: start.scope });
    const [run, setRun] = useState(0);
    const [scale, setScale] = useState(1);
    const d = usePrototypeDevice(form, FILE);

    // The address always says what is on screen, so a link to this page opens the same thing.
    useEffect(() => {
        const next = withScreen(form, at);
        if (next !== window.location.href) window.history.replaceState(window.history.state, "", next);
    }, [form, at]);

    const { scope } = at;
    const caption = form === "handheld" ? HANDHELD_CAPTION[scope] : TABLET_CAPTION[at.view][scope];
    // A new view, a new scope or Start over reloads the screen. A new device only resizes it.
    const src = embedHref(withScreen(form, at));

    return (
        <ThemeProvider theme={birdieTheme} defaultMode="light">
            <CssBaseline />
            <Box sx={{ height: "100%", display: "flex", flexDirection: "column", bgcolor: neutral[100] }}>
                <Box
                    component="header"
                    sx={{
                        height: BAR,
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        px: 2,
                        bgcolor: "#fff",
                        borderBottom: `1px solid ${neutral[200]}`,
                    }}
                >
                    <Box component="img" src="./logos/tf-square-color.svg" alt="" sx={{ width: 32, height: 32, flexShrink: 0 }} />
                    <Box sx={{ minWidth: 0, mr: 1 }}>
                        <Typography sx={{ fontSize: 16, fontWeight: 700, color: neutral[900], lineHeight: 1.2 }} noWrap>
                            Tables for Birdie V1
                        </Typography>
                        <Typography sx={{ fontSize: 13, color: neutral[500], lineHeight: 1.2 }} noWrap>
                            {form === "handheld" ? "Handheld prototype" : "Prototype"} · Dec 22 review
                        </Typography>
                    </Box>

                    {form === "tablet" && (
                        <ToggleButtonGroup
                            exclusive
                            size="small"
                            value={at.view}
                            onChange={(_, next: View | null) => next && setAt((was) => ({ ...was, view: next }))}
                            aria-label="Screen"
                            sx={{ flexShrink: 0 }}
                        >
                            {VIEWS.map((v) => (
                                <ToggleButton
                                    key={v.id}
                                    value={v.id}
                                    sx={{ px: 2, minHeight: 48, textTransform: "none", fontSize: 15, whiteSpace: "nowrap" }}
                                >
                                    {v.label}
                                </ToggleButton>
                            ))}
                        </ToggleButtonGroup>
                    )}

                    <Box sx={{ flex: 1 }} />

                    <ButtonBase onClick={() => setRun((n) => n + 1)} sx={{ ...barButton, color: neutral[700] }}>
                        <ReplayIcon sx={{ fontSize: 18 }} />
                        Start over
                    </ButtonBase>
                    <ButtonBase component="a" href={REVIEW_URL} target="_blank" rel="noreferrer" sx={{ ...barButton, color: brand[700] }}>
                        Read the review
                        <OpenInNewIcon sx={{ fontSize: 16 }} />
                    </ButtonBase>

                    <Select
                        size="small"
                        value={scope}
                        onChange={(e) => setAt((was) => ({ ...was, scope: e.target.value as Scope }))}
                        renderValue={(v) => SCOPES.find((s) => s.id === v)?.label}
                        inputProps={{ "aria-label": "Scope" }}
                        sx={{ width: 156, flexShrink: 0, fontSize: 15, fontWeight: 700 }}
                    >
                        {SCOPES.map((s) => (
                            <MenuItem key={s.id} value={s.id} sx={{ display: "block", py: 1, minHeight: 48 }}>
                                <Typography sx={{ fontSize: 14, fontWeight: 700 }}>{s.label}</Typography>
                                <Typography sx={{ fontSize: 13, color: neutral[500] }}>{s.detail}</Typography>
                            </MenuItem>
                        ))}
                    </Select>
                </Box>

                <Box sx={{ flexShrink: 0, px: 2, py: 1.25, display: "flex", alignItems: "baseline", gap: 1.5 }}>
                    <Box
                        sx={{
                            px: 1,
                            py: 0.25,
                            borderRadius: "6px",
                            fontSize: 12,
                            fontWeight: 700,
                            letterSpacing: "0.04em",
                            whiteSpace: "nowrap",
                            bgcolor: scope === "v1" ? brand[100] : neutral[800],
                            color: scope === "v1" ? brand[800] : "#fff",
                        }}
                    >
                        {scope === "v1" ? "V1 SCOPE" : "V2 SCOPE"}
                    </Box>
                    <Typography sx={{ fontSize: 14, color: neutral[700], flex: 1, minWidth: 0 }}>{caption}</Typography>
                </Box>

                <DeviceStage
                    key={`${at.view}-${at.scope}-${run}`}
                    deviceId={d.deviceId}
                    fit={d.fit}
                    src={src}
                    title={`Tables for Birdie V1 on ${device(d.deviceId).label}, ${scope === "v1" ? "V1 scope" : "V2 scope"}`}
                    onScale={setScale}
                    margin={form === "handheld" ? 24 : 16}
                />
            </Box>
            {!d.hidden && (
                <DevicePresenter
                    form={form}
                    deviceId={d.deviceId}
                    onChange={d.setDevice}
                    onSwitchApp={d.switchApp}
                    fit={d.fit}
                    onFit={d.setFit}
                    scale={scale}
                    version="Tables for V1"
                    badge="Tables"
                />
            )}
        </ThemeProvider>
    );
};

export const TablesPrototype = ({ form }: { form: DeviceForm }) => {
    const at = readAddress(form);

    if (at.oldPhoneLink) {
        const url = new URL(FILE.handheld, window.location.href);
        url.searchParams.set("scope", at.scope);
        url.searchParams.set("device", DEFAULT_DEVICE.handheld);
        window.location.replace(url.toString());
        return null;
    }

    return at.embed ? <Screen form={form} view={at.view} scope={at.scope} /> : <Chrome form={form} />;
};
