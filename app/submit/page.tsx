import type { Metadata } from 'next';
import SubmissionForm from '@/components/forms/SubmissionForm';
import { Send } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Share Your Journey - Upepo Voices',
  description: 'Submit your tech story, experience, or insights to be featured on Upepo Voices',
};

export default function SubmitPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-indigo-50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-2xl mb-6 border-2 border-black dark:border-white">
            <Send className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-display font-bold gradient-text mb-4">
            Share Your Journey
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Your story matters. Share your experiences, insights, and journey in tech with our community.
          </p>
        </div>

        {/* Form */}
        <SubmissionForm />

        {/* Guidelines */}
        <div className="mt-12 card p-8">
          <h2 className="text-2xl font-display font-bold mb-4 text-gray-900 dark:text-white">
            Submission Guidelines
          </h2>
          <ul className="space-y-3 text-gray-600 dark:text-gray-300">
            <li className="flex items-start">
              <span className="text-primary-600 dark:text-primary-400 mr-2">✓</span>
              <span>Share authentic experiences and lessons learned</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 dark:text-primary-400 mr-2">✓</span>
              <span>Be respectful and inclusive in your language</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 dark:text-primary-400 mr-2">✓</span>
              <span>Include practical insights that can help others</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 dark:text-primary-400 mr-2">✓</span>
              <span>Photos and videos should be high quality and relevant</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 dark:text-primary-400 mr-2">✓</span>
              <span>We&apos;ll review your submission within 3-5 business days</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
