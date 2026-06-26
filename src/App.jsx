import React, { useEffect, useState } from 'react'
import Taskform from './Components/Taskform'
import Tasklist from './Components/Tasklist'
import ProgressTracker from './Components/ProgressTracker'
import ToastNotification from './Components/ToastNotification'
import DarkModeToggle from './Components/DarkModeToggle'

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [toast, setToast] = useState({ show: false, message: '' }); 
  const [darkMode, setDarkMode] = useState(() => {
    // Load dark mode preference from localStorage
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(()=>{
    localStorage.setItem("tasks",JSON.stringify(tasks))
  });

  const addTask = (task)=>{
    setTasks([...tasks, task])
  }

  const updateTask = (updatedTask, index)=>{
    const newtask = [...tasks];
    newtask[index] = updatedTask;
    setTasks(newtask);

    
    if (updatedTask.completed) {
      setToast({
        show: true,
        message: `✨ Great job! You completed "${updatedTask.text}"`
      });
    }
  }

  const deleteTask = (index)=>{
    setTasks(tasks.filter((_, i) => i !=index))
  }

  const clearTasks = () => {
    setTasks([]);
  }

  const closeToast = () => {
    setToast({ show: false, message: '' });
  }

  return (

    <div className='App'>

      <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />

      <ToastNotification 
        show={toast.show} 
        message={toast.message} 
        onClose={closeToast}
      />

      <h1 className="title">Task<span>Buddy</span></h1>
      <h3><i className="tagline">Break <span>It Down.</span> Mark <span>It Off.</span> Move <span>Forward.</span></i></h3>
      <Taskform addTask={addTask}/>
      <Tasklist tasks = {tasks}
      updateTask={updateTask}
      deleteTask={deleteTask}/>
      <ProgressTracker tasks = {tasks}/>

      {tasks.length>0 && (<button onClick={clearTasks} className='clear-btn'>Clear All Tasks</button>)}
    </div>
  )
}