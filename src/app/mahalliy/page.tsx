'use client';

import Link from 'next/link';
import { newsData } from '@/data/news';
import { useState, useEffect } from 'react';
import NewsLoader from '@/components/NewsLoader';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function MahalliyPage() {
  const [categoryNews, setCategoryNews] = useState<typeof newsData>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate data fetching
    const timer = setTimeout(() => {
      const filteredNews = newsData.filter(news => news.category === 'Mahalliy');
      setCategoryNews(filteredNews);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <main className="container mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-2 animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, index) => (
            <NewsLoader key={index} />
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-6">
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <h1 className="text-2xl font-bold text-primary mb-2">Mahalliy Yangiliklar</h1>
        <p className="text-gray-600">O'zbekistonning eng so'nggi mahalliy yangiliklari</p>
      </div>

      {categoryNews.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryNews.map((news) => (
            <div key={news.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              {news.image && (
                <div className="h-48">
                  <img 
                    src={news.image} 
                    alt={news.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-4">
                <span className="inline-block bg-primary/10 text-primary text-xs px-2 py-1 rounded mb-2">
                  {news.category}
                </span>
                <h3 className="text-lg font-semibold mb-2">{news.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{news.summary}</p>
                <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
                  <span>{news.date}</span>
                  <span>{news.author}</span>
                </div>
                <Link
                  href={`/news/${news.id}`}
                  className="text-primary hover:text-blue-700 font-medium text-sm"
                >
                  Batafsil o'qish →
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <p className="text-gray-600 text-lg">
            Hozircha mahalliy yangiliklar mavjud emas.
          </p>
          <Link href="/" className="btn-primary mt-4 inline-block">
            Bosh sahifaga qaytish
          </Link>
        </div>
      )}
    </main>
  );
}