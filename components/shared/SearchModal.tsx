'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, X, FileText, Mic, Video, TrendingUp, Filter } from 'lucide-react';
import Link from 'next/link';

interface SearchResult {
  id: number;
  title: string;
  type: 'story' | 'podcast' | 'tech-talk';
  excerpt: string;
  href: string;
  author?: string;
  date?: string;
  category?: string;
}

// Placeholder data - will be replaced with real data from Sanity CMS
const allContent: SearchResult[] = [
  {
    id: 1,
    title: 'From Junior Dev to Cloud Architect: A 5-Year Journey',
    type: 'story',
    excerpt: 'How I navigated the transition from traditional development to cloud engineering...',
    href: '/stories/1',
  },
  {
    id: 2,
    title: 'Building Resilient Systems: Lessons from Production Failures',
    type: 'story',
    excerpt: 'Real-world stories of outages, incident response, and system design...',
    href: '/stories/2',
  },
  {
    id: 3,
    title: 'The Human Side of DevOps: Fostering Collaboration',
    type: 'story',
    excerpt: 'Beyond tools and automation — building culture where teams thrive...',
    href: '/stories/3',
  },
  {
    id: 4,
    title: 'Scaling Teams and Infrastructure with Kubernetes',
    type: 'podcast',
    excerpt: 'A conversation about orchestrating containerized workloads at scale...',
    href: '/podcasts/1',
  },
  {
    id: 5,
    title: 'Security First: Building Trust in Cloud Applications',
    type: 'podcast',
    excerpt: 'Exploring zero-trust architecture and identity management...',
    href: '/podcasts/2',
  },
  {
    id: 6,
    title: 'Microservices Architecture: When and How',
    type: 'tech-talk',
    excerpt: 'Understanding when microservices make sense for your project...',
    href: '/tech-talks/1',
  },
  {
    id: 7,
    title: 'CI/CD Best Practices for Modern Teams',
    type: 'tech-talk',
    excerpt: 'Automating your deployment pipeline with confidence...',
    href: '/tech-talks/2',
  },
];

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchModal = ({ isOpen, onClose }: SearchModalProps) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (query.trim()) {
      let filtered = allContent.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.excerpt.toLowerCase().includes(query.toLowerCase()) ||
          (item.author && item.author.toLowerCase().includes(query.toLowerCase()))
      );
      
      // Apply type filter
      if (selectedType !== 'all') {
        filtered = filtered.filter(item => item.type === selectedType);
      }
      
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query, selectedType]);

  const getIcon = (type: SearchResult['type']) => {
    switch (type) {
      case 'story':
        return <FileText className="w-5 h-5" />;
      case 'podcast':
        return <Mic className="w-5 h-5" />;
      case 'tech-talk':
        return <Video className="w-5 h-5" />;
    }
  };

  const getTypeLabel = (type: SearchResult['type']) => {
    switch (type) {
      case 'story':
        return 'Story';
      case 'podcast':
        return 'Podcast';
      case 'tech-talk':
        return 'Tech Talk';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative min-h-screen flex items-start justify-center pt-16 pb-20 px-4">
        <div className="relative w-full max-w-3xl">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border-2 border-black dark:border-white overflow-hidden">
            {/* Search Input */}
            <div className="p-6 border-b-2 border-black dark:border-white">
              <div className="flex items-center space-x-4 mb-4">
                <Search className="w-6 h-6 text-gray-400" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search stories, podcasts, tech talks..."
                  className="flex-1 text-lg bg-transparent border-none outline-none text-gray-900 dark:text-white placeholder-gray-400"
                />
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`p-2 rounded-lg transition-colors ${showFilters ? 'bg-primary-100 dark:bg-primary-900 text-primary-600' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
                >
                  <Filter className="w-5 h-5" />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              
              {/* Filters */}
              {showFilters && (
                <div className="flex gap-2 flex-wrap pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => setSelectedType('all')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedType === 'all'
                        ? 'bg-primary-500 text-white border-2 border-black dark:border-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    All Content
                  </button>
                  <button
                    onClick={() => setSelectedType('story')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedType === 'story'
                        ? 'bg-primary-500 text-white border-2 border-black dark:border-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    <FileText className="w-4 h-4 inline mr-1" />
                    Stories
                  </button>
                  <button
                    onClick={() => setSelectedType('podcast')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedType === 'podcast'
                        ? 'bg-primary-500 text-white border-2 border-black dark:border-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Mic className="w-4 h-4 inline mr-1" />
                    Podcasts
                  </button>
                  <button
                    onClick={() => setSelectedType('tech-talk')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedType === 'tech-talk'
                        ? 'bg-primary-500 text-white border-2 border-black dark:border-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Video className="w-4 h-4 inline mr-1" />
                    Tech Talks
                  </button>
                </div>
              )}
            </div>

            {/* Results */}
            <div className="max-h-[500px] overflow-y-auto">
              {query.trim() === '' ? (
                <div className="p-12 text-center">
                  <TrendingUp className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400">
                    Start typing to search across all content
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2 justify-center">
                    <span className="px-3 py-1 bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-400 rounded-full text-sm border border-primary-200 dark:border-primary-800">
                      Kubernetes
                    </span>
                    <span className="px-3 py-1 bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-400 rounded-full text-sm border border-primary-200 dark:border-primary-800">
                      DevOps
                    </span>
                    <span className="px-3 py-1 bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-400 rounded-full text-sm border border-primary-200 dark:border-primary-800">
                      Cloud Architecture
                    </span>
                  </div>
                </div>
              ) : results.length > 0 ? (
                <div className="divide-y-2 divide-gray-100 dark:divide-gray-800">
                  {results.map((result) => (
                    <Link
                      key={result.id}
                      href={result.href}
                      onClick={onClose}
                      className="block p-6 hover:bg-primary-50 dark:hover:bg-primary-950/30 transition-colors group"
                    >
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center text-white border-2 border-black dark:border-white group-hover:scale-110 transition-transform">
                          {getIcon(result.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wide">
                              {getTypeLabel(result.type)}
                            </span>
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                            {result.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                            {result.excerpt}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center">
                  <Search className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400">
                    No results found for &quot;{query}&quot;
                  </p>
                  <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
                    Try different keywords or browse our categories
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
