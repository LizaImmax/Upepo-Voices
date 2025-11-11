import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, User, ArrowRight, Filter } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Stories - Upepo Voices',
  description: 'Read inspiring stories from cloud and tech professionals sharing their journeys, challenges, and triumphs.',
};

// Sample stories data
const stories = [
  {
    id: 1,
    title: 'From Junior Dev to Cloud Architect: A 5-Year Journey',
    excerpt: 'How I navigated the transition from traditional development to cloud engineering, and the lessons learned along the way.',
    author: 'Sarah Mitchell',
    date: '2024-11-10',
    category: 'Spotlight',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800',
    readTime: '8 min',
  },
  {
    id: 2,
    title: 'Building Resilient Systems: Lessons from Production Failures',
    excerpt: 'Real-world stories of outages, incident response, and how failures shaped our approach to system design.',
    author: 'Marcus Chen',
    date: '2024-11-08',
    category: 'Tech Insights',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800',
    readTime: '12 min',
  },
  {
    id: 3,
    title: 'The Human Side of DevOps: Fostering Collaboration',
    excerpt: 'Beyond tools and automation — how to build a culture where developers and operations teams thrive together.',
    author: 'Amara Okafor',
    date: '2024-11-05',
    category: 'Interview',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800',
    readTime: '10 min',
  },
  {
    id: 4,
    title: "Breaking Into Tech: A Self-Taught Developer's Story",
    excerpt: 'My path from non-technical background to landing my first dev role, without a CS degree.',
    author: 'James Rodriguez',
    date: '2024-11-03',
    category: 'Spotlight',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800',
    readTime: '15 min',
  },
  {
    id: 5,
    title: 'Migrating a Monolith to Microservices: Our Journey',
    excerpt: 'Lessons learned from breaking down a 10-year-old monolithic application into microservices.',
    author: 'Priya Sharma',
    date: '2024-10-28',
    category: 'Tech Insights',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    readTime: '14 min',
  },
  {
    id: 6,
    title: 'Leading with Empathy: My First Year as Engineering Manager',
    excerpt: 'The challenges and rewards of transitioning from individual contributor to people leadership.',
    author: 'Alex Thompson',
    date: '2024-10-25',
    category: 'Interview',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800',
    readTime: '11 min',
  },
];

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
        <div className="flex flex-wrap items-center gap-3 mb-12 justify-center">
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
        </div>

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

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="btn-secondary">
            Load More Stories
          </button>
        </div>
      </div>
    </div>
  );
}
