import Link from 'next/link';
import { videoData } from '@/data/videos';

export default function VideoPage() {
  return (
    <main className="container mx-auto px-4 py-6">
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <h1 className="text-2xl font-bold text-primary mb-2">Video Yangiliklar</h1>
        <p className="text-gray-600">Eng so'nggi video yangiliklar va reportajlar</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videoData.map((video) => (
          <div key={video.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="relative h-48">
              <img 
                src={video.thumbnail} 
                alt={video.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                {video.duration}
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-2 line-clamp-2">{video.title}</h3>
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">{video.summary}</p>
              <div className="flex justify-between items-center text-xs text-gray-500 mb-3">
                <span>{video.date}</span>
                <span>{video.views}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="inline-block bg-primary/10 text-primary text-xs px-2 py-1 rounded">
                  {video.category}
                </span>
                <span className="text-xs text-gray-500">
                  {video.author}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 text-center">
        <button className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
          Ko'proq yuklash
        </button>
      </div>
    </main>
  );
}