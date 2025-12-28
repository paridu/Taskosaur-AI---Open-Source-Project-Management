
import React, { useState } from 'react';
import { Icons } from '../constants';

const SettingsPage: React.FC = () => {
  const [maintainerName, setMaintainerName] = useState('สมชาย-dev');
  const [aiMode, setAiMode] = useState<'pro' | 'flash'>('pro');

  return (
    <div className="max-w-3xl mx-auto py-16 px-8 animate-slide-up">
      <header className="mb-12">
        <h1 className="text-2xl font-bold text-white mb-2">Workspace Settings</h1>
        <p className="text-slate-500 text-sm font-medium">จัดการรายละเอียดทีมและระบบอัตโนมัติของคุณ</p>
      </header>

      <div className="space-y-10">
        {/* Profile Card */}
        <div className="bg-[#0f172a] border border-slate-800/60 rounded-2xl p-8">
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em] mb-8">ข้อมูลทั่วไป</h2>
          <div className="space-y-6">
            <div className="flex items-center gap-8">
              <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-xl text-slate-400">
                SC
              </div>
              <div className="flex-1 space-y-1.5">
                <label className="block text-[11px] font-bold text-slate-500 uppercase">Maintainer Name</label>
                <input 
                  type="text" 
                  value={maintainerName}
                  onChange={(e) => setMaintainerName(e.target.value)}
                  className="w-full bg-[#020617] border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500/40 transition-all"
                />
              </div>
            </div>
            <div className="pt-4 grid grid-cols-2 gap-6 border-t border-slate-800/50">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase">Default Project</label>
                <div className="text-sm text-slate-300 bg-slate-900/40 px-3 py-2 rounded-lg border border-slate-800">Taskosaur / Core</div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase">Build Version</label>
                <div className="text-sm font-mono text-slate-500 bg-slate-900/40 px-3 py-2 rounded-lg border border-slate-800">v2.1.0-beta.4</div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Engine Settings */}
        <div className="bg-[#0f172a] border border-slate-800/60 rounded-2xl p-8">
          <div className="flex items-center justify-between mb-8">
             <h2 className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">AI Configuration</h2>
             <span className="bg-emerald-500/10 text-emerald-400 text-[9px] font-bold px-2 py-0.5 rounded border border-emerald-500/20">Operational</span>
          </div>
          
          <div className="space-y-8">
            <div className="flex items-center justify-between group">
              <div>
                <h3 className="text-[13px] font-bold text-slate-200 group-hover:text-white transition-colors">Intelligence Engine</h3>
                <p className="text-[11px] text-slate-500 mt-1">เลือกความสามารถในการคิดวิเคราะห์ของ AI</p>
              </div>
              <div className="flex bg-slate-900/80 p-1 rounded-xl border border-slate-800">
                <button 
                  onClick={() => setAiMode('flash')}
                  className={`px-4 py-1.5 rounded-lg text-[10px] font-bold transition-all ${aiMode === 'flash' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:text-slate-400'}`}
                >
                  Flash (Speed)
                </button>
                <button 
                  onClick={() => setAiMode('pro')}
                  className={`px-4 py-1.5 rounded-lg text-[10px] font-bold transition-all ${aiMode === 'pro' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:text-slate-400'}`}
                >
                  Pro (Deep)
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-indigo-600/5 rounded-xl border border-indigo-600/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-600/20 flex items-center justify-center text-indigo-400">
                  <Icons.Search />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold text-indigo-400 uppercase tracking-wider">Search Grounding</h4>
                  <p className="text-[10px] text-slate-500 font-medium">Allow AI to search live web data for more accuracy</p>
                </div>
              </div>
              <div className="w-10 h-5 bg-indigo-600 rounded-full relative cursor-pointer">
                <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Danger Area */}
        <div className="pt-8 border-t border-slate-800/60 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-300">ล้างข้อมูลงานทั้งหมด</h3>
            <p className="text-[11px] text-slate-600 mt-0.5">ลบงานทุกชิ้นและการตั้งค่าเพื่อเริ่มต้นใหม่</p>
          </div>
          <button className="px-5 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-500 text-[11px] font-bold rounded-xl transition-all active:scale-95">
            Reset All Data
          </button>
        </div>
      </div>

      <footer className="mt-20 text-center pb-12">
        <p className="text-[9px] text-slate-700 font-bold uppercase tracking-[0.3em]">
          Taskosaur Enterprise • © 2025 AI Labs
        </p>
      </footer>
    </div>
  );
};

export default SettingsPage;
