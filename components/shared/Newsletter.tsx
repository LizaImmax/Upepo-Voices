'use client';

import { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { CONTACT_EMAIL, mailtoHref } from '@/lib/site';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // No newsletter service yet: open the visitor's email app with a subscribe request.
    window.location.href = mailtoHref('Subscribe me to Upepo Voices', [['Email', email]]);
    setIsSubscribed(true);
    setIsSubmitting(false);
    setEmail('');
  };

  return (
    <section className="py-24 bg-gradient-to-br from-primary-900 via-indigo-900 to-primary-950 text-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-400 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl mb-6">
            <Mail className="w-8 h-8" />
          </div>

          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Join the Conversation
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Get weekly insights, stories, and tech talks delivered to your inbox. 
            Be part of a community that celebrates the human side of technology.
          </p>

          {!isSubscribed ? (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-6 py-4 rounded-xl bg-white/10 backdrop-blur-sm border-2 border-white/20 
                           focus:border-white focus:bg-white/20 focus:outline-none text-white placeholder-primary-200
                           transition-all"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-4 bg-white text-primary-700 rounded-xl font-semibold
                           hover:bg-primary-50 transition-all hover:scale-105 active:scale-95
                           disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>Subscribing...</>
                  ) : (
                    <>
                      Subscribe <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
              <p className="text-sm text-primary-200 mt-4">
                No spam, unsubscribe anytime. We respect your privacy.
              </p>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
            >
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="text-2xl font-display font-bold mb-2">Press Send to subscribe</h3>
              <p className="text-primary-100">Your email app should have opened with a subscribe request. If nothing opened, write to {CONTACT_EMAIL}.</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
