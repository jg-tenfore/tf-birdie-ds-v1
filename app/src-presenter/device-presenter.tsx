import { type ChangeEvent, useState } from "react";

import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import FormControlLabel from "@mui/material/FormControlLabel";
import IconButton from "@mui/material/IconButton";
import Switch from "@mui/material/Switch";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { ThemeProvider, createTheme } from "@mui/material/styles";

import { brand, fontFamily, neutral, radius } from "@/theme/tokens";

import { STORAGE_KEYS } from "./device-choice";
import { type DeviceForm, type DeviceId, device, formatSize, groupedDevices, isDeviceId } from "./devices";

/**
 * The presenter's device panel: a small floating card over a prototype. It is
 * Birdie V2's panel (`tf-birdie-ds-v2/src/presenter/DevicePresenter.tsx`), so
 * the two products are shown the same way.
 *
 * It belongs to whoever is *showing* the prototype, not to the POS: it floats
 * over the page in the corner, outside the device frame, and `?presenter=0`
 * removes it for a clean screenshot. Collapsed (the default) it is one pill
 * naming the device. Open, it has the device dropdown, **Fit to window** and a
 * readout of what is being simulated.
 *
 * That is also why it is smaller than the POS's 48dp touch floor. It is a mouse
 * control for a presenter at a desk and is never part of a screen under review.
 *
 * The dropdown is a native `<select>` with `<optgroup>`s on purpose: it portals
 * nowhere, so nothing the page draws can cover or trap it.
 */

const PANEL_W = 300;

const INK = neutral[900];
const MUTED = neutral[600];
const LINE = neutral[300];
const SHADOW = "0 4px 8px 3px rgba(0,0,0,.1), 0 1px 3px rgba(0,0,0,.12)";

/** Its own small theme, so a page's theme (and its touch sizes) never restyles the panel. */
const presenterTheme = createTheme({
    palette: { primary: { main: brand[600] } },
    typography: { fontFamily: fontFamily.sans },
});

const selectSx = {
    height: 36,
    px: 1,
    borderRadius: `${radius.sm}px`,
    border: `1.5px solid ${neutral[400]}`,
    bgcolor: "#fff",
    fontFamily: fontFamily.sans,
    fontSize: 13,
    fontWeight: 600,
    color: INK,
    cursor: "pointer",
    "&:focus-visible": { outline: `2px solid ${brand[600]}`, outlineOffset: 1 },
} as const;

function readOpen(): boolean {
    try {
        return localStorage.getItem(STORAGE_KEYS.open) === "1";
    } catch {
        return false;
    }
}

const Row = ({ label, value }: { label: string; value: string }) => (
    <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1.5, fontSize: 12, lineHeight: "18px" }}>
        <Box component="span" sx={{ color: MUTED }}>
            {label}
        </Box>
        <Box component="span" sx={{ color: INK, fontWeight: 600, textAlign: "right" }}>
            {value}
        </Box>
    </Box>
);

export interface DevicePresenterProps {
    /** The kind of app this panel sits over. A device of the other kind switches pages. */
    form: DeviceForm;
    deviceId: DeviceId;
    /** A device of this page's own kind. */
    onChange: (id: DeviceId) => void;
    /** A device of the other kind: go to the other page on it. */
    onSwitchApp: (id: DeviceId) => void;
    fit: boolean;
    onFit: (fit: boolean) => void;
    /** The scale the frame is drawn at right now (1 = 1:1). */
    scale: number;
    /** Which prototype this is, in the readout: `V1`, `V2`, `Tables for V1`. */
    version: string;
    /** A short tag on the collapsed pill. Left out on V1, the everyday prototype. */
    badge?: string;
}

