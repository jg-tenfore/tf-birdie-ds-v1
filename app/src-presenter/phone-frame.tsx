import { type ReactNode, useMemo } from "react";

import { MOBILE_HEIGHT, MOBILE_WIDTH, MobileFrameSize } from "@/components/mobile/mobile-shell";

import { useWindowSize } from "./use-prototype-device";

/**
 * The phone app's frame, taken from the window it is in.
 *
 * Inside a device frame the window *is* the handheld: 360×800 on the Quest,
 * 360×720 on the Clover Flex. `MobileFrame` draws 402×797 unless told
 * otherwise, so this tells it. Resizing the frame (a new device in the panel)
 * resizes the app with no reload.
 *
 * A window wider than any phone is somebody opening the embedded page on a
 * desk. They get the design canvas, as before, not a phone a metre wide.
 */

const WIDEST_PHONE = 480;

export const PhoneFrameFromWindow = ({ children }: { children: ReactNode }) => {
    const { width, height } = useWindowSize();
    const frame = useMemo(
        () => (width <= WIDEST_PHONE ? { width, height } : { width: MOBILE_WIDTH, height: MOBILE_HEIGHT }),
        [width, height],
    );
    return <MobileFrameSize.Provider value={frame}>{children}</MobileFrameSize.Provider>;
};
