"use client";

import { FormEvent, useEffect, useState } from "react";

import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useDateStore } from "@/store/dateStore";
import { useTaskStore } from "@/store/taskStore";
import type { Task, TaskPriority, TaskStatus } from "@/types/task";

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** null = creating a new task, otherwise editing this task */
  task: Task | null;
}

const emptyForm = {
  title: "",
  description: "",
  status: "todo" as TaskStatus,
  priority: "medium" as TaskPriority,
  tags: "",
};

export function TaskModal({ isOpen, onClose, task }: TaskModalProps) {
  const { selectedDate } = useDateStore();
  const { createTask, updateTask, deleteTask } = useTaskStore();
  const [form, setForm] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title,
        description: task.description,
        status: task.status,
        priority: task.priority,
        tags: task.tags.join(", "),
      });
    } else {
      setForm(emptyForm);
    }
    setError(null);
  }, [task, isOpen]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const title = form.title.trim();
    if (!title) {
      setError("Title is required.");
      return;
    }

    setIsSubmitting(true);
    setError(null);
    const tags = form.tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    try {
      if (task) {
        await updateTask(task.id, {
          title,
          description: form.description,
          status: form.status,
          priority: form.priority,
          tags,
          due_date: task.due_date,
        });
      } else {
        await createTask({
          title,
          description: form.description,
          status: form.status,
          priority: form.priority,
          tags,
          due_date: selectedDate,
        });
      }
      onClose();
    } catch {
      setError("Something went wrong while saving the task. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!task) return;
    setIsSubmitting(true);
    try {
      await deleteTask(task.id);
      onClose();
    } catch {
      setError("Could not delete the task. Please try again.");
      setIsSubmitting(false);
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={task ? "Edit task" : "New task"}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div>
          <label className="text-xs text-muted block mb-1">Title</label>
          <Input
            value={form.title}
            onChange={(event) => setForm({ ...form, title: event.target.value })}
            placeholder="e.g. Design the login page"
            autoFocus
          />
        </div>

        <div>
          <label className="text-xs text-muted block mb-1">Description</label>
          <Textarea
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
            rows={3}
            placeholder="Optional details..."
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-muted block mb-1">Status</label>
            <select
              value={form.status}
              onChange={(event) => setForm({ ...form, status: event.target.value as TaskStatus })}
              className="w-full bg-surface border border-border rounded-card px-3 py-2 text-sm text-white outline-none focus:border-accent"
            >
              <option value="todo">To Do</option>
              <option value="in_progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-muted block mb-1">Priority</label>
            <select
              value={form.priority}
              onChange={(event) =>
                setForm({ ...form, priority: event.target.value as TaskPriority })
              }
              className="w-full bg-surface border border-border rounded-card px-3 py-2 text-sm text-white outline-none focus:border-accent"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-xs text-muted block mb-1">Tags (comma separated)</label>
          <Input
            value={form.tags}
            onChange={(event) => setForm({ ...form, tags: event.target.value })}
            placeholder="frontend, urgent"
          />
        </div>

        {error && <p className="text-xs text-danger">{error}</p>}

        <div className="flex items-center justify-between mt-2">
          {task ? (
            <Button
              type="button"
              variant="danger"
              onClick={handleDelete}
              disabled={isSubmitting}
            >
              Delete
            </Button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <Button type="button" variant="ghost" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {task ? "Save changes" : "Add task"}
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
}
