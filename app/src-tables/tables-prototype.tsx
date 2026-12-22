import { useEffect, useLayoutEffect, useRef, useState } from "react";

import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import ReplayIcon from "@mui/icons-material/Replay";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import CssBaseline from "@mui/material/CssBaseline";
import ListSubheader from "@mui/material/ListSubheader";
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
import { MobileFrameSize } from "@/components/mobile/mobile-shell";
import { appReplicaTheme } from "@/theme/app-replica-theme";
import { birdieTheme } from "@/theme/birdie-theme";
import { brand, neutral } from "@/theme/tokens";

import { type DeviceForm, type DeviceProfile, deviceFor, findDevice, formatSize, groupedDevices } from "./devices";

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
 * The bar has two dropdowns at its right end:
 *
 *  - **Device**, the hardware the screen is laid out on (`devices.ts`, the list Birdie V2 uses).
 *    A device of the other kind opens the other page on it.
 *  - **Scope**, at the far right. **V1 scope** draws only what an open order already carries.
 *    **V2 scope** is where the path ends: every status Birdie V2's floor has, and Move, bookings
 *    and out of service. Still drawn in V1.
 *
 * Everything on screen is in the address (`?view=`, `?scope=`, `?device=`), so a link opens the
 * same thing.
 *
 * Each page is two things. With no `embed` in the address it is the bar and a device frame. The
 * frame is an iframe on the same page with `embed=1`, which is the screen alone. An iframe rather
 * than a scaled box because the V1 shell is `100vh` tall and its drawers and menus are portals:
 * they need a real viewport the size of the device to stay inside it. It is scaled down to fit
 * the window and never up, so type and touch sizes are never shown bigger than they are.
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
    device: DeviceProfile;
}

const readAddress = (form: DeviceForm) => {
    const q = new URLSearchParams(window.location.search);
    const view = q.get("view");
    const scope = q.get("scope");
    return {
        embed: q.get("embed") === "1",
        /** The phone list used to be a third view of the tablet page. Its links go to the handheld page. */
        oldPhoneLink: form === "tablet" && view === "phone",
        view: isView(view) ? view : "floor",
        scope: isScope(scope) ? scope : "v1",
        device: deviceFor(form, q.get("device")),
    } as const;
};

