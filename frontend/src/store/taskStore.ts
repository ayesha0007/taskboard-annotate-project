import { create } from "zustand";

import { api } from "@/lib/api";
import type { Task, TaskDraft, TaskStatus } from "@/types/task";

interface TaskState {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  fetchTasksForDate: (date: string) => Promise<void>;
  createTask: (draft: TaskDraft) => Promise<void>;
  updateTask: (id: number, patch: Partial<TaskDraft>) => Promise<void>;
  moveTask: (id: number, status: TaskStatus, position: number) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  isLoading: false,
  error: null,

  fetchTasksForDate: async (date) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await api.get<{ results?: Task[] } | Task[]>("/tasks/", {
        params: { date },
      });
      const tasks = Array.isArray(data) ? data : data.results ?? [];
      set({ tasks, isLoading: false });
    } catch {
      set({ error: "Could not load tasks for this date.", isLoading: false });
    }
  },

  createTask: async (draft) => {
    const { data } = await api.post<Task>("/tasks/", draft);
    set({ tasks: [...get().tasks, data] });
  },

  updateTask: async (id, patch) => {
    const { data } = await api.patch<Task>(`/tasks/${id}/`, patch);
    set({ tasks: get().tasks.map((task) => (task.id === id ? data : task)) });
  },

  moveTask: async (id, status, position) => {
    // optimistic update so drag-and-drop feels instant
    const previous = get().tasks;
    set({
      tasks: previous.map((task) => (task.id === id ? { ...task, status, position } : task)),
    });
    try {
      await api.patch(`/tasks/${id}/`, { status, position });
    } catch {
      set({ tasks: previous, error: "Could not move the task. Please try again." });
    }
  },

  deleteTask: async (id) => {
    await api.delete(`/tasks/${id}/`);
    set({ tasks: get().tasks.filter((task) => task.id !== id) });
  },
}));
