'use client';

import Link from 'next/link';
import { newsData } from '@/data/news';
import { useState, useEffect } from 'react';
import NewsLoader from '@/components/NewsLoader';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function Home() {
  const [newsDataState, setNewsDataState] = useState<typeof newsData>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate data fetching
    const timer = setTimeout(() => {
      setNewsDataState(newsData);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen">
        <div className="container mx-auto px-4 py-6">
          {/* Breaking News Banner */}
          <div className="bg-red-600 text-white py-2 px-4 mb-6 rounded-lg animate-pulse">
            <div className="h-4 bg-red-700 rounded"></div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Sidebar - Categories */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-4 mb-6">
                <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="space-y-2">
                  {[...Array(6)].map((_, index) => (
                    <div key={index} className="h-4 bg-gray-200 rounded"></div>
                  ))}
                </div>
              </div>

              {/* Popular Tags */}
              <div className="bg-white rounded-lg shadow-md p-4">
                <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="flex flex-wrap gap-2">
                  {[...Array(6)].map((_, index) => (
                    <div key={index} className="h-6 bg-gray-200 rounded w-16"></div>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-2">
              {/* Featured News */}
              <NewsLoader />

              {/* Latest News */}
              <div className="bg-white rounded-lg shadow-md p-4 mb-6">
                <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="space-y-4">
                  {[...Array(3)].map((_, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex-shrink-0 w-24 h-24 bg-gray-200 rounded"></div>
                      <div className="flex-grow">
                        <div className="h-4 bg-gray-200 rounded mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-1">
              {/* Most Read */}
              <div className="bg-white rounded-lg shadow-md p-4 mb-6">
                <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="space-y-4">
                  {[...Array(5)].map((_, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-gray-200 rounded-full"></div>
                      <div>
                        <div className="h-3 bg-gray-200 rounded mb-1"></div>
                        <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Advertisement */}
              <div className="bg-gray-100 rounded-lg p-4 text-center mb-6">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-32 flex items-center justify-center">
                  <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-white rounded-lg shadow-md p-4">
                <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="grid grid-cols-2 gap-2">
                  {[...Array(4)].map((_, index) => (
                    <div key={index} className="h-8 bg-gray-200 rounded"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Category Sections */}
          <div className="mt-8">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="h-10 bg-gray-200"></div>
                  <div className="p-4">
                    {[...Array(3)].map((_, idx) => (
                      <div key={idx} className="mb-3 pb-3 border-b last:border-0 last:mb-0 last:pb-0">
                        <div className="h-4 bg-gray-200 rounded mb-1"></div>
                        <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  const categories = Array.from(new Set(newsDataState.map(news => news.category)));
  
  // Get featured news (first item)
  const featuredNews = newsDataState[0];
  
  // Get latest news (next 3 items)
  const latestNews = newsDataState.slice(1, 4);
  
  // Get all other news
  const otherNews = newsDataState.slice(4);
  
  // Group news by category
  const newsByCategory: Record<string, typeof newsDataState> = {};
  categories.forEach(category => {
    newsByCategory[category] = newsDataState.filter(news => news.category === category);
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

  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-6">
        {/* Breaking News Banner */}
        <div className="bg-red-600 text-white py-2 px-4 mb-6 rounded-lg">
          <div className="flex items-center">
            <span className="bg-white text-red-600 px-2 py-1 rounded font-bold mr-3">Yangi</span>
            <div className="text-sm overflow-hidden whitespace-nowrap">
              So'nggi yangiliklar: Yangi yil bayramlari mamlakat bo'ylab keng nishonlanmoqda
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Categories */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-4 mb-6">
              <h2 className="text-xl font-bold mb-4 border-b pb-2">Kategoriyalar</h2>
              <ul className="space-y-2">
                {categories.map((category) => (
                  <li key={category}>
                    <Link 
                      href={getCategoryPath(category)}
                      className="block py-2 px-3 rounded hover:bg-gray-100 transition-colors"
                    >
                      <span className="text-primary font-medium">•</span> {category}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Popular Tags */}
            <div className="bg-white rounded-lg shadow-md p-4">
              <h2 className="text-xl font-bold mb-4 border-b pb-2">Teglar</h2>
              <div className="flex flex-wrap gap-2">
                <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">Yangiliklar</span>
                <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">O'zbekiston</span>
                <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">Dunyo</span>
                <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">Sport</span>
                <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">Texnologiya</span>
                <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">Madaniyat</span>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2">
            {/* Featured News */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
              {featuredNews && (
                <>
                  {featuredNews.image && (
                    <div className="relative h-64">
                      <img 
                        src={featuredNews.image} 
                        alt={featuredNews.title} 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                        <span className="inline-block bg-red-600 text-white text-xs px-2 py-1 rounded">
                          {featuredNews.category}
                        </span>
                        <h2 className="text-xl font-bold text-white mt-2">{featuredNews.title}</h2>
                      </div>
                    </div>
                  )}
                  <div className="p-4">
                    <p className="text-gray-600 mb-4">{featuredNews.summary}</p>
                    <div className="flex justify-between items-center text-sm text-gray-500">
                      <span>{featuredNews.date}</span>
                      <span>{featuredNews.author}</span>
                    </div>
                    <Link 
                      href={`/news/${featuredNews.id}`}
                      className="mt-4 inline-block bg-primary text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                    >
                      Batafsil o'qish
                    </Link>
                  </div>
                </>
              )}
            </div>

            {/* Latest News */}
            <div className="bg-white rounded-lg shadow-md p-4 mb-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">So'nggi Yangiliklar</h2>
                <Link href="/news" className="text-primary text-sm hover:underline">Barchasi</Link>
              </div>
              <div className="space-y-4">
                {latestNews.map((news) => (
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
                      <Link href={`/news/${news.id}`} className="font-semibold hover:text-primary transition-colors">
                        {news.title}
                      </Link>
                      <div className="text-xs text-gray-500 mt-1">
                        {news.date} • {news.author}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-1">
            {/* Most Read */}
            <div className="bg-white rounded-lg shadow-md p-4 mb-6">
              <h2 className="text-xl font-bold mb-4 border-b pb-2">Eng ko'p o'qilgan</h2>
              <div className="space-y-4">
                {newsDataState.slice(0, 5).map((news, index) => (
                  <div key={news.id} className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </span>
                    <div className="flex-grow">
                      <div className="flex gap-2">
                        {news.image && (
                          <div className="flex-shrink-0 w-12 h-12 rounded overflow-hidden">
                            <img 
                              src={news.image} 
                              alt={news.title} 
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div>
                          <Link 
                            href={`/news/${news.id}`} 
                            className="text-sm font-medium hover:text-primary transition-colors line-clamp-2"
                          >
                            {news.title}
                          </Link>
                          <div className="text-xs text-gray-500 mt-1">
                            {news.date}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Advertisement */}
            <div className="bg-gray-100 rounded-lg p-4 text-center mb-6">
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-32 flex items-center justify-center">
                <span className="text-gray-500">Reklama</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-lg shadow-md p-4">
              <h2 className="text-xl font-bold mb-4 border-b pb-2">Ijtimoiy tarmoqlar</h2>
              <div className="grid grid-cols-2 gap-2">
                <a href="#" className="bg-blue-600 text-white py-2 px-3 rounded text-center text-sm">Facebook</a>
                <a href="#" className="bg-sky-500 text-white py-2 px-3 rounded text-center text-sm">Telegram</a>
                <a href="#" className="bg-red-600 text-white py-2 px-3 rounded text-center text-sm">YouTube</a>
                <a href="#" className="bg-pink-600 text-white py-2 px-3 rounded text-center text-sm">Instagram</a>
              </div>
            </div>
          </div>
        </div>

        {/* Category Sections */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-6">Kategoriyalar bo'yicha yangiliklar</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <div key={category} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="bg-primary text-white py-2 px-4">
                  <h3 className="font-bold">{category}</h3>
                </div>
                <div className="p-4">
                  {newsByCategory[category]?.slice(0, 3).map((news) => (
                    <div key={news.id} className="mb-4 pb-4 border-b last:border-0 last:mb-0 last:pb-0">
                      <div className="flex gap-3">
                        {news.image && (
                          <div className="flex-shrink-0 w-16 h-16 rounded overflow-hidden">
                            <img 
                              src={news.image} 
                              alt={news.title} 
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div className="flex-grow">
                          <Link 
                            href={`/news/${news.id}`} 
                            className="font-medium hover:text-primary transition-colors block mb-1 text-sm line-clamp-2"
                          >
                            {news.title}
                          </Link>
                          <div className="text-xs text-gray-500">
                            {news.date}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  <Link 
                    href={getCategoryPath(category)}
                    className="text-primary text-sm hover:underline mt-2 inline-block"
                  >
                    Barcha {category.toLowerCase()} yangiliklari
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}