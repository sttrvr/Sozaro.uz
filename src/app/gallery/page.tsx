import Link from 'next/link';
import { galleryData } from '@/data/gallery';

export default function GalleryPage() {
  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Foto Galereya</h1>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {galleryData.map((image) => (
          <div key={image.id} className="aspect-square overflow-hidden rounded-lg group relative">
            <img 
              src={image.image} 
              alt={image.title} 
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-end p-2">
              <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-300 w-full">
                <h3 className="text-white text-sm font-medium line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {image.title}
                </h3>
                <div className="flex justify-between items-center mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="inline-block bg-primary/80 text-white text-xs px-2 py-1 rounded">
                    {image.category}
                  </span>
                  <span className="text-white text-xs">
                    {image.date}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 text-center">
        <button className="btn-primary">
          Ko'proq yuklash
        </button>
      </div>
    </main>
  );
}