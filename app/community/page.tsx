import type { Metadata } from 'next';
import { Users } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Community - Upepo Voices',
  description: 'Celebrating contributors, learners, and changemakers in the tech ecosystem.',
};

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-indigo-50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-2xl mb-6 border-2 border-black dark:border-white">
            <Users className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-display font-bold gradient-text mb-4">
            Community
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Celebrating the amazing people who make Upepo Voices a vibrant home for tech professionals.
          </p>
        </div>

        <div className="card p-8 text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-2xl font-display font-bold mb-3 text-gray-900 dark:text-white">Our first community members will be featured here</h2>
          <p className="text-gray-600 dark:text-gray-300">
            We only feature real people, with their permission. Share a story, a talk or a podcast idea and you could be one of the first.
          </p>
        </div>

        {/* Join Community CTA */}
        <div className="card p-12 text-center bg-gradient-primary text-white">
          <Users className="w-16 h-16 mx-auto mb-6 opacity-90" />
          <h2 className="text-4xl font-display font-bold mb-4">
            Join the Community
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Connect with fellow tech professionals, share your experiences, and be part of a movement 
            that celebrates the human side of technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/submit" 
              className="px-8 py-4 bg-white text-primary-700 rounded-lg font-semibold border-2 border-black hover:bg-gray-100 transition-all text-lg"
            >
              Share Your Story
            </Link>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-all text-lg">
              Join Newsletter
            </button>
          </div>
        </div>

        {/* Community Guidelines */}
        <div className="mt-16 card p-8">
          <h2 className="text-2xl font-display font-bold mb-6 text-gray-900 dark:text-white">
            Community Guidelines
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center border border-green-500">
                <span className="text-green-600 dark:text-green-400">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  Be Respectful & Inclusive
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Treat everyone with respect. Embrace diversity and different perspectives.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center border border-green-500">
                <span className="text-green-600 dark:text-green-400">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  Share Authentic Experiences
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Be genuine in sharing your journey, including both successes and challenges.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center border border-green-500">
                <span className="text-green-600 dark:text-green-400">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  Support Others
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Engage constructively, offer help, and celebrate others&apos; achievements.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center border border-green-500">
                <span className="text-green-600 dark:text-green-400">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  Keep Learning
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Stay curious, ask questions, and embrace continuous growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
