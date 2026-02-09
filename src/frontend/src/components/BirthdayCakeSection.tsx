import { useState } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import CelebrationOverlay from './CelebrationOverlay';
import SurpriseRevealCard from './SurpriseRevealCard';
import { useCelebrationEffect } from '../hooks/useCelebrationEffect';
import { playCelebrationSound } from '../utils/playCelebrationSound';

export default function BirthdayCakeSection() {
  const [isCut, setIsCut] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showHiddenMessage, setShowHiddenMessage] = useState(false);
  const { isPlaying, startCelebration } = useCelebrationEffect();

  const handleSliceClick = () => {
    if (isCut) return;
    
    setIsCut(true);
    startCelebration();
    
    // Show hidden message after a short delay
    setTimeout(() => {
      setShowHiddenMessage(true);
    }, 800);
    
    if (soundEnabled) {
      playCelebrationSound();
    }
  };

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center px-4 py-8 overflow-hidden">
      {/* Sound Toggle */}
      <div className="absolute top-4 right-4 z-20 flex items-center gap-2 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-pink-500 dark:hover:text-pink-400 transition-colors"
          aria-label={soundEnabled ? 'Disable sound' : 'Enable sound'}
        >
          {soundEnabled ? (
            <Volume2 className="w-5 h-5" />
          ) : (
            <VolumeX className="w-5 h-5" />
          )}
          <span className="hidden sm:inline">Sound</span>
        </button>
      </div>

      {/* Celebration Overlay */}
      {isPlaying && <CelebrationOverlay />}

      {/* Cake Container */}
      <div className="relative flex flex-col items-center gap-8 max-w-2xl w-full">
        {/* Cake SVG */}
        <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
          <svg
            viewBox="0 0 400 400"
            className="w-full h-full drop-shadow-2xl"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Cake Base - Bottom Layer */}
            <ellipse
              cx="200"
              cy="320"
              rx="140"
              ry="20"
              fill="oklch(0.85 0.08 320)"
              opacity="0.3"
            />
            
            {/* Cake Bottom Tier */}
            <path
              d="M 60 280 Q 60 260 80 260 L 320 260 Q 340 260 340 280 L 340 320 Q 340 340 320 340 L 80 340 Q 60 340 60 320 Z"
              fill="oklch(0.92 0.06 340)"
              stroke="oklch(0.88 0.08 340)"
              strokeWidth="2"
            />
            
            {/* Frosting Bottom */}
            <path
              d="M 80 260 Q 90 250 100 260 Q 110 270 120 260 Q 130 250 140 260 Q 150 270 160 260 Q 170 250 180 260 Q 190 270 200 260 Q 210 250 220 260 Q 230 270 240 260 Q 250 250 260 260 Q 270 270 280 260 Q 290 250 300 260 Q 310 270 320 260"
              fill="none"
              stroke="oklch(0.95 0.08 350)"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Cake Middle Tier */}
            <path
              d="M 90 200 Q 90 185 105 185 L 295 185 Q 310 185 310 200 L 310 260 Q 310 275 295 275 L 105 275 Q 90 275 90 260 Z"
              fill="oklch(0.90 0.07 330)"
              stroke="oklch(0.86 0.09 330)"
              strokeWidth="2"
            />
            
            {/* Frosting Middle */}
            <path
              d="M 105 185 Q 115 175 125 185 Q 135 195 145 185 Q 155 175 165 185 Q 175 195 185 185 Q 195 175 205 185 Q 215 195 225 185 Q 235 175 245 185 Q 255 195 265 185 Q 275 175 285 185 Q 290 190 295 185"
              fill="none"
              stroke="oklch(0.93 0.09 340)"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Cake Top Tier */}
            <path
              d="M 120 125 Q 120 112 132 112 L 268 112 Q 280 112 280 125 L 280 185 Q 280 198 268 198 L 132 198 Q 120 198 120 185 Z"
              fill="oklch(0.88 0.08 320)"
              stroke="oklch(0.84 0.10 320)"
              strokeWidth="2"
            />
            
            {/* Frosting Top */}
            <path
              d="M 132 112 Q 142 102 152 112 Q 162 122 172 112 Q 182 102 192 112 Q 202 122 212 112 Q 222 102 232 112 Q 242 122 252 112 Q 262 102 268 112"
              fill="none"
              stroke="oklch(0.91 0.10 330)"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Decorative Details */}
            <circle cx="140" cy="150" r="4" fill="oklch(0.75 0.15 10)" />
            <circle cx="200" cy="145" r="4" fill="oklch(0.75 0.15 10)" />
            <circle cx="260" cy="150" r="4" fill="oklch(0.75 0.15 10)" />
            <circle cx="110" cy="230" r="5" fill="oklch(0.75 0.15 350)" />
            <circle cx="200" cy="225" r="5" fill="oklch(0.75 0.15 350)" />
            <circle cx="290" cy="230" r="5" fill="oklch(0.75 0.15 350)" />

            {/* Candles */}
            {[160, 200, 240].map((x, i) => (
              <g key={i}>
                {/* Candle stick */}
                <rect
                  x={x - 3}
                  y="85"
                  width="6"
                  height="27"
                  rx="1"
                  fill="oklch(0.95 0.05 60)"
                  stroke="oklch(0.85 0.08 60)"
                  strokeWidth="1"
                />
                {/* Wick */}
                <line
                  x1={x}
                  y1="85"
                  x2={x}
                  y2="78"
                  stroke="oklch(0.3 0 0)"
                  strokeWidth="1.5"
                />
                {/* Flame */}
                <ellipse
                  cx={x}
                  cy="73"
                  rx="5"
                  ry="8"
                  fill="oklch(0.85 0.15 60)"
                  className="animate-pulse"
                />
                <ellipse
                  cx={x}
                  cy="75"
                  rx="3"
                  ry="5"
                  fill="oklch(0.95 0.12 80)"
                  className="animate-pulse"
                />
              </g>
            ))}

            {/* Cake Slice - Interactive */}
            <g
              onClick={handleSliceClick}
              className={`cursor-pointer transition-all duration-700 ease-out ${
                isCut ? 'translate-x-16 translate-y-8 opacity-90' : 'hover:opacity-80'
              }`}
              style={{
                transformOrigin: '200px 280px',
              }}
            >
              {/* Slice Shadow */}
              {isCut && (
                <path
                  d="M 200 280 L 340 280 L 340 320 Q 340 340 320 340 L 200 340 Z"
                  fill="oklch(0.7 0.05 320)"
                  opacity="0.2"
                />
              )}
              
              {/* Slice Body */}
              <path
                d="M 200 280 L 340 280 L 340 320 Q 340 340 320 340 L 200 340 Z"
                fill="oklch(0.92 0.06 340)"
                stroke="oklch(0.88 0.08 340)"
                strokeWidth="2"
                className={!isCut ? 'hover:fill-[oklch(0.94_0.07_340)]' : ''}
              />
              
              {/* Slice Frosting Edge */}
              <path
                d="M 200 280 L 200 340"
                stroke="oklch(0.95 0.08 350)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              
              {/* Slice Top Frosting */}
              <path
                d="M 200 280 Q 220 270 240 280 Q 260 290 280 280 Q 300 270 320 280"
                fill="none"
                stroke="oklch(0.95 0.08 350)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          </svg>

          {/* Tap Hint */}
          {!isCut && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-pink-500/90 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg animate-bounce">
              Tap the slice! 🍰
            </div>
          )}
        </div>

        {/* Hidden Message from Slice */}
        {isCut && showHiddenMessage && (
          <div className="relative w-full max-w-lg animate-in fade-in slide-in-from-right-8 duration-1000">
            <div className="bg-gradient-to-br from-pink-100 to-purple-100 dark:from-pink-900/40 dark:to-purple-900/40 rounded-2xl p-6 shadow-2xl border-2 border-pink-300 dark:border-pink-700">
              <div className="flex items-start gap-3">
                <Sparkles className="w-6 h-6 text-pink-500 flex-shrink-0 mt-1 animate-pulse" />
                <p className="font-handwritten text-lg md:text-xl text-gray-800 dark:text-gray-200 leading-relaxed">
                  Happy Birthday, Vaishnavi 🎂💖 This is just a small piece of how special you are to me.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Birthday Message */}
        {isCut && (
          <div className="w-full text-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text text-transparent leading-tight">
              Happy Birthday, Vaishnavi! 🎂✨
            </h1>
            <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 max-w-xl mx-auto leading-relaxed px-4">
              May your life be filled with sweetness, laughter, and unforgettable moments.
            </p>
          </div>
        )}

        {/* Surprise Reveal */}
        {isCut && (
          <div className="w-full animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
            <SurpriseRevealCard />
          </div>
        )}
      </div>
    </div>
  );
}
