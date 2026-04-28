// In your TaskContext.jsx
'use client';
import React, { createContext, useState, useEffect } from 'react';

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);

  // Load tasks from localStorage
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks(prev => [...prev, { ...task, id: Date.now() }]);
  };

  const updateTask = (updatedTask) => {
    setTasks(prev => prev.map(task => 
      task.id === updatedTask.id ? updatedTask : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  // ✅ FIXED: moveTask implementation
  const moveTask = (taskId, newStatus, newIndex) => {
    setTasks(prevTasks => {
      // Create a copy of tasks
      const tasksCopy = [...prevTasks];
      
      // Find the task to move
      const taskIndex = tasksCopy.findIndex(t => t.id === taskId);
      if (taskIndex === -1) return prevTasks;
      
      // Remove the task from its current position
      const [movedTask] = tasksCopy.splice(taskIndex, 1);
      
      // Update the task's status
      movedTask.status = newStatus;
      
      // Find where to insert the task
      if (newStatus === movedTask.status) {
        // Same column - insert at specific position
        const sameColumnTasks = tasksCopy.filter(t => t.status === newStatus);
        const otherTasks = tasksCopy.filter(t => t.status !== newStatus);
        
        // Insert at new index
        sameColumnTasks.splice(newIndex, 0, movedTask);
        
        return [...otherTasks, ...sameColumnTasks];
      } else {
        // Different column - add to beginning of new column
        return [movedTask, ...tasksCopy];
      }
    });
  };

  return (
    <TaskContext.Provider value={{ 
      tasks, 
      addTask, 
      updateTask, 
      deleteTask, 
      moveTask 
    }}>
      {children}
    </TaskContext.Provider>
  );
};