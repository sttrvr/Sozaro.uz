'use client';

import Link from 'next/link';
import { newsData } from '@/data/news';

export default function IqtisodiyotPage() {
  // Filter news for this category
  const categoryNews = newsData.filter(news => news.category === 'Iqtisodiyot');

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Iqtisodiyot Yangiliklar</h1>
      
      {categoryNews.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categoryNews.map((news) => (
            <div key={news.id} className="card">
              {news.image && (
                <img src={news.image} alt={news.title} className="w-full h-48 object-cover" />
              )}
              <div className="p-6">
                <span className="inline-block bg-primary/10 text-primary text-xs px-2 py-1 rounded mb-2">
                  {news.category}
                </span>
                <h3 className="text-xl font-semibold mb-2">{news.title}</h3>
                <p className="text-gray-600 mb-4">{news.summary}</p>
                <div className="text-sm text-gray-500 mb-4">
                  {news.date} - {news.author}
                </div>
                <Link
                  href={`/news/${news.id}`}
                  className="text-primary hover:text-blue-700 font-medium"
                >
                  Batafsil o'qish →
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">
            Hozircha iqtisodiyot yangiliklar mavjud emas.
          </p>
          <Link href="/" className="btn-primary mt-4 inline-block">
            Bosh sahifaga qaytish
          </Link>
        </div>
      )}
    </main>
  );
}