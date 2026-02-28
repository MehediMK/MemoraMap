import { MapPin, Search, Filter, Layers, Plus, Minus, Navigation, ImageIcon, MessageSquare, FileText } from "lucide-react";

const memoriesInView = [
  {
    id: 1,
    date: "Oct 24, 2023",
    title: "Eiffel Tower Sunset",
    description: "7 photos added in Paris",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdA-NM7Q-Y5aEZ6UcIaoRnPQ5C9CI0Cx62D4FVC7NLeFlEnwyuSxzDbZQA1U5ulFUDYxlkZCoPLBQTYuDVn0-lew2WOB7YNZQlJoycaeG7UP_DBpeD_cHBzE633I8bwUkwSVUezNEob5ypt4q2D4DU9APmPWV4gVw0vjHNXQrFbIsILwiiZCP4zs4gQhJTxpneqI5ktAH9xECPr0PHm0E8SSu722O72K5bezUfj29AuhRuzz2eWOq2Ow6RHRrzJbDnmAlnxf7ItVBE",
    type: "image"
  },
  {
    id: 2,
    date: "Oct 22, 2023",
    title: "Travel Planning Chat",
    description: "From: Marc, Sarah +2",
    type: "chat"
  },
  {
    id: 3,
    date: "Oct 21, 2023",
    title: "Louvre Afternoon",
    description: "12 photos, 1 voice note",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYTe3C75NC5bl1NBHmS-glaMG3ZFqyD17jkhO8h-LkK7N2oeBZ3vaaxpoUQadB7m3G1ufJFOtT4DAYmiwW2L7EBw-CIPaWrIqnPBGqiwWM7E3MByCf6DZsKVoCS2UOG75YNQMvonrjxZwnnKNgwUQYSH0hIARIB4aGlm0iv5j16KTFp7AHkOo0VJA0hA3JAoJOgWPz8FktKny9YHpE2xYGZ7bQqB2bxXOj2O7ynlAHEDIX8OlnZWdoaBw1TekW07eU0SIisPmLreTX",
    type: "image"
  },
  {
    id: 4,
    date: "Oct 18, 2023",
    title: "Paris Itinerary.pdf",
    description: "Updated 2 weeks ago",
    type: "file"
  }
];

export default function MapView() {
  return (
    <div className="h-full flex flex-col relative overflow-hidden">
      {/* Map Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center" 
        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC5igGSHWDl9sxjsu-EiG3K9mVigMlYtckYZCErgGURzJk9BFmvJXMFSzsf8ChJi89kCtBCKR50C9wSfbCSEFU76H-2NSDy7XR1Gslxh-Y0BOudSM09Z2iqO7ovIj5Qx94PmNzzj0Ln15CE5TvRWND82-_BydJa_gldRpT8VltSxPK6AMRv23IKR1tnLCF9Ktw_pmkxiZcmV0LCv7wji7Ynz3uz3sLcYdptjs24BRJ1bwssj7FRrIMlKSJIuhDFmpfgfAtZHS1hAcU2')" }}
      >
        {/* Custom Map Pins */}
        <div className="absolute top-1/4 left-1/3 group cursor-pointer">
          <div className="w-10 h-10 bg-blue-600 text-white rounded-full rounded-bl-none rotate-45 flex items-center justify-center border-2 border-white shadow-xl hover:scale-110 transition-transform">
            <ImageIcon className="w-5 h-5 -rotate-45" />
          </div>
        </div>
        <div className="absolute top-1/2 left-1/2 group cursor-pointer">
          <div className="w-10 h-10 bg-blue-600 text-white rounded-full rounded-bl-none rotate-45 flex items-center justify-center border-2 border-white shadow-xl hover:scale-110 transition-transform">
            <MessageSquare className="w-5 h-5 -rotate-45" />
          </div>
        </div>
        <div className="absolute bottom-1/3 right-1/4 group cursor-pointer">
          <div className="w-10 h-10 bg-blue-600 text-white rounded-full rounded-bl-none rotate-45 flex items-center justify-center border-2 border-white shadow-xl hover:scale-110 transition-transform">
            <FileText className="w-5 h-5 -rotate-45" />
          </div>
        </div>
      </div>

      {/* Floating Sidebar: Memories in View */}
      <div className="absolute top-6 left-6 bottom-6 w-80 bg-white/95 backdrop-blur-md rounded-xl shadow-2xl z-30 flex flex-col overflow-hidden border border-slate-200">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-800">Memories in View</h3>
          <span className="bg-blue-600/10 text-blue-600 text-xs px-2 py-0.5 rounded-full font-semibold">12 Found</span>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {memoriesInView.map((memory) => (
            <div 
              key={memory.id}
              className="group flex gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-slate-200"
            >
              <div className="w-16 h-16 rounded-lg bg-slate-100 flex-shrink-0 overflow-hidden flex items-center justify-center">
                {memory.image ? (
                  <img 
                    src={memory.image} 
                    alt={memory.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="text-blue-600">
                    {memory.type === 'chat' ? <MessageSquare className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-blue-600 font-bold uppercase tracking-wider mb-0.5">{memory.date}</p>
                <h4 className="text-sm font-bold text-slate-800 truncate group-hover:text-blue-600">{memory.title}</h4>
                <p className="text-xs text-slate-500 truncate">{memory.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Map Controls */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-2 z-30">
        <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center text-slate-600 hover:text-blue-600 hover:bg-slate-50 transition-colors">
          <Layers className="w-5 h-5" />
        </button>
        <div className="flex flex-col bg-white rounded-lg shadow-lg overflow-hidden border border-slate-200">
          <button className="w-10 h-10 flex items-center justify-center text-slate-600 hover:text-blue-600 hover:bg-slate-50 border-b border-slate-100">
            <Plus className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center text-slate-600 hover:text-blue-600 hover:bg-slate-50">
            <Minus className="w-5 h-5" />
          </button>
        </div>
        <button className="w-10 h-10 bg-blue-600 text-white rounded-lg shadow-lg flex items-center justify-center hover:bg-blue-700 transition-all">
          <Navigation className="w-5 h-5 fill-white" />
        </button>
      </div>
    </div>
  );
}
