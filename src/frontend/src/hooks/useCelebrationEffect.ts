import { useState, useCallback } from 'react';

export function useCelebrationEffect() {
  const [isPlaying, setIsPlaying] = useState(false);

  const startCelebration = useCallback(() => {
    setIsPlaying(true);
    
    // Auto-stop after 4 seconds
    const timer = setTimeout(() => {
      setIsPlaying(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return {
    isPlaying,
    startCelebration,
  };
}
