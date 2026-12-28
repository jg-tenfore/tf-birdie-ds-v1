import { type ReactNode, useEffect, useRef, useState } from "react";

import Box from "@mui/material/Box";

import { embedHref, isEmbed } from "./device-choice";
import { DevicePresenter } from "./device-presenter";
import { DeviceStage, STAGE_GROUND } from "./device-stage";
import { type DeviceForm, device } from "./devices";
import { usePrototypeDevice } from "./use-prototype-device";

/**
 * **A prototype page, on a device.** Every full prototype (V1 and V2, tablet
 * and handheld) mounts through this, so they are all shown the way Birdie V2
 * shows its own: the app in a device frame on a dark ground, with the
 * presenter's device panel floating in the corner.
 *
 * Each page is two things, told apart by `?embed=1`:
 *
 *  - **Without it**, the stage: the device frame and the panel. The frame is an
 *    iframe on this same page with `embed=1` (see `device-stage.tsx` for why).
 *  - **With it**, the app alone, exactly as it was before devices existed. The
 *    smoke tests drive this one.
 *
 * The address bar belongs to the stage, so the screen has to be kept in step
 * across the frame. The app tells the stage each time its route changes and the
 * stage copies the hash into its own address. So `…/prototype/#/proshop` is
 * still a link to the Pro Shop, and Back and Forward still walk the app. A hash
 * typed into the address bar is passed down the other way.
 */

/** The message the app sends the stage when its route changes. */
const ROUTE = "birdie-v1:route";

interface RouteMessage {
    type: typeof ROUTE;
    hash: string;
}

const isRouteMessage = (data: unknown): data is RouteMessage =>
    typeof data === "object" && data !== null && (data as RouteMessage).type === ROUTE && typeof (data as RouteMessage).hash === "string";

let reporting = false;

/**
 * Inside the frame: tell the stage about every route change. The router moves
 * with `pushState` and `replaceState`, which fire no event, so both are wrapped.
 * Installed once, before the app renders, so its first redirect is heard too.
 */
function reportRoutes(): void {
    if (reporting || window.parent === window) return;
    reporting = true;

    const report = () => {
        const message: RouteMessage = { type: ROUTE, hash: window.location.hash };
        window.parent.postMessage(message, window.location.origin);
    };

    const { history } = window;
    const push = history.pushState.bind(history);
    const replace = history.replaceState.bind(history);
    history.pushState = (...args: Parameters<History["pushState"]>) => {
        push(...args);
        report();
    };
    history.replaceState = (...args: Parameters<History["replaceState"]>) => {
        replace(...args);
        report();
    };
    window.addEventListener("popstate", report);
    window.addEventListener("hashchange", report);
    report();
}

export interface PrototypeHostProps {
    /** The kind of app this page is. */
    form: DeviceForm;
    /** Which prototype, in the panel's readout: `V1`, `V2`. */
    version: string;
    /** A short tag on the collapsed pill. Left out on V1. */
    badge?: string;
    /** The tablet page and the handheld page of this prototype, relative to this one. */
    pages: Record<DeviceForm, string>;
    /** The app. Rendered only inside the frame. */
    app: ReactNode;
}

const Stage = ({ form, version, badge, pages }: Omit<PrototypeHostProps, "app">) => {
    const d = usePrototypeDevice(form, pages);
    const [scale, setScale] = useState(1);
    const frame = useRef<HTMLIFrameElement>(null);
    // Read once. The frame is resized for a new device, never reloaded.
    const [src] = useState(() => embedHref(window.location.href));

    useEffect(() => {
        // The app moved: the address bar names the same screen.
        const onMessage = (e: MessageEvent) => {
            if (e.origin !== window.location.origin || e.source !== frame.current?.contentWindow) return;
            if (!isRouteMessage(e.data)) return;
            const next = new URL(window.location.href);
            next.hash = e.data.hash;
            if (next.href !== window.location.href) window.history.replaceState(window.history.state, "", next);
        };
        // A hash typed into the address bar: the app goes there.
        const onHash = () => {
            const inner = frame.current?.contentWindow;
            if (!inner || inner.location.hash === window.location.hash) return;
            const next = new URL(inner.location.href);
            next.hash = window.location.hash;
            inner.location.replace(next.href);
        };
        window.addEventListener("message", onMessage);
        window.addEventListener("hashchange", onHash);
        return () => {
            window.removeEventListener("message", onMessage);
            window.removeEventListener("hashchange", onHash);
        };
    }, []);

    return (
        <Box sx={{ height: "100dvh", display: "flex", bgcolor: STAGE_GROUND }}>
            <DeviceStage
                deviceId={d.deviceId}
                fit={d.fit}
                src={src}
                title={`Birdie POS ${version} on ${device(d.deviceId).label}`}
                frameRef={frame}
                onScale={setScale}
                margin={form === "handheld" ? 24 : 16}
            />
            {!d.hidden && (
                <DevicePresenter
                    form={form}
                    deviceId={d.deviceId}
                    onChange={d.setDevice}
                    onSwitchApp={d.switchApp}
                    fit={d.fit}
                    onFit={d.setFit}
                    scale={scale}
                    version={version}
                    badge={badge}
                />
            )}
        </Box>
    );
};

export const PrototypeHost = ({ app, ...stage }: PrototypeHostProps) => {
    if (isEmbed(window.location.search)) {
        reportRoutes();
        return <>{app}</>;
    }
    return <Stage {...stage} />;
};
