'use client';

import { Target, Users, Lightbulb, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const Mission = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To amplify the voices of tech professionals, cloud engineers, and dreamers, creating a platform where experiences inspire innovation.',
      color: 'from-purple-500 to-indigo-600',
    },
    {
      icon: Users,
      title: 'Community First',
      description: 'Building a warm, inclusive space where every story matters and every voice contributes to the collective knowledge.',
      color: 'from-indigo-500 to-purple-600',
    },
    {
      icon: Lightbulb,
      title: 'Innovation & Learning',
      description: 'Bridging the gap between cloud technology and human experience through compelling stories and insights.',
      color: 'from-violet-500 to-purple-600',
    },
    {
      icon: Heart,
      title: 'Human Connection',
      description: 'Technology is built by people. We celebrate the humans behind the code, the dreamers behind the clouds.',
      color: 'from-fuchsia-500 to-indigo-600',
    },
  ];

  return (
    <section className="py-24 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold text-gray-900 dark:text-white mb-4"
          >
            Our Purpose
          </motion.h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Upepo Voices is more than a platform — it&apos;s a movement to humanize technology 
            and empower professionals to share their authentic journeys.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card p-8 hover:scale-105 transition-transform duration-300"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                <value.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4 text-gray-900">
                {value.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Mission;
