"use client";

import { useAnnotationStore } from "@/store/annotationStore";

export function PolygonList() {
  const { images, selectedImageId, removePolygon } = useAnnotationStore();
  const selectedImage = images.find((image) => image.id === selectedImageId) ?? null;

  if (!selectedImage) return null;

  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-sm font-semibold text-white">
        Shapes on this image ({selectedImage.polygons.length})
      </h3>

      {selectedImage.polygons.length === 0 && (
        <p className="text-xs text-muted">No shapes drawn yet.</p>
      )}

      <ul className="flex flex-col gap-1">
        {selectedImage.polygons.map((polygon, index) => (
          <li
            key={polygon.id}
            className="flex items-center justify-between bg-surface border border-border rounded-card px-3 py-2"
          >
            <span className="flex items-center gap-2 text-sm text-white">
              <span
                className="w-3 h-3 rounded-full inline-block"
                style={{ backgroundColor: polygon.color }}
              />
              Shape {index + 1} · {polygon.points.length} points
            </span>
            <button
              onClick={() => removePolygon(polygon.id, selectedImage.id)}
              className="text-xs text-danger hover:underline"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
