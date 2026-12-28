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
            version="V1"
            pages={{ tablet: "./", handheld: "mobile.html" }}
            app={
                <PhoneFrameFromWindow>
                    <MobileApp />
                </PhoneFrameFromWindow>
            }
        />
    </StrictMode>,
);
