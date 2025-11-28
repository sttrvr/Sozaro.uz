import React from 'react';
import LoadingSpinner from '@/components/LoadingSpinner';

interface PageLoaderProps {
  message?: string;
}

export default function PageLoader({ message = 'Sayt yuklanmoqda...' }: PageLoaderProps) {
  return (
    <div className="fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50">
      <div className="text-center">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-primary mb-2">Sozaro.uz</h1>
          <p className="text-gray-600">Yangiliklar portali</p>
        </div>
        <LoadingSpinner size="lg" message={message} />
      </div>
    </div>
  );
}