
import React, { useState, useMemo } from 'react';
import { Task, TaskPriority } from '../types';
import { Icons } from '../constants';

interface TaskCardProps {
  task: Task;
  allTasks: Task[];
  onUpdateStatus: (id: string, status: any) => void;
  onUpdatePriority: (id: string, priority: TaskPriority) => void;
  onLinkTask: (sourceId: string, targetId: string) => void;
}

const getPriorityStyle = (priority: TaskPriority) => {
  switch (priority) {
    case 'critical': return 'bg-red-500/10 text-red-400 border-red-500/20';
    case 'high': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
    case 'medium': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    case 'low': return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    default: return 'bg-slate-800 text-slate-400 border-slate-700';
  }
};

const TaskCard: React.FC<TaskCardProps> = ({ task, allTasks, onUpdateStatus,