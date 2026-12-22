import { devices as canvases } from "@/theme/tokens";

/**
 * The hardware the tables prototype can be shown on.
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

export type DeviceForm = "tablet" | "handheld";
export type DeviceGroup = "terminal" | "handheld" | "canvas";

export interface Size {
    width: number;
    height: number;
}

export interface DeviceProfile {
    id: string;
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
        note: "The counter terminal, and the size every V1 tablet screen was drawn at.",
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
        note: "An all-in-one counter display. The extra room should go to the room and the panel, not to bigger controls.",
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
        note: "The handheld staff carry. 42px narrower than the canvas the phone screens were drawn on.",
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
        note: "The card-reader handheld, and the shortest screen: 80px less height than the Quest. Sheets and pinned buttons break here first.",
    },
    {
        id: "phone-canvas",
        label: "Phone canvas · 402×797",
        shortLabel: "Phone canvas",
        form: "handheld",
        group: "canvas",
        diagonal: null,
        physical: null,
        viewport: { width: canvases.mobile.width, height: canvases.mobile.height },
        pixelRatio: 1,
        note: "Not hardware. The frame every V1 phone screen was designed on.",
    },
];

/** What each prototype opens on: the terminal V1 was drawn for, and the handheld staff carry. */
export const DEFAULT_DEVICE: Record<DeviceForm, string> = { tablet: "clover-mini", handheld: "quest-handheld" };

export const findDevice = (id: string | null | undefined): DeviceProfile | undefined => DEVICES.find((d) => d.id === id);

/** The device for an app: the one asked for when it is of that app's form, otherwise the app's default. */
export const deviceFor = (form: DeviceForm, id: string | null | undefined): DeviceProfile => {
    const asked = findDevice(id);
    return asked && asked.form === form ? asked : (findDevice(DEFAULT_DEVICE[form]) as DeviceProfile);
};

export const groupedDevices = () =>
    (Object.keys(DEVICE_GROUP_LABELS) as DeviceGroup[]).map((group) => ({
        group,
        label: DEVICE_GROUP_LABELS[group],
        devices: DEVICES.filter((d) => d.group === group),
    }));

export const formatSize = ({ width, height }: Size) => `${width}×${height}`;
