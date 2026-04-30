'use client';
import React from "react";
import { useDroppable } from '@dnd-kit/core';
import TaskCard from "./TaskCard";
import { FaPlus } from "react-icons/fa";

const TaskColumn = ({ title, tasks, status, openEditModal, onDeleteTask }) => {
  const titleParts = title.split('(');
  const titleText = titleParts[0].trim();
  const countText = '(' + titleParts[1];

  const { setNodeRef, isOver } = useDroppable({
    id: status,
    data: {
      type: 'column',
      status: status,
    },
  });

  return (
    <div 
      ref={setNodeRef}
      className="flex flex-col h-full"
    >
      <div className="flex items-center justify-between mb-4 px-1">
        <h2 className="text-sm font-semibold">
          <span className="text-gray-800 dark:text-white">{titleText}</span>{' '}
          <span className="text-gray-400 dark:text-gray-500 font-normal">{countText}</span>
        </h2>
        
        <button
          onClick={() => openEditModal({ status: status })}
          className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
        >
          <FaPlus className="text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 text-sm" />
        </button>
      </div>

      <div className="flex flex-col space-y-3">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              openEditModal={openEditModal}
              onDelete={onDeleteTask}
            />
          ))
        ) : (
          <div 
            className={`text-center py-12 px-4 rounded-lg border-2 border-dashed transition-colors ${
              isOver 
                ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-400 dark:border-blue-500' 
                : 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700'
            }`}
          >
            <p className="text-gray-400 dark:text-gray-500 text-sm">
              {isOver ? 'Drop here!' : 'No tasks yet'}
            </p>
            <button
              onClick={() => openEditModal({ status })}
              className="mt-2 text-blue-500 dark:text-blue-400 text-xs hover:underline"
            >
              + Add a task
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskColumn;