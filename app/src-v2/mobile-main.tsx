import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

import { PhoneFrameFromWindow } from "../src-presenter/phone-frame";
import { PrototypeHost } from "../src-presenter/prototype-host";
import { MobileApp } from "./mobile-app";

/** The phone app, on a device: the Quest handheld unless the device panel says otherwise. */
createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <PrototypeHost
            form="handheld"
            version="V2"
            badge="V2"
            pages={{ tablet: "v2.html", handheld: "v2-mobile.html" }}
            app={
                <PhoneFrameFromWindow>
                    <MobileApp />
                </PhoneFrameFromWindow>
            }
        />
    </StrictMode>,
);
