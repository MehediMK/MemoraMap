import { Search, Bell, Plus, MapPin, Calendar, CloudUpload } from "lucide-react";
import { useMemories } from "../context/MemoriesContext";

export default function Header({ onUploadClick }: { onUploadClick: () => void }) {
  const { 
    searchQuery, 
    setSearchQuery, 
    locationQuery, 
    setLocationQuery, 
    activeFilter, 
    setActiveFilter 
  } = useMemories();

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center px-6 gap-6 sticky top-0 z-40">
      {/* Search Group */}
      <div className="flex flex-1 items-center gap-4 max-w-2xl">
        <div className="relative flex-1">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search locations..." 
            value={locationQuery}
            onChange={(e) => setLocationQuery(e.target.value)}
            className="w-full bg-slate-100 border-none rounded-lg pl-10 pr-4 h-10 text-sm focus:ring-2 focus:ring-blue-600/20"
          />
        </div>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search memories..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-100 border-none rounded-lg pl-10 pr-4 h-10 text-sm focus:ring-2 focus:ring-blue-600/20"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="hidden lg:flex items-center bg-slate-100 p-1 rounded-lg">
        {(['All', 'Photos', 'Messages', 'Files'] as const).map((filter) => (
          <button 
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all ${
              activeFilter === filter 
                ? "bg-white shadow-sm text-blue-600" 
                : "text-slate-600 hover:text-blue-600"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Date & Actions */}
      <div className="flex items-center gap-4">
        <button className="hidden xl:flex items-center gap-2 px-3 py-2 bg-slate-100 rounded-lg text-slate-600 text-sm hover:bg-slate-200 transition-colors">
          <Calendar className="w-4 h-4" />
          <span>Oct 1 - Oct 31, 2023</span>
        </button>
        <div className="hidden xl:block h-6 w-px bg-slate-200"></div>
        <div className="flex items-center gap-2">
          <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-full relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <button 
            onClick={onUploadClick}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:bg-blue-700 transition-all shadow-md"
          >
            <CloudUpload className="w-4 h-4" />
            <span>Upload</span>
          </button>
        </div>
      </div>
    </header>
  );
}
