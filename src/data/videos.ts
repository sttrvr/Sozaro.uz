export interface VideoItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  author: string;
  category: string;
  thumbnail: string;
  duration: string;
  views: string;
}

export const videoData: VideoItem[] = [
  {
    id: 'v1',
    title: 'O\'zbekiston yangiliklari: Yangi yil bayramlari',
    summary: 'Toshkentda yangi yil bayrami nishonlanish tadbirlari bo\'lib o\'tdi.',
    date: '2025-01-01',
    author: 'Sozaro TV',
    category: 'Mahalliy',
    thumbnail: 'https://www.gazeta.uz/media/img/2021/01/zG1lup16095053166793_l.jpg',
    duration: '3:45',
    views: '125K'
  },
  {
    id: 'v2',
    title: 'Texnologiya yangiliklari: Sun\'iy intellekt rivojlanmoqda',
    summary: 'Dunyo bo\'ylab sun\'iy intellekt sohasida yangi yutuqlar.',
    date: '2025-01-02',
    author: 'Tech News',
    category: 'Texnologiya',
    thumbnail: 'https://d280q91s0zg1ey.cloudfront.net/media/images/e39264e3fc2a4fb18b99dca4cdd23f0c_page_0.jpg',
    duration: '5:22',
    views: '89K'
  },
  {
    id: 'v3',
    title: 'Sport yangiliklari: Futbol chempionati',
    summary: 'Milliy futbol jamoamiz Osiyo chempionatida g\'oliblik qozondi.',
    date: '2025-01-03',
    author: 'Sport Yangiliklar',
    category: 'Sport',
    thumbnail: 'https://championat.asia/upload/storage/839200_recommended.jpg',
    duration: '4:15',
    views: '210K'
  },
  {
    id: 'v4',
    title: 'Iqtisodiyot: Yangi investitsiyalar kiritilmoqda',
    summary: 'Xorijiy investitsiyalar mamlakat iqtisodiyotini rivojlantirmoqda.',
    date: '2025-01-04',
    author: 'Iqtisodiyot 24',
    category: 'Iqtisodiyot',
    thumbnail: 'https://data.daryo.uz/media/2023/01/Fozil/800x-1-49.jpg',
    duration: '6:30',
    views: '76K'
  },
  {
    id: 'v5',
    title: 'Madaniyat: Yangi kinofilm premyerasi',
    summary: 'O\'zbek kinoijodkorlarining yangi filmini muxtasar sharhi.',
    date: '2025-01-05',
    author: 'Madaniyat TV',
    category: 'Madaniyat',
    thumbnail: 'https://storage.kun.uz/source/10/8hoR6Nnq14Yjcyl76kr7J5rDz658wrRn.jpg',
    duration: '8:12',
    views: '156K'
  },
  {
    id: 'v6',
    title: 'Ta\'lim: Universitetlarda yangi dasturlar',
    summary: 'Oliy ta\'lim muassasalarida zamonaviy ta\'lim dasturlari joriy etilmoqda.',
    date: '2025-01-06',
    author: 'Ta\'lim Yangiliklari',
    category: 'Ta\'lim',
    thumbnail: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    duration: '7:05',
    views: '64K'
  },
  {
    id: 'v7',
    title: 'Toshkent metrosi yangi qator',
    summary: 'Poytaxt metrosiga yangi stansiyalar qo\'shilmoqda.',
    date: '2025-01-07',
    author: 'Sozaro Jurnali',
    category: 'Mahalliy',
    thumbnail: 'https://static.aviasales.com/psgr-v2/Metro_Tashkent_2dc428d3b9.jpg?',
    duration: '4:45',
    views: '92K'
  },
  {
    id: 'v8',
    title: 'Kosmik tadqiqotlar',
    summary: 'Dunyo kosmik agentliklari yangi tadqiqotlar olib bormoqda.',
    date: '2025-01-08',
    author: 'Fan va Texnika',
    category: 'Texnologiya',
    thumbnail: 'https://www.gazeta.uz/media/img/2021/06/n8TZDo16244304043909_l.jpg',
    duration: '9:18',
    views: '143K'
  },
  {
    id: 'v9',
    title: 'Jahon chempionati tayyorgarlik',
    summary: 'O\'zbekiston jamoasi jahon chempionatiga tayyorgarlik ko\'rmoqda.',
    date: '2025-01-09',
    author: 'Sport Analiz',
    category: 'Sport',
    thumbnail: 'https://uzfi.uz/media/img/photo_2024-01-13_12-13-52.jpg',
    duration: '6:55',
    views: '178K'
  }
];