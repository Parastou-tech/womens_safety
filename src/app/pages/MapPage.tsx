import { MapPin, Navigation, Bell, Shield } from "lucide-react";
import { useNavigate } from "react-router";
import { useState } from "react";
import { toast } from "sonner";
import { useApp, relativeTime } from "../store";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "../components/ui/sheet";
import { Button } from "../components/ui/button";

const DOT_POSITIONS = [
  { top: "22%", left: "30%", color: "bg-pink-500" },
  { top: "55%", left: "65%", color: "bg-blue-500" },
  { top: "70%", left: "25%", color: "bg-amber-500" },
  { top: "35%", left: "75%", color: "bg-emerald-500" },
  { top: "45%", left: "45%", color: "bg-rose-500" },
];

export function MapPage() {
  const { state, actions } = useApp();
  const navigate = useNavigate();
  const [bellOpen, setBellOpen] = useState(false);
  const unread = state.notifications.filter((n) => !n.read).length;

  return (
    <div className="h-full flex flex-col">
      <header className="bg-purple-600 text-white px-4 py-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <div className="flex items-center justify-between mb-1">
          <h1 className="text-xl font-semibold">SafeCircle</h1>
          <button
            onClick={() => setBellOpen(true)}
            className="relative p-2 rounded-full bg-purple-700 hover:bg-purple-800"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unread > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-purple-600" />
            )}
          </button>
        </div>
        {state.safeMode.active && (
          <div className="flex items-center gap-2 text-xs bg-purple-700/60 rounded-md px-2 py-1 mt-2 w-fit">
            <Shield className="w-3.5 h-3.5" />
            <span>Safe Mode active · {state.safeMode.destination}</span>
          </div>
        )}
      </header>

      <div className="flex-1 bg-gradient-to-br from-emerald-50 via-sky-50 to-violet-100 relative overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-30" aria-hidden>
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#94a3b8" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        <div className="absolute top-[20%] left-[10%] w-32 h-1.5 bg-gray-300 rounded-full rotate-[20deg]" />
        <div className="absolute top-[60%] left-[5%] w-48 h-2 bg-gray-300 rounded-full -rotate-[10deg]" />
        <div className="absolute top-[40%] left-[45%] w-40 h-1.5 bg-gray-300 rounded-full rotate-[75deg]" />

        {state.members.slice(0, DOT_POSITIONS.length).map((member, i) => {
          const pos = DOT_POSITIONS[i];
          return (
            <button
              key={member.id}
              onClick={() => navigate("/circle")}
              style={{ top: pos.top, left: pos.left }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group"
              aria-label={`View ${member.name}`}
            >
              <div className={`w-10 h-10 ${pos.color} text-white rounded-full flex items-center justify-center font-semibold border-4 border-white shadow-lg`}>
                {member.name[0]}
              </div>
              <span className="mt-1 text-xs font-medium bg-white/90 px-1.5 py-0.5 rounded shadow">
                {member.name}
              </span>
            </button>
          );
        })}

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-4 h-4 bg-blue-600 rounded-full ring-4 ring-blue-200 animate-pulse" />
        </div>

        <button
          onClick={() => toast.success("Recentered on you")}
          className="absolute bottom-4 right-4 bg-purple-600 text-white p-4 rounded-full shadow-lg hover:bg-purple-700"
          aria-label="Recenter map"
        >
          <Navigation className="w-6 h-6" />
        </button>
      </div>

      <div className="bg-white px-4 py-4 border-t border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">Circle Members</h2>
          <button
            onClick={() => navigate("/circle")}
            className="text-sm text-purple-600 hover:text-purple-700"
          >
            View all
          </button>
        </div>
        <div className="space-y-3 max-h-40 overflow-auto">
          {state.members.length === 0 ? (
            <p className="text-sm text-gray-500">No members yet. Add some from the Circle tab.</p>
          ) : (
            state.members.map((member) => (
              <button
                key={member.id}
                onClick={() => navigate("/circle")}
                className="w-full flex items-center justify-between text-left hover:bg-gray-50 rounded-lg px-1 py-1"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-600 font-semibold">{member.name[0]}</span>
                  </div>
                  <div>
                    <p className="font-medium">{member.name}</p>
                    <p className="text-sm text-gray-500">{member.location}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 justify-end">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-xs text-gray-500">{member.battery}%</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">{relativeTime(member.lastSeenISO)}</p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      <Sheet open={bellOpen} onOpenChange={setBellOpen}>
        <SheetContent side="right" className="w-[85vw] sm:max-w-sm p-0 flex flex-col">
          <SheetHeader className="px-4 py-4 border-b">
            <SheetTitle>Notifications</SheetTitle>
            <SheetDescription>
              {state.notifications.length === 0
                ? "You're all caught up."
                : `${unread} unread`}
            </SheetDescription>
          </SheetHeader>
          <div className="flex-1 overflow-auto">
            {state.notifications.length === 0 ? (
              <div className="p-6 text-center text-sm text-gray-500">
                Nothing here yet. Activate Safe Mode or trigger the demo safeword to see alerts.
              </div>
            ) : (
              <ul className="divide-y">
                {state.notifications.map((n) => (
                  <li
                    key={n.id}
                    className={`px-4 py-3 ${n.read ? "" : "bg-purple-50/60"} ${n.tone === "alert" ? "border-l-4 border-red-500" : ""}`}
                  >
                    <div className="flex items-start gap-2">
                      {n.tone === "alert" ? (
                        <Shield className="w-4 h-4 text-red-600 mt-1" />
                      ) : (
                        <MapPin className="w-4 h-4 text-purple-600 mt-1" />
                      )}
                      <div className="flex-1">
                        <p className="font-medium text-sm">{n.title}</p>
                        <p className="text-xs text-gray-600">{n.body}</p>
                        <p className="text-xs text-gray-400 mt-1">{relativeTime(n.ts)}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {state.notifications.length > 0 && (
            <div className="border-t p-3">
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  actions.markAllNotificationsRead();
                  toast.success("All notifications marked read");
                }}
              >
                Mark all as read
              </Button>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
