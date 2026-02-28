import { useEffect, useState } from "react";
import { Memory, StorageData } from "../types";
import { 
  Clock, 
  Star, 
  ArrowUpRight, 
  Image as ImageIcon, 
  FileText, 
  MessageSquare, 
  HardDrive,
  TrendingUp,
  Calendar
} from "lucide-react";
import { motion } from "motion/react";

export default function Dashboard() {
  const [memories, setMemories] = useState<Memory[]>([]);
  const [storage, setStorage] = useState<StorageData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/memories").then(res => res.json()),
      fetch("/api/storage").then(res => res.json())
    ]).then(([memoriesData, storageData]) => {
      setMemories(memoriesData);
      setStorage(storageData);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="p-8">Loading...</div>;

  const featuredMemory = memories.find(m => m.is_favorite) || memories[0];
  const recentMemories = memories.slice(0, 4);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <header>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Welcome back, Alex</h2>
        <p className="text-slate-500 font-medium mt-1">Here's what's happening in your vault today.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Featured Memory - Bento Large */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 relative group rounded-3xl overflow-hidden bg-slate-900 aspect-[16/9] lg:aspect-auto shadow-2xl shadow-blue-900/10"
        >
          {featuredMemory?.image_url && (
            <img 
              src={featuredMemory.image_url} 
              alt={featuredMemory.title}
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8 w-full">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded">Featured Memory</span>
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            </div>
            <h3 className="text-4xl font-black text-white tracking-tight mb-2">{featuredMemory?.title}</h3>
            <div className="flex items-center gap-4 text-slate-300 text-sm font-medium">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {featuredMemory?.captured_on}
              </div>
              <div className="flex items-center gap-1.5">
                <ArrowUpRight className="w-4 h-4" />
                {featuredMemory?.location}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Storage Stats - Bento Small */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
                <HardDrive className="w-6 h-6" />
              </div>
              <span className="text-xs font-black text-blue-600 bg-blue-50 px-2 py-1 rounded uppercase tracking-wider">85% Full</span>
            </div>
            <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-1">Vault Storage</h4>
            <p className="text-3xl font-black text-slate-900 mb-4">{storage?.used} GB <span className="text-slate-300 text-lg">/ {storage?.total} GB</span></p>
            <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden mb-2">
              <div className="bg-blue-600 h-full rounded-full" style={{ width: '85%' }}></div>
            </div>
            <p className="text-xs text-slate-500 font-medium">Upgrade to Pro for 50GB extra</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-blue-600 p-6 rounded-3xl text-white shadow-xl shadow-blue-600/20 relative overflow-hidden"
          >
            <TrendingUp className="absolute -right-4 -top-4 w-32 h-32 text-white/10 rotate-12" />
            <h4 className="text-xs font-black text-blue-200 uppercase tracking-widest mb-4">Activity Pulse</h4>
            <p className="text-xl font-bold mb-1">+24% Uploads</p>
            <p className="text-blue-100 text-sm">You've captured more moments this week than last.</p>
            <button className="mt-6 w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-bold transition-colors backdrop-blur-md">
              View Analytics
            </button>
          </motion.div>
        </div>
      </div>

      {/* Recent Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-black text-slate-900 tracking-tight">Recent Activity</h3>
          <button className="text-sm font-bold text-blue-600 hover:underline">View All</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recentMemories.map((memory, idx) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx }}
              className="group cursor-pointer bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-blue-600/5 transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden relative bg-slate-100 flex items-center justify-center">
                {memory.image_url ? (
                  <img 
                    src={memory.image_url} 
                    alt={memory.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <FileText className="w-10 h-10 text-slate-300" />
                )}
                <div className="absolute top-3 left-3">
                  <span className="bg-white/90 backdrop-blur-md p-1.5 rounded-lg shadow-sm">
                    {memory.category === 'Photos' ? <ImageIcon className="w-3.5 h-3.5 text-blue-600" /> : <FileText className="w-3.5 h-3.5 text-blue-600" />}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h4 className="font-bold text-slate-900 truncate mb-1">{memory.title}</h4>
                <div className="flex items-center gap-2">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{memory.captured_on}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
