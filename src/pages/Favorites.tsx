import { useEffect, useState } from "react";
import { Memory } from "../types";
import { Star, Clock, MapPin } from "lucide-react";
import { motion } from "motion/react";

export default function Favorites() {
  const [memories, setMemories] = useState<Memory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/memories/favorites")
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
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Favorites</h2>
        <p className="text-slate-500 mt-1">Your most cherished memories and files.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {memories.map((memory) => (
          <motion.div
            key={memory.id}
            whileHover={{ y: -4 }}
            className="group cursor-pointer rounded-xl overflow-hidden bg-white border border-slate-200 transition-all hover:shadow-lg hover:shadow-blue-600/5"
          >
            <div className="aspect-square overflow-hidden relative bg-slate-100 flex items-center justify-center">
              {memory.image_url ? (
                <img 
                  src={memory.image_url} 
                  alt={memory.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-300">
                  No Image
                </div>
              )}
              <div className="absolute top-3 right-3">
                <span className="bg-white/90 p-1.5 rounded-full shadow-sm">
                  <Star className="w-3.5 h-3.5 text-blue-600 fill-blue-600" />
                </span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-slate-900 truncate">{memory.title}</h3>
              <div className="flex items-center gap-2 mt-1">
                <Clock className="w-3 h-3 text-slate-400" />
                <p className="text-slate-500 text-xs">{memory.captured_on}</p>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <MapPin className="w-3 h-3 text-slate-400" />
                <p className="text-slate-500 text-xs truncate">{memory.location}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
