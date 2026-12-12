export type Priority = 'High' | 'Medium' | 'Low';
export type Task = { id: string; title: string; project: string; priority: Priority; due: string; done: boolean; tag: string };
export type TaskFilter = 'All tasks' | 'Today' | 'Upcoming' | 'Completed';
export type TaskDraft = Pick<Task, 'title' | 'project' | 'priority' | 'due'>;
