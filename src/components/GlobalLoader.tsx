'use client';

import React from 'react';
import { useLoadingContext } from '@/contexts/LoadingContext';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function GlobalLoader() {
  const { isLoading } = useLoadingContext();

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <LoadingSpinner size="lg" color="text-white" message="Iltimos kuting..." />
    </div>
  );
}