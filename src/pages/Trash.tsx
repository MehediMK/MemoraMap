import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Trash2, 
  RotateCcw, 
  Trash, 
  Info, 
  ArrowRight, 
  ImageIcon, 
  MessageSquare, 
  FileText, 
  AlertCircle
} from "lucide-react";
import { useMemories } from "../context/MemoriesContext";

export default function TrashPage() {
  const { 
    trashItems, 
    restoreTrashItem, 
    deleteTrashItemForever 
  } = useMemories();
  
  const [activeTab, setActiveTab] = useState<'photo' | 'message' | 'file'>('photo');

  const handleEmptyTrash = () => {
    if (confirm("Are you sure you want to permanently delete all items in the trash?")) {
      trashItems.forEach(item => deleteTrashItemForever(item.id));
    }
  };

  const filteredItems = trashItems.filter(item => item.type === activeTab);
  const counts = {
    photo: trashItems.filter(i => i.type === 'photo').length,
    message: trashItems.filter(i => i.type === 'message').length,
    file: trashItems.filter(i => i.type === 'file').length,
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2">Trash</h1>
          <p className="text-slate-500 font-medium">Manage your recently deleted memories and files</p>
        </div>
        <button 
          onClick={handleEmptyTrash}
          className="bg-red-600 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-red-700 transition-all shadow-lg shadow-red-600/20"
        >
          <Trash2 className="w-5 h-5" />
          Empty Trash
        </button>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
        <div className="flex items-start gap-4">
          <div className="bg-blue-600/10 p-2.5 rounded-full text-blue-600">
            <Info className="w-6 h-6" />
          </div>
          <div>
            <p className="font-bold text-slate-900">Items in Trash will be permanently deleted after 30 days</p>
            <p className="text-slate-500 text-sm font-medium mt-0.5">Restore them if you change your mind. Some items have limited time left.</p>
          </div>
        </div>
        <button className="text-blue-600 font-bold text-sm flex items-center gap-1 hover:underline whitespace-nowrap">
          Learn more
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 mb-8 overflow-x-auto">
        {(['photo', 'message', 'file'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-4 px-6 font-bold text-sm flex items-center gap-2 transition-all border-b-2 whitespace-nowrap ${
              activeTab === tab 
                ? "border-blue-600 text-blue-600" 
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            {tab === 'photo' && <ImageIcon className="w-5 h-5" />}
            {tab === 'message' && <MessageSquare className="w-5 h-5" />}
            {tab === 'file' && <FileText className="w-5 h-5" />}
            <span className="capitalize">{tab}s</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] ${
              activeTab === tab ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-500"
            }`}>
              {counts[tab]}
            </span>
          </button>
        ))}
      </div>

      {/* Content Grid */}
      <AnimatePresence mode="popLayout">
        {filteredItems.length > 0 ? (
          <motion.div 
            layout
            className={activeTab === 'photo' 
              ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6"
              : "space-y-4"
            }
          >
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={activeTab === 'photo' 
                  ? "group relative aspect-square rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm"
                  : "flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-200 group hover:border-blue-600/30 transition-all hover:shadow-md"
                }
              >
                {activeTab === 'photo' ? (
                  <>
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
                      style={{ backgroundImage: `url("${item.thumbnail}")` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all flex flex-col justify-end p-4">
                      <p className="text-white text-xs font-bold truncate mb-3">{item.name}</p>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => restoreTrashItem(item.id)}
                          className="flex-1 bg-white text-slate-900 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        >
                          Restore
                        </button>
                        <button 
                          onClick={() => deleteTrashItemForever(item.id)}
                          className="size-9 flex items-center justify-center bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors shadow-lg shadow-red-600/20"
                        >
                          <Trash className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="absolute top-3 left-3 px-2 py-1 bg-slate-900/40 backdrop-blur-md rounded-lg text-[10px] text-white font-bold">
                      {item.daysLeft} days left
                    </div>
                  </>
                ) : activeTab === 'message' ? (
                  <>
                    <div className="size-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                      <MessageSquare className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-900 font-bold truncate">{item.name}</p>
                      <p className="text-slate-500 text-xs font-medium">Deleted on {item.dateDeleted} • {item.details}</p>
                    </div>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
                      <button 
                        onClick={() => restoreTrashItem(item.id)}
                        className="px-4 py-2 bg-slate-100 rounded-xl text-xs font-black text-slate-600 hover:bg-blue-600 hover:text-white transition-all"
                      >
                        Restore
                      </button>
                      <button 
                        onClick={() => deleteTrashItemForever(item.id)}
                        className="size-9 flex items-center justify-center text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                      >
                        <Trash className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="text-xs font-bold text-slate-400 w-24 text-right px-2">
                      {item.daysLeft} days left
                    </div>
                  </>
                ) : (
                  <>
                    <div className="size-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 shrink-0 border border-slate-100">
                      <FileText className="w-7 h-7" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-900 font-bold truncate">{item.name}</p>
                      <p className="text-slate-500 text-[10px] font-black uppercase tracking-wider">{item.size} • {item.details}</p>
                    </div>
                    <div className="flex flex-col gap-1 items-end">
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all">
                        <button 
                          onClick={() => restoreTrashItem(item.id)}
                          className="size-9 flex items-center justify-center text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"
                        >
                          <RotateCcw className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={() => deleteTrashItemForever(item.id)}
                          className="size-9 flex items-center justify-center text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                        >
                          <Trash className="w-5 h-5" />
                        </button>
                      </div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.daysLeft} days left</span>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-300 mb-6">
              <Trash2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2">Trash is empty</h3>
            <p className="text-slate-500 font-medium max-w-xs mx-auto">
              Items you delete will appear here and be kept for 30 days before being permanently removed.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bulk Actions Menu (Floating) */}
      {filteredItems.length > 0 && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-8 z-50 border border-slate-800 backdrop-blur-md bg-opacity-90">
          <div className="flex items-center gap-3 pr-8 border-r border-slate-700">
            <AlertCircle className="w-5 h-5 text-blue-400" />
            <span className="text-sm font-bold">{filteredItems.length} items selected</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-sm font-black uppercase tracking-wider hover:text-blue-400 transition-colors">Restore All</button>
            <button className="text-sm font-black uppercase tracking-wider text-red-400 hover:text-red-300 transition-colors">Delete Permanently</button>
          </div>
        </div>
      )}
    </div>
  );
}
