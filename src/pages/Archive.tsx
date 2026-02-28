import { useEffect, useState } from "react";
import { Memory } from "../types";
import { Archive as ArchiveIcon, Clock, Trash2, RotateCcw } from "lucide-react";

export default function Archive() {
  const [memories, setMemories] = useState<Memory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/memories/archived")
      .then(res => res.json())
      .then(data => {
        setMemories(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Archive</h2>
        <p className="text-slate-500 mt-1">Manage your archived memories and files.</p>
      </div>

      {memories.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
          <ArchiveIcon className="w-12 h-12 text-slate-200 mb-4" />
          <p className="text-slate-500 font-medium">Your archive is empty.</p>
          <p className="text-slate-400 text-sm mt-1">Archived memories will appear here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {memories.map((memory) => (
            <div
              key={memory.id}
              className="group rounded-xl overflow-hidden bg-white border border-slate-200 opacity-75 hover:opacity-100 transition-opacity"
            >
              <div className="aspect-square overflow-hidden relative bg-slate-100 flex items-center justify-center">
                {memory.image_url ? (
                  <img 
                    src={memory.image_url} 
                    alt={memory.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-300">
                    No Image
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-slate-900 truncate">{memory.title}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <p className="text-slate-500 text-xs">{memory.captured_on}</p>
                </div>
                <div className="flex items-center gap-2 mt-4">
                  <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                    <RotateCcw className="w-3 h-3" />
                    Restore
                  </button>
                  <button className="p-2 rounded-lg border border-slate-200 text-red-500 hover:bg-red-50 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
