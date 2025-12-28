
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { Task, TaskStatus, TaskPriority, AIAction } from './types';
import { INITIAL_TASKS, Icons } from './constants';
import TaskCard from './components/TaskCard';
import ChatInterface from './components/ChatInterface';
import SettingsPage from './components/SettingsPage';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [activeTab, setActiveTab] = useState<'board' | 'settings'>('board');
  const [isChatOpen, setIsChatOpen] = useState(true);

  // Keyboard shortcut Cmd/Ctrl + K to toggle AI
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsChatOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const nextIssueNumber = useMemo(() => Math.max(...tasks.map(t => t.issueNumber), 100) + 1, [tasks]);

  const updateTaskStatus = useCallback((id: string, status: TaskStatus) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status } : t));
  }, []);

  const updateTaskPriority = useCallback((id: string, priority: TaskPriority) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, priority } : t));
  }, []);

  const linkTasks = useCallback((sourceId: string, targetId: string) => {
    if (sourceId === targetId) return;
    setTasks(prev => prev.map(t => {
      if (t.id === sourceId && !t.relatedTaskIds.includes(targetId)) return { ...t, relatedTaskIds: [...t.relatedTaskIds, targetId] };
      if (t.id === targetId && !t.relatedTaskIds.includes(sourceId)) return { ...t, relatedTaskIds: [...t.relatedTaskIds, sourceId] };
      return t;
    }));
  }, []);

  const handleAIAction = useCallback((action: AIAction) => {
    switch (action.type) {
      case 'CREATE_TASK':
        const newTask: Task = {
          id: Date.now().toString(),
          issueNumber: nextIssueNumber,
          title: action.payload.title || 'Untitled',
          description: action.payload.description || '',
          status: (action.payload.status as TaskStatus) || 'todo',
          priority: action.payload.priority || 'medium',
          assignee: action.payload.assignee,
          author: 'AI',
          labels: action.payload.labels || ['AI'],
          createdAt: new Date().toISOString(),
          relatedTaskIds: [],
          commentsCount: 0
        };
        setTasks(prev => [newTask, ...prev]);
        break;
      case 'UPDATE_TASK':
        setTasks(prev => prev.map(t => (t.id === action.payload.id || t.issueNumber === action.payload.issueNumber) ? { ...t, ...action.payload } : t));
        break;
      case 'LINK_TASKS':
        const sId = action.payload.sourceTaskId || tasks.find(t => t.issueNumber === action.payload.sourceIssueNumber)?.id;
        const tId = action.payload.targetTaskId || tasks.find(t => t.issueNumber === action.payload.targetIssueNumber)?.id;
        if (sId && tId) linkTasks(sId, tId);
        break;
      default: break;
    }
  }, [nextIssueNumber, tasks, linkTasks]);

  const columns: { id: TaskStatus; label: string }[] = [
    { id: 'backlog', label: 'Backlog' },
    { id: 'todo', label: 'To Do' },
    { id: 'in-progress', label: 'In Progress' },
    { id: 'review', label: 'Review' },
    { id: 'done', label: 'Done' },
  ];

  return (
    <div className="flex h-screen bg-[#020617] text-slate-200 overflow-hidden">
      {/* Sidebar Nav */}
      <nav className="w-[72px] bg-[#020617] border-r border-slate-800/60 flex flex-col items-center py-6 gap-8 z-50">
        <div 
          onClick={() => setActiveTab('board')}
          className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 cursor-pointer hover:scale-105 active:scale-95 transition-all"
        >
          <span className="text-xl">🦖</span>
        </div>
        
        <div className="flex flex-col gap-4 flex-1">
          <button 
            onClick={() => setActiveTab('board')}
            className={`p-3 rounded-xl transition-all group relative ${activeTab === 'board' ? 'bg-indigo-500/10 text-indigo-400' : 'text-slate-600 hover:text-slate-300'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" /></svg>
            <span className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-[10px] text-white rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">Board View</span>
          </button>
          
          <button 
            onClick={() => setIsChatOpen(!isChatOpen)}
            className={`p-3 rounded-xl transition-all group relative ${isChatOpen ? 'bg-indigo-500/10 text-indigo-400' : 'text-slate-600 hover:text-slate-300'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
            <span className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-[10px] text-white rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">AI Assistant (Cmd+K)</span>
          </button>

          <button 
            onClick={() => setActiveTab('settings')}
            className={`p-3 rounded-xl transition-all group relative ${activeTab === 'settings' ? 'bg-indigo-500/10 text-indigo-400' : 'text-slate-600 hover:text-slate-300'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m10 0a2 2 0 100-4m0 4a2 2 0 110-4m-4 2a2 2 0 100 4m0-4a2 2 0 110 4M4 8h2m10 0h4M4 16h12" /></svg>
            <span className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-[10px] text-white rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">Settings</span>
          </button>
        </div>

        <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-bold text-slate-500 cursor-help" title="User Account">
          SC
        </div>
      </nav>

      {/* Main View Container */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#020617]">
        {/* Header */}
        <header className="h-16 border-b border-slate-800/60 flex items-center justify-between px-8 bg-[#020617]/80 backdrop-blur-md sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <h2 className="text-[15px] font-bold text-white tracking-tight">
              {activeTab === 'board' ? 'Task Board' : 'Settings'}
            </h2>
            <div className="w-px h-4 bg-slate-800"></div>
            <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500">
              <span className="hover:text-slate-300 cursor-pointer transition-colors">Taskosaur</span>
              <span className="text-slate-700">/</span>
              <span className="hover:text-slate-300 cursor-pointer transition-colors">Core</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
             <button 
              onClick={() => setIsChatOpen(!isChatOpen)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all border ${isChatOpen ? 'bg-indigo-500/10 border-indigo-500/50 text-indigo-400' : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'}`}
             >
               <Icons.Search /> <span>{isChatOpen ? 'ซ่อน AI Assistant' : 'เปิด AI Assistant'}</span>
               <span className="ml-1 opacity-40 hidden sm:inline">⌘K</span>
             </button>
             <button className="bg-white hover:bg-slate-100 text-slate-950 px-4 py-1.5 rounded-lg text-[11px] font-bold transition-all shadow-sm active:scale-95">
               New Issue
             </button>
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 overflow-hidden relative">
          {activeTab === 'board' ? (
            <div className="h-full overflow-x-auto custom-scrollbar bg-[#020617]">
              <div className="p-8 flex gap-6 h-full min-w-max">
                {columns.map(col => (
                  <div key={col.id} className="w-72 flex flex-col gap-4">
                    <div className="flex items-center justify-between px-1">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span>
                        <h3 className="font-bold text-[11px] uppercase tracking-wider text-slate-500">{col.label}</h3>
                        <span className="text-[10px] text-slate-700 font-bold">{tasks.filter(t => t.status === col.id).length}</span>
                      </div>
                      <button className="text-slate-700 hover:text-slate-400"><Icons.Plus /></button>
                    </div>
                    
                    <div className="flex-1 space-y-3 overflow-y-auto custom-scrollbar pr-1 pb-8">
                      {tasks.filter(t => t.status === col.id).map(task => (
                        <TaskCard 
                          key={task.id} 
                          task={task} 
                          allTasks={tasks}
                          onUpdateStatus={updateTaskStatus}
                          onUpdatePriority={updateTaskPriority}
                          onLinkTask={linkTasks}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-full overflow-y-auto custom-scrollbar">
              <SettingsPage />
            </div>
          )}
        </main>
      </div>

      {/* AI Sidebar */}
      <aside 
        className={`transition-all duration-500 ease-[cubic-bezier(0.2,1,0.3,1)] border-l border-slate-800/60 shadow-2xl overflow-hidden ${isChatOpen ? 'w-[400px]' : 'w-0'}`}
      >
        <div className="w-[400px] h-full">
          <ChatInterface 
            tasks={tasks} 
            onExecuteAction={handleAIAction} 
            onClose={() => setIsChatOpen(false)}
          />
        </div>
      </aside>
    </div>
  );
};

export default App;
