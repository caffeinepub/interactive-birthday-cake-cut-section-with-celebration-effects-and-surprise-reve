import { Heart } from 'lucide-react';

export default function HeartfeltNote() {
  return (
    <div className="relative w-full">
      <div className="bg-gradient-to-br from-pink-50/80 to-purple-50/80 dark:from-pink-950/30 dark:to-purple-950/30 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl border border-pink-200/50 dark:border-pink-800/30">
        {/* Decorative hearts */}
        <div className="absolute -top-3 -left-3 text-pink-400 animate-pulse">
          <Heart className="w-6 h-6 fill-current" />
        </div>
        <div className="absolute -top-2 -right-2 text-purple-400 animate-pulse delay-150">
          <Heart className="w-5 h-5 fill-current" />
        </div>
        <div className="absolute -bottom-3 left-1/4 text-pink-300 animate-pulse delay-300">
          <Heart className="w-4 h-4 fill-current" />
        </div>

        <div className="text-center space-y-6">
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Dear Vaishnavi 💖
          </h2>
          
          <p className="font-handwritten text-lg md:text-xl leading-relaxed text-gray-800 dark:text-gray-200 max-w-2xl mx-auto">
            On this special day, I want you to know how incredibly grateful I am to have you in my life. 
            Our friendship has been a beautiful journey filled with laughter, shared dreams, and countless 
            unforgettable memories that I treasure deeply. You bring so much light, warmth, and joy into 
            every moment we share. Your kindness, your smile, and your genuine heart make the world a 
            better place. Thank you for being such an amazing friend, for always being there, and for 
            making life so much more meaningful. You are truly special, and I hope this birthday brings 
            you all the happiness, love, and wonderful surprises you deserve. Here's to many more years 
            of friendship, adventures, and beautiful memories together! 🎂✨
          </p>

          <div className="flex justify-center gap-2 text-pink-400">
            <Heart className="w-5 h-5 fill-current animate-pulse" />
            <Heart className="w-5 h-5 fill-current animate-pulse delay-150" />
            <Heart className="w-5 h-5 fill-current animate-pulse delay-300" />
          </div>
        </div>
      </div>
    </div>
  );
}