/** A page of this prototype, relative to the one that is open, so it holds on the dev server and on Pages. */
const address = (form: DeviceForm, { view, scope, device }: Address, embed = false) => {
    const q = new URLSearchParams();
    if (embed) q.set("embed", "1");
    if (form === "tablet") q.set("view", view);
    q.set("scope", scope);
    q.set("device", device.id);
    return new URL(`${FILE[form]}?${q.toString()}`, window.location.href).toString();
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
const Screen = ({ form, view, scope, device }: Address & { form: DeviceForm }) => (
    <ThemeProvider theme={appReplicaTheme}>
        <CssBaseline />
        {form === "handheld" ? (
            <MobileFrameSize.Provider value={device.viewport}>
                <Phone scope={scope} />
            </MobileFrameSize.Provider>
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

/** The device, at the size its browser lays out at, scaled down to fit whatever room the window leaves. Never up. */
const Device = ({ form, at, run, onScale }: { form: DeviceForm; at: Address; run: number; onScale: (scale: number) => void }) => {
    const { width, height } = at.device.viewport;
    const room = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(1);

    useLayoutEffect(() => {
        const el = room.current;
        if (!el) return;
        const fit = () => {
            if (el.clientWidth <= 0 || el.clientHeight <= 0) return;
            setScale(Math.min(1, el.clientWidth / width, el.clientHeight / height));
        };
        fit();
        const watch = new ResizeObserver(fit);
        watch.observe(el);
        return () => watch.disconnect();
    }, [width, height]);

    useEffect(() => onScale(scale), [scale, onScale]);

    return (
        <Box ref={room} sx={{ flex: 1, minWidth: 0, minHeight: 0, display: "grid", placeItems: "center", overflow: "hidden" }}>
            <Box
                sx={{
                    width: width * scale,
                    height: height * scale,
                    borderRadius: `${Math.round((form === "handheld" ? 24 : 10) * scale)}px`,
                    overflow: "hidden",
                    boxShadow: `0 0 0 1px ${neutral[300]}, 0 12px 32px rgba(16, 24, 40, 0.14)`,
                    bgcolor: "#fff",
                }}
            >
                <iframe
                    key={`${at.view}-${at.scope}-${at.device.id}-${run}`}
                    title={`${at.device.label}, ${at.scope === "v1" ? "V1 scope" : "V2 scope"}`}
                    src={address(form, at, true)}
                    style={{ width, height, border: 0, display: "block", transform: `scale(${scale})`, transformOrigin: "0 0" }}
                />
            </Box>
        </Box>
    );
};

const barButton = { height: 48, px: 1.5, gap: 0.75, borderRadius: "8px", fontSize: 14, flexShrink: 0, whiteSpace: "nowrap" } as const;

const Chrome = ({ form }: { form: DeviceForm }) => {
    const start = readAddress(form);
    const [at, setAt] = useState<Address>({ view: start.view, scope: start.scope, device: start.device });
    const [run, setRun] = useState(0);
    const [scale, setScale] = useState(1);

    // The address always says what is on screen, so a link to this page opens the same thing.
    useEffect(() => {
        window.history.replaceState(null, "", address(form, at));
    }, [form, at]);

    const pickDevice = (id: string) => {
        const next = findDevice(id);
        if (!next || next.id === at.device.id) return;
        // A device of the other kind is the other page, on that device, in the same scope.
        if (next.form !== form) window.location.assign(address(next.form, { ...at, view: "floor", device: next }));
        else setAt((was) => ({ ...was, device: next }));
    };

    const { device, scope } = at;
    const caption = form === "handheld" ? HANDHELD_CAPTION[scope] : TABLET_CAPTION[at.view][scope];
    const hardware = device.physical ? `${device.diagonal} · ${formatSize(device.physical)} px` : "Design canvas, not hardware";
    const laidOut = `${formatSize(device.viewport)}${device.pixelRatio > 1 ? ` @${device.pixelRatio}×` : ""}`;
    const shown = scale < 0.999 ? `${Math.round(scale * 100)}%, scaled to fit` : "100%";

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
                        value={device.id}
                        onChange={(e) => pickDevice(e.target.value)}
                        renderValue={() => device.shortLabel}
                        inputProps={{ "aria-label": "Device" }}
                        sx={{ width: 184, flexShrink: 0, fontSize: 15, fontWeight: 700 }}
                    >
                        {groupedDevices().flatMap((g) => [
                            <ListSubheader key={g.group} sx={{ fontSize: 12, lineHeight: "32px", letterSpacing: "0.04em" }}>
                                {g.label.toUpperCase()}
                            </ListSubheader>,
                            ...g.devices.map((d) => (
                                <MenuItem key={d.id} value={d.id} sx={{ display: "block", py: 1, minHeight: 48 }}>
                                    <Typography sx={{ fontSize: 14, fontWeight: 700 }}>{d.label}</Typography>
                                    <Typography sx={{ fontSize: 13, color: neutral[500] }}>
                                        {formatSize(d.viewport)}
                                        {d.form === form
                                            ? ""
                                            : d.form === "handheld"
                                              ? " · opens the handheld prototype"
                                              : " · opens the tablet prototype"}
                                    </Typography>
                                </MenuItem>
                            )),
                        ])}
                    </Select>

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
                    <Typography data-device-readout sx={{ fontSize: 13, color: neutral[500], whiteSpace: "nowrap" }}>
                        {hardware} · laid out at {laidOut} · shown at {shown}
                    </Typography>
                </Box>

                <Box sx={{ flex: 1, minHeight: 0, display: "flex", px: 2, pb: 2 }}>
                    <Device form={form} at={at} run={run} onScale={setScale} />
                </Box>
            </Box>
        </ThemeProvider>
    );
};

export const TablesPrototype = ({ form }: { form: DeviceForm }) => {
    const at = readAddress(form);

    if (at.oldPhoneLink) {
        window.location.replace(address("handheld", { view: "floor", scope: at.scope, device: deviceFor("handheld", null) }));
        return null;
    }

    return at.embed ? <Screen form={form} view={at.view} scope={at.scope} device={at.device} /> : <Chrome form={form} />;
};
