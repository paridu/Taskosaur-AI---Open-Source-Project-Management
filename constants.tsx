
import React from 'react';
import { Task } from './types';

export const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    issueNumber: 101,
    title: 'พัฒนาระบบล็อกอิน OAuth2',
    description: 'เพิ่มการรองรับการเข้าสู่ระบบผ่าน GitHub และ Google',
    status: 'in-progress',
    priority: 'high',
    assignee: 'สมชาย-dev',
    author: 'หัวหน้าทีม',
    labels: ['ฟีเจอร์', 'ความปลอดภัย'],
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    relatedTaskIds: ['2'],
    commentsCount: 12,
    pullRequestUrl: 'https://github.com/Taskosaur/Taskosaur/pull/105'
  },
  {
    id: '2',
    issueNumber: 102,
    title: 'แก้ไข Race Condition ใน Task Executor',
    description: 'สถานะของงานไม่คงที่เมื่อมีการส่งคำสั่งหลายคำสั่งพร้อมกัน',
    status: 'todo',
    priority: 'critical',
    assignee: 'สมหญิง-qa',
    author: 'สมชาย-dev',
    labels: ['บั๊ก', 'เร่งด่วน'],
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    relatedTaskIds: ['1'],
    commentsCount: 5
  },
  {
    id: '3',
    issueNumber: 103,
    title: 'อัปเดตคู่มือการใช้งานสำหรับ v2.0',
    description: 'API มีการเปลี่ยนแปลงครั้งใหญ่ จำเป็นต้องอัปเดตขั้นตอนการติดตั้ง',
    status: 'backlog',
    priority: 'medium',
    author: 'สมหญิง-qa',
    labels: ['เอกสาร'],
    createdAt: new Date().toISOString(),
    relatedTaskIds: [],
    commentsCount: 0
  }
];

export const Icons = {
  Github: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
  ),
  Send: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
  ),
  Plus: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
  ),
  Link: () => (
    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.828a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
  ),
  Comment: () => (
    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
  ),
  PullRequest: () => (
    <svg className="w-3 h-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" /></svg>
  ),
  Search: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
  )
};
