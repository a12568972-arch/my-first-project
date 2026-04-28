import React, { useState } from "react";
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { FaEdit, FaTrash } from "react-icons/fa";

// Delete Modal Component
const DeleteModal = ({ show, onClose, onConfirm, taskTitle }) => {
  if (!show) return null;
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-[100] backdrop-blur-sm">
      <div className="bg-white rounded-xl w-96 p-6 shadow-2xl">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Delete Task</h3>
        <p className="text-gray-600 mb-6">
          Are you sure you want to delete <span className="font-semibold">"{taskTitle}"</span>?
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-8 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 flex items-center gap-2"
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

  console.log("TaskCard rendering:", id); // Debug

  // 🎯 useSortable hook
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

  // ✅ FIXED: 'as' syntax hata diya
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 999 : 'auto',
    position: 'relative',  // 👈 YEH SAHI KIYA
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
        className={`bg-white rounded-xl p-4 mb-3 border-2 ${
          isDragging 
            ? 'border-blue-500 shadow-2xl rotate-1 scale-105' 
            : 'border-gray-200 hover:border-blue-300'
        } transition-all cursor-grab active:cursor-grabbing`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Row 1: Tags + 3 Dots */}
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-2">
            {tags.map((tag, i) => (
              <span
                key={i}
                className={`
                  text-xs font-medium px-3 py-1 rounded-full 
                  inline-flex items-center justify-center
                  min-w-[70px] text-center
                  ${tagColors[tag] || "bg-gray-100 text-black border border-gray-200"}
                `}
              >
                {tag}
              </span>
            ))}
          </div>
          {/* 3 Dots Menu */}
          <div className="relative">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                setShowMenu(!showMenu);
              }}
              className="text-gray-400 hover:text-gray-600 p-1 flex-shrink-0 font-bold text-lg"
            >
              ⋮ 
            </button>
            
            {showMenu && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setShowMenu(false)}
                />
                <div className="absolute right-0 mt-1 w-32 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      openEditModal(task);
                      setShowMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                  >
                    <FaEdit className="text-gray-500" size={14} /> Edit
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      setShowMenu(false);
                      setShowDeleteModal(true);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                  >
                    <FaTrash className="text-red-500" size={14} /> Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Card Content */}
        <h3 className="font-bold text-gray-800 text-[13px] mb-4 leading-tight">
          {title}
        </h3>
        <div className="mb-2 text-xs">
          <span className="text-gray-400">Start Date: </span>
          <span className="text-gray-800 font-medium">{startDate}</span>
        </div>
        <div className="mb-4 text-xs">
          <span className="text-gray-400">Due Date: </span>
          <span className="text-gray-800 font-medium">{dueDate}</span>
        </div>
        <div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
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
  Normal: "bg-green-100 text-black border border-gray-300",
  High: "bg-red-200 text-black border border-gray-300",
  Premium: "bg-purple-200 text-black border border-gray-300",
  Website: "bg-gray-100 text-black border border-gray-300",
  "Mobile App": "bg-gray-100 text-black border border-gray-300",
  "Web Application": "bg-gray-100 text-black border border-gray-300",
};

const progressColors = {
  blue: "bg-blue-500",
  orange: "bg-orange-500",
  purple: "bg-purple-500",
  green: "bg-green-500",
};

export default TaskCard;