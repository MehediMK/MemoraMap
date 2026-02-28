import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Upload as UploadIcon, 
  Image as ImageIcon, 
  Film, 
  FileText, 
  Trash2, 
  CheckCircle2, 
  Plus, 
  UploadCloud,
  Search,
  XCircle
} from "lucide-react";

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const selectedFiles = [
  {
    id: 1,
    name: "sunset_beach_vibe.jpg",
    size: "2.4 MB",
    type: "Image",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1ZXdDh5fYpQYStzzXY4QrOpDBpaxHmBIkAlrZQGkhFFqWBBugHAfXx0Ghe1IhU2ahNF7sVDfyGHd4x26S7iRiaBraRuiK8Ke4e-GK0T8LwD9qVdMRnK3Sic5dGjegV-7ElG2E68SUlMF2Sn0M5LhNzeRlcUPzBSmm7obWdlBr3RMx8al89qTbE7lm-mvXaVqB75aP9EdPO3fPceV3obNVp1W6UeAVOTwL83nfxlVfOsq82KOc2y0n_SCEWW8nk_h5QuCMikPq4A-6",
    status: "ready"
  },
  {
    id: 2,
    name: "family_reunion_2023.mp4",
    size: "15.8 MB",
    type: "Video",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuBb3-gg1WvD7ZedtUbegnDhDmqyjYPNfgeqOYuZGC9NMGKDfaTTrXSFC_Z0Q8ACEnYb2VHNtH3hPQTefrsT7VgFjQcyRjC_FpLQ4ei2xdheMSQtRZuTxqXStM3fpcR7qi5T3cyFbr59MH0268uh5VvguvihMv-20ABHqH6kkc1Uz9BElHf1KyXG1LntHPdeFTph-zbnQuHr0ta7H7JGNk7XonVNqTiwVEyaXHgQXngc3XoyuSPoO658Qkc1XcaRciilF7MCxpGUZpta",
    status: "ready"
  },
  {
    id: 3,
    name: "mountain_hike.raw",
    size: "42.5 MB",
    type: "Image",
    progress: 45,
    status: "uploading"
  }
];

export default function UploadModal({ isOpen, onClose }: UploadModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-200"
          >
            {/* Header */}
            <header className="flex items-center justify-between border-b border-slate-100 px-8 py-6">
              <div className="flex items-center gap-4">
                <div className="bg-blue-50 p-2.5 rounded-2xl">
                  <UploadCloud className="text-blue-600 w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-slate-900 text-xl font-black tracking-tight leading-none">Upload Memories</h2>
                  <p className="text-slate-500 text-xs font-medium mt-1">Share your favorite moments</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="flex items-center justify-center rounded-full w-10 h-10 hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </header>

            {/* Main Content */}
            <div className="p-8 overflow-y-auto max-h-[60vh] space-y-8">
              {/* Drag & Drop Area */}
              <div className="flex flex-col items-center gap-4 rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50/50 px-6 py-12 text-center group hover:border-blue-600/50 transition-colors cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mb-2 group-hover:scale-110 transition-transform">
                  <ImageIcon className="w-8 h-8" />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-slate-900 text-lg font-black tracking-tight">Drag & Drop your memories here</p>
                  <p className="text-slate-500 text-sm font-medium">Support for JPG, PNG, and MP4 files up to 50MB</p>
                </div>
                <button className="mt-2 flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-black text-sm hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20">
                  <Search className="w-4 h-4" />
                  Browse Files
                </button>
              </div>

              {/* List Header */}
              <div className="flex items-center justify-between px-1">
                <h3 className="text-slate-900 text-[10px] font-black uppercase tracking-widest">Files ready to upload</h3>
                <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">3 items selected</span>
              </div>

              {/* File List */}
              <div className="space-y-4">
                {selectedFiles.map((file) => (
                  <div 
                    key={file.id} 
                    className="flex items-center gap-4 bg-white border border-slate-100 p-4 rounded-2xl hover:shadow-sm transition-shadow group"
                  >
                    <div className="relative shrink-0">
                      {file.thumbnail ? (
                        <div 
                          className="bg-center bg-no-repeat aspect-square bg-cover rounded-xl w-14 h-14 border border-slate-200" 
                          style={{ backgroundImage: `url("${file.thumbnail}")` }}
                        >
                          {file.type === 'Video' && (
                            <div className="absolute inset-0 bg-black/20 rounded-xl flex items-center justify-center">
                              <Film className="w-5 h-5 text-white" />
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="bg-slate-100 aspect-square rounded-xl w-14 h-14 flex items-center justify-center text-slate-400">
                          <ImageIcon className="w-6 h-6" />
                        </div>
                      )}
                      {file.status === 'ready' && (
                        <div className="absolute -top-1 -right-1 bg-emerald-500 w-3.5 h-3.5 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    
                    <div className="flex flex-col flex-1 min-w-0 gap-1">
                      <div className="flex justify-between items-center">
                        <p className="text-slate-900 text-sm font-bold truncate">{file.name}</p>
                        {file.status === 'uploading' && (
                          <span className="text-blue-600 text-[10px] font-black">{file.progress}%</span>
                        )}
                      </div>
                      {file.status === 'uploading' ? (
                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-blue-600 h-full w-[45%] rounded-full"></div>
                        </div>
                      ) : (
                        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">{file.size} • {file.type}</p>
                      )}
                    </div>

                    <button className="text-slate-400 hover:text-red-500 transition-colors p-2 rounded-xl hover:bg-red-50">
                      {file.status === 'uploading' ? <XCircle className="w-5 h-5" /> : <Trash2 className="w-5 h-5" />}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <footer className="bg-slate-50 p-8 border-t border-slate-100">
              <div className="flex flex-col gap-6">
                {/* Global Progress */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                    <span className="text-slate-500">Total Progress</span>
                    <span className="text-slate-900">18.2 MB of 42.5 MB</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full w-[42%] rounded-full shadow-[0_0_8px_rgba(17,131,212,0.4)]"></div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex items-center justify-between gap-4">
                  <button 
                    onClick={onClose}
                    className="px-6 py-3 text-slate-600 font-black text-sm hover:bg-slate-200 rounded-xl transition-colors"
                  >
                    Cancel All
                  </button>
                  <div className="flex gap-4">
                    <button className="px-6 py-3 text-blue-600 font-black text-sm border border-blue-200 hover:bg-blue-50 rounded-xl transition-colors">
                      Add More
                    </button>
                    <button className="px-10 py-3 bg-blue-600 text-white font-black text-sm rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5" />
                      Upload All
                    </button>
                  </div>
                </div>
              </div>
            </footer>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
