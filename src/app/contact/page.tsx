'use client';

import Link from 'next/link';
import { useLoadingContext } from '@/contexts/LoadingContext';
import { useState } from 'react';

export default function ContactPage() {
  const { showLoading, hideLoading } = useLoadingContext();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showLoading();
    
    // Simulate API call
    setTimeout(() => {
      hideLoading();
      alert('Xabaringiz yuborildi!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <main className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8 text-center">Biz bilan bog'lanish</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* Contact Information */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Aloqa ma'lumotlari</h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg">Manzil:</h3>
              <p className="text-gray-600">Toshkent shahri, Yunusobod tumani, Olmos ko'chasi, 12-uy</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg">Telefon:</h3>
              <p className="text-gray-600">+998 90 123 45 67</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg">Email:</h3>
              <p className="text-gray-600">info@sozaro.uz</p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg">Ijtimoiy tarmoqlar:</h3>
              <div className="flex space-x-4 mt-2">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">Facebook</a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-600">Twitter</a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-800">Instagram</a>
                <a href="https://telegram.org" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-700">Telegram</a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Contact Form */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Xabar yuborish</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block mb-1 font-medium">Ismingiz</label>
              <input 
                type="text" 
                id="name" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary" 
                placeholder="Ismingizni kiriting"
                required
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block mb-1 font-medium">Email</label>
              <input 
                type="email" 
                id="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary" 
                placeholder="Email manzilingizni kiriting"
                required
              />
            </div>
            
            <div>
              <label htmlFor="subject" className="block mb-1 font-medium">Mavzu</label>
              <input 
                type="text" 
                id="subject" 
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary" 
                placeholder="Xabar mavzusi"
                required
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block mb-1 font-medium">Xabar</label>
              <textarea 
                id="message" 
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary" 
                placeholder="Xabaringizni kiriting"
                required
              ></textarea>
            </div>
            
            <button type="submit" className="btn-primary w-full">
              Yuborish
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}