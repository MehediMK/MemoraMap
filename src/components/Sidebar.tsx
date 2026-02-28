import { NavLink } from "react-router-dom";
import { 
  LayoutGrid, 
  Image as ImageIcon, 
  MessageSquare, 
  Folder, 
  Map as MapIcon, 
  Star, 
  Archive, 
  Settings,
  Sparkles,
  BarChart3,
  CloudUpload,
  Trash2
} from "lucide-react";

const menuItems = [
  { icon: LayoutGrid, label: "Dashboard", path: "/" },
  { icon: ImageIcon, label: "Gallery", path: "/gallery" },
  { icon: MessageSquare, label: "Messages", path: "/messages" },
  { icon: Folder, label: "Files", path: "/files" },
  { icon: MapIcon, label: "Map View", path: "/map" },
  { icon: CloudUpload, label: "Uploads", path: "/uploads" },
];

const orgItems = [
  { icon: Star, label: "Favorites", path: "/favorites" },
  { icon: Archive, label: "Archive", path: "/archive" },
  { icon: BarChart3, label: "Analytics", path: "/analytics" },
  { icon: Trash2, label: "Trash", path: "/trash" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 flex-shrink-0 border-r border-slate-200 bg-white flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-blue-600 rounded-lg p-1.5 flex items-center justify-center text-white">
          <Sparkles className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-slate-900 font-bold text-lg leading-none">Memoria</h1>
          <p className="text-slate-500 text-xs mt-1">Memory Vault</p>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2 mt-4">Main Menu</div>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors ${
                isActive 
                  ? "bg-blue-50 text-blue-600" 
                  : "text-slate-600 hover:bg-slate-50"
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}

        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2 mt-8">Organization</div>
        {orgItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors ${
                isActive 
                  ? "bg-blue-50 text-blue-600" 
                  : "text-slate-600 hover:bg-slate-50"
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <div className="bg-slate-100 rounded-xl p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold uppercase text-slate-500 tracking-wider">Storage</span>
            <span className="text-xs font-semibold text-blue-600">85%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-1.5 mb-2">
            <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: "85%" }}></div>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">12.8 GB of 15 GB used</p>
        </div>
      </div>

      <div className="p-4 border-t border-slate-200">
        <div className="flex items-center gap-3 px-2 py-3 rounded-xl bg-slate-50">
          <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtsPXZIIMM93ZRykrLmJtdG9bovJTUVmoiIwJ6aMnCirdcNKOis7YYqoUipV5Aa2rVV5CsQ280RKiAA_ftRIIJLS6_LTWN7qQY8YToWpr-SCPlQ7inPGdcp9N6O3vTRR4tANSAC2ocYdUA_-SahzlXqPEQ18q9v4SqIKcLqTvWrDKdPUFIIekUvFe_d1KwZ6pky2MeMDpXWw6jEfwvXy3Yec51MqvXXUmQD9VUw7gnQSn5wlubwWyyo3mYbytqNB9Syt97iL-5dojP" 
              alt="Alex Rivera"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-900 truncate">Alex Rivera</p>
            <p className="text-xs text-slate-500 truncate">Pro Account</p>
          </div>
          <button className="text-slate-400 hover:text-blue-600">
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
