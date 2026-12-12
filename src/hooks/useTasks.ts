import { useState } from 'react';
import { readTasks, writeTasks } from '../data/tasks';
import type { Task } from '../types';
export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(readTasks);
  const saveTasks = (next: Task[]) => { setTasks(next); writeTasks(next); };
  const toggleTask = (id: string) => saveTasks(tasks.map(task => task.id === id ? { ...task, done: !task.done } : task));
  const addTask = (task: Task) => saveTasks([task, ...tasks]);
  return { tasks, saveTasks, toggleTask, addTask };
}
