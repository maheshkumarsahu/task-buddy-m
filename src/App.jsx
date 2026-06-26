import React, { useEffect, useState } from 'react';
import Taskform from './Component/Taskform';
import Tasklist from './Component/Tasklist';
import ProgressTracker from './Component/ProgressTracker';

export default function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const updateTask = (index, updatedTask) => {
    const newTasks = [...tasks];
    newTasks[index] = updatedTask;
    setTasks(newTasks);
  };

  const delateTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h1>Task Buddy</h1>
      <h4><i>The Friendly Task Manager</i></h4>

      <Taskform addTask={addTask} />

      <Tasklist
        tasks={tasks}
        updateTask={updateTask}
        delateTask={delateTask}
      />

      <ProgressTracker />
    </div>
  );
}