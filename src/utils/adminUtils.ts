// Utility functions for admin panel
// In a real application, these would interact with a database or API

import { NewsItem } from '@/data/news';
import { VideoItem } from '@/data/videos';
import { GalleryItem } from '@/data/gallery';

// News management
export const getNewsItems = (): NewsItem[] => {
  if (typeof window !== 'undefined') {
    const savedNews = localStorage.getItem('newsData');
    if (savedNews) {
      return JSON.parse(savedNews);
    }
  }
  // Fallback to import if no localStorage data
  return require('@/data/news').newsData;
};

export const addNewsItem = (newsItem: NewsItem) => {
  const newsItems = getNewsItems();
  const updatedNews = [...newsItems, newsItem];
  localStorage.setItem('newsData', JSON.stringify(updatedNews));
  return updatedNews;
};

export const updateNewsItem = (id: string, updatedItem: NewsItem) => {
  const newsItems = getNewsItems();
  const updatedNews = newsItems.map(item => item.id === id ? updatedItem : item);
  localStorage.setItem('newsData', JSON.stringify(updatedNews));
  return updatedNews;
};

export const deleteNewsItem = (id: string) => {
  const newsItems = getNewsItems();
  const updatedNews = newsItems.filter(item => item.id !== id);
  localStorage.setItem('newsData', JSON.stringify(updatedNews));
  return updatedNews;
};

// Video management
export const getVideoItems = (): VideoItem[] => {
  if (typeof window !== 'undefined') {
    const savedVideos = localStorage.getItem('videoData');
    if (savedVideos) {
      return JSON.parse(savedVideos);
    }
  }
  // Fallback to import if no localStorage data
  return require('@/data/videos').videoData;
};

export const addVideoItem = (videoItem: VideoItem) => {
  const videoItems = getVideoItems();
  const updatedVideos = [...videoItems, videoItem];
  localStorage.setItem('videoData', JSON.stringify(updatedVideos));
  return updatedVideos;
};

export const updateVideoItem = (id: string, updatedItem: VideoItem) => {
  const videoItems = getVideoItems();
  const updatedVideos = videoItems.map(item => item.id === id ? updatedItem : item);
  localStorage.setItem('videoData', JSON.stringify(updatedVideos));
  return updatedVideos;
};

export const deleteVideoItem = (id: string) => {
  const videoItems = getVideoItems();
  const updatedVideos = videoItems.filter(item => item.id !== id);
  localStorage.setItem('videoData', JSON.stringify(updatedVideos));
  return updatedVideos;
};

// Gallery management
export const getGalleryItems = (): GalleryItem[] => {
  if (typeof window !== 'undefined') {
    const savedGallery = localStorage.getItem('galleryData');
    if (savedGallery) {
      return JSON.parse(savedGallery);
    }
  }
  // Fallback to import if no localStorage data
  return require('@/data/gallery').galleryData;
};

export const addGalleryItem = (galleryItem: GalleryItem) => {
  const galleryItems = getGalleryItems();
  const updatedGallery = [...galleryItems, galleryItem];
  localStorage.setItem('galleryData', JSON.stringify(updatedGallery));
  return updatedGallery;
};

export const updateGalleryItem = (id: string, updatedItem: GalleryItem) => {
  const galleryItems = getGalleryItems();
  const updatedGallery = galleryItems.map(item => item.id === id ? updatedItem : item);
  localStorage.setItem('galleryData', JSON.stringify(updatedGallery));
  return updatedGallery;
};

export const deleteGalleryItem = (id: string) => {
  const galleryItems = getGalleryItems();
  const updatedGallery = galleryItems.filter(item => item.id !== id);
  localStorage.setItem('galleryData', JSON.stringify(updatedGallery));
  return updatedGallery;
};