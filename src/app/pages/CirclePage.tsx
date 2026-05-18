import { UserPlus, MapPin, Clock, Battery } from "lucide-react";

export function CirclePage() {
  const members = [
    {
      id: 1,
      name: "Mom",
      email: "mom@email.com",
      location: "123 Main St, Home",
      lastSeen: "2 mins ago",
      battery: 85,
      status: "At Home",
    },
    {
      id: 2,
      name: "Sarah",
      email: "sarah@email.com",
      location: "456 Office Blvd",
      lastSeen: "5 mins ago",
      battery: 62,
      status: "At Work",
    },
    {
      id: 3,
      name: "Jessica",
      email: "jessica@email.com",
      location: "789 Fitness Ave",
      lastSeen: "10 mins ago",
      battery: 45,
      status: "At Gym",
    },
  ];

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <header className="bg-purple-600 text-white px-4 py-4 safe-area-inset-top">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">My Circle</h1>
          <button className="flex items-center gap-2 bg-purple-700 px-4 py-2 rounded-lg hover:bg-purple-800">
            <UserPlus className="w-4 h-4" />
            <span className="text-sm">Add</span>
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-auto px-4 py-4">
        <div className="mb-4">
          <p className="text-sm text-gray-600">{members.length} members in your circle</p>
        </div>

        <div className="space-y-4">
          {members.map((member) => (
            <div key={member.id} className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-600 font-semibold text-lg">
                      {member.name[0]}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold">{member.name}</h3>
                    <p className="text-sm text-gray-500">{member.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-green-600 font-medium">Safe</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{member.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>Last seen {member.lastSeen}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Battery className="w-4 h-4" />
                    <span>{member.battery}%</span>
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-gray-100">
                <p className="text-sm text-gray-700">{member.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
