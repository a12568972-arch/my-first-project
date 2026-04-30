// lib/tasksApi.js
let mockTasks = []; // Shared array

export async function fetchTasks() {
  // ✅ Hamesha fresh array reference return karo (React Query ko pata chale change hua)
  return [...mockTasks];
}

export async function createTask(newTask) {
  mockTasks.push(newTask);
  return newTask; // ✅ Created task return karo
}

export async function updateTask(taskId, updates) {
  const index = mockTasks.findIndex(t => t.id === taskId);
  if (index !== -1) {
    mockTasks[index] = { ...mockTasks[index], ...updates };
    return mockTasks[index];
  }
  throw new Error('Task not found');
}

export async function deleteTask(taskId) {
  mockTasks = mockTasks.filter(t => t.id !== taskId);
  return { success: true };
}