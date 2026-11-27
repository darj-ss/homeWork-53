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

const App = () => {

    const [tasks, setTasks] = useState<TaskItem[]>(
        [
            { text:"doing homeWork", id:crypto.randomUUID(), isDone: false },
            { text:"to call my boyfriend", id:crypto.randomUUID(), isDone: true },
        ]
    );
    const [currentTask, setCurrentTask] = useState<string>('');

    const changeTask = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newTask = e.currentTarget.value;
        setCurrentTask(newTask);
    };

    const addTask =  (e: React.SubmitEvent<HTMLFormElement>)=> {
        e.preventDefault();
        if (!currentTask.trim()) { return }

        const taskToAdd = { text: currentTask.trim(), id:crypto.randomUUID(), isDone: false };
        setTasks(prevState => [...prevState, taskToAdd]);

        setCurrentTask('');
    };

    const taskRemove = (id: string) => {
        setTasks(prevState => prevState.filter((task) => task.id !== id));
    };

    const taskToggle = (id:string, isDone: boolean) => {
        setTasks(prevState => prevState.map((task) => {
            if (id === task.id) {
                return {...task, isDone};
            } else {
                return task;
            }
        }))
    };

  return (
    <section className="app-wrapper">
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
