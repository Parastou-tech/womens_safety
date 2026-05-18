import { Outlet, NavLink } from "react-router";
import { MapPin, Users, Shield, Settings } from "lucide-react";
import { PHONE_SHELL_ID } from "./ui/phone-shell";
import { Toaster } from "./ui/sonner";

const navItems = [
  { to: "/", icon: MapPin, label: "Map", end: true },
  { to: "/circle", icon: Users, label: "Circle", end: false },
  { to: "/safe-mode", icon: Shield, label: "Safe Mode", end: false },
  { to: "/settings", icon: Settings, label: "Settings", end: false },
];

export function Layout() {
  return (
    <div
      id={PHONE_SHELL_ID}
      className="h-dvh flex flex-col bg-brand-cream-soft max-w-md mx-auto shadow-xl relative overflow-hidden"
    >
      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>

      <nav className="bg-white border-t border-brand-teal/10 px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <div className="flex justify-around items-center">
          {navItems.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex flex-col items-center px-4 py-1.5 rounded-xl transition-colors ${
                  isActive
                    ? "text-brand-teal bg-brand-teal-soft"
                    : "text-brand-teal/55 hover:text-brand-teal"
                }`
              }
            >
              <Icon className="w-6 h-6" strokeWidth={1.75} />
              <span className="text-[11px] mt-0.5 font-medium">{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      <Toaster position="top-center" richColors />
    </div>
  );
}
