import { useEffect, useState } from "react";
import { Message } from "../types";
import { Send, Image as ImageIcon, Smile, Paperclip, MoreHorizontal, Phone, Video } from "lucide-react";

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/messages")
      .then(res => res.json())
      .then(data => {
        setMessages(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-hidden">
      {/* Chat Header */}
      <div className="h-20 px-8 border-b border-slate-200 bg-white flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white font-black">S</div>
          <div>
            <h3 className="font-black text-slate-900 leading-none">Sarah Thorne</h3>
            <p className="text-xs text-emerald-500 font-bold mt-1 uppercase tracking-widest">Online</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
            <Phone className="w-5 h-5" />
          </button>
          <button className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
            <Video className="w-5 h-5" />
          </button>
          <button className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8">
        {messages.map((message) => (
          <div 
            key={message.id} 
            className={`flex ${message.sender === "Me" ? "justify-end" : "justify-start"}`}
          >
            <div className={`max-w-[60%] ${message.sender === "Me" ? "bg-blue-600 text-white shadow-xl shadow-blue-600/20" : "bg-white text-slate-900 border border-slate-200 shadow-sm"} rounded-3xl p-5`}>
              <div className="flex items-center justify-between mb-2 gap-6">
                <span className={`text-[10px] font-black uppercase tracking-widest ${message.sender === "Me" ? "text-blue-100" : "text-slate-400"}`}>{message.sender}</span>
                <span className={`text-[10px] font-bold ${message.sender === "Me" ? "text-blue-200" : "text-slate-400"}`}>{message.timestamp}</span>
              </div>
              <p className="text-sm font-medium leading-relaxed">{message.content}</p>
              {message.image_url && (
                <div className="mt-4 rounded-2xl overflow-hidden border border-white/10 shadow-inner">
                  <img 
                    src={message.image_url} 
                    alt="Shared content" 
                    className="w-full h-auto"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-8 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <button className="p-3 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
                <Paperclip className="w-5 h-5" />
              </button>
              <button className="p-3 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
                <ImageIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 relative">
              <input 
                type="text" 
                placeholder="Type a message..." 
                className="w-full pl-6 pr-14 py-4 bg-slate-100 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-600/20 transition-all"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white p-2.5 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
