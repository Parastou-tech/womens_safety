import { BrowserRouter, Routes, Route } from "react-router";
import { Layout } from "./components/Layout";
import { MapPage } from "./pages/MapPage";
import { CirclePage } from "./pages/CirclePage";
import { SafeModePage } from "./pages/SafeModePage";
import { SettingsPage } from "./pages/SettingsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<MapPage />} />
          <Route path="circle" element={<CirclePage />} />
          <Route path="safe-mode" element={<SafeModePage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}