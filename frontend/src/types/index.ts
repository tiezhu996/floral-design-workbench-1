export interface FlowerMaterial {
  id: string;
  name: string;
  nameEn: string;
  category: FlowerCategory;
  color: string;
  colorName: string;
  price: number;
  svgContent: string;
  description: string;
}

export type FlowerCategory = 'flower' | 'leaf' | 'filler' | 'berry';

export interface ColorScheme {
  id: string;
  name: string;
  type: 'complementary' | 'analogous' | 'triadic' | 'monochromatic';
  colors: string[];
  flowerCombination: string[];
}

export interface DesignTemplate {
  id: string;
  name: string;
  category: 'bouquet' | 'basket' | 'box' | 'table';
  thumbnail: string;
  description: string;
  defaultBackground: string;
  canvasElements: CanvasElementData[];
}

export interface CanvasElementData {
  id: string;
  type: 'flower' | 'shape';
  materialId?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
  opacity: number;
  zIndex: number;
  color?: string;
}

export interface DesignVersion {
  id: string;
  name: string;
  thumbnail: string;
  createdAt: string;
  updatedAt: string;
  canvasElements: CanvasElementData[];
  backgroundColor: string;
  totalCost: number;
}

export interface CanvasHistoryState {
  elements: CanvasElementData[];
  backgroundColor: string;
}

export interface FlowerCount {
  materialId: string;
  name: string;
  count: number;
  unitPrice: number;
  totalPrice: number;
}
