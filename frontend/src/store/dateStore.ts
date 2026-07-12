import { create } from "zustand";

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

interface DateState {
  selectedDate: string; // "YYYY-MM-DD"
  setSelectedDate: (date: string) => void;
}

/**
 * Kept separate from taskStore on purpose: the date picker should never
 * need to know anything about tasks, and the board should never own
 * date-selection logic. Any component can subscribe to `selectedDate`
 * without pulling in the task-fetching machinery.
 */
export const useDateStore = create<DateState>((set) => ({
  selectedDate: todayISO(),
  setSelectedDate: (date) => set({ selectedDate: date }),
}));
