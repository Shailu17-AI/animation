export interface ColorSwatch {
  name: string;
  hex: string;
  pantone?: string;
  textColor: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
  widthClass?: string; // Tailwind class for grid span
}

export interface BrandConcept {
  heading: string;
  body: string;
  keywords: string[];
}