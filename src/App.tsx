import { useState } from 'react'
import './App.css'
import AddTaskForm from './AddTaskForm/AddTaskForm.tsx'
import Task from './Task/Task.tsx'


const App = () => {
const [tasks, setTasks] = useState<Task[]>(
    [
        { text:"doing homeWork", id:crypto.randomUUID() },
        { text:"call my boyfriend", id:crypto.randomUUID() }
    ]
);

  return (
    <section className="app-wrapper">
      <AddTaskForm/>
        <div className="tasks-wrapper">
            {tasks.map(task => {
                return (
                    <Task text={task.text} id={task.id}/>
                )
            })}
        </div>

    </section>
  )
}

export default App
