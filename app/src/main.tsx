import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

import { PrototypeHost } from "../src-presenter/prototype-host";
import { App } from "./app";

/** The counter terminal, on a device: the Clover Mini unless the device panel says otherwise. */
createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <PrototypeHost form="tablet" version="V1" pages={{ tablet: "./", handheld: "mobile.html" }} app={<App />} />
    </StrictMode>,
);
