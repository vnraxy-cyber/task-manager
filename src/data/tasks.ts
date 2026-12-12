import type { Task } from '../types';
export const STORAGE_KEY = 'taskflow.tasks';
export const PROJECTS = ['Website redesign', 'Marketing launch', 'Product research'] as const;
export const STARTER_TASKS: Task[] = [
  { id: '1', title: 'Finalize homepage wireframes', project: 'Website redesign', priority: 'High', due: '2026-12-11', done: false, tag: 'Design' },
  { id: '2', title: 'Prepare Q4 campaign brief', project: 'Marketing launch', priority: 'High', due: '2026-12-11', done: false, tag: 'Marketing' },
  { id: '3', title: 'Review user interview notes', project: 'Product research', priority: 'Medium', due: '2026-12-12', done: false, tag: 'Research' },
  { id: '4', title: 'Send updated assets to team', project: 'Website redesign', priority: 'Low', due: '2026-12-13', done: true, tag: 'Design' },
  { id: '5', title: 'Map onboarding journey', project: 'Product research', priority: 'Medium', due: '2026-12-14', done: false, tag: 'Product' },
  { id: '6', title: 'Schedule launch check-in', project: 'Marketing launch', priority: 'Low', due: '2026-12-15', done: false, tag: 'Planning' },
];
export function readTasks(): Task[] {
  try { const saved = localStorage.getItem(STORAGE_KEY); return saved ? JSON.parse(saved) as Task[] : STARTER_TASKS; }
  catch { return STARTER_TASKS; }
}
export function writeTasks(tasks: Task[]) { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
export function projectTag(project: string) { return project === PROJECTS[0] ? 'Design' : project === PROJECTS[1] ? 'Marketing' : 'Product'; }
