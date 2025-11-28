'use client';

import { notFound } from 'next/navigation';
import Link from 'next/link';
import { newsData } from '@/data/news';
import LoadingSpinner from '@/components/LoadingSpinner';
import { useState, useEffect } from 'react';

interface PageProps {
  params: {
    id: string;
  };
}

export default function NewsPage({ params }: PageProps) {
  const [news, setNews] = useState<typeof newsData[0] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate data fetching
    const timer = setTimeout(() => {
      const foundNews = newsData.find((item) => item.id === params.id);
      setNews(foundNews || null);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [params.id]);

  if (loading) {
    return <LoadingSpinner message="Yangilik yuklanmoqda..." />;
  }

  if (!news) {
    notFound();
  }

  // Find related news in the same category
  const relatedNews = newsData
    .filter(item => item.category === news.category && item.id !== news.id)
    .slice(0, 3);

  return (
    <main className="container mx-auto px-4 py-6">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Breadcrumb */}
        <div className="bg-gray-100 px-4 py-2 text-sm">
          <Link href="/" className="text-primary hover:underline">Bosh sahifa</Link> / 
          <Link href={`/${news.category.toLowerCase()}`} className="text-primary hover:underline ml-1">{news.category}</Link> /
          <span className="ml-1 text-gray-600">{news.title}</span>
        </div>

        <article className="p-6">
          <h1 className="text-3xl font-bold mb-4">{news.title}</h1>
          
          <div className="flex items-center text-gray-600 text-sm mb-6">
            <span className="mr-4"><strong>{news.author}</strong></span>
            <span>{news.date}</span>
            <span className="mx-2">•</span>
            <span className="bg-primary/10 text-primary px-2 py-1 rounded">{news.category}</span>
          </div>

          {news.image && (
            <div className="mb-6">
              <img 
                src={news.image} 
                alt={news.title} 
                className="w-full h-auto rounded-lg"
              />
              <p className="text-gray-500 text-sm mt-2 text-center">{news.title}</p>
            </div>
          )}

          <div className="prose max-w-none mb-8">
            <p className="text-lg leading-relaxed">{news.content}</p>
          </div>

          {/* Tags */}
          <div className="border-t border-b py-4 mb-6">
            <div className="flex flex-wrap gap-2">
              <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">yangiliklar</span>
              <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">{news.category.toLowerCase()}</span>
              <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">o'zbekiston</span>
            </div>
          </div>

          {/* Share Buttons */}
          <div className="flex items-center mb-8">
            <span className="mr-3 font-medium">Ulashish:</span>
            <div className="flex space-x-2">
              <a href="#" className="bg-blue-600 text-white px-3 py-1 rounded text-sm">Facebook</a>
              <a href="#" className="bg-sky-500 text-white px-3 py-1 rounded text-sm">Telegram</a>
              <a href="#" className="bg-red-600 text-white px-3 py-1 rounded text-sm">YouTube</a>
            </div>
          </div>
        </article>
      </div>

      {/* Related News */}
      {relatedNews.length > 0 && (
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-6">Tegishli yangiliklar</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedNews.map((related) => (
              <div key={related.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                {related.image && (
                  <div className="h-40">
                    <img 
                      src={related.image} 
                      alt={related.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-4">
                  <span className="inline-block bg-primary/10 text-primary text-xs px-2 py-1 rounded mb-2">
                    {related.category}
                  </span>
                  <h3 className="text-lg font-semibold mb-2">{related.title}</h3>
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>{related.date}</span>
                    <span>{related.author}</span>
                  </div>
                  <Link
                    href={`/news/${related.id}`}
                    className="mt-3 inline-block text-primary hover:text-blue-700 font-medium text-sm"
                  >
                    Batafsil o'qish →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}