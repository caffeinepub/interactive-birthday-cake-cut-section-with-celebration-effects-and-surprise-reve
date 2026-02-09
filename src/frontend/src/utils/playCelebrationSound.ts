export function playCelebrationSound() {
  try {
    // Create AudioContext
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    // Create a simple celebratory melody using oscillators
    const playNote = (frequency: number, startTime: number, duration: number) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = frequency;
      oscillator.type = 'sine';
      
      // Envelope
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(0.3, startTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
      
      oscillator.start(startTime);
      oscillator.stop(startTime + duration);
    };

    // Play a cheerful melody (C major arpeggio + celebration)
    const now = audioContext.currentTime;
    const notes = [
      { freq: 523.25, time: 0, duration: 0.15 },    // C5
      { freq: 659.25, time: 0.1, duration: 0.15 },  // E5
      { freq: 783.99, time: 0.2, duration: 0.15 },  // G5
      { freq: 1046.50, time: 0.3, duration: 0.25 }, // C6
      { freq: 783.99, time: 0.5, duration: 0.1 },   // G5
      { freq: 1046.50, time: 0.6, duration: 0.3 },  // C6
    ];

    notes.forEach(note => {
      playNote(note.freq, now + note.time, note.duration);
    });

  } catch (error) {
    console.warn('Audio playback not supported or failed:', error);
  }
}
