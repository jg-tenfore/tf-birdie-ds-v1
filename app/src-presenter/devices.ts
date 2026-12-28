import { devices as canvases } from "@/theme/tokens";

/**
 * The hardware the prototypes can be shown on.
 *
 * The list, the sizes and the way a device is simulated come from Birdie V2
 * (`tf-birdie-ds-v2/src/pos/devices.ts`), so the two products are checked
 * against the same devices. A device is a CSS viewport at the size the browser
 * on that hardware lays out at: the terminals at 1×, the handhelds at 2× (a
 * 720px-wide panel is a 360px-wide viewport). Nothing is zoomed. The screens
 * keep their own type and touch sizes and get more or less room.
 *
 * The phone design canvas, 402×797, is the frame every V1 phone screen was
 * drawn on. It stays in the list so a screen can be compared with the size it
 * was designed at. V1's tablet canvas is 1280×800, which is the Clover Mini
 * itself, so there is no separate tablet canvas here.
 *
 * No React in this file.
 */

/** Which app a device runs: the counter terminal, or the phone app on a handheld. */
export type DeviceForm = "tablet" | "handheld";
export type DeviceGroup = "terminal" | "handheld" | "canvas";

export interface Size {
    width: number;
    height: number;
}

export const DEVICE_IDS = ["clover-mini", "large-display", "quest-handheld", "clover-flex", "phone-canvas"] as const;

export type DeviceId = (typeof DEVICE_IDS)[number];

export const isDeviceId = (v: unknown): v is DeviceId => typeof v === "string" && (DEVICE_IDS as readonly string[]).includes(v);

export interface DeviceProfile {
    id: DeviceId;
    label: string;
    shortLabel: string;
    form: DeviceForm;
    group: DeviceGroup;
    /** Diagonal screen size. Null for a design canvas, which is not hardware. */
    diagonal: string | null;
    /** The panel's own resolution. Null for a design canvas. */
    physical: Size | null;
    /** The viewport the app lays out at. The frame is this size. */
    viewport: Size;
    pixelRatio: number;
    /** The aspect ratio, written the way people say it. */
    aspect: string;
    note: string;
}

export const DEVICE_GROUP_LABELS: Record<DeviceGroup, string> = {
    terminal: "Counter terminals",
    handheld: "Handhelds",
    canvas: "Design canvas",
};

export const DEVICES: readonly DeviceProfile[] = [
    {
        id: "clover-mini",
        label: "Clover Mini · 8″",
        shortLabel: "Clover Mini",
        form: "tablet",
        group: "terminal",
        diagonal: "8″",
        physical: { width: 1280, height: 800 },
        viewport: { width: 1280, height: 800 },
        pixelRatio: 1,
        aspect: "16:10",
        note: "The counter terminal, and the size every V1 tablet screen was drawn at. The tablet prototypes open on it.",
    },
    {
        id: "large-display",
        label: "Large display · 21.5″",
        shortLabel: "Large display",
        form: "tablet",
        group: "terminal",
        diagonal: "21.5″",
        physical: { width: 1920, height: 1080 },
        viewport: { width: 1920, height: 1080 },
        pixelRatio: 1,
        aspect: "16:9",
        note: "An all-in-one counter display. The extra room should go to more rows, more tiles and wider panels, not to bigger controls.",
    },
    {
        id: "quest-handheld",
        label: "Quest handheld · 6.5″",
        shortLabel: "Quest handheld",
        form: "handheld",
        group: "handheld",
        diagonal: "6.5″",
        physical: { width: 720, height: 1600 },
        viewport: { width: 360, height: 800 },
        pixelRatio: 2,
        aspect: "9:20",
        note: "The handheld staff carry, and what the phone prototypes open on. 42px narrower than the canvas the phone screens were drawn on.",
    },
    {
        id: "clover-flex",
        label: "Clover Flex · 5.99″",
        shortLabel: "Clover Flex",
        form: "handheld",
        group: "handheld",
        diagonal: "5.99″",
        physical: { width: 720, height: 1440 },
        viewport: { width: 360, height: 720 },
        pixelRatio: 2,
        aspect: "1:2",
        note: "The card-reader handheld, and the shortest screen: 80px less height than the Quest. Sheets and pinned buttons break here first.",
    },
    {
        id: "phone-canvas",
        label: "Design canvas · phone 402×797",
        shortLabel: "Phone canvas",
        form: "handheld",
        group: "canvas",
        diagonal: null,
        physical: null,
        viewport: { width: canvases.mobile.width, height: canvases.mobile.height },
        pixelRatio: 1,
        aspect: "≈ 1:1.98",
        note: "Not hardware. The frame every V1 phone screen was designed on.",
    },
];

const BY_ID = new Map(DEVICES.map((d) => [d.id, d]));

export const device = (id: DeviceId): DeviceProfile => BY_ID.get(id) as DeviceProfile;

/** What each prototype opens on: the terminal V1 was drawn for, and the handheld staff carry. */
export const DEFAULT_DEVICE: Record<DeviceForm, DeviceId> = { tablet: "clover-mini", handheld: "quest-handheld" };

/** The devices in dropdown order, grouped. */
export const groupedDevices = () =>
    (Object.keys(DEVICE_GROUP_LABELS) as DeviceGroup[])
        .map((group) => ({ group, label: DEVICE_GROUP_LABELS[group], devices: DEVICES.filter((d) => d.group === group) }))
        .filter((g) => g.devices.length > 0);

/** `1280×800`. */
export const formatSize = ({ width, height }: Size) => `${width}×${height}`;

/**
 * The scale that fits a frame inside a box, never above 1: a device blown up
 * past its real size stops showing the type sizes and touch targets under
 * review. A box that holds the frame at 1:1 shows it at 1:1, even when the
 * margin would not fit as well.
 */
export function fitScale(frame: Size, box: Size, margin = 0): number {
    const w = box.width - margin * 2;
    const h = box.height - margin * 2;
    if (w <= 0 || h <= 0) return 1;
    if (box.width >= frame.width && box.height >= frame.height) return 1;
    return Math.min(1, w / frame.width, h / frame.height);
}
