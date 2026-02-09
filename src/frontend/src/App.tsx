import BirthdayCakeSection from './components/BirthdayCakeSection';
import BackgroundMusicControls from './components/BackgroundMusicControls';
import HeartfeltNote from './components/HeartfeltNote';
import EnvelopeReveal from './components/EnvelopeReveal';
import PhotoMemoriesSection from './components/PhotoMemoriesSection';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Background Music Controls - Always visible */}
      <BackgroundMusicControls />
      
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 space-y-16">
        {/* Heartfelt Note Section */}
        <section className="w-full max-w-3xl">
          <HeartfeltNote />
        </section>

        {/* Interactive Envelope Section */}
        <section className="w-full max-w-2xl">
          <EnvelopeReveal />
        </section>

        {/* Birthday Cake Section */}
        <section className="w-full">
          <BirthdayCakeSection />
        </section>

        {/* Photo Memories Section */}
        <section className="w-full max-w-6xl">
          <PhotoMemoriesSection />
        </section>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-sm text-gray-600 dark:text-gray-400">
        <p>
          © 2026. Built with <span className="text-pink-500">♥</span> using{' '}
          <a
            href="https://caffeine.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-pink-500 hover:text-pink-600 dark:hover:text-pink-400 transition-colors underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
