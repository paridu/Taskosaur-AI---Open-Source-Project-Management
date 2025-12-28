
export type TaskStatus = 'backlog' | 'todo' | 'in-progress' | 'review' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high' | 'critical';

export interface Task {
  id: string;
  issueNumber: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee?: string;
  author: string;
  labels: string[];
  createdAt: string;
  relatedTaskIds: string[];
  parentTaskId?: string;
  commentsCount: number;
  pullRequestUrl?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  suggestedAction?: AIAction;
}

export interface AIAction {
  type: 'CREATE_TASK' | 'UPDATE_TASK' | 'DELETE_TASK' | 'SUMMARIZE' | 'SEARCH_DOCS' | 'LINK_TASKS';
  payload: any;
}

export interface DashboardState {
  tasks: Task[];
  repository: string;
  branch: string;
}
