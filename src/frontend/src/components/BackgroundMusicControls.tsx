import { useState, useRef, useEffect } from 'react';
import { Music, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';

export default function BackgroundMusicControls() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element
    const audio = new Audio('/assets/audio/background-music.mp3');
    audio.loop = true;
    audio.volume = volume;
    
    audio.addEventListener('error', () => {
      setHasError(true);
      setIsPlaying(false);
    });

    audioRef.current = audio;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = async () => {
    if (!audioRef.current || hasError) return;

    try {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        await audioRef.current.play();
        setIsPlaying(true);
      }
    } catch (error) {
      console.error('Audio playback failed:', error);
      setHasError(true);
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (values: number[]) => {
    const newVolume = values[0];
    setVolume(newVolume);
    if (newVolume > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  if (hasError) {
    return (
      <div className="fixed top-4 left-4 z-50 bg-muted/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
        <p className="text-xs text-muted-foreground flex items-center gap-2">
          <Music className="w-4 h-4" />
          <span>Music unavailable</span>
        </p>
      </div>
    );
  }

  return (
    <div className="fixed top-4 left-4 z-50">
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full shadow-lg transition-all duration-300">
        <div className="flex items-center gap-2 px-3 py-2">
          <Button
            onClick={togglePlay}
            size="sm"
            variant="ghost"
            className="rounded-full h-9 w-9 p-0"
            aria-label={isPlaying ? 'Pause music' : 'Play music'}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
          </Button>

          <Button
            onClick={() => setShowControls(!showControls)}
            size="sm"
            variant="ghost"
            className="rounded-full h-9 w-9 p-0"
            aria-label="Toggle volume controls"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </Button>

          {showControls && (
            <div className="flex items-center gap-2 animate-in fade-in slide-in-from-left-2 duration-200">
              <Slider
                value={[isMuted ? 0 : volume]}
                onValueChange={handleVolumeChange}
                max={1}
                step={0.1}
                className="w-20"
                aria-label="Volume"
              />
              <Button
                onClick={toggleMute}
                size="sm"
                variant="ghost"
                className="rounded-full h-9 w-9 p-0"
                aria-label={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
