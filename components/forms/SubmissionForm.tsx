'use client';

import { useState } from 'react';
import { Upload, X, FileText, Video, Image as ImageIcon, Send, CheckCircle } from 'lucide-react';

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
  photo: File | null;
  video: File | null;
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
    photo: null,
    video: null,
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'photo' | 'video') => {
    const file = e.target.files?.[0] || null;
    setFormData((prev) => ({ ...prev, [type]: file }));
  };

  const removeFile = (type: 'photo' | 'video') => {
    setFormData((prev) => ({ ...prev, [type]: null }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        role: '',
        company: '',
        storyType: '',
        title: '',
        story: '',
        linkedin: '',
        twitter: '',
        photo: null,
        video: null,
      });
      setIsSubmitted(false);
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div className="card p-12 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full mb-6 border-2 border-green-500">
          <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
        </div>
        <h2 className="text-3xl font-display font-bold mb-4 text-gray-900 dark:text-white">
          Story Submitted Successfully!
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Thank you for sharing your journey with us. We&apos;ll review your submission and get back to you soon.
        </p>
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

      {/* File Uploads */}
      <div>
        <h2 className="text-2xl font-display font-bold mb-6 text-gray-900 dark:text-white">
          Media (Optional)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Photo Upload */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
              Profile Photo
            </label>
            {formData.photo ? (
              <div className="relative p-4 border-2 border-black dark:border-white rounded-lg bg-primary-50 dark:bg-primary-950/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <ImageIcon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    <span className="text-sm text-gray-700 dark:text-gray-300 truncate">
                      {formData.photo.name}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFile('photo')}
                    className="p-1 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition-colors"
                  >
                    <X className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </div>
            ) : (
              <label className="block p-8 border-2 border-dashed border-black dark:border-white rounded-lg text-center cursor-pointer hover:bg-primary-50 dark:hover:bg-primary-950/30 transition-colors">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Click to upload photo
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, 'photo')}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {/* Video Upload */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
              Video Introduction
            </label>
            {formData.video ? (
              <div className="relative p-4 border-2 border-black dark:border-white rounded-lg bg-primary-50 dark:bg-primary-950/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Video className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    <span className="text-sm text-gray-700 dark:text-gray-300 truncate">
                      {formData.video.name}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFile('video')}
                    className="p-1 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition-colors"
                  >
                    <X className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </div>
            ) : (
              <label className="block p-8 border-2 border-dashed border-black dark:border-white rounded-lg text-center cursor-pointer hover:bg-primary-50 dark:hover:bg-primary-950/30 transition-colors">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Click to upload video
                </span>
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => handleFileChange(e, 'video')}
                  className="hidden"
                />
              </label>
            )}
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              Max size: 100MB. Formats: MP4, MOV, AVI
            </p>
          </div>
        </div>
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
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Submit Your Story</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default SubmissionForm;
