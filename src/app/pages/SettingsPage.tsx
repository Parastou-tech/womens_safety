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
  Mail,
} from "lucide-react";
import { useEffect, useState, type ComponentType } from "react";
import { useLocation, useNavigate } from "react-router";
import { toast } from "sonner";
import { useApp } from "../store";
import { LogoMark } from "../components/Logo";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";

type DialogKey =
  | null
  | "profile"
  | "privacy"
  | "notifications"
  | "safeword"
  | "stall"
  | "etaBuffer"
  | "autoAlerts"
  | "locationSharing"
  | "circlePermissions"
  | "help"
  | "contact";

export function SettingsPage() {
  const { state, actions } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState<DialogKey>(null);
  const [signOutConfirm, setSignOutConfirm] = useState(false);

  const [draftName, setDraftName] = useState(state.profile.name);
  const [draftEmail, setDraftEmail] = useState(state.profile.email);
  const [draftSafeword, setDraftSafeword] = useState(state.settings.safeword);

  useEffect(() => {
    if (location.hash === "#safeword") {
      setOpen("safeword");
      navigate(location.pathname, { replace: true });
    }
  }, [location.hash, location.pathname, navigate]);

  useEffect(() => {
    if (open === "profile") {
      setDraftName(state.profile.name);
      setDraftEmail(state.profile.email);
    }
    if (open === "safeword") setDraftSafeword(state.settings.safeword);
  }, [open, state.profile.name, state.profile.email, state.settings.safeword]);

  const close = () => setOpen(null);

  const sections: {
    title: string;
    items: { key: DialogKey; name: string; icon: ComponentType<{ className?: string; strokeWidth?: number }>; value: string }[];
  }[] = [
    {
      title: "Account",
      items: [
        { key: "profile", name: "Profile", icon: User, value: state.profile.name },
        {
          key: "privacy",
          name: "Privacy",
          icon: Lock,
          value: state.settings.privacy.shareWithCircle ? "Sharing on" : "Sharing off",
        },
        {
          key: "notifications",
          name: "Notifications",
          icon: Bell,
          value: state.settings.notifications ? "On" : "Off",
        },
      ],
    },
    {
      title: "Safe Mode Configuration",
      items: [
        { key: "safeword", name: "Voice Safeword", icon: Mic, value: state.settings.safeword },
        {
          key: "stall",
          name: "Stall Detection Time",
          icon: Shield,
          value: `${state.settings.stallMinutes} minutes`,
        },
        {
          key: "etaBuffer",
          name: "ETA Buffer Time",
          icon: Shield,
          value: `${state.settings.etaBufferMinutes} minutes`,
        },
        {
          key: "autoAlerts",
          name: "Auto-Alert Settings",
          icon: Bell,
          value: `${Object.values(state.settings.autoAlerts).filter(Boolean).length}/3 on`,
        },
      ],
    },
    {
      title: "Location & Circle",
      items: [
        {
          key: "locationSharing",
          name: "Location Sharing",
          icon: MapPin,
          value: state.settings.locationSharing,
        },
        {
          key: "circlePermissions",
          name: "Circle Permissions",
          icon: Shield,
          value: `${state.members.filter((m) => m.canSeeMe).length}/${state.members.length}`,
        },
      ],
    },
    {
      title: "Support",
      items: [
        { key: "help", name: "Help Center", icon: HelpCircle, value: "" },
        { key: "contact", name: "Contact Support", icon: Mail, value: "" },
      ],
    },
  ];

  return (
    <div className="h-full flex flex-col bg-brand-cream-soft">
      <header className="bg-brand-teal text-white px-4 py-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <h1 className="font-display text-2xl tracking-tight">Settings</h1>
      </header>

      <div className="flex-1 overflow-auto">
        <button
          onClick={() => setOpen("profile")}
          className="w-full bg-white px-4 py-6 mb-4 text-left hover:bg-brand-cream-soft border-b border-brand-teal/5"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-brand-peach text-brand-plum rounded-full flex items-center justify-center font-display text-2xl">
              {state.profile.name[0] ?? "?"}
            </div>
            <div>
              <h2 className="font-display text-xl text-brand-teal-dark">{state.profile.name}</h2>
              <p className="text-sm text-muted-foreground">{state.profile.email}</p>
              <p className="text-xs text-brand-olive mt-1 font-medium">
                ● Location sharing {state.settings.locationSharing}
              </p>
            </div>
          </div>
        </button>

        {sections.map((section) => (
          <div key={section.title} className="mb-4">
            <h3 className="px-4 py-2 text-xs font-semibold text-brand-teal/70 uppercase tracking-wider">
              {section.title}
            </h3>
            <div className="bg-white">
              {section.items.map((item, index) => (
                <button
                  key={item.name}
                  onClick={() => setOpen(item.key)}
                  className={`w-full px-4 py-4 flex items-center justify-between hover:bg-brand-cream-soft ${
                    index !== section.items.length - 1
                      ? "border-b border-brand-teal/5"
                      : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="w-5 h-5 text-brand-teal" strokeWidth={1.75} />
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.value && (
                      <span className="text-sm text-muted-foreground">{item.value}</span>
                    )}
                    <ChevronRight className="w-5 h-5 text-brand-teal/40" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="bg-brand-teal-soft border border-brand-teal/15 rounded-2xl p-4 mx-4 mb-4">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-brand-teal flex-shrink-0 mt-0.5" strokeWidth={1.75} />
            <div>
              <h3 className="font-semibold text-brand-teal-dark mb-1">Safe Mode Settings</h3>
              <p className="text-sm text-brand-teal-dark/85">
                Configure how Safe Mode monitors your journey and when it alerts your circle.
              </p>
            </div>
          </div>
        </div>

        <div className="px-4 py-4">
          <button
            onClick={() => setSignOutConfirm(true)}
            className="w-full bg-brand-magenta/10 text-brand-magenta py-3 rounded-xl font-semibold hover:bg-brand-magenta/15 flex items-center justify-center gap-2"
          >
            <LogOut className="w-5 h-5" strokeWidth={1.75} />
            Sign Out
          </button>
        </div>

        <div className="px-4 pb-8 text-center flex flex-col items-center gap-2">
          <span className="text-brand-teal/50">
            <LogoMark size={24} />
          </span>
          <p className="text-xs text-muted-foreground">Version 1.0.0</p>
          <p className="text-xs text-muted-foreground/70">© 2026 Safe Circle</p>
        </div>
      </div>

      {/* Profile */}
      <Dialog open={open === "profile"} onOpenChange={(o) => !o && close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-brand-teal-dark">
              Edit profile
            </DialogTitle>
            <DialogDescription>Update your name and email.</DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div>
              <Label htmlFor="p-name">Name</Label>
              <Input
                id="p-name"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="p-email">Email</Label>
              <Input
                id="p-email"
                type="email"
                value={draftEmail}
                onChange={(e) => setDraftEmail(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={close}>
              Cancel
            </Button>
            <Button
              className="bg-brand-teal hover:bg-brand-teal-dark"
              onClick={() => {
                if (!draftName.trim() || !draftEmail.trim()) {
                  toast.error("Name and email are required");
                  return;
                }
                actions.updateProfile({ name: draftName.trim(), email: draftEmail.trim() });
                toast.success("Profile saved");
                close();
              }}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Privacy */}
      <Dialog open={open === "privacy"} onOpenChange={(o) => !o && close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-brand-teal-dark">
              Privacy
            </DialogTitle>
            <DialogDescription>Control what data Safe Circle shares.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <SwitchRow
              label="Share location with circle"
              description="Members can see where you are."
              checked={state.settings.privacy.shareWithCircle}
              onChange={(v) =>
                actions.updateSettings({
                  privacy: { ...state.settings.privacy, shareWithCircle: v },
                })
              }
            />
            <SwitchRow
              label="Anonymous analytics"
              description="Help improve Safe Circle. No personal data."
              checked={state.settings.privacy.analytics}
              onChange={(v) =>
                actions.updateSettings({
                  privacy: { ...state.settings.privacy, analytics: v },
                })
              }
            />
          </div>
          <DialogFooter>
            <Button className="bg-brand-teal hover:bg-brand-teal-dark" onClick={close}>
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Notifications */}
      <Dialog open={open === "notifications"} onOpenChange={(o) => !o && close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-brand-teal-dark">
              Notifications
            </DialogTitle>
            <DialogDescription>Get push alerts for circle activity.</DialogDescription>
          </DialogHeader>
          <div className="py-2">
            <SwitchRow
              label="Enable notifications"
              description="Required for Safe Mode alerts."
              checked={state.settings.notifications}
              onChange={(v) => actions.updateSettings({ notifications: v })}
            />
          </div>
          <DialogFooter>
            <Button className="bg-brand-teal hover:bg-brand-teal-dark" onClick={close}>
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Safeword */}
      <Dialog open={open === "safeword"} onOpenChange={(o) => !o && close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-brand-teal-dark">
              Voice Safeword
            </DialogTitle>
            <DialogDescription>
              A single word that triggers an alert when spoken aloud, even when your phone is
              locked.
            </DialogDescription>
          </DialogHeader>
          <div className="py-2">
            <Label htmlFor="sw">Safeword</Label>
            <Input
              id="sw"
              value={draftSafeword}
              onChange={(e) => setDraftSafeword(e.target.value)}
              placeholder="emergency"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Tip: pick a word you wouldn't say in normal conversation.
            </p>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={close}>
              Cancel
            </Button>
            <Button
              className="bg-brand-teal hover:bg-brand-teal-dark"
              onClick={() => {
                const trimmed = draftSafeword.trim().toLowerCase();
                if (!trimmed) {
                  toast.error("Safeword can't be empty");
                  return;
                }
                actions.updateSettings({ safeword: trimmed });
                toast.success(`Safeword updated to "${trimmed}"`);
                close();
              }}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Stall */}
      <Dialog open={open === "stall"} onOpenChange={(o) => !o && close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-brand-teal-dark">
              Stall Detection Time
            </DialogTitle>
            <DialogDescription>
              Alert your circle if you stop moving for this long.
            </DialogDescription>
          </DialogHeader>
          <div className="py-2">
            <Select
              value={String(state.settings.stallMinutes)}
              onValueChange={(v) => actions.updateSettings({ stallMinutes: Number(v) })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[1, 3, 5, 10, 15].map((n) => (
                  <SelectItem key={n} value={String(n)}>
                    {n} minutes
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button className="bg-brand-teal hover:bg-brand-teal-dark" onClick={close}>
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ETA buffer */}
      <Dialog open={open === "etaBuffer"} onOpenChange={(o) => !o && close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-brand-teal-dark">
              ETA Buffer Time
            </DialogTitle>
            <DialogDescription>
              Grace period after your ETA before alerts go out.
            </DialogDescription>
          </DialogHeader>
          <div className="py-2">
            <Select
              value={String(state.settings.etaBufferMinutes)}
              onValueChange={(v) => actions.updateSettings({ etaBufferMinutes: Number(v) })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[5, 10, 15, 20, 30].map((n) => (
                  <SelectItem key={n} value={String(n)}>
                    {n} minutes
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button className="bg-brand-teal hover:bg-brand-teal-dark" onClick={close}>
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Auto alerts */}
      <Dialog open={open === "autoAlerts"} onOpenChange={(o) => !o && close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-brand-teal-dark">
              Auto-Alert Settings
            </DialogTitle>
            <DialogDescription>Which signals should alert your circle?</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <SwitchRow
              label="Stalled location"
              description={`No movement for ${state.settings.stallMinutes} min.`}
              checked={state.settings.autoAlerts.stall}
              onChange={(v) =>
                actions.updateSettings({
                  autoAlerts: { ...state.settings.autoAlerts, stall: v },
                })
              }
            />
            <SwitchRow
              label="ETA missed"
              description={`Didn't arrive within ETA + ${state.settings.etaBufferMinutes} min.`}
              checked={state.settings.autoAlerts.etaMiss}
              onChange={(v) =>
                actions.updateSettings({
                  autoAlerts: { ...state.settings.autoAlerts, etaMiss: v },
                })
              }
            />
            <SwitchRow
              label="Safeword detected"
              description="Voice activation triggers a panic alert."
              checked={state.settings.autoAlerts.safeword}
              onChange={(v) =>
                actions.updateSettings({
                  autoAlerts: { ...state.settings.autoAlerts, safeword: v },
                })
              }
            />
          </div>
          <DialogFooter>
            <Button className="bg-brand-teal hover:bg-brand-teal-dark" onClick={close}>
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Location sharing */}
      <Dialog open={open === "locationSharing"} onOpenChange={(o) => !o && close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-brand-teal-dark">
              Location Sharing
            </DialogTitle>
            <DialogDescription>When does your circle see your location?</DialogDescription>
          </DialogHeader>
          <div className="py-2">
            <Select
              value={state.settings.locationSharing}
              onValueChange={(v) =>
                actions.updateSettings({
                  locationSharing: v as typeof state.settings.locationSharing,
                })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Always">Always</SelectItem>
                <SelectItem value="While Using">While Using app</SelectItem>
                <SelectItem value="Off">Off</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button className="bg-brand-teal hover:bg-brand-teal-dark" onClick={close}>
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Circle permissions */}
      <Dialog open={open === "circlePermissions"} onOpenChange={(o) => !o && close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-brand-teal-dark">
              Circle Permissions
            </DialogTitle>
            <DialogDescription>Choose who can see your location.</DialogDescription>
          </DialogHeader>
          <div className="py-2 space-y-3 max-h-72 overflow-auto">
            {state.members.length === 0 && (
              <p className="text-sm text-muted-foreground">No members in your circle yet.</p>
            )}
            {state.members.map((m) => (
              <SwitchRow
                key={m.id}
                label={m.name}
                description={m.email}
                checked={m.canSeeMe}
                onChange={(v) => actions.updateMember(m.id, { canSeeMe: v })}
              />
            ))}
          </div>
          <DialogFooter>
            <Button className="bg-brand-teal hover:bg-brand-teal-dark" onClick={close}>
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Help */}
      <Dialog open={open === "help"} onOpenChange={(o) => !o && close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-brand-teal-dark">
              Help Center
            </DialogTitle>
            <DialogDescription>Quick answers about Safe Circle.</DialogDescription>
          </DialogHeader>
          <div className="text-sm text-foreground/85 space-y-2 py-2">
            <p>
              <strong>Safe Mode</strong> tracks a trip you start and pings your circle if anything
              looks wrong.
            </p>
            <p>
              <strong>Safeword</strong> is a panic word your phone listens for, even on the lock
              screen.
            </p>
            <p>
              <strong>Circle</strong> is the trusted people who can see your location and get
              alerts.
            </p>
            <p className="text-xs text-muted-foreground pt-2">
              This is a class prototype — no real backend or live tracking.
            </p>
          </div>
          <DialogFooter>
            <Button className="bg-brand-teal hover:bg-brand-teal-dark" onClick={close}>
              Got it
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Contact */}
      <Dialog open={open === "contact"} onOpenChange={(o) => !o && close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-brand-teal-dark">
              Contact Support
            </DialogTitle>
            <DialogDescription>We usually reply within 24 hours.</DialogDescription>
          </DialogHeader>
          <div className="text-sm text-foreground/85 py-2 space-y-1">
            <p>
              Email:{" "}
              <a href="mailto:hello@safecircle.app" className="text-brand-teal underline">
                hello@safecircle.app
              </a>
            </p>
            <p>Hours: Mon–Fri, 9am–6pm PT</p>
          </div>
          <DialogFooter>
            <Button className="bg-brand-teal hover:bg-brand-teal-dark" onClick={close}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Sign out confirm */}
      <AlertDialog open={signOutConfirm} onOpenChange={setSignOutConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-xl text-brand-teal-dark">
              Sign out and reset?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This clears all local data — your circle, settings, and notifications — back to
              defaults.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-brand-magenta hover:bg-brand-plum"
              onClick={() => {
                actions.resetAll();
                toast.success("Signed out — defaults restored");
                navigate("/");
              }}
            >
              Sign out
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function SwitchRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className="font-medium">{label}</p>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}
