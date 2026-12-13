import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, User, ArrowRight, Filter } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Stories - Upepo Voices',
  description: 'Read inspiring stories from cloud and tech professionals sharing their journeys, challenges, and triumphs.',
};


// Add real stories here (or load them from Sanity). No sample people or numbers.
const stories: { id: number; title: string; excerpt: string; author: string; date: string; category: string; image: string; readTime: string }[] = [];

const categories = ['All', 'Spotlight', 'Interview', 'Tech Insights', 'Community'];

export default function StoriesPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-display font-bold gradient-text mb-4">
            Stories
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Authentic voices from the tech community sharing their journeys, challenges, and triumphs.
          </p>
        </div>

        {/* Filter Tabs */}
        {stories.length > 0 && <div className="flex flex-wrap items-center gap-3 mb-12 justify-center">
          <Filter className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          {categories.map((category) => (
            <button
              key={category}
              className={`px-6 py-2 rounded-lg font-semibold transition-all border-2 ${
                category === 'All'
                  ? 'bg-gradient-primary text-white border-black dark:border-white'
                  : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-black dark:border-white hover:bg-primary-50 dark:hover:bg-primary-950'
              }`}
            >
              {category}
            </button>
          ))}
        </div>}

        {/* Shown until the first real stories are published */}
        {stories.length === 0 && (
          <div className="card p-10 text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl font-display font-bold mb-3 text-gray-900 dark:text-white">The first stories are on their way</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Upepo Voices is just getting started. Be one of the first to share your journey with the community.
            </p>
            <Link href="/submit" className="btn-primary">Share your story</Link>
          </div>
        )}
        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories.map((story) => (
            <Link key={story.id} href={`/stories/${story.id}`} className="block group">
              <div className="card overflow-hidden h-full">
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-20 transition-opacity z-10"></div>
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary-700 dark:text-primary-400 z-20 border border-black dark:border-white">
                    {story.category}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-display font-bold mb-3 text-gray-900 dark:text-white group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
                    {story.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                    {story.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <User className="w-4 h-4" />
                        <span>{story.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{story.readTime}</span>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-primary-600 dark:text-primary-400 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
