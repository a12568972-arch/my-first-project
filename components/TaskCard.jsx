import React, { useState } from "react";
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { FaEdit, FaTrash } from "react-icons/fa";

const DeleteModal = ({ show, onClose, onConfirm, taskTitle }) => {
  if (!show) return null;
  
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-[100] backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 rounded-xl w-96 p-6 shadow-2xl transition-colors duration-300">
        <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Delete Task</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Are you sure you want to delete <span className="font-semibold">"{taskTitle}"</span>?
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-8 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 flex items-center gap-2 transition-colors"
          >
            <FaTrash size={14} /> Delete
          </button>
        </div>
      </div>
    </div>
  );
};

const TaskCard = ({ task, openEditModal, onDelete }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  
  const {
    id,
    title = "Tasks Board Web Redesign Project UI UX",
    tags = ["Normal", "Website"],
    startDate = "12/12/2024",
    dueDate = "20/12/2024",
    progress = 75,
    progressColor = "blue",
  } = task;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ 
    id: id,
    disabled: false,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 999 : 'auto',
    position: 'relative',
  };

  const handleDelete = () => {
    onDelete(id);
    setShowDeleteModal(false);
  };

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        className={`bg-white dark:bg-gray-800 rounded-xl p-4 mb-3 border-2 transition-all cursor-grab active:cursor-grabbing ${
          isDragging 
            ? 'border-blue-500 dark:border-blue-400 shadow-2xl rotate-1 scale-105' 
            : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-2">
            {tags.map((tag, i) => (
              <span
                key={i}
                className={`
                  text-xs font-medium px-3 py-1 rounded-full 
                  inline-flex items-center justify-center
                  min-w-[70px] text-center
                  ${tagColors[tag] || "bg-gray-100 dark:bg-gray-700 text-black dark:text-white border border-gray-200 dark:border-gray-600"}
                `}
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="relative">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                setShowMenu(!showMenu);
              }}
              className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 p-1 flex-shrink-0 font-bold text-lg"
            >
              ⋮ 
            </button>
            
            {showMenu && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setShowMenu(false)}
                />
                <div className="absolute right-0 mt-1 w-32 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-20">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      openEditModal(task);
                      setShowMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2"
                  >
                    <FaEdit className="text-gray-500 dark:text-gray-400" size={14} /> Edit
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      setShowMenu(false);
                      setShowDeleteModal(true);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2"
                  >
                    <FaTrash className="text-red-500 dark:text-red-400" size={14} /> Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        <h3 className="font-bold text-gray-800 dark:text-white text-[13px] mb-4 leading-tight">
          {title}
        </h3>
        <div className="mb-2 text-xs">
          <span className="text-gray-400 dark:text-gray-500">Start Date: </span>
          <span className="text-gray-800 dark:text-gray-200 font-medium">{startDate}</span>
        </div>
        <div className="mb-4 text-xs">
          <span className="text-gray-400 dark:text-gray-500">Due Date: </span>
          <span className="text-gray-800 dark:text-gray-200 font-medium">{dueDate}</span>
        </div>
        <div>
          <div className="w-full h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full ${progressColors[progressColor] || "bg-blue-500"}`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <DeleteModal 
        show={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        taskTitle={title}
      />
    </>
  );
};

const tagColors = {
  Normal: "bg-green-100 dark:bg-green-900/30 text-black dark:text-green-300 border border-gray-300 dark:border-green-700",
  High: "bg-red-200 dark:bg-red-900/30 text-black dark:text-red-300 border border-gray-300 dark:border-red-700",
  Premium: "bg-purple-200 dark:bg-purple-900/30 text-black dark:text-purple-300 border border-gray-300 dark:border-purple-700",
  Website: "bg-gray-100 dark:bg-gray-700 text-black dark:text-white border border-gray-300 dark:border-gray-600",
  "Mobile App": "bg-gray-100 dark:bg-gray-700 text-black dark:text-white border border-gray-300 dark:border-gray-600",
  "Web Application": "bg-gray-100 dark:bg-gray-700 text-black dark:text-white border border-gray-300 dark:border-gray-600",
};

const progressColors = {
  blue: "bg-blue-500",
  orange: "bg-orange-500",
  purple: "bg-purple-500",
  green: "bg-green-500",
};

export default TaskCard;