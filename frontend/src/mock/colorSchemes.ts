import { ColorScheme } from '@/types';

export const baseColors = [
  { id: 'red', name: '浪漫红', color: '#FF0033' },
  { id: 'pink', name: '甜蜜粉', color: '#FF69B4' },
  { id: 'white', name: '纯净白', color: '#FFFAFA' },
  { id: 'yellow', name: '阳光黄', color: '#FFD700' },
  { id: 'purple', name: '优雅紫', color: '#8B008B' },
  { id: 'blue', name: '宁静蓝', color: '#4169E1' },
  { id: 'orange', name: '活力橙', color: '#FF8C00' },
  { id: 'green', name: '清新绿', color: '#228B22' },
];

function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return { h: 0, s: 0, l: 0 };
  
  let r = parseInt(result[1], 16) / 255;
  let g = parseInt(result[2], 16) / 255;
  let b = parseInt(result[3], 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return { h: h * 360, s: s * 100, l: l * 100 };
}

function hslToHex(h: number, s: number, l: number): string {
  s /= 100;
  l /= 100;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

export function generateColorSchemes(baseColor: string): ColorScheme[] {
  const hsl = hexToHsl(baseColor);

  const complementary: ColorScheme = {
    id: 'complementary',
    name: '互补色',
    type: 'complementary',
    colors: [
      baseColor,
      hslToHex((hsl.h + 180) % 360, hsl.s, hsl.l),
      hslToHex(hsl.h, hsl.s * 0.7, Math.min(hsl.l + 20, 95)),
    ],
    flowerCombination: ['rose-red', 'eucalyptus', 'gypsophila']
  };

  const analogous: ColorScheme = {
    id: 'analogous',
    name: '类似色',
    type: 'analogous',
    colors: [
      hslToHex((hsl.h - 30 + 360) % 360, hsl.s, hsl.l),
      baseColor,
      hslToHex((hsl.h + 30) % 360, hsl.s, hsl.l),
    ],
    flowerCombination: ['rose-pink', 'lily-pink', 'carnation-pink']
  };

  const triadic: ColorScheme = {
    id: 'triadic',
    name: '对比色',
    type: 'triadic',
    colors: [
      baseColor,
      hslToHex((hsl.h + 120) % 360, hsl.s, hsl.l),
      hslToHex((hsl.h + 240) % 360, hsl.s, hsl.l),
    ],
    flowerCombination: ['tulip-purple', 'sunflower', 'tulip-yellow']
  };

  const monochromatic: ColorScheme = {
    id: 'monochromatic',
    name: '同色系',
    type: 'monochromatic',
    colors: [
      hslToHex(hsl.h, hsl.s * 0.8, Math.max(hsl.l - 25, 20)),
      hslToHex(hsl.h, hsl.s, hsl.l),
      hslToHex(hsl.h, hsl.s * 0.6, Math.min(hsl.l + 25, 90)),
    ],
    flowerCombination: ['rose-red', 'carnation-red', 'hypericum']
  };

  return [complementary, analogous, triadic, monochromatic];
}

export const defaultColorSchemes = generateColorSchemes('#FF69B4');
