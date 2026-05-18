import { createBrowserRouter } from "react-router";
import { MapPage } from "./pages/MapPage";
import { CirclePage } from "./pages/CirclePage";
import { SafeModePage } from "./pages/SafeModePage";
import { SettingsPage } from "./pages/SettingsPage";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: MapPage },
      { path: "circle", Component: CirclePage },
      { path: "safe-mode", Component: SafeModePage },
      { path: "settings", Component: SettingsPage },
    ],
  },
]);
