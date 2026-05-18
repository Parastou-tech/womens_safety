import { createRoot } from "react-dom/client";
import App from "./app/App.tsx";
import { AppStateProvider } from "./app/store.tsx";
import "./styles/index.css";

createRoot(document.getElementById("root")!).render(
  <AppStateProvider>
    <App />
  </AppStateProvider>,
);
