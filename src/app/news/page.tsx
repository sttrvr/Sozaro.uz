'use client';

import Link from 'next/link';
import { newsData } from '@/data/news';
import { useLoading } from '@/hooks/useLoading';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function AllNewsPage() {
  const loading = useLoading(500);

  // Group news by category
  const categories = Array.from(new Set(newsData.map(news => news.category)));
  const newsByCategory: Record<string, typeof newsData> = {};
  categories.forEach(category => {
    newsByCategory[category] = newsData.filter(news => news.category === category);
  });

  // Map category names to their respective paths
  const getCategoryPath = (category: string) => {
    const categoryPaths: Record<string, string> = {
      'Mahalliy': '/mahalliy',
      'Texnologiya': '/texnologiya',
      'Sport': '/sport',
      'Iqtisodiyot': '/iqtisodiyot',
      'Madaniyat': '/madaniyat',
      'Ta\'lim': '/talim'
    };
    return categoryPaths[category] || `/category/${category.toLowerCase()}`;
  };

  if (loading) {
    return <LoadingSpinner message="Yangiliklar yuklanmoqda..." />;
  }

  return (
    <main className="container mx-auto px-4 py-6">
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <h1 className="text-2xl font-bold text-primary mb-2">Barcha Yangiliklar</h1>
        <p className="text-gray-600">Saytimizdagi barcha yangiliklar to'plami</p>
      </div>

      {/* Category Sections */}
      <div className="space-y-8">
        {categories.map((category) => (
          <div key={category} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-primary text-white py-3 px-4 flex justify-between items-center">
              <h2 className="text-xl font-bold">{category}</h2>
              <Link 
                href={getCategoryPath(category)}
                className="text-white text-sm hover:underline"
              >
                Barcha yangiliklar →
              </Link>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {newsByCategory[category]?.slice(0, 3).map((news) => (
                  <div key={news.id} className="border rounded-lg overflow-hidden">
                    {news.image && (
                      <div className="h-32">
                        <img 
                          src={news.image} 
                          alt={news.title} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-3">
                      <Link 
                        href={`/news/${news.id}`} 
                        className="font-semibold hover:text-primary transition-colors text-sm line-clamp-2"
                      >
                        {news.title}
                      </Link>
                      <div className="flex justify-between items-center text-xs text-gray-500 mt-2">
                        <span>{news.date}</span>
                        <span>{news.author}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* All News List */}
      <div className="mt-8 bg-white rounded-lg shadow-md p-4">
        <h2 className="text-2xl font-bold mb-6 text-center">Barcha Yangiliklar Ro'yxati</h2>
        <div className="space-y-4">
          {newsData.map((news) => (
            <div key={news.id} className="flex gap-4 border-b pb-4 last:border-0 last:pb-0">
              {news.image && (
                <div className="flex-shrink-0 w-24 h-24">
                  <img 
                    src={news.image} 
                    alt={news.title} 
                    className="w-full h-full object-cover rounded"
                  />
                </div>
              )}
              <div className="flex-grow">
                <div className="flex items-center mb-1">
                  <span className="inline-block bg-primary/10 text-primary text-xs px-2 py-1 rounded mr-2">
                    {news.category}
                  </span>
                  <span className="text-xs text-gray-500">{news.date}</span>
                </div>
                <Link 
                  href={`/news/${news.id}`} 
                  className="font-semibold hover:text-primary transition-colors block mb-1"
                >
                  {news.title}
                </Link>
                <p className="text-gray-600 text-sm mb-2">{news.summary}</p>
                <div className="text-xs text-gray-500">
                  {news.author}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}