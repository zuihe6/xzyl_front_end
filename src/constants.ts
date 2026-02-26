export interface Destination {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  content: string;
  image?: string;
  accommodation?: string;
}

export interface Itinerary {
  id: string;
  title: string;
  days: number;
  price: string;
  image: string;
  tags: string[];
  plan: ItineraryDay[];
}

export const DESTINATIONS: Destination[] = [
  {
    id: 'lhasa',
    name: '拉萨',
    description: '日光之城，藏传佛教圣地，洗涤灵魂的旅游胜地。',
    image: 'https://picsum.photos/seed/lhasa/800/600'
  },
  {
    id: 'shigatse',
    name: '日喀则',
    description: '后藏中心，拥有扎什伦布寺和壮丽的自然风光。',
    image: 'https://picsum.photos/seed/shigatse/800/600'
  },
  {
    id: 'everest',
    name: '珠峰大本营',
    description: '世界之巅，近距离感受地球最高峰的震撼。',
    image: 'https://picsum.photos/seed/everest/800/600'
  },
  {
    id: 'nyingchi',
    name: '林芝',
    description: '西藏江南，桃花盛开的地方，海拔较低，气候宜人。',
    image: 'https://picsum.photos/seed/nyingchi/800/600'
  }
];

export const ITINERARIES: Itinerary[] = [
  {
    id: 'classic-5-day',
    title: '拉萨-日喀则-珠峰 5天经典之旅',
    days: 5,
    price: '20125',
    image: 'https://picsum.photos/seed/tibet1/800/600',
    tags: ['经典行程', '珠峰大本营', '品质保障'],
    plan: [
      {
        day: 1,
        title: '抵达拉萨',
        content: '下午3:50拉萨机场接机，返回市区。参观大昭寺、八廓街，观看文成公主实景剧。',
        image: 'https://picsum.photos/seed/dajiaosi/800/600',
        accommodation: '拉萨北京路亚朵酒店'
      },
      {
        day: 2,
        title: '拉萨 - 日喀则',
        content: '参观布达拉宫，随后前往羊湖观景台、卡若拉冰川，远观江孜古堡。',
        image: 'https://picsum.photos/seed/yanghu/800/600',
        accommodation: '日喀则亚朵酒店'
      },
      {
        day: 3,
        title: '日喀则 - 珠峰小镇',
        content: '经过5000公里纪念碑、拉孜、嘉措拉山口（海拔5248米），前往珠峰小镇。',
        image: 'https://picsum.photos/seed/everest-town/800/600',
        accommodation: '平错康桑酒店'
      },
      {
        day: 4,
        title: '珠峰大本营 - 日喀则',
        content: '清晨前往珠峰大本营参观，随后原路返回日喀则。',
        image: 'https://picsum.photos/seed/everest-base/800/600',
        accommodation: '日喀则亚朵酒店'
      },
      {
        day: 5,
        title: '日喀则 - 送机',
        content: '参观扎什伦布寺，随后送往日喀则和平机场，结束行程。',
        image: 'https://picsum.photos/seed/zashilunbu/800/600'
      }
    ]
  }
];
