import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

import { TablesPrototype } from "./tables-prototype";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <TablesPrototype form="handheld" />
    </StrictMode>,
);
