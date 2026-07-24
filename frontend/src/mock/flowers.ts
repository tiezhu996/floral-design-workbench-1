import { FlowerMaterial } from '@/types';

export const flowerMaterials: FlowerMaterial[] = [
  {
    id: 'rose-red',
    name: '红玫瑰',
    nameEn: 'Red Rose',
    category: 'flower',
    color: '#FF0033',
    colorName: '红色',
    price: 12,
    description: '经典的爱情之花，象征热情与浪漫',
    svgContent: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="45" r="28" fill="#FF0033" opacity="0.9"/>
      <circle cx="40" cy="35" r="15" fill="#FF3366"/>
      <circle cx="60" cy="35" r="15" fill="#FF3366"/>
      <circle cx="50" cy="50" r="12" fill="#CC0033"/>
      <path d="M45 70 Q50 95 55 70" stroke="#228B22" stroke-width="4" fill="none"/>
      <ellipse cx="38" cy="78" rx="8" ry="5" fill="#32CD32"/>
      <ellipse cx="62" cy="82" rx="8" ry="5" fill="#32CD32"/>
    </svg>`
  },
  {
    id: 'rose-pink',
    name: '粉玫瑰',
    nameEn: 'Pink Rose',
    category: 'flower',
    color: '#FF69B4',
    colorName: '粉色',
    price: 10,
    description: '温柔的粉色玫瑰，表达爱慕与感激',
    svgContent: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="45" r="28" fill="#FF69B4" opacity="0.9"/>
      <circle cx="40" cy="35" r="15" fill="#FFB6C1"/>
      <circle cx="60" cy="35" r="15" fill="#FFB6C1"/>
      <circle cx="50" cy="50" r="12" fill="#FF1493"/>
      <path d="M45 70 Q50 95 55 70" stroke="#228B22" stroke-width="4" fill="none"/>
      <ellipse cx="38" cy="78" rx="8" ry="5" fill="#32CD32"/>
      <ellipse cx="62" cy="82" rx="8" ry="5" fill="#32CD32"/>
    </svg>`
  },
  {
    id: 'rose-white',
    name: '白玫瑰',
    nameEn: 'White Rose',
    category: 'flower',
    color: '#FFFAFA',
    colorName: '白色',
    price: 11,
    description: '纯洁无暇的白玫瑰，象征纯真与敬意',
    svgContent: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="45" r="28" fill="#FFFAFA" opacity="0.95"/>
      <circle cx="40" cy="35" r="15" fill="#FFFFFF"/>
      <circle cx="60" cy="35" r="15" fill="#FFFFFF"/>
      <circle cx="50" cy="50" r="12" fill="#FFF5EE"/>
      <path d="M45 70 Q50 95 55 70" stroke="#228B22" stroke-width="4" fill="none"/>
      <ellipse cx="38" cy="78" rx="8" ry="5" fill="#32CD32"/>
      <ellipse cx="62" cy="82" rx="8" ry="5" fill="#32CD32"/>
    </svg>`
  },
  {
    id: 'lily-white',
    name: '白百合',
    nameEn: 'White Lily',
    category: 'flower',
    color: '#FFFFFF',
    colorName: '白色',
    price: 18,
    description: '优雅的白百合，象征纯洁与高贵',
    svgContent: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="30" rx="15" ry="25" fill="#FFFFFF"/>
      <ellipse cx="35" cy="40" rx="12" ry="22" fill="#FFF5EE" transform="rotate(-30 35 40)"/>
      <ellipse cx="65" cy="40" rx="12" ry="22" fill="#FFF5EE" transform="rotate(30 65 40)"/>
      <ellipse cx="38" cy="55" rx="10" ry="20" fill="#FAFAFA" transform="rotate(-15 38 55)"/>
      <ellipse cx="62" cy="55" rx="10" ry="20" fill="#FAFAFA" transform="rotate(15 62 55)"/>
      <circle cx="50" cy="45" r="8" fill="#FFD700"/>
      <path d="M50 65 Q50 90 50 95" stroke="#228B22" stroke-width="3" fill="none"/>
    </svg>`
  },
  {
    id: 'lily-pink',
    name: '粉百合',
    nameEn: 'Pink Lily',
    category: 'flower',
    color: '#FFB6C1',
    colorName: '粉色',
    price: 20,
    description: '温柔的粉百合，散发甜美的气息',
    svgContent: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="30" rx="15" ry="25" fill="#FFB6C1"/>
      <ellipse cx="35" cy="40" rx="12" ry="22" fill="#FFC0CB" transform="rotate(-30 35 40)"/>
      <ellipse cx="65" cy="40" rx="12" ry="22" fill="#FFC0CB" transform="rotate(30 65 40)"/>
      <ellipse cx="38" cy="55" rx="10" ry="20" fill="#FFB6C1" transform="rotate(-15 38 55)"/>
      <ellipse cx="62" cy="55" rx="10" ry="20" fill="#FFB6C1" transform="rotate(15 62 55)"/>
      <circle cx="50" cy="45" r="8" fill="#FFD700"/>
      <path d="M50 65 Q50 90 50 95" stroke="#228B22" stroke-width="3" fill="none"/>
    </svg>`
  },
  {
    id: 'tulip-red',
    name: '红郁金香',
    nameEn: 'Red Tulip',
    category: 'flower',
    color: '#FF2400',
    colorName: '红色',
    price: 8,
    description: '热情的红郁金香，表达热烈的爱意',
    svgContent: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="35" rx="20" ry="25" fill="#FF2400"/>
      <ellipse cx="40" cy="38" rx="10" ry="22" fill="#FF4500"/>
      <ellipse cx="60" cy="38" rx="10" ry="22" fill="#FF4500"/>
      <path d="M50 55 Q50 90 50 98" stroke="#228B22" stroke-width="3" fill="none"/>
      <ellipse cx="40" cy="75" rx="10" ry="4" fill="#32CD32" transform="rotate(-20 40 75)"/>
      <ellipse cx="60" cy="80" rx="10" ry="4" fill="#32CD32" transform="rotate(20 60 80)"/>
    </svg>`
  },
  {
    id: 'tulip-yellow',
    name: '黄郁金香',
    nameEn: 'Yellow Tulip',
    category: 'flower',
    color: '#FFD700',
    colorName: '黄色',
    price: 7,
    description: '明亮的黄郁金香，带来阳光般的温暖',
    svgContent: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="35" rx="20" ry="25" fill="#FFD700"/>
      <ellipse cx="40" cy="38" rx="10" ry="22" fill="#FFEC8B"/>
      <ellipse cx="60" cy="38" rx="10" ry="22" fill="#FFEC8B"/>
      <path d="M50 55 Q50 90 50 98" stroke="#228B22" stroke-width="3" fill="none"/>
      <ellipse cx="40" cy="75" rx="10" ry="4" fill="#32CD32" transform="rotate(-20 40 75)"/>
      <ellipse cx="60" cy="80" rx="10" ry="4" fill="#32CD32" transform="rotate(20 60 80)"/>
    </svg>`
  },
  {
    id: 'tulip-purple',
    name: '紫郁金香',
    nameEn: 'Purple Tulip',
    category: 'flower',
    color: '#8B008B',
    colorName: '紫色',
    price: 9,
    description: '神秘的紫郁金香，象征高贵与优雅',
    svgContent: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="35" rx="20" ry="25" fill="#8B008B"/>
      <ellipse cx="40" cy="38" rx="10" ry="22" fill="#9370DB"/>
      <ellipse cx="60" cy="38" rx="10" ry="22" fill="#9370DB"/>
      <path d="M50 55 Q50 90 50 98" stroke="#228B22" stroke-width="3" fill="none"/>
      <ellipse cx="40" cy="75" rx="10" ry="4" fill="#32CD32" transform="rotate(-20 40 75)"/>
      <ellipse cx="60" cy="80" rx="10" ry="4" fill="#32CD32" transform="rotate(20 60 80)"/>
    </svg>`
  },
  {
    id: 'carnation-red',
    name: '红康乃馨',
    nameEn: 'Red Carnation',
    category: 'flower',
    color: '#FF4500',
    colorName: '红色',
    price: 5,
    description: '温暖的红康乃馨，献给母亲的爱',
    svgContent: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="45" r="25" fill="#FF4500"/>
      <circle cx="42" cy="38" r="12" fill="#FF6347"/>
      <circle cx="58" cy="38" r="12" fill="#FF6347"/>
      <circle cx="45" cy="52" r="10" fill="#FA8072"/>
      <circle cx="55" cy="52" r="10" fill="#FA8072"/>
      <circle cx="50" cy="45" r="8" fill="#DC143C"/>
      <path d="M50 68 Q50 90 50 98" stroke="#228B22" stroke-width="3" fill="none"/>
    </svg>`
  },
  {
    id: 'carnation-pink',
    name: '粉康乃馨',
    nameEn: 'Pink Carnation',
    category: 'flower',
    color: '#FF69B4',
    colorName: '粉色',
    price: 5,
    description: '甜美的粉康乃馨，表达感恩与祝福',
    svgContent: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="45" r="25" fill="#FF69B4"/>
      <circle cx="42" cy="38" r="12" fill="#FFB6C1"/>
      <circle cx="58" cy="38" r="12" fill="#FFB6C1"/>
      <circle cx="45" cy="52" r="10" fill="#FFC0CB"/>
      <circle cx="55" cy="52" r="10" fill="#FFC0CB"/>
      <circle cx="50" cy="45" r="8" fill="#FF1493"/>
      <path d="M50 68 Q50 90 50 98" stroke="#228B22" stroke-width="3" fill="none"/>
    </svg>`
  },
  {
    id: 'sunflower',
    name: '向日葵',
    nameEn: 'Sunflower',
    category: 'flower',
    color: '#FFD700',
    colorName: '黄色',
    price: 15,
    description: '阳光灿烂的向日葵，象征希望与活力',
    svgContent: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="20" rx="8" ry="18" fill="#FFD700" transform="rotate(0 50 50)"/>
      <ellipse cx="25" cy="28" rx="8" ry="18" fill="#FFD700" transform="rotate(-45 25 28)"/>
      <ellipse cx="15" cy="50" rx="8" ry="18" fill="#FFD700" transform="rotate(-90 15 50)"/>
      <ellipse cx="25" cy="72" rx="8" ry="18" fill="#FFD700" transform="rotate(-135 25 72)"/>
      <ellipse cx="50" cy="80" rx="8" ry="18" fill="#FFD700" transform="rotate(180 50 50)"/>
      <ellipse cx="75" cy="72" rx="8" ry="18" fill="#FFD700" transform="rotate(135 75 72)"/>
      <ellipse cx="85" cy="50" rx="8" ry="18" fill="#FFD700" transform="rotate(90 85 50)"/>
      <ellipse cx="75" cy="28" rx="8" ry="18" fill="#FFD700" transform="rotate(45 75 28)"/>
      <circle cx="50" cy="50" r="18" fill="#8B4513"/>
      <circle cx="50" cy="50" r="12" fill="#654321"/>
      <path d="M50 68 Q50 90 50 98" stroke="#228B22" stroke-width="3" fill="none"/>
    </svg>`
  },
  {
    id: 'gypsophila',
    name: '满天星',
    nameEn: "Baby's Breath",
    category: 'filler',
    color: '#FFFAFA',
    colorName: '白色',
    price: 3,
    description: '轻盈飘逸的满天星，增添梦幻感',
    svgContent: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="30" cy="30" r="6" fill="#FFFAFA"/>
      <circle cx="50" cy="25" r="8" fill="#FFFAFA"/>
      <circle cx="70" cy="35" r="6" fill="#FFFAFA"/>
      <circle cx="25" cy="50" r="7" fill="#FFFAFA"/>
      <circle cx="45" cy="45" r="9" fill="#FFFAFA"/>
      <circle cx="65" cy="55" r="6" fill="#FFFAFA"/>
      <circle cx="35" cy="65" r="7" fill="#FFFAFA"/>
      <circle cx="55" cy="60" r="8" fill="#FFFAFA"/>
      <circle cx="75" cy="70" r="6" fill="#FFFAFA"/>
      <circle cx="50" cy="75" r="7" fill="#FFFAFA"/>
      <line x1="50" y1="50" x2="50" y2="95" stroke="#90EE90" stroke-width="2"/>
    </svg>`
  },
  {
    id: 'eucalyptus',
    name: '尤加利叶',
    nameEn: 'Eucalyptus',
    category: 'leaf',
    color: '#9DC183',
    colorName: '绿色',
    price: 4,
    description: '清新自然的尤加利叶，增添高级感',
    svgContent: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="30" cy="30" rx="12" ry="20" fill="#9DC183" transform="rotate(-30 30 30)"/>
      <ellipse cx="50" cy="35" rx="14" ry="22" fill="#9DC183"/>
      <ellipse cx="70" cy="30" rx="12" ry="20" fill="#9DC183" transform="rotate(30 70 30)"/>
      <ellipse cx="35" cy="55" rx="10" ry="18" fill="#8FBC8F" transform="rotate(-20 35 55)"/>
      <ellipse cx="50" cy="60" rx="12" ry="20" fill="#8FBC8F"/>
      <ellipse cx="65" cy="55" rx="10" ry="18" fill="#8FBC8F" transform="rotate(20 65 55)"/>
      <ellipse cx="40" cy="78" rx="9" ry="16" fill="#98FB98" transform="rotate(-15 40 78)"/>
      <ellipse cx="60" cy="78" rx="9" ry="16" fill="#98FB98" transform="rotate(15 60 78)"/>
      <line x1="50" y1="25" x2="50" y2="95" stroke="#6B8E23" stroke-width="3"/>
    </svg>`
  },
  {
    id: 'fern-leaf',
    name: '蕨叶',
    nameEn: 'Fern Leaf',
    category: 'leaf',
    color: '#228B22',
    colorName: '绿色',
    price: 2,
    description: '典雅的蕨叶，增添自然野趣',
    svgContent: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 90 Q50 50 50 20" stroke="#228B22" stroke-width="3" fill="none"/>
      <path d="M50 25 Q30 20 20 30" stroke="#228B22" stroke-width="2" fill="none"/>
      <path d="M50 25 Q70 20 80 30" stroke="#228B22" stroke-width="2" fill="none"/>
      <path d="M50 35 Q25 35 15 45" stroke="#228B22" stroke-width="2" fill="none"/>
      <path d="M50 35 Q75 35 85 45" stroke="#228B22" stroke-width="2" fill="none"/>
      <path d="M50 45 Q30 50 20 55" stroke="#32CD32" stroke-width="2" fill="none"/>
      <path d="M50 45 Q70 50 80 55" stroke="#32CD32" stroke-width="2" fill="none"/>
      <path d="M50 55 Q35 60 25 65" stroke="#32CD32" stroke-width="2" fill="none"/>
      <path d="M50 55 Q65 60 75 65" stroke="#32CD32" stroke-width="2" fill="none"/>
      <path d="M50 65 Q40 70 35 75" stroke="#90EE90" stroke-width="2" fill="none"/>
      <path d="M50 65 Q60 70 65 75" stroke="#90EE90" stroke-width="2" fill="none"/>
    </svg>`
  },
  {
    id: 'hypericum',
    name: '火龙珠',
    nameEn: 'Hypericum',
    category: 'berry',
    color: '#DC143C',
    colorName: '红色',
    price: 6,
    description: '红艳的火龙珠，增添灵动色彩',
    svgContent: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="35" r="12" fill="#DC143C"/>
      <circle cx="60" cy="35" r="12" fill="#DC143C"/>
      <circle cx="50" cy="45" r="14" fill="#DC143C"/>
      <circle cx="30" cy="50" r="10" fill="#FF6347"/>
      <circle cx="70" cy="50" r="10" fill="#FF6347"/>
      <circle cx="40" cy="60" r="11" fill="#DC143C"/>
      <circle cx="60" cy="60" r="11" fill="#DC143C"/>
      <ellipse cx="35" cy="28" rx="8" ry="4" fill="#228B22" transform="rotate(-30 35 28)"/>
      <ellipse cx="65" cy="28" rx="8" ry="4" fill="#228B22" transform="rotate(30 65 28)"/>
      <line x1="50" y1="70" x2="50" y2="95" stroke="#228B22" stroke-width="3"/>
    </svg>`
  },
  {
    id: 'orchid-purple',
    name: '紫兰花',
    nameEn: 'Purple Orchid',
    category: 'flower',
    color: '#9370DB',
    colorName: '紫色',
    price: 25,
    description: '高贵的紫兰花，象征优雅与祝福',
    svgContent: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="25" rx="12" ry="20" fill="#9370DB"/>
      <ellipse cx="35" cy="35" rx="10" ry="18" fill="#BA55D3" transform="rotate(-20 35 35)"/>
      <ellipse cx="65" cy="35" rx="10" ry="18" fill="#BA55D3" transform="rotate(20 65 35)"/>
      <ellipse cx="45" cy="50" rx="8" ry="15" fill="#8A2BE2"/>
      <ellipse cx="55" cy="50" rx="8" ry="15" fill="#8A2BE2"/>
      <ellipse cx="50" cy="55" rx="6" ry="10" fill="#FF69B4"/>
      <path d="M50 65 Q50 85 50 95" stroke="#228B22" stroke-width="3" fill="none"/>
    </svg>`
  }
];

export const flowerCategories = [
  { id: 'all', name: '全部' },
  { id: 'flower', name: '花朵' },
  { id: 'leaf', name: '叶材' },
  { id: 'filler', name: '填充花' },
  { id: 'berry', name: '果实' }
];

export const colorFilters = [
  { id: 'all', name: '全部颜色', color: 'transparent' },
  { id: 'red', name: '红色', color: '#FF0000' },
  { id: 'pink', name: '粉色', color: '#FF69B4' },
  { id: 'white', name: '白色', color: '#FFFAFA' },
  { id: 'yellow', name: '黄色', color: '#FFD700' },
  { id: 'purple', name: '紫色', color: '#8B008B' },
  { id: 'green', name: '绿色', color: '#228B22' }
];
