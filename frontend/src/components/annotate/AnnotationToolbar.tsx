"use client";

import { Hexagon, Pencil, Plus, Square } from "lucide-react";
import { FormEvent, useState } from "react";
import clsx from "clsx";

import { useAnnotationStore } from "@/store/annotationStore";
import type { DrawMode } from "@/types/annotation";

const MODES: { value: DrawMode; label: string; icon: typeof Square }[] = [
  { value: "box", label: "Box (drag)", icon: Square },
  { value: "polygon", label: "Polygon (click points)", icon: Hexagon },
  { value: "pen", label: "Pen (freehand trace)", icon: Pencil },
];

const CLASS_COLOR_POOL = ["#5B8DEF", "#39C48F", "#F5A623", "#EF5B5B", "#B15BEF", "#22B8CF"];

export function AnnotationToolbar() {
  const { shapeMode, setShapeMode, classes, selectedClassId, setSelectedClass, createClass } =
    useAnnotationStore();
  const [isAddingClass, setIsAddingClass] = useState(false);
  const [newClassName, setNewClassName] = useState("");

  async function handleAddClass(event: FormEvent) {
    event.preventDefault();
    const name = newClassName.trim();
    if (!name) return;
    const color = CLASS_COLOR_POOL[classes.length % CLASS_COLOR_POOL.length]!;
    await createClass(name, color);
    setNewClassName("");
    setIsAddingClass(false);
  }

  return (
    <div className="flex flex-wrap items-center gap-4 bg-panel border border-border rounded-card px-4 py-3 animate-fade-in">
      <div className="flex items-center gap-1">
        <span className="text-xs text-muted mr-1">Draw mode</span>
        {MODES.map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            onClick={() => setShapeMode(value)}
            title={label}
            className={clsx(
              "flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full transition-all",
              shapeMode === value
                ? "bg-accent text-white font-medium shadow-glow"
                : "text-muted hover:text-ink hover:bg-surface"
            )}
          >
            <Icon size={13} />
            {value === "box" ? "Box" : value === "polygon" ? "Polygon" : "Pen"}
          </button>
        ))}
      </div>

      <div className="w-px h-5 bg-border hidden sm:block" />

      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs text-muted">Class</span>
        {classes.length === 0 && !isAddingClass && (
          <span className="text-xs text-muted italic">No classes yet</span>
        )}
        {classes.map((cls) => (
          <button
            key={cls.id}
            onClick={() => setSelectedClass(cls.id)}
            className={clsx(
              "flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border transition-colors",
              selectedClassId === cls.id
                ? "border-transparent text-white"
                : "border-border text-muted hover:text-ink"
            )}
            style={selectedClassId === cls.id ? { backgroundColor: cls.color } : undefined}
          >
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cls.color }} />
            {cls.name}
          </button>
        ))}

        {isAddingClass ? (
          <form onSubmit={handleAddClass} className="flex items-center gap-1">
            <input
              autoFocus
              value={newClassName}
              onChange={(event) => setNewClassName(event.target.value)}
              onBlur={() => !newClassName && setIsAddingClass(false)}
              placeholder="Class name"
              className="text-xs bg-surface border border-border rounded-full px-2.5 py-1 outline-none focus:border-accent w-28"
            />
          </form>
        ) : (
          <button
            onClick={() => setIsAddingClass(true)}
            className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border border-dashed border-border text-muted hover:text-accent hover:border-accent transition-colors"
          >
            <Plus size={12} />
            New class
          </button>
        )}
      </div>
    </div>
  );
}
