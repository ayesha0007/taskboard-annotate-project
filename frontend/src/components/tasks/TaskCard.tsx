"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { format, parseISO } from "date-fns";
import { Flag } from "lucide-react";
import clsx from "clsx";

import type { Task } from "@/types/task";

const PRIORITY_STYLES: Record<Task["priority"], string> = {
  low: "bg-todo/10 text-todo",
  medium: "bg-progress/10 text-progress",
  high: "bg-danger/10 text-danger",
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
    opacity: isDragging ? 0.4 : 1,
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
      className={clsx(
        "bg-panel border border-border rounded-card p-3 cursor-grab active:cursor-grabbing",
        "shadow-card hover:border-accent/50 hover:-translate-y-0.5 transition-all duration-150"
      )}
    >
      <p className="text-sm font-medium text-ink mb-2 leading-snug">{task.title}</p>
      <div className="flex items-center justify-between gap-2">
        <span
          className={clsx(
            "flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full font-medium capitalize",
            PRIORITY_STYLES[task.priority]
          )}
        >
          <Flag size={10} />
          {task.priority}
        </span>
        <span className="text-[11px] text-muted">{format(parseISO(task.due_date), "MMM d")}</span>
      </div>
      {task.tags.length > 0 && (
        <div className="flex gap-1 flex-wrap mt-2">
          {task.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[11px] text-muted bg-surface px-2 py-0.5 rounded-full">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
