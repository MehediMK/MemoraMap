import { motion } from "motion/react";
import { 
  PauseCircle, 
  XCircle, 
  PlayCircle, 
  FileText, 
  Film, 
  Image as ImageIcon, 
  FileArchive,
  Music,
  Table,
  Plus
} from "lucide-react";

const activeUploads = [
  {
    id: 1,
    name: "vacation_vlog.mp4",
    progress: 85,
    size: "1.2 GB",
    timeLeft: "2 mins remaining",
    type: "video",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHfWEQ2HIO4_PpX_uirgcwaEixVUdCdNhXNF3zBUigOvjhp38bkyek3o2e4cKGVyhCfPuztUGp2VhohXI_RLZDLGg5BE7U0vy__71NRxUxBK8dEcWuN8IiJ5qFiaA7NC-6YSpaadfO2Xv-4RYP6OkTtxqiT0RukOVKQnnIj2XiHL_0tlmZv38jsnTP6s2cvgKcymKVDw7XyLfBCjGfnD9nKiNbY_PRjB0eItQjfC_qRZH7POcGEbirjgL2_d6EbItguNsCZW9IoJUC"
  },
  {
    id: 2,
    name: "project_brief_v2.pdf",
    progress: 42,
    size: "24.5 MB",
    timeLeft: "5 mins remaining",
    type: "document"
  },
  {
    id: 3,
    name: "backup_oct_2023.zip",
    progress: 12,
    size: "4.8 GB",
    timeLeft: "45 mins remaining",
    type: "archive"
  },
  {
    id: 4,
    name: "family_photo_01.jpg",
    progress: 95,
    size: "4.2 MB",
    timeLeft: "10 secs remaining",
    type: "image",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9xrf9hVXNlP10-fc8duSC_32ZKZ_IrHYs3Y1z29qDWsDx2lvjZCuthBsKFsblQG0yClpGauK3P86GPVcuurHcAX26v0vYOkqb_NRTSoyQMaG14hIpUT40dXGCqfydWFAdATsxlmzdsNPGhqFkD4LExhRVzQvanGZHcgdzOrrHWlSdaYzGdcQBbrxUgDUEHQG5fxK0TpU98ayJ71AMEKmyVpE-RDDKU5yOzI0JjoNsRX2d2qsiymXH2MLG97Xix4qKnIGhfaW0rJ4I"
  },
  {
    id: 5,
    name: "podcast_interview.wav",
    progress: 60,
    size: "156 MB",
    timeLeft: "3 mins remaining",
    type: "audio"
  },
  {
    id: 6,
    name: "sales_report_q4.xlsx",
    progress: 28,
    size: "1.1 MB",
    status: "Paused",
    type: "spreadsheet"
  }
];

export default function Uploads() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Upload in Progress</h2>
          <p className="text-slate-500 font-medium mt-1">Managing {activeUploads.length} active file uploads</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-50 text-blue-600 font-bold rounded-xl hover:bg-blue-100 transition-colors">
            <PauseCircle className="w-5 h-5" />
            Pause All
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-colors">
            <XCircle className="w-5 h-5" />
            Cancel All
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {activeUploads.map((upload) => (
          <motion.div 
            key={upload.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-white p-4 rounded-3xl border border-slate-200 shadow-sm flex flex-col gap-4 ${upload.status === 'Paused' ? 'opacity-75' : ''}`}
          >
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-100 relative group flex items-center justify-center">
              {upload.thumbnail ? (
                <img 
                  src={upload.thumbnail} 
                  alt={upload.name} 
                  className="w-full h-full object-cover opacity-60"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="text-slate-400">
                  {upload.type === 'document' && <FileText className="w-10 h-10" />}
                  {upload.type === 'archive' && <FileArchive className="w-10 h-10" />}
                  {upload.type === 'audio' && <Music className="w-10 h-10" />}
                  {upload.type === 'spreadsheet' && <Table className="w-10 h-10" />}
                </div>
              )}
              
              <div className="absolute inset-0 flex items-center justify-center">
                {upload.type === 'video' && <Film className="w-10 h-10 text-slate-400" />}
                {upload.type === 'image' && <ImageIcon className="w-10 h-10 text-blue-600" />}
                {upload.status === 'Paused' && (
                  <div className="absolute inset-0 bg-slate-900/10 flex items-center justify-center">
                    <PauseCircle className="w-10 h-10 text-white fill-white/20" />
                  </div>
                )}
              </div>

              <div className="absolute top-2 right-2">
                <button className="p-1.5 bg-white/90 backdrop-blur-md rounded-full text-slate-600 shadow-sm hover:text-red-500 transition-colors">
                  <XCircle className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-start">
                <h3 className="font-bold truncate text-slate-900 text-sm">{upload.name}</h3>
                <span className={`text-xs font-black ${upload.status === 'Paused' ? 'text-slate-400' : 'text-blue-600'}`}>
                  {upload.status || `${upload.progress}%`}
                </span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${upload.status === 'Paused' ? 'bg-slate-300' : 'bg-blue-600'}`} 
                  style={{ width: `${upload.progress}%` }}
                ></div>
              </div>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                {upload.status === 'Paused' ? `${upload.progress}% • ${upload.size}` : `${upload.timeLeft} • ${upload.size}`}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State / Add More */}
      <div className="mt-12 p-12 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center text-center bg-slate-50/50">
        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-4">
          <Plus className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-black text-slate-900 tracking-tight">Need to upload more?</h3>
        <p className="text-slate-500 font-medium max-w-sm mb-8">Drag and drop any files or folders here to start a new upload.</p>
        <button className="px-8 py-3 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2">
          Browse Files
        </button>
      </div>
    </div>
  );
}
