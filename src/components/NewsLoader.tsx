import React from 'react';

export default function NewsLoader() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6 animate-pulse">
      <div className="flex items-center mb-4">
        <div className="w-16 h-4 bg-gray-200 rounded"></div>
        <div className="ml-4 w-24 h-4 bg-gray-200 rounded"></div>
      </div>
      
      <div className="h-8 bg-gray-200 rounded w-3/4 mb-6"></div>
      
      <div className="flex items-center mb-6">
        <div className="w-24 h-4 bg-gray-200 rounded"></div>
        <div className="mx-2 w-4 h-4 bg-gray-200 rounded-full"></div>
        <div className="w-20 h-4 bg-gray-200 rounded"></div>
      </div>
      
      <div className="h-64 bg-gray-200 rounded mb-6"></div>
      
      <div className="space-y-3 mb-6">
        <div className="h-4 bg-gray-200 rounded"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        <div className="h-4 bg-gray-200 rounded w-4/6"></div>
      </div>
      
      <div className="flex space-x-2 mb-6">
        <div className="w-20 h-6 bg-gray-200 rounded-full"></div>
        <div className="w-24 h-6 bg-gray-200 rounded-full"></div>
        <div className="w-28 h-6 bg-gray-200 rounded-full"></div>
      </div>
      
      <div className="flex items-center">
        <div className="w-16 h-8 bg-gray-200 rounded"></div>
        <div className="ml-4 flex space-x-2">
          <div className="w-20 h-6 bg-gray-200 rounded"></div>
          <div className="w-20 h-6 bg-gray-200 rounded"></div>
          <div className="w-20 h-6 bg-gray-200 rounded"></div>
        </div>
      </div>
    </div>
  );
}