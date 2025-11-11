'use client';

import Link from 'next/link';
import { Mic, Video, MessageSquare, Users, Star, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Categories = () => {
  const categories = [
    {
      icon: MessageSquare,
      title: 'Interviews & Conversations',
      description: 'Deep dives with tech professionals sharing their experiences, challenges, and triumphs.',
      href: '/stories?category=interviews',
      color: 'from-purple-500 to-indigo-600',
      count: '45+ stories',
    },
    {
      icon: Mic,
      title: 'Podcast Series',
      description: '"From Cloud to Code" - Audio journeys exploring the intersection of technology and humanity.',
      href: '/podcasts',
      color: 'from-indigo-500 to-violet-600',
      count: '50+ episodes',
    },
    {
      icon: Video,
      title: 'Tech Talks',
      description: 'Themed discussions on security, architecture, DevOps, and emerging cloud technologies.',
      href: '/tech-talks',
      color: 'from-violet-500 to-purple-600',
      count: '25+ talks',
    },
    {
      icon: Star,
      title: 'Spotlight Stories',
      description: 'Personal journeys, career advice, and inspiring paths from developers to cloud architects.',
      href: '/stories?category=spotlight',
      color: 'from-fuchsia-500 to-purple-600',
      count: '30+ spotlights',
    },
    {
      icon: Users,
      title: 'Community Highlights',
      description: 'Celebrating contributors, learners, and changemakers in the tech ecosystem.',
      href: '/community',
      color: 'from-pink-500 to-indigo-600',
      count: '1000+ members',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-primary-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-950 dark:to-indigo-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold text-gray-900 dark:text-white mb-4"
          >
            Explore Our Voices
          </motion.h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover stories, insights, and conversations across multiple formats
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={category.href} className="block group">
                <div className="card p-8 h-full hover:scale-105 transition-all duration-300 relative overflow-hidden">
                  {/* Background gradient on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                  
                  <div className={`w-14 h-14 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <category.icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-display font-bold mb-3 text-gray-900 group-hover:text-primary-700 transition-colors">
                    {category.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {category.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-primary-600">
                      {category.count}
                    </span>
                    <ArrowRight className="w-5 h-5 text-primary-600 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
