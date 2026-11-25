import { useState } from 'react'
import './App.css'
import AddTaskForm from './AddTaskForm/AddTaskForm.tsx'
import Task from './Task/Task.tsx'

const App = () => {


  return (
    <>
      <AddTaskForm/>
        <Task text={"hello"}/>
    </>
  )
}

export default App