export const DevicePresenter = ({ form, deviceId, onChange, onSwitchApp, fit, onFit, scale, version, badge }: DevicePresenterProps) => {
    const [open, setOpen] = useState(readOpen);
    const profile = device(deviceId);

    const toggle = () => {
        setOpen((v) => {
            try {
                localStorage.setItem(STORAGE_KEYS.open, v ? "0" : "1");
            } catch {
                // Private windows can refuse storage. The panel still works for this visit.
            }
            return !v;
        });
    };

    const pick = (e: ChangeEvent<HTMLSelectElement>) => {
        const id = e.target.value;
        if (!isDeviceId(id) || id === deviceId) return;
        if (device(id).form === form) onChange(id);
        else onSwitchApp(id);
    };

    const pct = Math.round(scale * 100);
    const shown = scale < 0.999 ? `${pct}%, scaled to fit` : fit ? "100%, 1:1" : "100%, 1:1, scroll for the rest";

    return (
        <ThemeProvider theme={presenterTheme}>
            <Box
                data-device-presenter
                role="region"
                aria-label="Device"
                sx={{ position: "fixed", right: 16, bottom: 16, zIndex: 2100, fontFamily: fontFamily.sans, color: INK }}
            >
                {!open ? (
                    <Tooltip title="Choose a device" placement="left">
                        <ButtonBase
                            onClick={toggle}
                            aria-expanded={false}
                            aria-label={`Device: ${profile.label}. Open the device panel`}
                            sx={{
                                height: 36,
                                px: 1.75,
                                gap: 1,
                                borderRadius: `${radius.pill}px`,
                                bgcolor: "rgba(255,255,255,.94)",
                                border: `1px solid ${LINE}`,
                                boxShadow: SHADOW,
                                fontSize: 13,
                                fontWeight: 600,
                                fontFamily: fontFamily.sans,
                                color: INK,
                                whiteSpace: "nowrap",
                                "&:hover": { bgcolor: "#fff" },
                            }}
                        >
                            {badge && (
                                <Box
                                    component="span"
                                    data-presenter-badge
                                    sx={{
                                        px: 0.75,
                                        py: 0.125,
                                        borderRadius: `${radius.sm}px`,
                                        bgcolor: brand[100],
                                        color: brand[900],
                                        fontWeight: 800,
                                        fontSize: 12,
                                    }}
                                >
                                    {badge}
                                </Box>
                            )}
                            <Box component="span" sx={{ color: brand[600], fontWeight: 800 }}>
                                {profile.shortLabel}
                            </Box>
                            <Box component="span" sx={{ color: MUTED, fontWeight: 500 }}>
                                {formatSize(profile.viewport)} · {profile.aspect}
                                {scale < 0.999 ? ` · ${pct}%` : ""}
                            </Box>
                            <ExpandLessIcon sx={{ fontSize: 18, color: MUTED }} />
                        </ButtonBase>
                    </Tooltip>
                ) : (
                    <Box
                        sx={{
                            width: PANEL_W,
                            bgcolor: "#fff",
                            borderRadius: `${radius.lg}px`,
                            border: `1px solid ${LINE}`,
                            boxShadow: SHADOW,
                            p: 1.75,
                            display: "flex",
                            flexDirection: "column",
                            gap: 1.25,
                        }}
                    >
                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                            <Typography sx={{ fontSize: 13, fontWeight: 800, letterSpacing: ".02em" }}>Device</Typography>
                            <IconButton size="small" aria-label="Collapse the device panel" aria-expanded onClick={toggle}>
                                <ExpandMoreIcon sx={{ fontSize: 20 }} />
                            </IconButton>
                        </Box>

                        <Box component="select" aria-label="Device" value={deviceId} onChange={pick} sx={selectSx}>
                            {groupedDevices().map((g) => (
                                <optgroup key={g.group} label={g.label}>
                                    {g.devices.map((d) => (
                                        <option key={d.id} value={d.id}>
                                            {d.label}
                                            {d.form !== form ? (d.form === "handheld" ? " (phone app)" : " (tablet app)") : ""}
                                        </option>
                                    ))}
                                </optgroup>
                            ))}
                        </Box>

                        <Box data-device-readout sx={{ display: "flex", flexDirection: "column", gap: 0.25 }}>
                            <Row
                                label="Hardware"
                                value={
                                    profile.physical
                                        ? `${profile.diagonal} · ${formatSize(profile.physical)} px`
                                        : "Design canvas, not hardware"
                                }
                            />
                            <Row label="Aspect ratio" value={profile.aspect} />
                            <Row label="Prototype version" value={version} />
                            <Row
                                label="Simulated viewport"
                                value={`${formatSize(profile.viewport)}${profile.pixelRatio > 1 ? ` @${profile.pixelRatio}×` : ""}`}
                            />
                            <Row label="Shown at" value={shown} />
                        </Box>

                        <Typography sx={{ fontSize: 11.5, lineHeight: 1.45, color: MUTED }}>{profile.note}</Typography>

                        <FormControlLabel
                            control={<Switch size="small" checked={fit} onChange={(e) => onFit(e.target.checked)} />}
                            label="Fit to window"
                            sx={{ m: 0, "& .MuiFormControlLabel-label": { fontSize: 13, fontWeight: 600 } }}
                        />
                        <Typography sx={{ fontSize: 11, color: neutral[500], mt: -0.75 }}>
                            Scales the device down when the window is smaller, never up. Add <code>?presenter=0</code> to hide this panel.
                        </Typography>
                    </Box>
                )}
            </Box>
        </ThemeProvider>
    );
};
