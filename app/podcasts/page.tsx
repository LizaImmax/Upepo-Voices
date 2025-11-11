import type { Metadata } from 'next';
import Link from 'next/link';
import { Play, Clock, Mic, Calendar } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Podcasts - Upepo Voices',
  description: 'From Cloud to Code - Audio journeys exploring the intersection of technology and humanity.',
};

const podcasts = [
  {
    id: 1,
    title: 'Scaling Teams and Infrastructure with Kubernetes',
    description: 'A conversation with a platform engineering lead about their journey orchestrating containerized workloads at scale.',
    episode: 'Episode 42',
    duration: '45:32',
    guest: 'Dr. James Rodriguez',
    releaseDate: 'November 9, 2024',
    coverImage: 'https://images.unsplash.com/photo-1590069261209-f8e0b8b4a1d6?w=400',
  },
  {
    id: 2,
    title: 'Security First: Building Trust in Cloud Applications',
    description: 'Exploring zero-trust architecture, identity management, and the evolving landscape of cloud security.',
    episode: 'Episode 41',
    duration: '52:18',
    guest: 'Priya Sharma',
    releaseDate: 'November 2, 2024',
    coverImage: 'https://images.unsplash.com/photo-1589149098258-3e9102cd63d3?w=400',
  },
  {
    id: 3,
    title: 'From Monolith to Microservices: A Transformation Story',
    description: 'Real experiences and lessons from migrating legacy systems to modern microservices architecture.',
    episode: 'Episode 40',
    duration: '48:15',
    guest: 'Marcus Chen',
    releaseDate: 'October 26, 2024',
    coverImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400',
  },
  {
    id: 4,
    title: 'The Future of Serverless Computing',
    description: 'Discussing trends, best practices, and real-world use cases for serverless architectures.',
    episode: 'Episode 39',
    duration: '41:22',
    guest: 'Sarah Mitchell',
    releaseDate: 'October 19, 2024',
    coverImage: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=400',
  },
];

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
