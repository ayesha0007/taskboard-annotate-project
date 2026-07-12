"use client";

import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";
import clsx from "clsx";

import type { Task, TaskStatus } from "@/types/task";
import { TaskCard } from "./TaskCard";

const COLUMN_ACCENT: Record<TaskStatus, string> = {
  todo: "border-t-todo",
  in_progress: "border-t-progress",
  done: "border-t-done",
};

interface ColumnProps {
  status: TaskStatus;
  title: string;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
}

export function Column({ status, title, tasks, onTaskClick }: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <div
      ref={setNodeRef}
      className={clsx(
        "flex-1 min-w-[260px] bg-panel border border-border border-t-2 rounded-card p-3 flex flex-col gap-2",
        COLUMN_ACCENT[status],
        isOver && "ring-2 ring-accent/40"
      )}
    >
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-sm font-semibold text-white">{title}</h3>
        <span className="text-xs text-muted bg-surface px-2 py-0.5 rounded-full">
          {tasks.length}
        </span>
      </div>

      <SortableContext items={tasks.map((task) => task.id)} strategy={verticalListSortingStrategy}>
        <div className="flex flex-col gap-2 min-h-[80px]">
          {tasks.length === 0 && (
            <p className="text-xs text-muted text-center py-6">No tasks here yet.</p>
          )}
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onClick={() => onTaskClick(task)} />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}
