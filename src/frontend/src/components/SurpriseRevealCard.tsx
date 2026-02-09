import { Gift } from 'lucide-react';

export default function SurpriseRevealCard() {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-gradient-to-br from-pink-50 to-purple-50 dark:from-pink-950/20 dark:to-purple-950/20 rounded-3xl shadow-xl overflow-hidden border-2 border-pink-200/50 dark:border-pink-800/50">
        <div className="p-6 sm:p-8 space-y-6">
          {/* Header */}
          <div className="flex items-center gap-3 justify-center">
            <Gift className="w-8 h-8 text-pink-500" />
            <h2 className="text-2xl sm:text-3xl font-bold text-transparent bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text">
              A Special Surprise
            </h2>
          </div>

          {/* Image Placeholder */}
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg">
            <img
              src="/assets/generated/surprise-placeholder.dim_900x600.png"
              alt="Birthday surprise"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Message */}
          <div className="text-center space-y-3 px-4">
            <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
              🌟 Here's to another year of amazing adventures, beautiful memories, and dreams coming true! 🌟
            </p>
            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 italic">
              You deserve all the happiness in the world. Keep shining bright! ✨
            </p>
          </div>

          {/* Decorative Elements */}
          <div className="flex justify-center gap-4 text-3xl">
            <span className="animate-bounce" style={{ animationDelay: '0ms' }}>🎈</span>
            <span className="animate-bounce" style={{ animationDelay: '150ms' }}>🎉</span>
            <span className="animate-bounce" style={{ animationDelay: '300ms' }}>🎁</span>
            <span className="animate-bounce" style={{ animationDelay: '450ms' }}>🎊</span>
          </div>
        </div>
      </div>
    </div>
  );
}
