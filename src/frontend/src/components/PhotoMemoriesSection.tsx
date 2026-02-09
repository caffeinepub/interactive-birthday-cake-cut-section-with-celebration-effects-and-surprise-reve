import { Heart, Camera } from 'lucide-react';
import { useState } from 'react';

const memories = [
  {
    src: '/assets/generated/memory-1.dim_900x900.png',
    alt: 'Beautiful memory together',
    caption: 'Cherished Moments',
  },
  {
    src: '/assets/generated/memory-2.dim_900x900.png',
    alt: 'Special times shared',
    caption: 'Unforgettable Times',
  },
  {
    src: '/assets/generated/memory-3.dim_900x900.png',
    alt: 'Wonderful memories',
    caption: 'Forever Friends',
  },
];

export default function PhotoMemoriesSection() {
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());

  const handleImageLoad = (index: number) => {
    setLoadedImages((prev) => new Set(prev).add(index));
  };

  const handleImageError = (index: number) => {
    setLoadedImages((prev) => new Set(prev).add(index));
  };

  return (
    <div className="w-full py-12">
      <div className="text-center mb-12 space-y-4">
        <div className="flex items-center justify-center gap-3">
          <Camera className="w-8 h-8 text-pink-500" />
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Our Beautiful Memories
          </h2>
          <Heart className="w-8 h-8 text-pink-500 fill-current animate-pulse" />
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Moments we've shared, memories we'll treasure forever 📸✨
        </p>
      </div>

      {/* Polaroid-style collage */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 max-w-5xl mx-auto px-4">
        {memories.map((memory, index) => (
          <div
            key={index}
            className="group relative animate-in fade-in slide-in-from-bottom-4 duration-700"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            {/* Polaroid frame */}
            <div className="bg-white dark:bg-gray-800 p-4 pb-16 shadow-2xl transform transition-all duration-300 hover:scale-105 hover:rotate-2 hover:shadow-3xl">
              {/* Photo */}
              <div className="relative aspect-square bg-gray-200 dark:bg-gray-700 overflow-hidden">
                {!loadedImages.has(index) && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 border-4 border-pink-400 border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
                <img
                  src={memory.src}
                  alt={memory.alt}
                  onLoad={() => handleImageLoad(index)}
                  onError={() => handleImageError(index)}
                  className={`w-full h-full object-cover transition-opacity duration-500 ${
                    loadedImages.has(index) ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-pink-500/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                  <Heart className="w-8 h-8 text-white fill-current animate-pulse" />
                </div>
              </div>

              {/* Caption */}
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <p className="font-handwritten text-lg text-gray-700 dark:text-gray-300">
                  {memory.caption}
                </p>
              </div>

              {/* Decorative tape effect */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-16 h-6 bg-pink-200/60 dark:bg-pink-800/40 rotate-0 shadow-sm" />
            </div>

            {/* Floating hearts decoration */}
            <div className="absolute -top-4 -right-4 text-pink-400 animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Heart className="w-6 h-6 fill-current" />
            </div>
          </div>
        ))}
      </div>

      {/* Bottom decoration */}
      <div className="mt-12 flex justify-center gap-3 text-pink-400">
        <Heart className="w-5 h-5 fill-current animate-pulse" />
        <Heart className="w-6 h-6 fill-current animate-pulse delay-150" />
        <Heart className="w-5 h-5 fill-current animate-pulse delay-300" />
      </div>
    </div>
  );
}
