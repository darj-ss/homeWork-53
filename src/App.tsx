import { useState } from 'react'
import './App.css'
import AddTaskForm from './AddTaskForm/AddTaskForm.tsx'
import Task from './Task/Task.tsx'
import React from 'react'

interface TaskItem {
    text: string
    id: string;
}

const App = () => {

const [tasks, setTasks] = useState<TaskItem[]>(
    [
        { text:"doing homeWork", id:crypto.randomUUID() },
        { text:"call my boyfriend", id:crypto.randomUUID() }
    ]
);
const [currentTask, setCurrentTask] = useState<TaskItem>({
    text: "",
    id: ""
});

const changeTask = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTask = { text: e.currentTarget.value, id: "" }
    setCurrentTask(newTask);
};

const addTask =  (e: React.SubmitEvent<HTMLFormElement>)=> {
    e.preventDefault();
    if (!currentTask.text.trim()) { return }

    const taskToAdd = {...currentTask};
    taskToAdd.id = crypto.randomUUID();
    const copyTasks: TaskItem[] = [...tasks, taskToAdd];
    setTasks(copyTasks);

    setCurrentTask({ text: "", id: ""});
};

const taskRemove = (id: string) => {
    setTasks(prevState => prevState.filter((task) => task.id !== id));
};

  return (
    <section className="app-wrapper">
      <AddTaskForm currentTask={currentTask.text}
                   onChangeTask={ e => changeTask(e) }
                   onAddTask={ e => addTask(e) }/>
        <div className="tasks-wrapper">
            {tasks.map(task => {
                return (
                    <Task text={ task.text }
                          key={ task.id }
                          id={ task.id }
                          onRemove={ () => taskRemove(task.id) }/>
                )
            })}
        </div>
    </section>
  )
}

export default App
