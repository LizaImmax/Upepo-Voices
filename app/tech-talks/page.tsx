import type { Metadata } from 'next';
import Link from 'next/link';
import { Video, Play, Clock, Calendar, Eye } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Tech Talks - Upepo Voices',
  description: 'Themed discussions on security, architecture, DevOps, and emerging cloud technologies.',
};

const techTalks = [
  {
    id: 1,
    title: 'Microservices Architecture: When and How to Use It',
    description: 'Understanding when microservices make sense for your project, common pitfalls, and best practices for implementation.',
    speaker: 'Sarah Mitchell',
    duration: '35:45',
    views: '12.5K',
    date: 'November 8, 2024',
    thumbnail: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800',
    tags: ['Architecture', 'Microservices', 'Best Practices'],
  },
  {
    id: 2,
    title: 'CI/CD Best Practices for Modern Teams',
    description: 'Automating your deployment pipeline with confidence, from testing strategies to zero-downtime deployments.',
    speaker: 'Marcus Chen',
    duration: '42:30',
    views: '18.2K',
    date: 'November 1, 2024',
    thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800',
    tags: ['DevOps', 'CI/CD', 'Automation'],
  },
  {
    id: 3,
    title: 'Zero Trust Security in Cloud Environments',
    description: 'Implementing zero trust principles, identity-based access control, and securing modern cloud infrastructure.',
    speaker: 'Priya Sharma',
    duration: '38:15',
    views: '15.8K',
    date: 'October 25, 2024',
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800',
    tags: ['Security', 'Cloud', 'Zero Trust'],
  },
  {
    id: 4,
    title: 'Kubernetes Networking Deep Dive',
    description: 'Understanding pods, services, ingress, and network policies in Kubernetes clusters.',
    speaker: 'Dr. James Rodriguez',
    duration: '45:20',
    views: '22.1K',
    date: 'October 18, 2024',
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800',
    tags: ['Kubernetes', 'Networking', 'Infrastructure'],
  },
  {
    id: 5,
    title: 'Observability: Monitoring, Logging, and Tracing',
    description: 'Building comprehensive observability into your applications with modern tools and practices.',
    speaker: 'Alex Thompson',
    duration: '40:10',
    views: '14.3K',
    date: 'October 11, 2024',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    tags: ['Observability', 'Monitoring', 'Best Practices'],
  },
];

export default function TechTalksPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-2xl mb-6 border-2 border-black dark:border-white">
            <Video className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-display font-bold gradient-text mb-4">
            Tech Talks
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Deep dives into security, architecture, DevOps, and emerging technologies with industry experts.
          </p>
        </div>

        {/* Tech Talks Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {techTalks.map((talk) => (
            <div key={talk.id} className="card overflow-hidden group">
              {/* Thumbnail */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-20 transition-opacity z-10"></div>
                <img
                  src={talk.thumbnail}
                  alt={talk.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div className="w-16 h-16 bg-white/90 dark:bg-gray-900/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform cursor-pointer border-2 border-black dark:border-white">
                    <Play className="w-8 h-8 text-primary-600 ml-1" fill="currentColor" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 flex items-center space-x-2 z-20">
                  <span className="px-3 py-1 bg-black/80 text-white text-xs font-semibold rounded-full flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{talk.duration}</span>
                  </span>
                  <span className="px-3 py-1 bg-black/80 text-white text-xs font-semibold rounded-full flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                    <span>{talk.views}</span>
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <Calendar className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <span className="text-sm text-gray-500 dark:text-gray-400">{talk.date}</span>
                </div>

                <h3 className="text-2xl font-display font-bold mb-3 text-gray-900 dark:text-white group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors">
                  <Link href={`/tech-talks/${talk.id}`}>
                    {talk.title}
                  </Link>
                </h3>

                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {talk.description}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    by <span className="font-semibold text-primary-700 dark:text-primary-400">{talk.speaker}</span>
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {talk.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-400 rounded-full text-xs font-semibold border border-primary-200 dark:border-primary-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 card p-8 text-center">
          <h2 className="text-3xl font-display font-bold mb-4 text-gray-900 dark:text-white">
            Want to Give a Tech Talk?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            Share your expertise with the community. We&apos;re always looking for speakers passionate about technology.
          </p>
          <Link href="/submit" className="btn-primary">
            Submit Your Talk Idea
          </Link>
        </div>
      </div>
    </div>
  );
}
