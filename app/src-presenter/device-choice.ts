import { DEFAULT_DEVICE, type DeviceForm, type DeviceId, device, isDeviceId } from "./devices";

/**
 * Which device a prototype shows, and where that choice lives. The rules are
 * Birdie V2's (`tf-birdie-ds-v2/src/presenter/device-choice.ts`).
 *
 * The choice is read in this order:
 *
 * 1. **`?device=` in the address**, so a link carries it. It sits in the query,
 *    not the hash, because the apps route on the hash.
 * 2. **Local storage**, one key per kind of app, so a reload, or a link without
 *    one, opens on the device last looked at.
 *
 * then the app's default: the Clover Mini for a tablet page, the Quest handheld
 * for a phone page. A device of the other kind found in either place is ignored:
 * a tablet page cannot draw a handheld, and bouncing between pages on load is
 * worse than opening on the default. Choosing one from the panel is what
 * switches pages.
 *
 * Pure functions over strings. The keys carry `birdie-v1` because Birdie V2 is
 * published on the same origin and keeps its own choice under `birdie.`.
 */

export const STORAGE_KEYS = {
    device: { tablet: "birdie-v1.prototype.device.tablet", handheld: "birdie-v1.prototype.device.handheld" },
    fit: "birdie-v1.prototype.fit",
    open: "birdie-v1.prototype.presenter-open",
} as const;

/** The device a page opens on. */
export function initialDevice(form: DeviceForm, search: string, stored: string | null): DeviceId {
    const fromUrl = new URLSearchParams(search).get("device");
    if (isDeviceId(fromUrl) && device(fromUrl).form === form) return fromUrl;
    if (isDeviceId(stored) && device(stored).form === form) return stored;
    return DEFAULT_DEVICE[form];
}

/** `?presenter=0` hides the device panel, for a clean screenshot of the frame alone. */
export function presenterHidden(search: string): boolean {
    const v = new URLSearchParams(search).get("presenter");
    return v === "0" || v === "false" || v === "off" || v === "hide";
}

/** `?embed=1` is the app alone, with no stage and no panel. It is what the device frame loads. */
export function isEmbed(search: string): boolean {
    return new URLSearchParams(search).get("embed") === "1";
}

/** The same address with `?device=` set, its hash untouched. */
export function withDeviceParam(href: string, id: DeviceId): string {
    const url = new URL(href);
    url.searchParams.set("device", id);
    return url.toString();
}

/**
 * What the device frame loads: this page with `embed=1`, on the same screen.
 * The panel's own parameters stay out of it, so the frame never reloads because
 * the device changed. `extra` adds what a page needs inside the frame.
 */
export function embedHref(href: string, extra: Record<string, string> = {}): string {
    const url = new URL(href);
    url.searchParams.delete("device");
    url.searchParams.delete("presenter");
    url.searchParams.set("embed", "1");
    for (const [k, v] of Object.entries(extra)) url.searchParams.set(k, v);
    return url.toString();
}

/**
 * The other page of a pair (tablet and handheld), on the chosen device. `page`
 * is relative to the one that is open, so it holds on the dev server and on
 * Pages. The screen in the hash carries over: the tablet and the phone use the
 * same routes.
 */
export function otherPageHref(href: string, page: string, id: DeviceId): string {
    const from = new URL(href);
    const to = new URL(page, href);
    from.searchParams.forEach((value, key) => {
        if (key !== "device" && key !== "embed") to.searchParams.set(key, value);
    });
    to.searchParams.set("device", id);
    to.hash = from.hash;
    return to.toString();
}
