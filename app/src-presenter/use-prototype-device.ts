import { useCallback, useEffect, useState } from "react";

import { STORAGE_KEYS, initialDevice, otherPageHref, presenterHidden, withDeviceParam } from "./device-choice";
import { type DeviceForm, type DeviceId, type Size, device } from "./devices";

/**
 * The device state behind a prototype's device panel. See `device-choice.ts`
 * for where the choice is read from and written to.
 */

function stored(key: string): string | null {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

function store(key: string, value: string): void {
    try {
        localStorage.setItem(key, value);
    } catch {
        // Storage can be refused (private windows). The address still carries the choice.
    }
}

/**
 * @param form  The kind of app this page is.
 * @param pages The page for each kind, relative to this one. Picking a device of
 *              the other kind opens the other page on it.
 */
export function usePrototypeDevice(form: DeviceForm, pages: Record<DeviceForm, string>) {
    const [deviceId, setDeviceId] = useState<DeviceId>(() =>
        initialDevice(form, window.location.search, stored(STORAGE_KEYS.device[form])),
    );
    const [fit, setFitState] = useState(() => stored(STORAGE_KEYS.fit) !== "0");
    const [hidden] = useState(() => presenterHidden(window.location.search));

    // The address always names the device on screen, so it is a link to exactly this.
    // `replaceState` keeps the hash (the apps route on it) and adds no history entry.
    useEffect(() => {
        const next = withDeviceParam(window.location.href, deviceId);
        if (next !== window.location.href) window.history.replaceState(window.history.state, "", next);
        store(STORAGE_KEYS.device[form], deviceId);
    }, [deviceId, form]);

    const setFit = useCallback((v: boolean) => {
        setFitState(v);
        store(STORAGE_KEYS.fit, v ? "1" : "0");
    }, []);

    const other = pages[form === "tablet" ? "handheld" : "tablet"];

    /** A device of the other kind: the other page, on that device, on the same screen. */
    const switchApp = useCallback(
        (id: DeviceId) => {
            const target = device(id).form;
            if (target === form) {
                setDeviceId(id);
                return;
            }
            store(STORAGE_KEYS.device[target], id);
            window.location.assign(otherPageHref(window.location.href, other, id));
        },
        [form, other],
    );

    return { deviceId, setDevice: setDeviceId, switchApp, fit, setFit, hidden };
}

/** The window's inner size, kept current. */
export function useWindowSize(): Size {
    const read = (): Size => ({ width: window.innerWidth, height: window.innerHeight });
    const [size, setSize] = useState(read);
    useEffect(() => {
        const onResize = () => setSize(read());
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);
    return size;
}
