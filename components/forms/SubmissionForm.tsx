'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FileText, Video, Image as ImageIcon, Send, CheckCircle } from 'lucide-react';
import { CONTACT_EMAIL, mailtoHref } from '@/lib/site';

interface FormData {
  name: string;
  email: string;
  role: string;
  company: string;
  storyType: string;
  title: string;
  story: string;
  linkedin: string;
  twitter: string;
  videoLink: string;
  consent: boolean;
}

const SubmissionForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    role: '',
    company: '',
    storyType: '',
    title: '',
    story: '',
    linkedin: '',
    twitter: '',
    videoLink: '',
    consent: false,
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) return;
    setIsSubmitting(true);
    window.location.href = mailtoHref(`Upepo Voices story: ${formData.title}`, [
      ['Name', formData.name],
      ['Email', formData.email],
      ['Role', formData.role],
      ['Company', formData.company],
      ['Story type', formData.storyType],
      ['Title', formData.title],
      ['Story', formData.story],
      ['LinkedIn', formData.linkedin],
      ['Twitter/X', formData.twitter],
      ['Video link', formData.videoLink],
      ['Publication release', 'I agree to the Upepo Voices publication release (/release).'],
      ['Photo', 'Attached (if any).'],
    ]);
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="card p-12 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full mb-6 border-2 border-green-500">
          <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
        </div>
        <h2 className="text-3xl font-display font-bold mb-4 text-gray-900 dark:text-white">
          Almost done: press Send
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Your email app should have opened with your story filled in. Attach your photo if you have one, then press Send.
        </p>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          If nothing opened, email your story to{' '}
          <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
        <button type="button" onClick={() => setIsSubmitted(false)} className="underline text-sm text-gray-600 dark:text-gray-300">
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card p-8 space-y-8">
      {/* Personal Information */}
      <div>
        <h2 className="text-2xl font-display font-bold mb-6 text-gray-900 dark:text-white flex items-center">
          <FileText className="w-6 h-6 mr-2 text-primary-600 dark:text-primary-400" />
          Personal Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 rounded-lg border-2 border-black dark:border-white bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 rounded-lg border-2 border-black dark:border-white bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label htmlFor="role" className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
              Current Role <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="role"
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 rounded-lg border-2 border-black dark:border-white bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
              placeholder="Cloud Engineer"
            />
          </div>
          <div>
            <label htmlFor="company" className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
              Company/Organization
            </label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-lg border-2 border-black dark:border-white bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
              placeholder="Tech Company Inc."
            />
          </div>
        </div>
      </div>

      {/* Story Details */}
      <div>
        <h2 className="text-2xl font-display font-bold mb-6 text-gray-900 dark:text-white">
          Your Story
        </h2>
        <div className="space-y-6">
          <div>
            <label htmlFor="storyType" className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
              Story Type <span className="text-red-500">*</span>
            </label>
            <select
              id="storyType"
              name="storyType"
              value={formData.storyType}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 rounded-lg border-2 border-black dark:border-white bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
            >
              <option value="">Select a category</option>
              <option value="interview">Interview/Conversation</option>
              <option value="spotlight">Spotlight Story</option>
              <option value="tech-talk">Tech Talk Idea</option>
              <option value="community">Community Highlight</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="title" className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
              Story Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 rounded-lg border-2 border-black dark:border-white bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
              placeholder="My Journey from Developer to Cloud Architect"
            />
          </div>

          <div>
            <label htmlFor="story" className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
              Your Story <span className="text-red-500">*</span>
            </label>
            <textarea
              id="story"
              name="story"
              value={formData.story}
              onChange={handleInputChange}
              required
              rows={8}
              className="w-full px-4 py-3 rounded-lg border-2 border-black dark:border-white bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all resize-none"
              placeholder="Share your journey, challenges, lessons learned, and advice for others..."
            />
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Minimum 200 words. Be authentic and share practical insights.
            </p>
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div>
        <h2 className="text-2xl font-display font-bold mb-6 text-gray-900 dark:text-white">
          Social Links (Optional)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="linkedin" className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
              LinkedIn URL
            </label>
            <input
              type="url"
              id="linkedin"
              name="linkedin"
              value={formData.linkedin}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-lg border-2 border-black dark:border-white bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
              placeholder="https://linkedin.com/in/username"
            />
          </div>
          <div>
            <label htmlFor="twitter" className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
              Twitter/X Handle
            </label>
            <input
              type="text"
              id="twitter"
              name="twitter"
              value={formData.twitter}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-lg border-2 border-black dark:border-white bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
              placeholder="@username"
            />
          </div>
        </div>
      </div>

      {/* Media */}
      <div>
        <h2 className="text-2xl font-display font-bold mb-6 text-gray-900 dark:text-white flex items-center">
          <ImageIcon className="w-6 h-6 mr-2 text-primary-600 dark:text-primary-400" />
          Photo and video (optional)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 border-2 border-dashed border-black dark:border-white rounded-lg text-sm text-gray-600 dark:text-gray-300">
            <p className="font-semibold text-gray-800 dark:text-gray-100 mb-1">Photo</p>
            When your email app opens, attach a photo of yourself to the email before you press Send.
          </div>
          <div>
            <label htmlFor="videoLink" className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300 flex items-center">
              <Video className="w-4 h-4 mr-1" /> Video introduction link
            </label>
            <input
              type="url"
              id="videoLink"
              name="videoLink"
              value={formData.videoLink}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-lg border-2 border-black dark:border-white bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
              placeholder="https://drive.google.com/... or an unlisted YouTube link"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              Videos are too large for email. Share a link to it instead (Google Drive, Dropbox or unlisted YouTube).
            </p>
          </div>
        </div>
      </div>

      {/* Consent and publication release */}
      <div className="p-5 rounded-lg border-2 border-black dark:border-white bg-primary-50 dark:bg-primary-950/30">
        <label htmlFor="consent" className="flex items-start gap-3 text-sm text-gray-800 dark:text-gray-200">
          <input
            type="checkbox"
            id="consent"
            name="consent"
            checked={formData.consent}
            onChange={(e) => setFormData((prev) => ({ ...prev, consent: e.target.checked }))}
            required
            className="mt-1 w-5 h-5 flex-none accent-primary-600"
          />
          <span>
            <strong>I agree to the <Link href="/release" className="underline">publication release</Link>.</strong>{' '}
            This is my own story. I give Upepo Voices permission to publish it, with light edits for length and clarity,
            together with my name, role and any photo or video I send. I can ask for it to be changed or taken down at any time.
            My details are handled as described in the <Link href="/privacy" className="underline">privacy policy</Link>.
          </span>
        </label>
      </div>

      {/* Submit Button */}
      <div className="flex justify-center pt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary flex items-center space-x-2 px-12 py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Opening your email app...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Send your story</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default SubmissionForm;
