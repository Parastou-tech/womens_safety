import { Outlet, NavLink } from "react-router";
import { MapPin, Users, Shield, Settings } from "lucide-react";

export function Layout() {
  return (
    <div className="h-dvh flex flex-col bg-gray-50 max-w-md mx-auto shadow-xl">
      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>

      <nav className="bg-white border-t border-gray-200 px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <div className="flex justify-around items-center">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex flex-col items-center px-4 py-2 rounded-lg transition-colors ${
                isActive ? "text-purple-600" : "text-gray-600"
              }`
            }
          >
            <MapPin className="w-6 h-6" />
            <span className="text-xs mt-1">Map</span>
          </NavLink>

          <NavLink
            to="/circle"
            className={({ isActive }) =>
              `flex flex-col items-center px-4 py-2 rounded-lg transition-colors ${
                isActive ? "text-purple-600" : "text-gray-600"
              }`
            }
          >
            <Users className="w-6 h-6" />
            <span className="text-xs mt-1">Circle</span>
          </NavLink>

          <NavLink
            to="/safe-mode"
            className={({ isActive }) =>
              `flex flex-col items-center px-4 py-2 rounded-lg transition-colors ${
                isActive ? "text-purple-600" : "text-gray-600"
              }`
            }
          >
            <Shield className="w-6 h-6" />
            <span className="text-xs mt-1">Safe Mode</span>
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex flex-col items-center px-4 py-2 rounded-lg transition-colors ${
                isActive ? "text-purple-600" : "text-gray-600"
              }`
            }
          >
            <Settings className="w-6 h-6" />
            <span className="text-xs mt-1">Settings</span>
          </NavLink>
        </div>
      </nav>
    </div>
  );
}
