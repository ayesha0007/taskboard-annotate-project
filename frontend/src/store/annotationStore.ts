import { create } from "zustand";

import { api } from "@/lib/api";
import type { AnnotationImage, Point, Polygon } from "@/types/annotation";

interface AnnotationState {
  images: AnnotationImage[];
  selectedImageId: number | null;
  isLoading: boolean;
  error: string | null;
  fetchImages: () => Promise<void>;
  uploadImage: (file: File) => Promise<void>;
  selectImage: (id: number) => void;
  addPolygon: (imageId: number, points: Point[], color: string) => Promise<void>;
  removePolygon: (polygonId: number, imageId: number) => Promise<void>;
}

export const useAnnotationStore = create<AnnotationState>((set, get) => ({
  images: [],
  selectedImageId: null,
  isLoading: false,
  error: null,

  fetchImages: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await api.get<{ results?: AnnotationImage[] } | AnnotationImage[]>(
        "/annotations/images/"
      );
      const images = Array.isArray(data) ? data : data.results ?? [];
      set({
        images,
        isLoading: false,
        selectedImageId: get().selectedImageId ?? images[0]?.id ?? null,
      });
    } catch {
      set({ error: "Could not load images.", isLoading: false });
    }
  },

  uploadImage: async (file) => {
    const formData = new FormData();
    formData.append("image", file);
    const { data } = await api.post<AnnotationImage>("/annotations/images/", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    set({ images: [data, ...get().images], selectedImageId: data.id });
  },

  selectImage: (id) => set({ selectedImageId: id }),

  addPolygon: async (imageId, points, color) => {
    const { data } = await api.post<Polygon>("/annotations/polygons/", {
      image: imageId,
      points,
      color,
      label: "",
    });
    set({
      images: get().images.map((image) =>
        image.id === imageId ? { ...image, polygons: [...image.polygons, data] } : image
      ),
    });
  },

  removePolygon: async (polygonId, imageId) => {
    await api.delete(`/annotations/polygons/${polygonId}/`);
    set({
      images: get().images.map((image) =>
        image.id === imageId
          ? { ...image, polygons: image.polygons.filter((polygon) => polygon.id !== polygonId) }
          : image
      ),
    });
  },
}));
