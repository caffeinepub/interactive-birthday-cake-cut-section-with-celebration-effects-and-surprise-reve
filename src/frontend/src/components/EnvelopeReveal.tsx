import { useState } from 'react';
import { Mail, Heart, Sparkles } from 'lucide-react';

export default function EnvelopeReveal() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleEnvelope = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative w-full flex flex-col items-center gap-6">
      {/* Instruction hint */}
      {!isOpen && (
        <div className="text-center animate-bounce">
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 flex items-center gap-2 justify-center">
            <Mail className="w-5 h-5" />
            Click the envelope to reveal a special message
          </p>
        </div>
      )}

      {/* Envelope Container */}
      <div className="relative w-full max-w-md">
        <button
          onClick={toggleEnvelope}
          className="relative w-full aspect-[4/3] focus:outline-none focus:ring-4 focus:ring-pink-400/50 rounded-lg transition-all duration-300 hover:scale-105"
          aria-label={isOpen ? 'Close envelope' : 'Open envelope'}
          aria-expanded={isOpen}
        >
          {/* Envelope Body */}
          <div className="absolute inset-0 bg-gradient-to-br from-pink-100 to-purple-100 dark:from-pink-900/40 dark:to-purple-900/40 rounded-lg shadow-2xl border-2 border-pink-200 dark:border-pink-800">
            {/* Decorative seal (when closed) */}
            {!isOpen && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center shadow-lg animate-pulse">
                    <Heart className="w-8 h-8 text-white fill-current" />
                  </div>
                  <Sparkles className="absolute -top-2 -right-2 w-5 h-5 text-yellow-400 animate-spin" style={{ animationDuration: '3s' }} />
                </div>
              </div>
            )}

            {/* Envelope Flap */}
            <div
              className={`absolute top-0 left-0 w-full h-1/2 bg-gradient-to-br from-pink-200 to-purple-200 dark:from-pink-800/60 dark:to-purple-800/60 transition-all duration-700 ease-out origin-top border-b-2 border-pink-300 dark:border-pink-700 ${
                isOpen ? 'rotate-x-180 -translate-y-full opacity-80' : ''
              }`}
              style={{
                clipPath: 'polygon(0 0, 50% 60%, 100% 0)',
                transformStyle: 'preserve-3d',
              }}
            />

            {/* Message Content */}
            <div
              className={`absolute inset-0 flex items-center justify-center p-6 transition-all duration-700 ${
                isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
              }`}
            >
              <div className="bg-white/95 dark:bg-gray-900/95 rounded-lg p-6 shadow-inner max-h-full overflow-y-auto">
                <div className="text-center space-y-4">
                  <div className="flex justify-center gap-2 text-pink-500">
                    <Heart className="w-6 h-6 fill-current animate-pulse" />
                    <Sparkles className="w-6 h-6 fill-current animate-pulse delay-150" />
                    <Heart className="w-6 h-6 fill-current animate-pulse delay-300" />
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                    A Special Message for You 💌
                  </h3>
                  
                  <p className="font-handwritten text-base md:text-lg text-gray-800 dark:text-gray-200 leading-relaxed">
                    Vaishnavi, today is all about celebrating YOU! 🎉 Your presence in my life has been 
                    a gift I cherish every single day. May this year bring you endless joy, incredible 
                    adventures, and all the dreams your heart desires. You deserve nothing but the best, 
                    today and always. Keep shining bright, my wonderful friend! ✨🎂
                  </p>

                  <div className="pt-4 text-pink-500 font-handwritten text-lg">
                    With love and warmest wishes,
                    <br />
                    Your Friend 💖
                  </div>
                </div>
              </div>
            </div>
          </div>
        </button>

        {/* Tap hint for mobile */}
        {!isOpen && (
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
            Tap to open ✉️
          </div>
        )}
      </div>
    </div>
  );
}
