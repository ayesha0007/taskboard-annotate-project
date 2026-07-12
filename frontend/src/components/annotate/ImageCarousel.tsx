"use client";

import { ChangeEvent, useRef } from "react";
import clsx from "clsx";

import { Button } from "@/components/ui/Button";
import { useAnnotationStore } from "@/store/annotationStore";

export function ImageCarousel() {
  const { images, selectedImageId, selectImage, uploadImage } = useAnnotationStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    await uploadImage(file);
    event.target.value = "";
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white">Images</h3>
        <Button variant="ghost" onClick={() => fileInputRef.current?.click()}>
          + Upload
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2">
        {images.length === 0 && (
          <p className="text-xs text-muted py-6">No images uploaded yet. Upload one to start annotating.</p>
        )}
        {images.map((image) => (
          <button
            key={image.id}
            onClick={() => selectImage(image.id)}
            className={clsx(
              "shrink-0 w-24 h-24 rounded-card overflow-hidden border-2 transition-colors",
              image.id === selectedImageId ? "border-accent" : "border-border hover:border-muted"
            )}
          >
            {/* Thumbnails are decorative navigation, not primary content
                images - a plain <img> avoids next/image config for every
                arbitrary backend-hosted upload URL. */}
            <img
              src={image.image}
              alt={image.original_filename || "Uploaded image"}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
