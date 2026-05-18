import {
  User,
  MapPin,
  Bell,
  Shield,
  Lock,
  HelpCircle,
  LogOut,
  ChevronRight,
  Mic,
} from "lucide-react";

export function SettingsPage() {
  const settingsSections = [
    {
      title: "Account",
      items: [
        { id: 1, name: "Profile", icon: User, value: "Sarah Johnson" },
        { id: 2, name: "Privacy", icon: Lock, value: "" },
        { id: 3, name: "Notifications", icon: Bell, value: "On" },
      ],
    },
    {
      title: "Safe Mode Configuration",
      items: [
        { id: 4, name: "Voice Safeword", icon: Mic, value: "emergency" },
        { id: 5, name: "Stall Detection Time", icon: Shield, value: "5 minutes" },
        { id: 6, name: "ETA Buffer Time", icon: Shield, value: "15 minutes" },
        { id: 7, name: "Auto-Alert Settings", icon: Bell, value: "" },
      ],
    },
    {
      title: "Location & Circle",
      items: [
        { id: 8, name: "Location Sharing", icon: MapPin, value: "Always" },
        { id: 9, name: "Circle Permissions", icon: Shield, value: "" },
      ],
    },
    {
      title: "Support",
      items: [
        { id: 10, name: "Help Center", icon: HelpCircle, value: "" },
        { id: 11, name: "Contact Support", icon: Bell, value: "" },
      ],
    },
  ];

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <header className="bg-purple-600 text-white px-4 py-4 safe-area-inset-top">
        <h1 className="text-xl font-semibold">Settings</h1>
      </header>

      <div className="flex-1 overflow-auto">
        <div className="bg-white px-4 py-6 mb-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
              <span className="text-purple-600 font-semibold text-2xl">S</span>
            </div>
            <div>
              <h2 className="font-semibold text-lg">Sarah Johnson</h2>
              <p className="text-sm text-gray-500">sarah@email.com</p>
              <p className="text-xs text-green-600 mt-1">● Location sharing active</p>
            </div>
          </div>
        </div>

        {settingsSections.map((section) => (
          <div key={section.title} className="mb-4">
            <h3 className="px-4 py-2 text-sm font-semibold text-gray-600">
              {section.title}
            </h3>
            <div className="bg-white">
              {section.items.map((item, index) => (
                <button
                  key={item.id}
                  className={`w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 ${
                    index !== section.items.length - 1 ? "border-b border-gray-100" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="w-5 h-5 text-gray-600" />
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.value && (
                      <span className="text-sm text-gray-500">{item.value}</span>
                    )}
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 mx-4 mb-4">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-purple-900 mb-1">Safe Mode Settings</h3>
              <p className="text-sm text-purple-800">
                Configure how Safe Mode monitors your journey and when it alerts your circle.
              </p>
            </div>
          </div>
        </div>

        <div className="px-4 py-4">
          <button className="w-full bg-red-50 text-red-600 py-3 rounded-lg font-semibold hover:bg-red-100 flex items-center justify-center gap-2">
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>

        <div className="px-4 pb-8 text-center">
          <p className="text-xs text-gray-500">Version 1.0.0</p>
          <p className="text-xs text-gray-400 mt-1">© 2026 SafeCircle</p>
        </div>
      </div>
    </div>
  );
}
