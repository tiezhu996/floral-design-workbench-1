import { DesignTemplate } from '@/types';

export const designTemplates: DesignTemplate[] = [
  {
    id: 'round-bouquet',
    name: '圆形花束',
    category: 'bouquet',
    thumbnail: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="90" r="70" fill="#FFB6C1"/>
      <circle cx="85" cy="75" r="35" fill="#FF69B4"/>
      <circle cx="115" cy="80" r="30" fill="#FF69B4"/>
      <circle cx="95" cy="95" r="25" fill="#FF1493"/>
      <path d="M90 160 Q100 190 110 160" stroke="#228B22" stroke-width="6" fill="none"/>
      <ellipse cx="70" cy="120" rx="15" ry="30" fill="#32CD32" transform="rotate(-20 70 120)"/>
      <ellipse cx="130" cy="120" rx="15" ry="30" fill="#32CD32" transform="rotate(20 130 120)"/>
    </svg>`,
    description: '经典的圆形花束设计，适合各种场合',
    defaultBackground: '#FFF5F5',
    canvasElements: [
      { id: 't1-1', type: 'flower', materialId: 'rose-pink', x: 200, y: 150, width: 100, height: 100, rotation: 0, scaleX: 1.2, scaleY: 1.2, opacity: 1, zIndex: 1 },
      { id: 't1-2', type: 'flower', materialId: 'rose-pink', x: 320, y: 180, width: 100, height: 100, rotation: 15, scaleX: 1.1, scaleY: 1.1, opacity: 1, zIndex: 2 },
      { id: 't1-3', type: 'flower', materialId: 'rose-white', x: 260, y: 200, width: 100, height: 100, rotation: -10, scaleX: 1, scaleY: 1, opacity: 1, zIndex: 3 },
      { id: 't1-4', type: 'flower', materialId: 'eucalyptus', x: 180, y: 250, width: 80, height: 80, rotation: -20, scaleX: 0.9, scaleY: 0.9, opacity: 0.9, zIndex: 0 },
      { id: 't1-5', type: 'flower', materialId: 'eucalyptus', x: 350, y: 230, width: 80, height: 80, rotation: 20, scaleX: 0.9, scaleY: 0.9, opacity: 0.9, zIndex: 0 },
    ]
  },
  {
    id: 'bridal-bouquet',
    name: '手捧花',
    category: 'bouquet',
    thumbnail: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="100" cy="80" rx="60" ry="55" fill="#FFFFFF"/>
      <ellipse cx="80" cy="70" rx="25" ry="22" fill="#FFF0F5"/>
      <ellipse cx="120" cy="75" rx="25" ry="22" fill="#FFF0F5"/>
      <ellipse cx="100" cy="90" rx="30" ry="25" fill="#FFFAFA"/>
      <path d="M100 130 Q100 190 100 195" stroke="#DEB887" stroke-width="8"/>
      <circle cx="100" cy="135" r="12" fill="#FFD700"/>
      <ellipse cx="65" cy="100" rx="8" ry="18" fill="#228B22" transform="rotate(-25 65 100)"/>
      <ellipse cx="135" cy="100" rx="8" ry="18" fill="#228B22" transform="rotate(25 135 100)"/>
    </svg>`,
    description: '优雅的新娘手捧花设计',
    defaultBackground: '#FAF0E6',
    canvasElements: [
      { id: 't2-1', type: 'flower', materialId: 'lily-white', x: 250, y: 100, width: 120, height: 120, rotation: 0, scaleX: 1.3, scaleY: 1.3, opacity: 1, zIndex: 2 },
      { id: 't2-2', type: 'flower', materialId: 'rose-white', x: 180, y: 160, width: 90, height: 90, rotation: -15, scaleX: 1.1, scaleY: 1.1, opacity: 1, zIndex: 1 },
      { id: 't2-3', type: 'flower', materialId: 'rose-white', x: 340, y: 160, width: 90, height: 90, rotation: 15, scaleX: 1.1, scaleY: 1.1, opacity: 1, zIndex: 1 },
      { id: 't2-4', type: 'flower', materialId: 'gypsophila', x: 220, y: 200, width: 70, height: 70, rotation: 0, scaleX: 1, scaleY: 1, opacity: 0.95, zIndex: 0 },
      { id: 't2-5', type: 'flower', materialId: 'gypsophila', x: 310, y: 200, width: 70, height: 70, rotation: 0, scaleX: 1, scaleY: 1, opacity: 0.95, zIndex: 0 },
    ]
  },
  {
    id: 'flower-basket',
    name: '花篮',
    category: 'basket',
    thumbnail: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 140 Q100 180 160 140 L155 195 L45 195 Z" fill="#DEB887"/>
      <path d="M60 140 Q100 165 140 140" stroke="#A0522D" stroke-width="2" fill="none"/>
      <path d="M50 140 L55 195" stroke="#A0522D" stroke-width="1"/>
      <path d="M150 140 L145 195" stroke="#A0522D" stroke-width="1"/>
      <path d="M70 140 L72 195" stroke="#A0522D" stroke-width="1"/>
      <path d="M130 140 L128 195" stroke="#A0522D" stroke-width="1"/>
      <path d="M100 140 Q100 80 100 50" stroke="#A0522D" stroke-width="6" fill="none"/>
      <circle cx="75" cy="120" r="25" fill="#FF69B4"/>
      <circle cx="125" cy="115" r="28" fill="#FF0033"/>
      <circle cx="100" cy="100" r="22" fill="#FFD700"/>
    </svg>`,
    description: '温馨的花篮设计，适合作为礼物',
    defaultBackground: '#FFF8DC',
    canvasElements: [
      { id: 't3-1', type: 'flower', materialId: 'rose-red', x: 200, y: 180, width: 100, height: 100, rotation: -10, scaleX: 1.2, scaleY: 1.2, opacity: 1, zIndex: 1 },
      { id: 't3-2', type: 'flower', materialId: 'sunflower', x: 320, y: 150, width: 110, height: 110, rotation: 5, scaleX: 1.1, scaleY: 1.1, opacity: 1, zIndex: 2 },
      { id: 't3-3', type: 'flower', materialId: 'carnation-pink', x: 260, y: 220, width: 85, height: 85, rotation: 0, scaleX: 1, scaleY: 1, opacity: 1, zIndex: 0 },
      { id: 't3-4', type: 'flower', materialId: 'eucalyptus', x: 170, y: 250, width: 75, height: 75, rotation: -15, scaleX: 0.9, scaleY: 0.9, opacity: 0.9, zIndex: -1 },
      { id: 't3-5', type: 'flower', materialId: 'fern-leaf', x: 360, y: 230, width: 70, height: 70, rotation: 20, scaleX: 0.85, scaleY: 0.85, opacity: 0.9, zIndex: -1 },
    ]
  },
  {
    id: 'flower-box',
    name: '花盒',
    category: 'box',
    thumbnail: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="120" width="120" height="70" fill="#8B4513"/>
      <rect x="35" y="115" width="130" height="10" fill="#A0522D"/>
      <rect x="85" y="125" width="30" height="60" fill="#654321"/>
      <circle cx="70" cy="90" r="20" fill="#DC143C"/>
      <circle cx="100" cy="80" r="22" fill="#FF69B4"/>
      <circle cx="130" cy="90" r="20" fill="#DC143C"/>
      <circle cx="85" cy="105" r="18" fill="#FF1493"/>
      <circle cx="115" cy="105" r="18" fill="#FF1493"/>
    </svg>`,
    description: '精致的花盒设计，高级感十足',
    defaultBackground: '#FFF5EE',
    canvasElements: [
      { id: 't4-1', type: 'flower', materialId: 'rose-red', x: 190, y: 180, width: 80, height: 80, rotation: 0, scaleX: 1.1, scaleY: 1.1, opacity: 1, zIndex: 1 },
      { id: 't4-2', type: 'flower', materialId: 'rose-red', x: 280, y: 160, width: 80, height: 80, rotation: 5, scaleX: 1.1, scaleY: 1.1, opacity: 1, zIndex: 1 },
      { id: 't4-3', type: 'flower', materialId: 'rose-pink', x: 370, y: 180, width: 80, height: 80, rotation: -5, scaleX: 1.1, scaleY: 1.1, opacity: 1, zIndex: 1 },
      { id: 't4-4', type: 'flower', materialId: 'hypericum', x: 235, y: 220, width: 65, height: 65, rotation: 0, scaleX: 0.9, scaleY: 0.9, opacity: 1, zIndex: 0 },
      { id: 't4-5', type: 'flower', materialId: 'hypericum', x: 325, y: 225, width: 65, height: 65, rotation: 0, scaleX: 0.9, scaleY: 0.9, opacity: 1, zIndex: 0 },
    ]
  },
  {
    id: 'table-centerpiece',
    name: '桌花',
    category: 'table',
    thumbnail: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="100" cy="170" rx="60" ry="12" fill="#4169E1"/>
      <ellipse cx="100" cy="165" rx="55" ry="8" fill="#1E90FF"/>
      <ellipse cx="100" cy="155" rx="25" ry="15" fill="#228B22"/>
      <circle cx="70" cy="120" r="18" fill="#FF69B4"/>
      <circle cx="100" cy="105" r="20" fill="#FF0033"/>
      <circle cx="130" cy="120" r="18" fill="#FF69B4"/>
      <circle cx="85" cy="140" r="15" fill="#FFD700"/>
      <circle cx="115" cy="140" r="15" fill="#FFD700"/>
      <ellipse cx="55" cy="135" rx="6" ry="12" fill="#32CD32" transform="rotate(-30 55 135)"/>
      <ellipse cx="145" cy="135" rx="6" ry="12" fill="#32CD32" transform="rotate(30 145 135)"/>
    </svg>`,
    description: '优雅的桌花设计，适合宴会和会议',
    defaultBackground: '#F5FFFA',
    canvasElements: [
      { id: 't5-1', type: 'flower', materialId: 'lily-pink', x: 260, y: 120, width: 110, height: 110, rotation: 0, scaleX: 1.2, scaleY: 1.2, opacity: 1, zIndex: 2 },
      { id: 't5-2', type: 'flower', materialId: 'tulip-yellow', x: 170, y: 180, width: 85, height: 85, rotation: -15, scaleX: 1, scaleY: 1, opacity: 1, zIndex: 1 },
      { id: 't5-3', type: 'flower', materialId: 'tulip-purple', x: 360, y: 180, width: 85, height: 85, rotation: 15, scaleX: 1, scaleY: 1, opacity: 1, zIndex: 1 },
      { id: 't5-4', type: 'flower', materialId: 'orchid-purple', x: 260, y: 220, width: 90, height: 90, rotation: 0, scaleX: 1, scaleY: 1, opacity: 1, zIndex: 0 },
      { id: 't5-5', type: 'flower', materialId: 'fern-leaf', x: 150, y: 240, width: 70, height: 70, rotation: -25, scaleX: 0.8, scaleY: 0.8, opacity: 0.9, zIndex: -1 },
      { id: 't5-6', type: 'flower', materialId: 'eucalyptus', x: 380, y: 240, width: 70, height: 70, rotation: 25, scaleX: 0.8, scaleY: 0.8, opacity: 0.9, zIndex: -1 },
    ]
  }
];

export const templateCategories = [
  { id: 'all', name: '全部' },
  { id: 'bouquet', name: '花束' },
  { id: 'basket', name: '花篮' },
  { id: 'box', name: '花盒' },
  { id: 'table', name: '桌花' }
];
