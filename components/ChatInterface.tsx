
import React, { useState, useRef, useEffect } from 'react';
import { Message, AIAction, Task } from '../types';
import { chatWithAI } from '../services/geminiService';
import { Icons } from '../constants';

interface ChatInterfaceProps {
  tasks: Task[];
  onExecuteAction: (action: AIAction) => void;
  onClose?: () => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ tasks, onExecuteAction, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'สวัสดีครับ ผม Taskosaur AI ยินดีที่ได้ช่วยดูแลโปรเจกต์ของคุณ มีอะไรให้ผมจัดการวันนี้ไหมครับ?',
      timestamp: new Date().toISOString()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input, timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);
    const response = await chatWithAI(input, tasks);
    const assistantMsg: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content: response.text, timestamp: new Date().toISOString(), suggestedAction: response.action };
    setMessages(prev => [...prev, assistantMsg]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full bg-[#020617] relative">
      {/* Header */}
      <div className="px-6 py-5 border-b border-slate-800/60 flex items-center justify-between bg-[#020617]/80 backdrop-blur-md sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <span className="text-xl">🦖</span>
          </div>
          <div>
            <h2 className="font-bold text-sm text-slate-100">AI Assistant</h2>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Active</span>
            </div>
          </div>
        </div>
        {onClose && (
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-lg text-slate-500 hover:text-white transition-all"
            title="ซ่อนผู้ช่วย AI"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-6 space-y-8 custom-scrollbar">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div className={`max-w-[90%] rounded-2xl px-4 py-3 text-[13px] leading-relaxed shadow-sm ${
              msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-slate-900 text-slate-200 border border-slate-800/50 rounded-tl-none'
            }`}>
              {msg.content}
            </div>
            
            {msg.suggestedAction && (
              <div className="mt-3 w-full max-w-[90%] animate-slide-up">
                <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Icons.Search />
                    <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">AI Command Found</span>
                  </div>
                  <button 
                    onClick={() => onExecuteAction(msg.suggestedAction!)}
                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold rounded-lg transition-all active:scale-[0.98]"
                  >
                    ยืนยันคำสั่งนี้
                  </button>
                </div>
              </div>
            )}
            <span className="text-[9px] text-slate-600 mt-2 font-medium uppercase tracking-tight">
              {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-900 px-4 py-3 rounded-2xl rounded-tl-none border border-slate-800/50">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce delay-75"></div>
                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce delay-150"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-6 border-t border-slate-800/60 bg-[#020617]/50">
        <div className="relative group">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
            placeholder="พิมพ์ถาม AI หรือสั่งงาน..."
            className="w-full bg-slate-900 border border-slate-800/60 rounded-xl py-3 pl-4 pr-12 text-[13px] text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 focus:border-indigo-500/50 resize-none h-20 transition-all placeholder:text-slate-600"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-3 bottom-3 p-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 disabled:hover:bg-indigo-600 rounded-lg text-white transition-all shadow-lg active:scale-95"
          >
            <Icons.Send />
          </button>
        </div>
        <p className="text-[9px] text-slate-600 text-center mt-3 font-medium uppercase tracking-widest opacity-60">
          Powered by Gemini 3 Pro
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;
