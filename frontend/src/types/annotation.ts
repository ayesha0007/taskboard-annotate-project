export type Point = [number, number]; // normalized 0-1 coordinates

export interface Polygon {
  id: number;
  image: number;
  label: string;
  points: Point[];
  color: string;
  created_at: string;
}

export interface AnnotationImage {
  id: number;
  image: string; // URL
  original_filename: string;
  uploaded_at: string;
  polygons: Polygon[];
}
