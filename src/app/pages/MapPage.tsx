import { MapPin, Navigation, Bell, Shield } from "lucide-react";
import { useNavigate } from "react-router";
import { useState } from "react";
import { toast } from "sonner";
import { useApp, relativeTime } from "../store";
import { LogoMark } from "../components/Logo";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "../components/ui/sheet";
import { Button } from "../components/ui/button";

const DOT_PALETTE = [
  "bg-brand-magenta",
  "bg-brand-sky",
  "bg-brand-peach",
  "bg-brand-lime text-brand-teal-dark",
  "bg-brand-lavender text-brand-plum",
];

const DOT_POSITIONS = [
  { top: "22%", left: "30%" },
  { top: "55%", left: "65%" },
  { top: "70%", left: "25%" },
  { top: "35%", left: "75%" },
  { top: "45%", left: "45%" },
];

export function MapPage() {
  const { state, actions } = useApp();
  const navigate = useNavigate();
  const [bellOpen, setBellOpen] = useState(false);
  const unread = state.notifications.filter((n) => !n.read).length;

  return (
    <div className="h-full flex flex-col">
      <header className="bg-brand-teal text-white px-4 py-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-white">
            <LogoMark size={28} />
            <h1 className="font-display text-2xl leading-none tracking-tight">Safe Circle</h1>
          </div>
          <button
            onClick={() => setBellOpen(true)}
            className="relative p-2 rounded-full bg-white/10 hover:bg-white/15"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" strokeWidth={1.75} />
            {unread > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-brand-magenta rounded-full border-2 border-brand-teal" />
            )}
          </button>
        </div>
        {state.safeMode.active && (
          <div className="flex items-center gap-2 text-xs bg-brand-teal-dark/60 rounded-full px-3 py-1.5 mt-3 w-fit">
            <Shield className="w-3.5 h-3.5" />
            <span>Safe Mode · {state.safeMode.destination}</span>
          </div>
        )}
      </header>

      <div className="flex-1 bg-gradient-to-br from-brand-cream via-brand-teal-soft to-brand-lavender relative overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-20" aria-hidden>
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#144842" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        <div className="absolute top-[20%] left-[10%] w-32 h-1.5 bg-brand-teal/15 rounded-full rotate-[20deg]" />
        <div className="absolute top-[60%] left-[5%] w-48 h-2 bg-brand-teal/15 rounded-full -rotate-[10deg]" />
        <div className="absolute top-[40%] left-[45%] w-40 h-1.5 bg-brand-teal/15 rounded-full rotate-[75deg]" />

        {state.members.slice(0, DOT_POSITIONS.length).map((member, i) => {
          const pos = DOT_POSITIONS[i];
          const palette = DOT_PALETTE[i % DOT_PALETTE.length];
          return (
            <button
              key={member.id}
              onClick={() => navigate("/circle")}
              style={{ top: pos.top, left: pos.left }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
              aria-label={`View ${member.name}`}
            >
              <div
                className={`w-10 h-10 ${palette} text-white rounded-full flex items-center justify-center font-semibold border-[3px] border-white shadow-md`}
              >
                {member.name[0]}
              </div>
              <span className="mt-1 text-xs font-medium bg-white/95 text-brand-teal-dark px-2 py-0.5 rounded-full shadow-sm">
                {member.name}
              </span>
            </button>
          );
        })}

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-4 h-4 bg-brand-teal rounded-full ring-4 ring-brand-teal/25 animate-pulse" />
        </div>

        <button
          onClick={() => toast.success("Recentered on you")}
          className="absolute bottom-4 right-4 bg-brand-teal text-white p-4 rounded-full shadow-lg hover:bg-brand-teal-dark"
          aria-label="Recenter map"
        >
          <Navigation className="w-5 h-5" strokeWidth={2} />
        </button>
      </div>

      <div className="bg-white px-4 py-4 border-t border-brand-teal/10">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-lg text-brand-teal-dark">Your Circle</h2>
          <button
            onClick={() => navigate("/circle")}
            className="text-sm text-brand-teal hover:underline font-medium"
          >
            View all
          </button>
        </div>
        <div className="space-y-3 max-h-40 overflow-auto">
          {state.members.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No members yet. Add some from the Circle tab.
            </p>
          ) : (
            state.members.map((member, i) => (
              <button
                key={member.id}
                onClick={() => navigate("/circle")}
                className="w-full flex items-center justify-between text-left hover:bg-brand-cream-soft rounded-lg px-1 py-1"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 ${DOT_PALETTE[i % DOT_PALETTE.length]} text-white rounded-full flex items-center justify-center font-semibold`}
                  >
                    {member.name[0]}
                  </div>
                  <div>
                    <p className="font-medium">{member.name}</p>
                    <p className="text-sm text-muted-foreground">{member.location}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 justify-end">
                    <div className="w-2 h-2 bg-brand-olive rounded-full" />
                    <span className="text-xs text-muted-foreground">{member.battery}%</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {relativeTime(member.lastSeenISO)}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      <Sheet open={bellOpen} onOpenChange={setBellOpen}>
        <SheetContent side="right" className="p-0 flex flex-col">
          <SheetHeader className="px-4 py-4 border-b">
            <SheetTitle className="font-display text-xl text-brand-teal-dark">
              Notifications
            </SheetTitle>
            <SheetDescription>
              {state.notifications.length === 0
                ? "You're all caught up."
                : `${unread} unread`}
            </SheetDescription>
          </SheetHeader>
          <div className="flex-1 overflow-auto">
            {state.notifications.length === 0 ? (
              <div className="p-6 text-center text-sm text-muted-foreground">
                Nothing here yet. Activate Safe Mode or trigger the demo safeword to see alerts.
              </div>
            ) : (
              <ul className="divide-y divide-brand-teal/10">
                {state.notifications.map((n) => (
                  <li
                    key={n.id}
                    className={`px-4 py-3 ${n.read ? "" : "bg-brand-teal-soft/60"} ${
                      n.tone === "alert" ? "border-l-4 border-brand-magenta" : ""
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {n.tone === "alert" ? (
                        <Shield className="w-4 h-4 text-brand-magenta mt-1" />
                      ) : (
                        <MapPin className="w-4 h-4 text-brand-teal mt-1" />
                      )}
                      <div className="flex-1">
                        <p className="font-medium text-sm">{n.title}</p>
                        <p className="text-xs text-muted-foreground">{n.body}</p>
                        <p className="text-xs text-muted-foreground/80 mt-1">
                          {relativeTime(n.ts)}
                        </p>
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
                className="w-full border-brand-teal/30 text-brand-teal hover:bg-brand-teal-soft"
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
