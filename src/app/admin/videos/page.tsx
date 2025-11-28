'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getVideoItems, addVideoItem, updateVideoItem, deleteVideoItem } from '@/utils/adminUtils';
import { VideoItem } from '@/data/videos';

export default function VideoManagement() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [videoItems, setVideoItems] = useState<VideoItem[]>([]);
  const [editingItem, setEditingItem] = useState<VideoItem | null>(null);
  const [formData, setFormData] = useState<Omit<VideoItem, 'id'>>({
    title: '',
    summary: '',
    date: new Date().toISOString().split('T')[0],
    author: '',
    category: 'Mahalliy',
    thumbnail: '',
    duration: '0:00',
    views: '0K'
  });
  const router = useRouter();

  // Check if user is logged in
  useEffect(() => {
    const loggedIn = localStorage.getItem('adminLoggedIn');
    if (loggedIn !== 'true') {
      router.push('/admin');
    } else {
      setIsLoggedIn(true);
      loadVideoItems();
    }
  }, [router]);

  const loadVideoItems = () => {
    const items = getVideoItems();
    setVideoItems(items);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingItem) {
      // Update existing item
      const updatedItem: VideoItem = {
        ...formData,
        id: editingItem.id
      };
      updateVideoItem(editingItem.id, updatedItem);
      setEditingItem(null);
    } else {
      // Add new item
      const newItem: VideoItem = {
        ...formData,
        id: `v${Date.now()}`
      };
      addVideoItem(newItem);
    }
    
    // Reset form
    setFormData({
      title: '',
      summary: '',
      date: new Date().toISOString().split('T')[0],
      author: '',
      category: 'Mahalliy',
      thumbnail: '',
      duration: '0:00',
      views: '0K'
    });
    
    loadVideoItems();
  };

  const handleEdit = (item: VideoItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      summary: item.summary,
      date: item.date,
      author: item.author,
      category: item.category,
      thumbnail: item.thumbnail,
      duration: item.duration,
      views: item.views
    });
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this video item?')) {
      deleteVideoItem(id);
      loadVideoItems();
      
      if (editingItem && editingItem.id === id) {
        setEditingItem(null);
        setFormData({
          title: '',
          summary: '',
          date: new Date().toISOString().split('T')[0],
          author: '',
          category: 'Mahalliy',
          thumbnail: '',
          duration: '0:00',
          views: '0K'
        });
      }
    }
  };

  const handleCancel = () => {
    setEditingItem(null);
    setFormData({
      title: '',
      summary: '',
      date: new Date().toISOString().split('T')[0],
      author: '',
      category: 'Mahalliy',
      thumbnail: '',
      duration: '0:00',
      views: '0K'
    });
  };

  if (!isLoggedIn) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Manage Videos</h1>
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
            {/* Video Form */}
            <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-8">
              <div className="px-4 py-5 sm:px-6">
                <h2 className="text-lg leading-6 font-medium text-gray-900">
                  {editingItem ? 'Edit Video Item' : 'Add New Video Item'}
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

                    <div className="sm:col-span-3">
                      <label htmlFor="duration" className="block text-sm font-medium text-gray-700">
                        Duration (mm:ss)
                      </label>
                      <div className="mt-1">
                        <input
                          type="text"
                          name="duration"
                          id="duration"
                          value={formData.duration}
                          onChange={handleInputChange}
                          required
                          className="shadow-sm focus:ring-primary focus:border-primary block w-full sm:text-sm border-gray-300 rounded-md"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-3">
                      <label htmlFor="views" className="block text-sm font-medium text-gray-700">
                        Views
                      </label>
                      <div className="mt-1">
                        <input
                          type="text"
                          name="views"
                          id="views"
                          value={formData.views}
                          onChange={handleInputChange}
                          required
                          className="shadow-sm focus:ring-primary focus:border-primary block w-full sm:text-sm border-gray-300 rounded-md"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-6">
                      <label htmlFor="thumbnail" className="block text-sm font-medium text-gray-700">
                        Thumbnail URL
                      </label>
                      <div className="mt-1">
                        <input
                          type="text"
                          name="thumbnail"
                          id="thumbnail"
                          value={formData.thumbnail}
                          onChange={handleInputChange}
                          required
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
                      {editingItem ? 'Update Video' : 'Add Video'}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Video List */}
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
              <div className="px-4 py-5 sm:px-6">
                <h2 className="text-lg leading-6 font-medium text-gray-900">Video Items</h2>
              </div>
              <div className="border-t border-gray-200">
                <ul className="divide-y divide-gray-200">
                  {videoItems.map((item) => (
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
                            <div className="ml-4 flex items-center text-sm text-gray-500">
                              <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                              </svg>
                              {item.views}
                            </div>
                            <div className="ml-4 flex items-center text-sm text-gray-500">
                              <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                              </svg>
                              {item.duration}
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
          </div>
        </div>
      </main>
    </div>
  );
}