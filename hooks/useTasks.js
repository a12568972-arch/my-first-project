import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchTasks, createTask, updateTask, deleteTask } from '@/lib/tasksApi';

export const taskKeys = {
  all: ['tasks'], // ✅ 'as const' hata diya
};

// Fetch karne ke liye
export function useTasks() {
  return useQuery({
    queryKey: taskKeys.all,
    queryFn: fetchTasks,
  });
}

// Create Task
export function useCreateTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: taskKeys.all });
    },
  });
}

// Update Task
export function useUpdateTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, updates }) => updateTask(id, updates),
    
    onMutate: async ({ id, updates }) => {
      await queryClient.cancelQueries({ queryKey: taskKeys.all });
      const previousTasks = queryClient.getQueryData(taskKeys.all);
      
      queryClient.setQueryData(taskKeys.all, (old) => {
        return old.map(task => 
          task.id === id ? { ...task, ...updates } : task
        );
      });
      
      return { previousTasks };
    },
    
    onError: (err, variables, context) => {
      queryClient.setQueryData(taskKeys.all, context.previousTasks);
    },
    
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: taskKeys.all });
    },
  });
}

// Delete Task
export function useDeleteTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteTask,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: taskKeys.all });
      const previousTasks = queryClient.getQueryData(taskKeys.all);
      
      queryClient.setQueryData(taskKeys.all, (old) => 
        old.filter(task => task.id !== id)
      );
      
      return { previousTasks };
    },
    onError: (err, id, context) => {
      queryClient.setQueryData(taskKeys.all, context.previousTasks);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: taskKeys.all });
    },
  });
}