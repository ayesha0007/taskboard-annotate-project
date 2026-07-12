"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import clsx from "clsx";

import type { Task } from "@/types/task";

const PRIORITY_STYLES: Record<Task["priority"], string> = {
  low: "bg-todo/10 text-todo border-todo/30",
  medium: "bg-progress/10 text-progress border-progress/30",
  high: "bg-danger/10 text-danger border-danger/30",
};

interface TaskCardProps {
  task: Task;
  onClick: () => void;
}

export function TaskCard({ task, onClick }: TaskCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={onClick}
      role="button"
      tabIndex={0}
      className="bg-surface border border-border rounded-card p-3 cursor-grab active:cursor-grabbing hover:border-accent/50 transition-colors"
    >
      <p className="text-sm font-medium text-white mb-2">{task.title}</p>
      <div className="flex items-center justify-between">
        <span
          className={clsx(
            "text-xs px-2 py-0.5 rounded-full border",
            PRIORITY_STYLES[task.priority]
          )}
        >
          {task.priority}
        </span>
        {task.tags.length > 0 && (
          <div className="flex gap-1 flex-wrap justify-end">
            {task.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="text-xs text-muted bg-panel px-2 py-0.5 rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
