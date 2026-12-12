import { useMemo, useState } from 'react';
import { ArrowUp, Plus, Sparkles } from 'lucide-react';
import { Header, Sidebar } from './components/Navigation';
import StatsCards from './components/StatsCards';
import TaskList from './components/TaskList';
import TaskModal from './components/TaskModal';
import LoginPage from './components/LoginPage';
import { projectTag } from './data/tasks';
import { useTasks } from './hooks/useTasks';
import type { TaskDraft, TaskFilter } from './types';
const TODAY='2026-12-11';
export default function App(){
 const {tasks,addTask,toggleTask}=useTasks();
 const [signedIn,setSignedIn]=useState(()=>localStorage.getItem('taskflow.signedIn')==='true');
 const [filter,setFilter]=useState<TaskFilter>('All tasks'),[query,setQuery]=useState(''),[open,setOpen]=useState(false),[mobile,setMobile]=useState(false);
 const [draft,setDraft]=useState<TaskDraft>({title:'',project:'Website redesign',priority:'Medium',due:'2026-12-12'});
 const done=tasks.filter(task=>task.done).length,today=tasks.filter(task=>task.due===TODAY&&!task.done).length;
 const shown=useMemo(()=>tasks.filter(task=>{const matchesText=(task.title+' '+task.project+' '+task.tag).toLowerCase().includes(query.toLowerCase());const matchesFilter=filter==='All tasks'||(filter==='Today'&&task.due===TODAY&&!task.done)||(filter==='Upcoming'&&task.due>TODAY&&!task.done)||(filter==='Completed'&&task.done);return matchesText&&matchesFilter}),[tasks,filter,query]);
 const signIn=()=>{localStorage.setItem('taskflow.signedIn','true');setSignedIn(true)};
 const createTask=()=>{if(!draft.title.trim())return;addTask({...draft,id:crypto.randomUUID(),title:draft.title.trim(),done:false,tag:projectTag(draft.project)});setDraft({...draft,title:''});setOpen(false)};
 if(!signedIn)return <LoginPage onLogin={signIn}/>;
 return <div className="app"><Sidebar filter={filter} setFilter={setFilter} today={today} mobile={mobile} setMobile={setMobile} query={query} setQuery={setQuery}/><main className="main"><Header filter={filter} query={query} setQuery={setQuery} setMobile={setMobile}/><div className="content"><div className="hello"><div><div className="date-line"><Sparkles size={14}/> FRIDAY, DECEMBER 11, 2026</div><h1>Good morning, Alex <span>✦</span></h1><p>A fresh day to make meaningful progress.</p></div><button className="add-button" onClick={()=>setOpen(true)}><Plus size={17}/> New task</button></div><StatsCards tasks={tasks} today={today} done={done}/><TaskList tasks={tasks} shown={shown} filter={filter} setFilter={setFilter} toggleTask={toggleTask}/><footer className="footer"><span>Made for your best work <span className="spark">✦</span></span><span><kbd>?</kbd> Help center&nbsp;&nbsp; · &nbsp;&nbsp;What’s new</span></footer></div></main>{open&&<TaskModal draft={draft} setDraft={setDraft} onClose={()=>setOpen(false)} onCreate={createTask}/>}</div>;
}
