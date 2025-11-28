'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { MagnifyingGlassIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { newsData } from '@/data/news';

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const categories = Array.from(new Set(newsData.map(news => news.category)));

  // Close mobile menu when clicking on a link
  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // For now, just log; later implement search
    console.log('Search:', searchQuery);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      if (isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleClickOutside);
    return () => {
      window.removeEventListener('resize', handleClickOutside);
    };
  }, [isMenuOpen]);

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
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="flex justify-between items-center py-2 border-b">
          <div className="text-sm text-gray-600">
            Juma, 28-noyabr 2025
          </div>
          <div className="flex space-x-4">
            {/* User Authentication Links */}
            <UserAuthLinks />
            <a href="#" className="text-gray-600 hover:text-primary text-sm">Ru</a>
            <a href="#" className="text-gray-600 hover:text-primary text-sm">En</a>
          </div>
        </div>

        {/* Main Header */}
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="text-3xl font-bold text-primary">
            Sozaro.uz
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              href="/" 
              className={`hover:text-primary transition-colors ${pathname === '/' ? 'text-primary font-semibold' : 'text-gray-700'}`}
            >
              Bosh sahifa
            </Link>
            <div className="relative group">
              <button className="text-gray-700 hover:text-primary transition-colors flex items-center">
                Kategoriyalar ▼
              </button>
              <div className="absolute top-full left-0 bg-white shadow-lg rounded-lg py-2 min-w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                {categories.map((category) => (
                  <Link
                    key={category}
                    href={getCategoryPath(category)}
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-primary"
                    onClick={handleLinkClick}
                  >
                    {category}
                  </Link>
                ))}
              </div>
            </div>
            <Link 
              href="/news" 
              className={`hover:text-primary transition-colors ${pathname === '/news' ? 'text-primary font-semibold' : 'text-gray-700'}`}
            >
              Yangiliklar
            </Link>
            <Link 
              href="/video" 
              className={`hover:text-primary transition-colors ${pathname === '/video' ? 'text-primary font-semibold' : 'text-gray-700'}`}
            >
              Video
            </Link>
            <Link 
              href="/gallery" 
              className={`hover:text-primary transition-colors ${pathname === '/gallery' ? 'text-primary font-semibold' : 'text-gray-700'}`}
            >
              Galereya
            </Link>
          </nav>

          {/* Search */}
          <div className="flex items-center space-x-4">
            <form onSubmit={handleSearch} className="hidden sm:flex">
              <input
                type="text"
                placeholder="Qidirish..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-l focus:outline-none focus:ring-2 focus:ring-primary text-sm"
              />
              <button
                type="submit"
                className="px-3 py-2 bg-primary text-white rounded-r hover:bg-blue-700 transition-colors"
              >
                <MagnifyingGlassIcon className="w-4 h-4" />
              </button>
            </form>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-700 p-2"
            >
              {isMenuOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="hidden md:flex border-t py-2">
          <div className="flex space-x-6">
            <Link 
              href="/about" 
              className={`hover:text-primary transition-colors ${pathname === '/about' ? 'text-primary font-semibold' : 'text-gray-700'}`}
            >
              Biz haqimizda
            </Link>
            <Link 
              href="/contact" 
              className={`hover:text-primary transition-colors ${pathname === '/contact' ? 'text-primary font-semibold' : 'text-gray-700'}`}
            >
              Aloqa
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="container mx-auto px-4 py-4">
            <nav className="flex flex-col space-y-3">
              <Link 
                href="/" 
                className={`py-2 ${pathname === '/' ? 'text-primary font-semibold' : 'text-gray-700 hover:text-primary'}`}
                onClick={handleLinkClick}
              >
                Bosh sahifa
              </Link>
              <div className="py-2 border-t">
                <div className="font-semibold text-gray-700 mb-2">Kategoriyalar</div>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((category) => (
                    <Link
                      key={category}
                      href={getCategoryPath(category)}
                      className="block py-2 px-3 bg-gray-100 rounded text-gray-700 hover:bg-gray-200"
                      onClick={handleLinkClick}
                    >
                      {category}
                    </Link>
                  ))}
                </div>
              </div>
              <Link 
                href="/news" 
                className={`py-2 ${pathname === '/news' ? 'text-primary font-semibold' : 'text-gray-700 hover:text-primary'}`}
                onClick={handleLinkClick}
              >
                Yangiliklar
              </Link>
              <Link 
                href="/video" 
                className={`py-2 ${pathname === '/video' ? 'text-primary font-semibold' : 'text-gray-700 hover:text-primary'}`}
                onClick={handleLinkClick}
              >
                Video
              </Link>
              <Link 
                href="/gallery" 
                className={`py-2 ${pathname === '/gallery' ? 'text-primary font-semibold' : 'text-gray-700 hover:text-primary'}`}
                onClick={handleLinkClick}
              >
                Galereya
              </Link>
              <Link 
                href="/about" 
                className={`py-2 ${pathname === '/about' ? 'text-primary font-semibold' : 'text-gray-700 hover:text-primary'}`}
                onClick={handleLinkClick}
              >
                Biz haqimizda
              </Link>
              <Link 
                href="/contact" 
                className={`py-2 ${pathname === '/contact' ? 'text-primary font-semibold' : 'text-gray-700 hover:text-primary'}`}
                onClick={handleLinkClick}
              >
                Aloqa
              </Link>
              <form onSubmit={handleSearch} className="flex mt-4">
                <input
                  type="text"
                  placeholder="Qidirish..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-l focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-white rounded-r hover:bg-blue-700"
                >
                  <MagnifyingGlassIcon className="w-5 h-5" />
                </button>
              </form>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

function UserAuthLinks() {
  // Check if user is logged in
  const isLoggedIn = typeof window !== 'undefined' && 
    (localStorage.getItem('isAdmin') === 'true' || 
     localStorage.getItem('isUser') === 'true');

  if (isLoggedIn) {
    // Check if admin
    const isAdmin = typeof window !== 'undefined' && localStorage.getItem('isAdmin') === 'true';
    
    if (isAdmin) {
      return (
        <a href="/admin" className="text-gray-600 hover:text-primary text-sm">Admin Panel</a>
      );
    } else {
      return (
        <a href="/user" className="text-gray-600 hover:text-primary text-sm">My Account</a>
      );
    }
  } else {
    return (
      <a href="/login" className="text-gray-600 hover:text-primary text-sm">Login</a>
    );
  }
}
