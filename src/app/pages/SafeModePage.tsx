import {
  MapPin,
  Shield,
  Mic,
  CheckCircle,
  AlertTriangle,
  Navigation,
  Siren,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { useApp } from "../store";
import { Button } from "../components/ui/button";

function formatMs(ms: number): string {
  if (ms <= 0) return "00:00";
  const total = Math.floor(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function SafeModePage() {
  const { state, actions } = useApp();
  const navigate = useNavigate();
  const [destination, setDestination] = useState(state.safeMode.destination);
  const [showVerification, setShowVerification] = useState(false);
  const [code, setCode] = useState<string[]>(["", "", "", ""]);
  const [now, setNow] = useState(Date.now());

  const etaMinutes = state.safeMode.etaMinutes;

  useEffect(() => {
    if (!state.safeMode.active) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [state.safeMode.active]);

  const remainingMs = useMemo(() => {
    if (!state.safeMode.active || !state.safeMode.startedAt) return 0;
    const end = new Date(state.safeMode.startedAt).getTime() + etaMinutes * 60_000;
    return end - now;
  }, [state.safeMode.active, state.safeMode.startedAt, etaMinutes, now]);

  const handleActivate = () => {
    if (!destination.trim()) return;
    actions.activateSafeMode({ destination: destination.trim(), etaMinutes: 25 });
    actions.pushNotification({
      title: "Safe Mode activated",
      body: `Monitoring your trip to ${destination.trim()}.`,
    });
    toast.success("Safe Mode activated — your circle is watching out for you");
  };

  const handleDeactivate = () => {
    setShowVerification(true);
    setCode(["", "", "", ""]);
  };

  const handleVerify = () => {
    if (code.some((c) => !c.trim())) {
      toast.error("Please enter all 4 digits");
      return;
    }
    actions.deactivateSafeMode();
    actions.pushNotification({
      title: "Arrived safely",
      body: "You confirmed arrival at your destination.",
    });
    toast.success("Welcome home — circle has been notified you're safe");
    setShowVerification(false);
    setDestination("");
  };

  const triggerSafeword = () => {
    actions.pushNotification({
      tone: "alert",
      title: "Safeword detected",
      body: `"${state.settings.safeword}" was heard — emergency contacts and 911 alerted.`,
    });
    toast.error("Safeword triggered — alert sent to your circle (demo)");
  };

  const onCodeChange = (i: number, val: string) => {
    const digit = val.replace(/\D/g, "").slice(0, 1);
    const next = [...code];
    next[i] = digit;
    setCode(next);
    if (digit) {
      const nextEl = document.getElementById(`code-${i + 1}`);
      nextEl?.focus();
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <header className="bg-purple-600 text-white px-4 py-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <h1 className="text-xl font-semibold">Safe Mode</h1>
        <p className="text-sm text-purple-100 mt-1">
          {state.safeMode.active
            ? "Protection active — your circle is monitoring"
            : "Activate when traveling alone"}
        </p>
      </header>

      <div className="flex-1 overflow-auto px-4 py-4">
        {!state.safeMode.active ? (
          <>
            <div className="bg-white rounded-xl p-6 shadow-sm mb-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Shield className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h2 className="font-semibold">What is Safe Mode?</h2>
                  <p className="text-sm text-gray-600">Automated protection when you're alone</p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { t: "Destination Monitoring", d: "Alerts circle if you don't arrive on time" },
                  { t: "Location Tracking", d: "Detects if you're stalled on the roadside" },
                  { t: "Voice Safeword", d: `Say "${state.settings.safeword}" to alert authorities (even when locked)` },
                  { t: "2FA Verification", d: "Confirm your safety when you arrive" },
                ].map((row) => (
                  <div key={row.t} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">{row.t}</p>
                      <p className="text-xs text-gray-600">{row.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
              <h3 className="font-semibold mb-3">Start Safe Mode</h3>

              <div className="mb-4">
                <label className="text-sm text-gray-600 mb-2 block">Where are you going?</label>
                <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-3">
                  <MapPin className="w-5 h-5 text-purple-600" />
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="flex-1 bg-transparent outline-none"
                    placeholder="Enter your destination"
                  />
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-3 mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <Navigation className="w-4 h-4 text-purple-600" />
                  <span className="text-sm font-medium text-purple-900">Estimated Time</span>
                </div>
                <p className="text-2xl font-bold text-purple-600">{etaMinutes} min</p>
                <p className="text-xs text-purple-700 mt-1">Based on current location</p>
              </div>

              <Button
                onClick={handleActivate}
                disabled={!destination.trim()}
                className="w-full bg-purple-600 hover:bg-purple-700"
              >
                Activate Safe Mode
              </Button>
            </div>

            <div className="bg-blue-50 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <Mic className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-blue-900 mb-1">Voice Safeword Active</h3>
                  <p className="text-sm text-blue-800">
                    Your safeword is set to <span className="font-semibold">"{state.settings.safeword}"</span>.
                    Say it anytime to alert authorities, even when your phone is locked.
                  </p>
                  <button
                    onClick={() => navigate("/settings#safeword")}
                    className="text-sm text-blue-600 underline mt-2"
                  >
                    Change safeword in Settings
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : showVerification ? (
          <div className="bg-white rounded-xl p-6 shadow-sm text-center">
            <Shield className="w-16 h-16 text-purple-600 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Verify You're Safe</h2>
            <p className="text-gray-600 mb-6">
              Please confirm you've arrived safely at your destination
            </p>

            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-600 mb-2">
                Enter verification code (any 4 digits for demo):
              </p>
              <div className="flex gap-2 justify-center">
                {code.map((c, i) => (
                  <input
                    key={i}
                    id={`code-${i}`}
                    type="tel"
                    inputMode="numeric"
                    value={c}
                    maxLength={1}
                    onChange={(e) => onCodeChange(i, e.target.value)}
                    className="w-12 h-12 text-center text-xl font-semibold border-2 border-purple-600 rounded-lg outline-none focus:ring-2 focus:ring-purple-600"
                  />
                ))}
              </div>
            </div>

            <Button
              onClick={handleVerify}
              className="w-full bg-green-600 hover:bg-green-700 mb-3"
            >
              Confirm I'm Safe
            </Button>

            <Button
              variant="outline"
              onClick={() => setShowVerification(false)}
              className="w-full"
            >
              Cancel
            </Button>
          </div>
        ) : (
          <>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 shadow-lg mb-4 text-white">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                  <span className="font-semibold">SAFE MODE ACTIVE</span>
                </div>
                <Shield className="w-6 h-6" />
              </div>

              <div className="mb-4">
                <p className="text-sm text-purple-100 mb-1">Destination</p>
                <p className="font-semibold">{state.safeMode.destination}</p>
              </div>

              <div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm">
                <p className="text-sm text-purple-100 mb-1">Time Remaining</p>
                <p className="text-3xl font-bold">{formatMs(remainingMs)}</p>
                {remainingMs <= 0 && (
                  <p className="text-xs text-yellow-200 mt-1">
                    ETA passed — your circle is on alert.
                  </p>
                )}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
              <h3 className="font-semibold mb-3">Active Monitoring</h3>
              <div className="space-y-3">
                {[
                  { label: "Circle Notified", icon: CheckCircle },
                  { label: "Location Tracking", icon: CheckCircle },
                  { label: "Voice Safeword Ready", icon: Mic },
                  { label: "Movement Monitoring", icon: CheckCircle },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <span className="text-sm">{row.label}</span>
                    </div>
                    <row.icon className="w-5 h-5 text-purple-600" />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-orange-900 mb-1">Auto-Alert Triggers</h3>
                  <ul className="text-sm text-orange-800 space-y-1">
                    <li>• Location stalled for {state.settings.stallMinutes}+ minutes</li>
                    <li>• Destination not reached within ETA + {state.settings.etaBufferMinutes} min</li>
                    <li>• Safeword detected by voice activation</li>
                  </ul>
                </div>
              </div>
            </div>

            <Button
              onClick={handleDeactivate}
              className="w-full bg-green-600 hover:bg-green-700 mb-3"
            >
              I've Arrived Safely
            </Button>
            <Button
              variant="outline"
              onClick={triggerSafeword}
              className="w-full text-red-600 border-red-200 hover:bg-red-50"
            >
              <Siren className="w-4 h-4 mr-2" />
              Trigger Safeword (demo)
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
