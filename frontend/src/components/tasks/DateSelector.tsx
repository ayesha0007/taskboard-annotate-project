"use client";

import { format, parseISO } from "date-fns";

import { useDateStore } from "@/store/dateStore";

/**
 * Purely a date-selection widget. It has zero knowledge of tasks -
 * anything downstream (the Board) subscribes to `useDateStore`
 * independently, keeping date logic and task UI decoupled as required
 * by the brief.
 */
export function DateSelector() {
  const { selectedDate, setSelectedDate } = useDateStore();

  return (
    <div className="flex items-center gap-3">
      <label htmlFor="board-date" className="text-sm text-muted">
        Showing tasks for
      </label>
      <input
        id="board-date"
        type="date"
        value={selectedDate}
        onChange={(event) => setSelectedDate(event.target.value)}
        className="bg-surface border border-border rounded-card px-3 py-1.5 text-sm text-white focus:border-accent outline-none"
      />
      <span className="text-sm text-muted hidden sm:inline">
        {format(parseISO(selectedDate), "EEEE, MMM d")}
      </span>
    </div>
  );
}
