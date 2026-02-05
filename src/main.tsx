import { createRoot } from "react-dom/client";
import { Counter } from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <Counter start={0} increment={1} decrement={1} />,
);
