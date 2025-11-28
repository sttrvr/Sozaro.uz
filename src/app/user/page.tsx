'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function UserDashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [newsTitle, setNewsTitle] = useState('');
  const [newsCategory, setNewsCategory] = useState('Mahalliy');
  const [newsContent, setNewsContent] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const isUser = localStorage.getItem('isUser');
    if (isUser !== 'true') {
      router.push('/login');
    } else {
      setIsLoggedIn(true);
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
      setUser(currentUser);
    }
  }, [router]);

  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create news submission
    const newsSubmission = {
      id: Date.now().toString(),
      title: newsTitle,
      category: newsCategory,
      content: newsContent,
      author: user.name,
      email: user.email,
      date: new Date().toISOString().split('T')[0],
      status: 'pending'
    };
    
    // Save to localStorage
    const submissions = JSON.parse(localStorage.getItem('newsSubmissions') || '[]');
    const updatedSubmissions = [...submissions, newsSubmission];
    localStorage.setItem('newsSubmissions', JSON.stringify(updatedSubmissions));
    
    // Show success message
    setSuccess(true);
    setError('');
    
    // Clear form
    setNewsTitle('');
    setNewsContent('');
  };

  const handleLogout = () => {
    localStorage.removeItem('isUser');
    localStorage.removeItem('currentUser');
    router.push('/login');
  };

  if (!isLoggedIn) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">User Dashboard</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700">Welcome, {user?.name}</span>
            <button
              onClick={handleLogout}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              Logout
            </button>
          </div>
        </div>
      </header>
      
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* News Submission Form */}
              <div className="lg:col-span-2">
                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                  <div className="px-4 py-5 sm:px-6">
                    <h2 className="text-lg leading-6 font-medium text-gray-900">
                      Submit News Information
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                      Share news and information with our editorial team
                    </p>
                  </div>
                  <div className="border-t border-gray-200">
                    <form onSubmit={handleNewsSubmit} className="px-4 py-5 sm:p-6">
                      {success && (
                        <div className="rounded-md bg-green-50 p-4 mb-6">
                          <div className="text-sm text-green-700">
                            News submission received! Our team will review it shortly.
                          </div>
                        </div>
                      )}
                      
                      {error && (
                        <div className="rounded-md bg-red-50 p-4 mb-6">
                          <div className="text-sm text-red-700">
                            {error}
                          </div>
                        </div>
                      )}
                      
                      <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                        <div className="sm:col-span-6">
                          <label htmlFor="news-title" className="block text-sm font-medium text-gray-700">
                            News Title
                          </label>
                          <div className="mt-1">
                            <input
                              type="text"
                              name="news-title"
                              id="news-title"
                              value={newsTitle}
                              onChange={(e) => setNewsTitle(e.target.value)}
                              required
                              className="shadow-sm focus:ring-primary focus:border-primary block w-full sm:text-sm border-gray-300 rounded-md"
                              placeholder="Enter a compelling title for your news"
                            />
                          </div>
                        </div>

                        <div className="sm:col-span-3">
                          <label htmlFor="news-category" className="block text-sm font-medium text-gray-700">
                            Category
                          </label>
                          <div className="mt-1">
                            <select
                              id="news-category"
                              name="news-category"
                              value={newsCategory}
                              onChange={(e) => setNewsCategory(e.target.value)}
                              className="shadow-sm focus:ring-primary focus:border-primary block w-full sm:text-sm border-gray-300 rounded-md"
                            >
                              <option value="Mahalliy">Mahalliy</option>
                              <option value="Texnologiya">Texnologiya</option>
                              <option value="Sport">Sport</option>
                              <option value="Iqtisodiyot">Iqtisodiyot</option>
                              <option value="Madaniyat">Madaniyat</option>
                              <option value="Ta'lim">Ta'lim</option>
                            </select>
                          </div>
                        </div>

                        <div className="sm:col-span-6">
                          <label htmlFor="news-content" className="block text-sm font-medium text-gray-700">
                            News Content
                          </label>
                          <div className="mt-1">
                            <textarea
                              id="news-content"
                              name="news-content"
                              rows={8}
                              value={newsContent}
                              onChange={(e) => setNewsContent(e.target.value)}
                              required
                              className="shadow-sm focus:ring-primary focus:border-primary block w-full sm:text-sm border-gray-300 rounded-md"
                              placeholder="Provide detailed information about the news..."
                            />
                          </div>
                        </div>
                      </div>

                      <div className="mt-6">
                        <button
                          type="submit"
                          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                        >
                          Submit News
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
              
              {/* User Info and Guidelines */}
              <div className="space-y-6">
                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                  <div className="px-4 py-5 sm:px-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">User Information</h3>
                  </div>
                  <div className="border-t border-gray-200 px-4 py-5 sm:p-6">
                    <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">Name</dt>
                        <dd className="mt-1 text-sm text-gray-900">{user?.name}</dd>
                      </div>
                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">Email</dt>
                        <dd className="mt-1 text-sm text-gray-900">{user?.email}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
                
                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                  <div className="px-4 py-5 sm:px-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Submission Guidelines</h3>
                  </div>
                  <div className="border-t border-gray-200 px-4 py-5 sm:p-6">
                    <ul className="list-disc pl-5 space-y-2 text-sm text-gray-500">
                      <li>Provide accurate and factual information</li>
                      <li>Include relevant details and context</li>
                      <li>Ensure your submission is original content</li>
                      <li>Our team will review submissions within 24 hours</li>
                      <li>Approved news will be published on our website</li>
                    </ul>
                  </div>
                </div>
                
                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                  <div className="px-4 py-5 sm:px-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Your Submissions</h3>
                  </div>
                  <div className="border-t border-gray-200 px-4 py-5 sm:p-6">
                    <p className="text-sm text-gray-500">
                      Check the status of your news submissions in the admin panel.
                    </p>
                    <div className="mt-4">
                      <Link 
                        href="/user/submissions" 
                        className="text-primary hover:text-blue-700 text-sm font-medium"
                      >
                        View Submission History →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}