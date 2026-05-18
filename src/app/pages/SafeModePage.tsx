import { MapPin, Shield, Clock, Mic, CheckCircle, AlertTriangle, Navigation } from "lucide-react";
import { useState } from "react";

export function SafeModePage() {
  const [isActive, setIsActive] = useState(false);
  const [destination, setDestination] = useState("");
  const [estimatedTime, setEstimatedTime] = useState("25 min");
  const [timeRemaining, setTimeRemaining] = useState("23:45");
  const [showVerification, setShowVerification] = useState(false);

  const handleActivate = () => {
    if (destination.trim()) {
      setIsActive(true);
    }
  };

  const handleDeactivate = () => {
    setShowVerification(true);
  };

  const handleVerify = () => {
    setShowVerification(false);
    setIsActive(false);
    setDestination("");
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <header className="bg-purple-600 text-white px-4 py-4 safe-area-inset-top">
        <h1 className="text-xl font-semibold">Safe Mode</h1>
        <p className="text-sm text-purple-100 mt-1">
          {isActive ? "Protection active - Your circle is monitoring" : "Activate when traveling alone"}
        </p>
      </header>

      <div className="flex-1 overflow-auto px-4 py-4">
        {!isActive ? (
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
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Destination Monitoring</p>
                    <p className="text-xs text-gray-600">Alerts circle if you don't arrive on time</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Location Tracking</p>
                    <p className="text-xs text-gray-600">Detects if you're stalled on the roadside</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Voice Safeword</p>
                    <p className="text-xs text-gray-600">Say your safeword to alert authorities (even when locked)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">2FA Verification</p>
                    <p className="text-xs text-gray-600">Confirm your safety when you arrive</p>
                  </div>
                </div>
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
                <p className="text-2xl font-bold text-purple-600">{estimatedTime}</p>
                <p className="text-xs text-purple-700 mt-1">Based on current location</p>
              </div>

              <button
                onClick={handleActivate}
                disabled={!destination.trim()}
                className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Activate Safe Mode
              </button>
            </div>

            <div className="bg-blue-50 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <Mic className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-blue-900 mb-1">Voice Safeword Active</h3>
                  <p className="text-sm text-blue-800">
                    Your safeword is set to <span className="font-semibold">"emergency"</span>.
                    Say it anytime to alert authorities, even when your phone is locked.
                  </p>
                  <button className="text-sm text-blue-600 underline mt-2">
                    Change safeword in Settings
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {showVerification ? (
              <div className="bg-white rounded-xl p-6 shadow-sm text-center">
                <Shield className="w-16 h-16 text-purple-600 mx-auto mb-4" />
                <h2 className="text-xl font-semibold mb-2">Verify You're Safe</h2>
                <p className="text-gray-600 mb-6">
                  Please confirm you've arrived safely at your destination
                </p>

                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <p className="text-sm text-gray-600 mb-2">Enter verification code sent to your circle:</p>
                  <div className="flex gap-2 justify-center">
                    {[1, 2, 3, 4].map((i) => (
                      <input
                        key={i}
                        type="text"
                        maxLength={1}
                        className="w-12 h-12 text-center text-xl font-semibold border-2 border-purple-600 rounded-lg outline-none focus:ring-2 focus:ring-purple-600"
                      />
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleVerify}
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 mb-3"
                >
                  Confirm I'm Safe
                </button>

                <button
                  onClick={() => setShowVerification(false)}
                  className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 shadow-lg mb-4 text-white">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="font-semibold">SAFE MODE ACTIVE</span>
                    </div>
                    <Shield className="w-6 h-6" />
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-purple-100 mb-1">Destination</p>
                    <p className="font-semibold">{destination}</p>
                  </div>

                  <div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm">
                    <p className="text-sm text-purple-100 mb-1">Time Remaining</p>
                    <p className="text-3xl font-bold">{timeRemaining}</p>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
                  <h3 className="font-semibold mb-3">Active Monitoring</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm">Circle Notified</span>
                      </div>
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm">Location Tracking</span>
                      </div>
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm">Voice Safeword Ready</span>
                      </div>
                      <Mic className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm">Movement Monitoring</span>
                      </div>
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-orange-900 mb-1">Auto-Alert Triggers</h3>
                      <ul className="text-sm text-orange-800 space-y-1">
                        <li>• Location stalled for 5+ minutes</li>
                        <li>• Destination not reached within ETA + 15 min</li>
                        <li>• Safeword detected by voice activation</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleDeactivate}
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
                >
                  I've Arrived Safely
                </button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
