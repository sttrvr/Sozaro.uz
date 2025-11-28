'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getNewsItems, addNewsItem, updateNewsItem, deleteNewsItem } from '@/utils/adminUtils';
import { NewsItem } from '@/data/news';

export default function NewsManagement() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [userSubmissions, setUserSubmissions] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'existing' | 'submissions'>('existing');
  const [editingItem, setEditingItem] = useState<NewsItem | null>(null);
  const [formData, setFormData] = useState<Omit<NewsItem, 'id'>>({
    title: '',
    summary: '',
    content: '',
    date: new Date().toISOString().split('T')[0],
    author: '',
    category: 'Mahalliy',
    image: ''
  });
  const router = useRouter();

  // Check if user is logged in
  useEffect(() => {
    const loggedIn = localStorage.getItem('isAdmin');
    if (loggedIn !== 'true') {
      router.push('/login');
    } else {
      setIsLoggedIn(true);
      loadNewsItems();
      loadUserSubmissions();
    }
  }, [router]);

  const loadNewsItems = () => {
    const items = getNewsItems();
    setNewsItems(items);
  };

  const loadUserSubmissions = () => {
    const submissions = JSON.parse(localStorage.getItem('newsSubmissions') || '[]');
    setUserSubmissions(submissions);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingItem) {
      // Update existing item
      const updatedItem: NewsItem = {
        ...formData,
        id: editingItem.id
      };
      updateNewsItem(editingItem.id, updatedItem);
      setEditingItem(null);
    } else {
      // Add new item
      const newItem: NewsItem = {
        ...formData,
        id: Date.now().toString()
      };
      addNewsItem(newItem);
    }
    
    // Reset form
    setFormData({
      title: '',
      summary: '',
      content: '',
      date: new Date().toISOString().split('T')[0],
      author: '',
      category: 'Mahalliy',
      image: ''
    });
    
    loadNewsItems();
  };

  const handleEdit = (item: NewsItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      summary: item.summary,
      content: item.content,
      date: item.date,
      author: item.author,
      category: item.category,
      image: item.image || ''
    });
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this news item?')) {
      deleteNewsItem(id);
      loadNewsItems();
      
      if (editingItem && editingItem.id === id) {
        setEditingItem(null);
        setFormData({
          title: '',
          summary: '',
          content: '',
          date: new Date().toISOString().split('T')[0],
          author: '',
          category: 'Mahalliy',
          image: ''
        });
      }
    }
  };

  const handleApproveSubmission = (submission: any) => {
    // Create a new news item from the submission
    const newItem: NewsItem = {
      id: Date.now().toString(),
      title: submission.title,
      summary: submission.content.substring(0, 100) + '...',
      content: submission.content,
      date: submission.date,
      author: submission.author,
      category: submission.category,
      image: '' // Could be added later
    };
    
    addNewsItem(newItem);
    
    // Update submission status
    const submissions = JSON.parse(localStorage.getItem('newsSubmissions') || '[]');
    const updatedSubmissions = submissions.map((sub: any) => 
      sub.id === submission.id ? { ...sub, status: 'approved' } : sub
    );
    localStorage.setItem('newsSubmissions', JSON.stringify(updatedSubmissions));
    
    loadNewsItems();
    loadUserSubmissions();
  };

  const handleRejectSubmission = (id: string) => {
    if (confirm('Are you sure you want to reject this submission?')) {
      const submissions = JSON.parse(localStorage.getItem('newsSubmissions') || '[]');
      const updatedSubmissions = submissions.map((sub: any) => 
        sub.id === id ? { ...sub, status: 'rejected' } : sub
      );
      localStorage.setItem('newsSubmissions', JSON.stringify(updatedSubmissions));
      
      loadUserSubmissions();
    }
  };

  const handleCancel = () => {
    setEditingItem(null);
    setFormData({
      title: '',
      summary: '',
      content: '',
      date: new Date().toISOString().split('T')[0],
      author: '',
      category: 'Mahalliy',
      image: ''
    });
  };

  if (!isLoggedIn) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Manage News</h1>
          <Link 
            href="/admin" 
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
          >
            Back to Admin Panel
          </Link>
        </div>
      </header>
      
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
              <nav className="-mb-px flex space-x-8">
                <button
                  onClick={() => setActiveTab('existing')}
                  className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'existing'
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Existing News ({newsItems.length})
                </button>
                <button
                  onClick={() => setActiveTab('submissions')}
                  className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'submissions'
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  User Submissions ({userSubmissions.filter(s => s.status === 'pending').length})
                </button>
              </nav>
            </div>

            {activeTab === 'existing' ? (
              <>
                {/* News Form */}
                <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-8">
                  <div className="px-4 py-5 sm:px-6">
                    <h2 className="text-lg leading-6 font-medium text-gray-900">
                      {editingItem ? 'Edit News Item' : 'Add New News Item'}
                    </h2>
                  </div>
                  <div className="border-t border-gray-200">
                    <form onSubmit={handleSubmit} className="px-4 py-5 sm:p-6">
                      <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                        <div className="sm:col-span-6">
                          <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                            Title
                          </label>
                          <div className="mt-1">
                            <input
                              type="text"
                              name="title"
                              id="title"
                              value={formData.title}
                              onChange={handleInputChange}
                              required
                              className="shadow-sm focus:ring-primary focus:border-primary block w-full sm:text-sm border-gray-300 rounded-md"
                            />
                          </div>
                        </div>

                        <div className="sm:col-span-3">
                          <label htmlFor="author" className="block text-sm font-medium text-gray-700">
                            Author
                          </label>
                          <div className="mt-1">
                            <input
                              type="text"
                              name="author"
                              id="author"
                              value={formData.author}
                              onChange={handleInputChange}
                              required
                              className="shadow-sm focus:ring-primary focus:border-primary block w-full sm:text-sm border-gray-300 rounded-md"
                            />
                          </div>
                        </div>

                        <div className="sm:col-span-3">
                          <label htmlFor="date" className="block text-sm font-medium text-gray-700">
                            Date
                          </label>
                          <div className="mt-1">
                            <input
                              type="date"
                              name="date"
                              id="date"
                              value={formData.date}
                              onChange={handleInputChange}
                              required
                              className="shadow-sm focus:ring-primary focus:border-primary block w-full sm:text-sm border-gray-300 rounded-md"
                            />
                          </div>
                        </div>

                        <div className="sm:col-span-3">
                          <label htmlFor="category" className="block text-sm font-medium text-gray-700">
                            Category
                          </label>
                          <div className="mt-1">
                            <select
                              id="category"
                              name="category"
                              value={formData.category}
                              onChange={handleInputChange}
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
                          <label htmlFor="image" className="block text-sm font-medium text-gray-700">
                            Image URL
                          </label>
                          <div className="mt-1">
                            <input
                              type="text"
                              name="image"
                              id="image"
                              value={formData.image}
                              onChange={handleInputChange}
                              className="shadow-sm focus:ring-primary focus:border-primary block w-full sm:text-sm border-gray-300 rounded-md"
                            />
                          </div>
                        </div>

                        <div className="sm:col-span-6">
                          <label htmlFor="summary" className="block text-sm font-medium text-gray-700">
                            Summary
                          </label>
                          <div className="mt-1">
                            <textarea
                              id="summary"
                              name="summary"
                              rows={3}
                              value={formData.summary}
                              onChange={handleInputChange}
                              required
                              className="shadow-sm focus:ring-primary focus:border-primary block w-full sm:text-sm border-gray-300 rounded-md"
                            />
                          </div>
                        </div>

                        <div className="sm:col-span-6">
                          <label htmlFor="content" className="block text-sm font-medium text-gray-700">
                            Content
                          </label>
                          <div className="mt-1">
                            <textarea
                              id="content"
                              name="content"
                              rows={6}
                              value={formData.content}
                              onChange={handleInputChange}
                              required
                              className="shadow-sm focus:ring-primary focus:border-primary block w-full sm:text-sm border-gray-300 rounded-md"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 flex items-center justify-end space-x-3">
                        {editingItem && (
                          <button
                            type="button"
                            onClick={handleCancel}
                            className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                          >
                            Cancel
                          </button>
                        )}
                        <button
                          type="submit"
                          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                        >
                          {editingItem ? 'Update News' : 'Add News'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>

                {/* News List */}
                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                  <div className="px-4 py-5 sm:px-6">
                    <h2 className="text-lg leading-6 font-medium text-gray-900">News Items</h2>
                  </div>
                  <div className="border-t border-gray-200">
                    <ul className="divide-y divide-gray-200">
                      {newsItems.map((item) => (
                        <li key={item.id}>
                          <div className="px-4 py-4 sm:px-6">
                            <div className="flex items-center justify-between">
                              <div className="text-sm font-medium text-primary truncate">
                                {item.title}
                              </div>
                              <div className="ml-2 flex flex-shrink-0">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                  {item.category}
                                </span>
                              </div>
                            </div>
                            <div className="mt-2 sm:flex sm:justify-between">
                              <div className="sm:flex">
                                <div className="mr-4 flex items-center text-sm text-gray-500">
                                  <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                  </svg>
                                  {item.author}
                                </div>
                                <div className="flex items-center text-sm text-gray-500">
                                  <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                                  </svg>
                                  {item.date}
                                </div>
                              </div>
                              <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                                <button
                                  onClick={() => handleEdit(item)}
                                  className="mr-3 text-primary hover:text-blue-700"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() => handleDelete(item.id)}
                                  className="text-red-600 hover:text-red-900"
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            ) : (
              /* User Submissions Tab */
              <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6">
                  <h2 className="text-lg leading-6 font-medium text-gray-900">User News Submissions</h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Review and approve news submissions from users
                  </p>
                </div>
                <div className="border-t border-gray-200">
                  {userSubmissions.filter(s => s.status === 'pending').length === 0 ? (
                    <div className="px-4 py-12 sm:px-6 text-center">
                      <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <h3 className="mt-2 text-sm font-medium text-gray-900">No pending submissions</h3>
                      <p className="mt-1 text-sm text-gray-500">
                        There are currently no news submissions awaiting review.
                      </p>
                    </div>
                  ) : (
                    <ul className="divide-y divide-gray-200">
                      {userSubmissions.filter(s => s.status === 'pending').map((submission) => (
                        <li key={submission.id}>
                          <div className="px-4 py-4 sm:px-6">
                            <div className="flex items-center justify-between">
                              <div className="text-sm font-medium text-primary truncate">
                                {submission.title}
                              </div>
                              <div className="ml-2 flex flex-shrink-0">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                  Pending
                                </span>
                              </div>
                            </div>
                            <div className="mt-2">
                              <p className="text-sm text-gray-500 line-clamp-2">
                                {submission.content}
                              </p>
                            </div>
                            <div className="mt-2 sm:flex sm:justify-between">
                              <div className="sm:flex">
                                <div className="mr-4 flex items-center text-sm text-gray-500">
                                  <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                  </svg>
                                  {submission.author}
                                </div>
                                <div className="flex items-center text-sm text-gray-500">
                                  <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                                  </svg>
                                  {submission.date}
                                </div>
                                <div className="ml-4 flex items-center text-sm text-gray-500">
                                  <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                  </svg>
                                  {submission.category}
                                </div>
                              </div>
                              <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                                <button
                                  onClick={() => handleApproveSubmission(submission)}
                                  className="mr-3 text-green-600 hover:text-green-900"
                                >
                                  Approve
                                </button>
                                <button
                                  onClick={() => handleRejectSubmission(submission.id)}
                                  className="text-red-600 hover:text-red-900"
                                >
                                  Reject
                                </button>
                              </div>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}