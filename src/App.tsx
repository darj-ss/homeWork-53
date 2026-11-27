import {type ChangeEvent, useState} from 'react'
import './App.css'
import AddTaskForm from './AddTaskForm/AddTaskForm.tsx'
import Task from './Task/Task.tsx'
import React from 'react'

interface TaskItem {
    text: string;
    id: string;
    isDone: boolean;
}

const DEFAULT_TASKS: TaskItem[] = [
    { text:"doing homeWork", id:crypto.randomUUID(), isDone: false },
    { text:"to call my friend", id:crypto.randomUUID(), isDone: true },
    { text:"read a book", id:crypto.randomUUID(), isDone: false }
]
const STORAGE_KEY = 'task';

const getInitialTasks = () : TaskItem[] => {
    try {
        const savedTasks: string | null = localStorage.getItem(STORAGE_KEY);
        if (!savedTasks) { return DEFAULT_TASKS }
        return JSON.parse(savedTasks);
    } catch { return DEFAULT_TASKS }
}
const App = () => {

    const [tasks, setTasks] = useState<TaskItem[]>(getInitialTasks);
    const [currentTask, setCurrentTask] = useState<string>('');

    const changeTask = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newTask = e.currentTarget.value;
        setCurrentTask(newTask);
    };

    const addTask =  (e: React.SubmitEvent<HTMLFormElement>)=> {
        e.preventDefault();
        if (!currentTask.trim()) { return }

        const taskToAdd = { text: currentTask.trim(), id:crypto.randomUUID(), isDone: false };
        const updatedTasks = [...tasks, taskToAdd];

        setTasks(updatedTasks);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks));
        setCurrentTask('');
    };

    const taskRemove = (id: string) => {
        const updatedTasks = tasks.filter(task => task.id !== id);
        setTasks(updatedTasks);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks));
    };

    const taskToggle = (id:string, isDone: boolean) => {
        const updatedTasks = tasks.map((task) => {
            if (id === task.id) {
                return {...task, isDone};
            } else {
                return task;
            }
        });
        setTasks(updatedTasks);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks));
    };

  return (
    <section className="app-wrapper">
      <h2 className="secondary-title">ToDo List</h2>
      <AddTaskForm currentTask={currentTask}
                   onChangeTask={ (e: React.ChangeEvent<HTMLInputElement>) => changeTask(e) }
                   onAddTask={ (e: React.SubmitEvent<HTMLFormElement>) => addTask(e) }/>
        <div className="tasks-wrapper">
            {tasks.map(task => {
                return (
                    <Task text={ task.text }
                          key={ task.id }
                          id={ task.id }
                          isDone={ task.isDone }
                          onToggle={ (e: ChangeEvent<HTMLInputElement>) =>  taskToggle(task.id, e.currentTarget.checked) }
                          onRemove={ () => taskRemove(task.id) }/>
                )
            })}
        </div>
    </section>
  )
}

export default App
