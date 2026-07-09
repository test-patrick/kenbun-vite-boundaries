import { label } from "@fixture/library";
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")!).render(<main><h1>{label}</h1></main>);
