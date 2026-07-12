"use client";

import { useEffect } from "react";

import { AnnotationCanvas } from "@/components/annotate/AnnotationCanvas";
import { ImageCarousel } from "@/components/annotate/ImageCarousel";
import { PolygonList } from "@/components/annotate/PolygonList";
import { AuthGuard } from "@/components/ui/AuthGuard";
import { Navbar } from "@/components/ui/Navbar";
import { useAnnotationStore } from "@/store/annotationStore";

export default function AnnotatePage() {
  const fetchImages = useAnnotationStore((state) => state.fetchImages);

  useEffect(() => {
    fetchImages();
  }, [fetchImages]);

  return (
    <AuthGuard>
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-8 flex flex-col gap-6">
        <h1 className="font-display font-bold text-xl text-white">Image Annotation</h1>
        <ImageCarousel />
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6">
          <AnnotationCanvas />
          <PolygonList />
        </div>
      </main>
    </AuthGuard>
  );
}
