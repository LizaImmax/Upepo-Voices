import type { Metadata } from 'next';
import Link from 'next/link';
import { Play, Clock, Mic, Calendar } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Podcasts - Upepo Voices',
  description: 'From Cloud to Code - Audio journeys exploring the intersection of technology and humanity.',
};


// Add real podcasts here (or load them from Sanity). No sample people or numbers.
const podcasts: { id: number; title: string; description: string; episode: string; duration: string; guest: string; releaseDate: string; coverImage: string }[] = [];

export default function PodcastsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-indigo-50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-2xl mb-6 border-2 border-black dark:border-white">
            <Mic className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-display font-bold gradient-text mb-4">
            From Cloud to Code
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Audio journeys exploring the intersection of technology, innovation, and the people who make it happen.
          </p>
        </div>

        {/* Shown until the first real episodes are published */}
        {podcasts.length === 0 && (
          <div className="card p-10 text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl font-display font-bold mb-3 text-gray-900 dark:text-white">The first episodes are on their way</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Upepo Voices is just getting started. Have an idea, or want to be a guest? Tell us.
            </p>
            <Link href="/submit" className="btn-primary">Suggest a topic</Link>
          </div>
        )}

        {/* Podcasts List */}
        <div className="max-w-4xl mx-auto space-y-6">
          {podcasts.map((podcast) => (
            <div key={podcast.id} className="card p-6 hover:scale-102 transition-transform">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Cover */}
                <div className="relative w-full md:w-48 h-48 flex-shrink-0 rounded-xl overflow-hidden group border-2 border-black dark:border-white">
                  <div className="absolute inset-0 bg-gradient-primary opacity-30"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform cursor-pointer border-2 border-black">
                      <Play className="w-8 h-8 text-primary-600 ml-1" fill="currentColor" />
                    </div>
                  </div>
                  <Mic className="absolute bottom-4 right-4 w-10 h-10 text-white/80" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="text-sm font-bold text-primary-600 dark:text-primary-400 px-3 py-1 bg-primary-50 dark:bg-primary-950 rounded-full border border-primary-200 dark:border-primary-800">
                      {podcast.episode}
                    </span>
                    <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                      <Clock className="w-4 h-4" />
                      <span>{podcast.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                      <Calendar className="w-4 h-4" />
                      <span>{podcast.releaseDate}</span>
                    </div>
                  </div>

                  <h2 className="text-2xl font-display font-bold mb-3 text-gray-900 dark:text-white hover:text-primary-700 dark:hover:text-primary-400 transition-colors">
                    <Link href={`/podcasts/${podcast.id}`}>
                      {podcast.title}
                    </Link>
                  </h2>

                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {podcast.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      with <span className="font-semibold text-primary-700 dark:text-primary-400">{podcast.guest}</span>
                    </span>
                    <Link 
                      href={`/podcasts/${podcast.id}`}
                      className="btn-primary px-6 py-2 text-sm"
                    >
                      Listen Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Subscribe CTA */}
        <div className="mt-16 card p-8 text-center bg-gradient-primary text-white">
          <h2 className="text-3xl font-display font-bold mb-4">
            Never Miss an Episode
          </h2>
          <p className="text-lg mb-6 opacity-90">
            Subscribe to get notified when new episodes are released
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-white text-primary-700 rounded-lg font-semibold border-2 border-black hover:bg-gray-100 transition-all">
              Subscribe on Spotify
            </button>
            <button className="px-8 py-3 bg-white text-primary-700 rounded-lg font-semibold border-2 border-black hover:bg-gray-100 transition-all">
              Subscribe on Apple Podcasts
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
