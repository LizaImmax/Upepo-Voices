'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-50 via-white to-indigo-100 dark:from-gray-950 dark:via-indigo-950 dark:to-gray-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300/20 dark:bg-primary-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-300/20 dark:bg-indigo-500/10 rounded-full blur-3xl animate-pulse animation-delay-200"></div>
        
        {/* Animated Clouds/Wind - SVG */}
        <svg className="absolute inset-0 w-full h-full opacity-30 dark:opacity-20" xmlns="http://www.w3.org/2000/svg">
          {/* Cloud 1 - Top */}
          <motion.g
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: ['-200', '100vw'], opacity: [0, 0.4, 0.4, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          >
            <ellipse cx="100" cy="80" rx="60" ry="30" fill="#0ea5e9" opacity="0.2" />
            <ellipse cx="140" cy="85" rx="50" ry="25" fill="#0ea5e9" opacity="0.15" />
            <ellipse cx="70" cy="90" rx="45" ry="20" fill="#0ea5e9" opacity="0.25" />
          </motion.g>
          
          {/* Cloud 2 - Middle */}
          <motion.g
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: ['-300', '100vw'], opacity: [0, 0.3, 0.3, 0] }}
            transition={{ duration: 35, repeat: Infinity, ease: 'linear', delay: 5 }}
          >
            <ellipse cx="200" cy="250" rx="80" ry="40" fill="#6366f1" opacity="0.2" />
            <ellipse cx="250" cy="260" rx="70" ry="35" fill="#6366f1" opacity="0.15" />
            <ellipse cx="160" cy="265" rx="60" ry="30" fill="#6366f1" opacity="0.2" />
          </motion.g>
          
          {/* Cloud 3 - Bottom */}
          <motion.g
            initial={{ x: -250, opacity: 0 }}
            animate={{ x: ['-250', '100vw'], opacity: [0, 0.35, 0.35, 0] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear', delay: 10 }}
          >
            <ellipse cx="150" cy="500" rx="70" ry="35" fill="#0ea5e9" opacity="0.18" />
            <ellipse cx="190" cy="510" rx="60" ry="30" fill="#0ea5e9" opacity="0.22" />
            <ellipse cx="120" cy="515" rx="50" ry="25" fill="#0ea5e9" opacity="0.15" />
          </motion.g>
          
          {/* Wind streaks */}
          <motion.path
            d="M 0 150 Q 200 140, 400 150"
            stroke="#0ea5e9"
            strokeWidth="2"
            fill="none"
            opacity="0.1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0, 1, 0], opacity: [0, 0.3, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M 0 350 Q 250 340, 500 350"
            stroke="#6366f1"
            strokeWidth="2"
            fill="none"
            opacity="0.1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0, 1, 0], opacity: [0, 0.25, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          />
          <motion.path
            d="M 0 550 Q 300 540, 600 550"
            stroke="#0ea5e9"
            strokeWidth="2"
            fill="none"
            opacity="0.1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0, 1, 0], opacity: [0, 0.2, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg mb-8 border-2 border-black dark:border-white">
            <Sparkles className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            <span className="text-sm font-semibold text-primary-700 dark:text-primary-300">
              Where Cloud Builders & Dreamers Share Their Journeys
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-display font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-indigo-600">Upepo Voices 🎙️</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
            A place where the voices of cloud and tech professionals are heard. 
            <span className="block mt-2 font-semibold text-primary-700 dark:text-primary-400">
              Wind carries voices — Upepo amplifies them.
            </span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/stories" className="btn-primary group">
              Explore Stories
              <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/submit" className="btn-secondary">
              Share Your Journey
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto">
            {[
              { number: '100+', label: 'Stories Shared' },
              { number: '50+', label: 'Podcast Episodes' },
              { number: '25+', label: 'Tech Talks' },
              { number: '1000+', label: 'Community Members' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 * index }}
                className="glass-card p-6"
              >
                <div className="text-3xl md:text-4xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-indigo-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
