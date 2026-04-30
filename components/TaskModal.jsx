'use client';
import React, { useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import { FaTimes } from "react-icons/fa";
import { useCreateTask, useUpdateTask } from "@/hooks/useTasks";

const TaskModal = ({ show, onClose, task }) => {
  const createMutation = useCreateTask();
  const updateMutation = useUpdateTask();

  const validationSchema = Yup.object({
    title: Yup.string()
      .required("Title is required")
      .min(3, "Title must be at least 3 characters")
      .max(100, "Title must be less than 100 characters"),
    startDate: Yup.string()
      .required("Start date is required")
      .matches(
        /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[012])\/(19|20)\d\d$/,
        "Invalid date format (DD/MM/YYYY)"
      ),
    dueDate: Yup.string()
      .required("Due date is required")
      .matches(
        /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[012])\/(19|20)\d\d$/,
        "Invalid date format (DD/MM/YYYY)"
      )
      .test(
        "is-greater",
        "Due date must be after start date",
        function (value) {
          const { startDate } = this.parent;
          if (!startDate || !value) return true;

          const [sDay, sMonth, sYear] = startDate.split('/');
          const [dDay, dMonth, dYear] = value.split('/');

          const start = new Date(`${sYear}-${sMonth}-${sDay}`);
          const due = new Date(`${dYear}-${dMonth}-${dDay}`);

          return due >= start;
        }
      ),
    progress: Yup.number()
      .min(0, "Progress cannot be less than 0")
      .max(100, "Progress cannot be more than 100"),
    tags: Yup.array()
      .min(1, "At least one tag is required"),
  });

  const formik = useFormik({
    initialValues: {
      id: "",
      title: "",
      tags: ["Normal", "Website"],
      startDate: "",
      dueDate: "",
      progress: 0,
      progressColor: "blue",
      status: "todo",
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        setSubmitting(true);

        if (task && task.id) {
          await updateMutation.mutateAsync({
            id: values.id,
            updates: values,
          });
          toast.success("Task updated successfully! 🎉");
        } else {
          await createMutation.mutateAsync({ ...values, id: Date.now() });
          toast.success("Task created successfully! 🎉");
        }

        onClose();
      } catch (error) {
        console.error("Error:", error);
        toast.error(error.message || "Something went wrong!");
      } finally {
        setSubmitting(false);
      }
    },
  });

  useEffect(() => {
    if (!show) {
      formik.resetForm();
    }
  }, [show]);

  useEffect(() => {
    if (show) {
      if (task) {
        if (task.id) {
          formik.setValues(task);
        } else {
          const today = new Date();
          const tomorrow = new Date(today);
          tomorrow.setDate(tomorrow.getDate() + 1);

          formik.setValues({
            id: Date.now(),
            title: "",
            tags: ["Normal", "Website"],
            startDate: today.toLocaleDateString('en-GB'),
            dueDate: tomorrow.toLocaleDateString('en-GB'),
            progress: 0,
            progressColor: "blue",
            status: task.status || "todo",
          });
        }
      } else {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        formik.setValues({
          id: Date.now(),
          title: "",
          tags: ["Normal", "Website"],
          startDate: today.toLocaleDateString('en-GB'),
          dueDate: tomorrow.toLocaleDateString('en-GB'),
          progress: 0,
          progressColor: "blue",
          status: "todo",
        });
      }
    }
  }, [show, task]);

  const handleTagChange = (index, value) => {
    const newTags = [...(formik.values.tags || ["Normal", "Website"])];
    newTags[index] = value;
    formik.setFieldValue('tags', newTags);
  };

  if (!show) return null;

  const getColumnName = () => {
    if (formik.values.status === 'todo') return 'To Do';
    if (formik.values.status === 'inprogress') return 'In Progress';
    if (formik.values.status === 'inreview') return 'In Review';
    if (formik.values.status === 'completed') return 'Completed';
    return 'To Do';
  };

  const isFromColumnIcon = task && !task.id && task.status;
  const isEditMode = task && task.id;

  return (
    <div className="fixed inset-0 bg-white/10 dark:bg-black/50 backdrop-blur-[2px] flex justify-center items-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-xl w-[500px] max-w-lg shadow-2xl transition-colors duration-300">
        <div className="flex justify-between items-center p-6">
          <h2 className="text-xl font-medium text-gray-800 dark:text-white">
            {isEditMode
              ? ` Edit Task in ${getColumnName()}`
              : isFromColumnIcon
                ? ` Create New Task in ${getColumnName()}`
                : " Create New Task"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <FaTimes size={20} />
          </button>
        </div>

        <form onSubmit={formik.handleSubmit}>
          <div className="px-6 pb-6">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Task Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="title"
                placeholder="e.g., Design Landing Page"
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                  formik.touched.title && formik.errors.title
                    ? 'border-red-500'
                    : 'border-gray-300 dark:border-gray-600'
                }`}
                autoFocus
              />
              {formik.touched.title && formik.errors.title && (
                <p className="text-red-500 text-xs mt-1">{formik.errors.title}</p>
              )}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Tags
              </label>
              <div className="flex gap-3">
                <select
                  value={formik.values.tags?.[0] || "Normal"}
                  onChange={(e) => handleTagChange(0, e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option>Normal</option>
                  <option>High</option>
                  <option>Premium</option>
                </select>

                <select
                  value={formik.values.tags?.[1] || "Website"}
                  onChange={(e) => handleTagChange(1, e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option>Website</option>
                  <option>Mobile App</option>
                  <option>Web Application</option>
                </select>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Dates
              </label>
              <div className="flex gap-3">
                <div className="flex-1">
                  <input
                    type="text"
                    name="startDate"
                    placeholder="Start Date"
                    value={formik.values.startDate}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                      formik.touched.startDate && formik.errors.startDate
                        ? 'border-red-500'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                  />
                  {formik.touched.startDate && formik.errors.startDate && (
                    <p className="text-red-500 text-xs mt-1">{formik.errors.startDate}</p>
                  )}
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    name="dueDate"
                    placeholder="Due Date"
                    value={formik.values.dueDate}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                      formik.touched.dueDate && formik.errors.dueDate
                        ? 'border-red-500'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                  />
                  {formik.touched.dueDate && formik.errors.dueDate && (
                    <p className="text-red-500 text-xs mt-1">{formik.errors.dueDate}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Progress
              </label>
              <div className="flex gap-3">
                <div className="flex-1">
                  <input
                    type="number"
                    name="progress"
                    placeholder="0%"
                    value={formik.values.progress}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    min="0"
                    max="100"
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                      formik.touched.progress && formik.errors.progress
                        ? 'border-red-500'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                  />
                  {formik.touched.progress && formik.errors.progress && (
                    <p className="text-red-500 text-xs mt-1">{formik.errors.progress}</p>
                  )}
                </div>
                <select
                  name="progressColor"
                  value={formik.values.progressColor}
                  onChange={formik.handleChange}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="blue">Blue</option>
                  <option value="orange">Orange</option>
                  <option value="purple">Purple</option>
                  <option value="green">Green</option>
                </select>
              </div>
            </div>

            {!isFromColumnIcon && !isEditMode && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Select Column
                </label>
                <select
                  name="status"
                  value={formik.values.status}
                  onChange={formik.handleChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="todo"> To Do</option>
                  <option value="inprogress"> In Progress</option>
                  <option value="inreview"> In Review</option>
                  <option value="completed"> Completed</option>
                </select>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 p-6 bg-gray-50 dark:bg-gray-900 rounded-b-xl">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              disabled={formik.isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!formik.isValid || formik.isSubmitting}
              className={`px-6 py-2 rounded-lg text-white transition-colors flex items-center gap-2 ${
                !formik.isValid || formik.isSubmitting
                  ? 'bg-blue-300 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {formik.isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Processing...
                </>
              ) : isEditMode ? (
                "Update Task"
              ) : (
                "Create Task"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;