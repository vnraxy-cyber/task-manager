import { Activity, ArrowUp, CalendarDays, CheckCheck, Clock3, ListTodo } from 'lucide-react';
import type { Task } from '../types';
type Props = { tasks: Task[]; today: number; done: number };
export default function StatsCards({ tasks, today, done }: Props) {
  const completion = Math.round(done / Math.max(tasks.length, 1) * 100);
  return <section className="stats">
    <article className="stat-card"><div className="stat-top"><span>Open tasks</span><span className="stat-icon lilac"><ListTodo size={17}/></span></div><div className="stat-number">{tasks.length-done}<small>tasks in progress</small></div><div className="stat-foot"><span className="trend"><ArrowUp size={13}/> 12%</span><span> vs. last week</span></div></article>
    <article className="stat-card"><div className="stat-top"><span>Due today</span><span className="stat-icon peach"><CalendarDays size={17}/></span></div><div className="stat-number">{today}<small>need your attention</small></div><div className="stat-foot"><span className="due-hint"><Clock3 size={13}/> Keep it moving</span></div></article>
    <article className="stat-card"><div className="stat-top"><span>Completed</span><span className="stat-icon mint"><CheckCheck size={17}/></span></div><div className="stat-number">{done}<small>tasks completed</small></div><div className="stat-foot"><span className="trend"><ArrowUp size={13}/> 8%</span><span> vs. last week</span></div></article>
    <article className="stat-card focus-card"><div className="stat-top"><span>Weekly focus</span><span className="stat-icon blue"><Activity size={17}/></span></div><div className="focus-row"><b>{completion}%</b><span>of your tasks complete</span></div><div className="progress"><i style={{width:`${completion}%`}}/></div><div className="stat-foot">You’re building great momentum!</div></article>
  </section>;
}
