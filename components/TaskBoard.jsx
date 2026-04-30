'use client';
import React, { useState, useMemo } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import TaskColumn from "./TaskColumn";
import TaskModal from "./TaskModal";
import Filter from "./Filter";
import { useTasks, useUpdateTask, useDeleteTask } from "@/hooks/useTasks";

const statuses = ["todo", "inprogress", "inreview", "completed"];
const statusLabels = {
  todo: "To Do List",
  inprogress: "In Progress List",
  inreview: "In Review",
  completed: "Completed",
};

const TaskBoard = () => {
  const { data: tasks = [], isLoading } = useTasks();
  const updateMutation = useUpdateTask();
  const deleteMutation = useDeleteTask();

  const [showModal, setShowModal] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [sortBy, setSortBy] = useState("manual");
  const [sortOrder, setSortOrder] = useState("asc");
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const openEditModal = (taskData = null) => {
    setEditTask(taskData);
    setShowModal(true);
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) =>
      t.title?.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [tasks, searchText]);

  const sortedTasks = useMemo(() => {
    if (sortBy === "manual") {
      return filteredTasks;
    }

    const tasksCopy = [...filteredTasks];

    return tasksCopy.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      if (sortBy === "startDate" || sortBy === "dueDate") {
        const [aDay, aMonth, aYear] = aValue.split('/');
        const [bDay, bMonth, bYear] = bValue.split('/');
        aValue = new Date(`${aYear}-${aMonth}-${aDay}`);
        bValue = new Date(`${bYear}-${bMonth}-${bDay}`);
      }

      if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
      if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

  }, [filteredTasks, sortBy, sortOrder]);

  const handleDragStart = (event) => {
    setSortBy("manual");
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const activeTask = tasks.find(t => t.id === activeId);
    if (!activeTask) return;

    const isOverColumn = statuses.includes(overId);

    if (isOverColumn) {
      if (activeTask.status !== overId) {
        updateMutation.mutate({
          id: activeId,
          updates: { status: overId, order: 0 }
        });
      }
    } else {
      const overTask = tasks.find(t => t.id === overId);
      if (!overTask) return;

      if (activeTask.status !== overTask.status) {
        updateMutation.mutate({
          id: activeId,
          updates: { status: overTask.status, order: 0 }
        });
      } else {
        const columnTasks = tasks.filter(t => t.status === activeTask.status);
        const oldIndex = columnTasks.findIndex(t => t.id === activeId);
        const newIndex = columnTasks.findIndex(t => t.id === overId);

        if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
          updateMutation.mutate({
            id: activeId,
            updates: { status: activeTask.status, order: newIndex }
          });
        }
      }
    }

    setActiveId(null);
  };

  const handleSortChange = (field, order) => {
    setSortBy(field);
    setSortOrder(order);
  };

  const taskCounts = {
    todo: sortedTasks.filter(t => t.status === 'todo').length,
    inprogress: sortedTasks.filter(t => t.status === 'inprogress').length,
    inreview: sortedTasks.filter(t => t.status === 'inreview').length,
    completed: sortedTasks.filter(t => t.status === 'completed').length,
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen transition-colors duration-300 bg-[var(--bg-main)] text-[var(--text-muted)]">
        <div>Loading tasks...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen transition-colors duration-300 bg-[var(--bg-main)]">
      <div className="mb-0">
        <Filter
          searchText={searchText}
          setSearchText={setSearchText}
          onSortChange={handleSortChange}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onCreateTask={() => {
            setEditTask(null);
            setShowModal(true);
          }}
        />
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
          {statuses.map((status) => {
            const columnTasks = sortedTasks.filter((t) => t.status === status);
            const taskIds = columnTasks.map(task => task.id);

            return (
              <div
                key={status}
                className="rounded-xl p-4 shadow-sm transition-colors duration-300 bg-[var(--bg-card)] border border-[var(--border-light)] h-fit"
              >
                <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
                  <TaskColumn
                    title={`${statusLabels[status]} (${taskCounts[status].toString().padStart(2, '0')})`}
                    tasks={columnTasks}
                    status={status}
                    openEditModal={openEditModal}
                    onDeleteTask={(id) => deleteMutation.mutate(id)}
                  />
                </SortableContext>
              </div>
            );
          })}
        </div>
      </DndContext>

      <TaskModal
        show={showModal}
        onClose={() => {
          setShowModal(false);
          setEditTask(null);
        }}
        task={editTask}
      />
    </div>
  );
};

export default TaskBoard;