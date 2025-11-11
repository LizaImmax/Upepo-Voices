'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Clock, User, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const FeaturedContent = () => {
  // Placeholder data - will be replaced with Sanity CMS data
  const featuredStories = [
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
      category: 'Tech Talk',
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
  ];

  return (
    <section className="py-24 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 dark:text-white mb-2">Featured Stories</h2>
            <p className="text-gray-600 dark:text-gray-300">Handpicked voices from our community</p>
          </div>
          <Link href="/stories" className="btn-secondary hidden md:inline-flex">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredStories.map((story, index) => (
            <motion.article
              key={story.id}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.15,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <Link href={`/stories/${story.id}`} className="block group">
                <div className="card overflow-hidden h-full">
                  <div className="relative h-48 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-20 transition-opacity z-10"></div>
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary-700 z-20">
                      {story.category}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-display font-bold mb-3 text-gray-900 group-hover:text-primary-700 transition-colors line-clamp-2">
                      {story.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {story.excerpt}
                    </p>

                    <div className="flex items-center justify-between text-sm text-gray-500">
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
                      <ArrowRight className="w-5 h-5 text-primary-600 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-12 md:hidden">
          <Link href="/stories" className="btn-secondary">
            View All Stories
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedContent;
