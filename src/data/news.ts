export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  author: string;
  category: string;
  image?: string;
}

export const newsData: NewsItem[] = [
  {
    id: '1',
    title: 'O\'zbekiston yangiliklari: Yangi yil bayramlari',
    summary: 'Yangi yil bayramlari mamlakat bo\'ylab keng nishonlanmoqda.',
    content: 'Yangi yil bayramlari O\'zbekiston bo\'ylab keng ko\'lamda nishonlanmoqda. Poytaxt Toshkentda va boshqa shaharlarda bayram tadbirlari o\'tkazilmoqda.',
    date: '2025-01-01',
    author: 'Sozaro Jurnali',
    category: 'Mahalliy',
    image: 'https://www.gazeta.uz/media/img/2021/01/zG1lup16095053166793_l.jpg',
  },
  {
    id: '2',
    title: 'Texnologiya yangiliklari: Sun\'iy intellekt rivojlanmoqda',
    summary: 'Sun\'iy intellekt sohasida yangi kashfiyotlar.',
    content: 'Sun\'iy intellekt texnologiyalari tez rivojlanmoqda. Yangi algoritmlar va mashinalar ta\'limi usullari ishlab chiqilmoqda.',
    date: '2025-01-02',
    author: 'Texno Yangiliklar',
    category: 'Texnologiya',
    image: 'https://d280q91s0zg1ey.cloudfront.net/media/images/e39264e3fc2a4fb18b99dca4cdd23f0c_page_0.jpg',
  },
  {
    id: '3',
    title: 'Sport yangiliklari: Futbol chempionati',
    summary: 'O\'zbekiston futbol jamoasi g\'oliblikka erishdi.',
    content: 'O\'zbekiston milliy futbol jamoasi Osiyo chempionatida g\'oliblikka erishdi. Bu g\'alaba mamlakatda katta quvonch uyg\'otdi.',
    date: '2025-01-03',
    author: 'Sport Uz',
    category: 'Sport',
    image: 'https://championat.asia/upload/storage/839200_recommended.jpg',
  },
  {
    id: '4',
    title: 'Iqtisodiyot: Yangi investitsiyalar kiritilmoqda',
    summary: 'Mamlakat iqtisodiyotiga yangi investitsiyalar jalb qilinmoqda.',
    content: 'O\'zbekiston iqtisodiyotiga xorijiy investitsiyalar kiritish bo\'yicha yangi loyihalar amalga oshirilmoqda. Bu loyihalar ish o\'rinlari yaratishga yordam beradi.',
    date: '2025-01-04',
    author: 'Iqtisodiyot Yangiliklari',
    category: 'Iqtisodiyot',
    image: 'https://data.daryo.uz/media/2023/01/Fozil/800x-1-49.jpg',
  },
  {
    id: '5',
    title: 'Madaniyat: Yangi kinofilm premyerasi',
    summary: 'O\'zbek kinoijodkorlarining yangi filmi namoyish etildi.',
    content: 'O\'zbekiston kino sanoatida yangi film premyerasi bo\'ldi. Film mamlakat madaniyatini aks ettiradi va xalqaro miqyosda e\'tirof etildi.',
    date: '2025-01-05',
    author: 'Madaniyat Uz',
    category: 'Madaniyat',
    image: 'https://storage.kun.uz/source/10/8hoR6Nnq14Yjcyl76kr7J5rDz658wrRn.jpg',
  },
  {
    id: '6',
    title: 'Ta\'lim: Universitetlarda yangi dasturlar',
    summary: 'Oliy ta\'lim muassasalarida yangi ta\'lim dasturlari joriy etilmoqda.',
    content: 'O\'zbekiston universitetlarida zamonaviy ta\'lim dasturlari ishlab chiqilmoqda. Bu dasturlar talabalarga yangi bilimlar beradi.',
    date: '2025-01-06',
    author: 'Ta\'lim Yangiliklari',
    category: 'Ta\'lim',
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
  },
];