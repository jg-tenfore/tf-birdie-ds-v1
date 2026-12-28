import { type Ref, useEffect, useLayoutEffect, useRef, useState } from "react";

import Box from "@mui/material/Box";

import { neutral } from "@/theme/tokens";

import { type DeviceId, device, fitScale } from "./devices";

/**
 * The device, on the dark ground Birdie V2's prototypes use, so the frame reads
 * as a terminal or a handheld and not as a web page.
 *
 * The frame is an **iframe** the size of the device's viewport. Birdie V2 draws
 * its app in a box and scopes its dialogs to it. V1 cannot: its shell is `100vh`
 * tall and its drawers, menus and dialogs are portals to the page. Inside an
 * iframe all of that already measures against the device, with no change to a
 * replica screen. So the app really lays out at 1280×800 or 360×720. Nothing is
 * zoomed.
 *
 * With **Fit to window** on, a device bigger than the room it has is scaled down
 * whole. Never up: a device blown up past 1:1 stops showing the type and touch
 * sizes under review. With it off the device is 1:1 and the stage scrolls.
 *
 * Changing the device only resizes the frame. The page inside is not reloaded,
 * so the order on the rail and the operator signed in stay put.
 */

/** The ground the device sits on. */
export const STAGE_GROUND = neutral[950];

export interface DeviceStageProps {
    deviceId: DeviceId;
    fit: boolean;
    /** What the frame loads. Keep it stable: a new `src` reloads the app. */
    src: string;
    title: string;
    frameRef?: Ref<HTMLIFrameElement>;
    /** Hears the scale the device is drawn at, for the panel's readout. */
    onScale?: (scale: number) => void;
    /** Room left around a scaled-down device, per side. */
    margin?: number;
}

export const DeviceStage = ({ deviceId, fit, src, title, frameRef, onScale, margin = 16 }: DeviceStageProps) => {
    const { form, viewport } = device(deviceId);
    const { width, height } = viewport;
    const room = useRef<HTMLDivElement>(null);
    // The scale that would fit, measured whether or not Fit is on, so switching it on is instant.
    const [fitted, setFitted] = useState(1);
    const scale = fit ? fitted : 1;

    useLayoutEffect(() => {
        const el = room.current;
        if (!el) return;
        const measure = () => {
            if (el.clientWidth <= 0 || el.clientHeight <= 0) return;
            setFitted(fitScale({ width, height }, { width: el.clientWidth, height: el.clientHeight }, margin));
        };
        const watch = new ResizeObserver(measure);
        watch.observe(el);
        return () => watch.disconnect();
    }, [width, height, margin]);

    useEffect(() => {
        onScale?.(scale);
    }, [scale, onScale]);

    return (
        <Box
            ref={room}
            data-device-stage
            sx={{ flex: 1, minWidth: 0, minHeight: 0, display: "flex", overflow: fit ? "hidden" : "auto", bgcolor: STAGE_GROUND }}
        >
            {/* `margin: auto` centres the device and, unlike centring the flex row, lets one bigger
                than the stage (Fit off) scroll from its top-left corner instead of being cut off
                on both sides. */}
            <Box
                data-device-frame={deviceId}
                sx={{
                    m: "auto",
                    width: width * scale,
                    height: height * scale,
                    flexShrink: 0,
                    borderRadius: `${Math.round((form === "handheld" ? 24 : 10) * scale)}px`,
                    overflow: "hidden",
                    bgcolor: "#fff",
                    boxShadow: "0 0 0 1px rgba(255,255,255,.08), 0 18px 48px rgba(0,0,0,.5)",
                }}
            >
                <iframe
                    ref={frameRef}
                    title={title}
                    src={src}
                    // Hand the keyboard to the app, so a PIN can be typed without clicking the frame first.
                    onLoad={(e) => e.currentTarget.contentWindow?.focus()}
                    style={{ width, height, border: 0, display: "block", transform: `scale(${scale})`, transformOrigin: "0 0" }}
                />
            </Box>
        </Box>
    );
};
