"use client";

import { MouseEvent, useEffect, useRef, useState } from "react";

import { useAnnotationStore } from "@/store/annotationStore";
import type { Point } from "@/types/annotation";

const DRAW_COLOR = "#5B8DEF";
const CLOSE_DISTANCE_PX = 12;

export function AnnotationCanvas() {
  const { images, selectedImageId, addPolygon } = useAnnotationStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const [draftPoints, setDraftPoints] = useState<Point[]>([]);
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });

  const selectedImage = images.find((image) => image.id === selectedImageId) ?? null;

  useEffect(() => {
    setDraftPoints([]);
  }, [selectedImageId]);

  useEffect(() => {
    function measure() {
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        setContainerSize({ width, height });
      }
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [selectedImageId]);

  function toNormalizedPoint(event: MouseEvent<HTMLDivElement>): Point {
    const rect = containerRef.current!.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    return [clamp01(x), clamp01(y)];
  }

  function handleCanvasClick(event: MouseEvent<HTMLDivElement>) {
    if (!selectedImage) return;
    const point = toNormalizedPoint(event);

    // clicking near the first point closes the polygon
    if (draftPoints.length >= 3) {
      const first = draftPoints[0]!;
      const pixelDistance = Math.hypot(
        (point[0] - first[0]) * containerSize.width,
        (point[1] - first[1]) * containerSize.height
      );
      if (pixelDistance <= CLOSE_DISTANCE_PX) {
        void addPolygon(selectedImage.id, draftPoints, DRAW_COLOR);
        setDraftPoints([]);
        return;
      }
    }

    setDraftPoints([...draftPoints, point]);
  }

  function handleCancelDraft() {
    setDraftPoints([]);
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setDraftPoints([]);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!selectedImage) {
    return (
      <div className="flex items-center justify-center h-80 border border-dashed border-border rounded-card text-muted text-sm">
        Select or upload an image to start annotating.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div
        ref={containerRef}
        onClick={handleCanvasClick}
        className="relative w-full aspect-video bg-black rounded-card overflow-hidden cursor-crosshair select-none"
      >
        <img
          src={selectedImage.image}
          alt={selectedImage.original_filename || "Annotated image"}
          className="w-full h-full object-contain pointer-events-none"
          draggable={false}
        />

        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          {selectedImage.polygons.map((polygon) => (
            <polygon
              key={polygon.id}
              points={pointsToSvg(polygon.points)}
              fill={`${polygon.color}33`}
              stroke={polygon.color}
              strokeWidth={0.4}
              vectorEffect="non-scaling-stroke"
            />
          ))}

          {draftPoints.length > 0 && (
            <>
              <polyline
                points={pointsToSvg(draftPoints)}
                fill="none"
                stroke={DRAW_COLOR}
                strokeWidth={0.4}
                vectorEffect="non-scaling-stroke"
              />
              {draftPoints.map((point, index) => (
                <circle
                  key={index}
                  cx={point[0] * 100}
                  cy={point[1] * 100}
                  r={0.8}
                  fill={DRAW_COLOR}
                />
              ))}
            </>
          )}
        </svg>
      </div>

      <div className="flex items-center justify-between text-xs text-muted">
        <span>
          Click to place points. Click near your first point to close the shape ({draftPoints.length}{" "}
          point{draftPoints.length === 1 ? "" : "s"} placed).
        </span>
        {draftPoints.length > 0 && (
          <button onClick={handleCancelDraft} className="text-danger hover:underline">
            Cancel drawing
          </button>
        )}
      </div>
    </div>
  );
}

function pointsToSvg(points: Point[]): string {
  return points.map(([x, y]) => `${x * 100},${y * 100}`).join(" ");
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}
