'use client';

import Link from 'next/link';
import { Play, Mic, Clock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const LatestPodcasts = () => {
  // Placeholder data - will be replaced with Sanity CMS data
  const podcasts = [
    {
      id: 1,
      title: 'Scaling Teams and Infrastructure with Kubernetes',
      description: 'A conversation with a platform engineering lead about their journey orchestrating containerized workloads at scale.',
      episode: 'Episode 42',
      duration: '45:32',
      guest: 'Dr. James Rodriguez',
      releaseDate: '2024-11-09',
      coverImage: 'https://images.unsplash.com/photo-1�590069261209-f8e0b8b4a1d6?w=400',
    },
    {
      id: 2,
      title: 'Security First: Building Trust in Cloud Applications',
      description: 'Exploring zero-trust architecture, identity management, and the evolving landscape of cloud security.',
      episode: 'Episode 41',
      duration: '52:18',
      guest: 'Priya Sharma',
      releaseDate: '2024-11-02',
      coverImage: 'https://images.unsplash.com/photo-1589149098258-3e9102cd63d3?w=400',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-primary-50 via-indigo-50 to-white dark:from-gray-900 dark:via-indigo-950 dark:to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 dark:text-white mb-2">Latest Podcasts</h2>
            <p className="text-gray-600 dark:text-gray-300">From Cloud to Code — Audio journeys</p>
          </div>
          <Link href="/podcasts" className="btn-secondary hidden md:inline-flex">
            All Episodes
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {podcasts.map((podcast, index) => (
            <motion.div
              key={podcast.id}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="card p-6 hover:scale-105 transition-transform">
                <div className="flex gap-6">
                  {/* Podcast Cover */}
                  <div className="relative w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-primary opacity-30"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform cursor-pointer">
                        <Play className="w-6 h-6 text-primary-600 ml-1" fill="currentColor" />
                      </div>
                    </div>
                    <Mic className="absolute bottom-3 right-3 w-8 h-8 text-white/80" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-sm font-semibold text-primary-600">
                        {podcast.episode}
                      </span>
                      <span className="text-gray-400">•</span>
                      <div className="flex items-center space-x-1 text-sm text-gray-500">
                        <Clock className="w-4 h-4" />
                        <span>{podcast.duration}</span>
                      </div>
                    </div>

                    <h3 className="text-xl font-display font-bold mb-2 text-gray-900 hover:text-primary-700 transition-colors">
                      <Link href={`/podcasts/${podcast.id}`}>
                        {podcast.title}
                      </Link>
                    </h3>

                    <p className="text-gray-600 mb-3 line-clamp-2">
                      {podcast.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">
                        with <span className="font-semibold text-primary-700">{podcast.guest}</span>
                      </span>
                      <Link 
                        href={`/podcasts/${podcast.id}`}
                        className="text-primary-600 hover:text-primary-700 font-semibold text-sm flex items-center gap-1"
                      >
                        Listen <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12 md:hidden">
          <Link href="/podcasts" className="btn-secondary">
            All Episodes
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LatestPodcasts;
