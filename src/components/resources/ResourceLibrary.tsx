import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Book,
  Video,
  Headphones,
  Wrench,
  FileText,
  Users,
  Search,
  Filter,
  Star,
  ExternalLink,
  Tag,
  DollarSign,
  Award
} from 'lucide-react';
import {
  allResources,
  getFreeResources,
  getFeaturedResources,
  searchResources,
  learningPaths,
  ResourceCategory
} from '../../data/bitcoinCourses/resources';

const ResourceLibrary: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ResourceCategory | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');
  const [showFreeOnly, setShowFreeOnly] = useState(false);
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);

  const categories: Array<{ id: ResourceCategory | 'all'; label: string; icon: React.ReactNode; color: string }> = [
    { id: 'all', label: 'All Resources', icon: <Star />, color: 'bg-purple-500' },
    { id: 'books', label: 'Books', icon: <Book />, color: 'bg-blue-500' },
    { id: 'courses', label: 'Courses', icon: <Award />, color: 'bg-green-500' },
    { id: 'documentation', label: 'Documentation', icon: <FileText />, color: 'bg-yellow-500' },
    { id: 'tools', label: 'Tools', icon: <Wrench />, color: 'bg-red-500' },
    { id: 'videos', label: 'Videos', icon: <Video />, color: 'bg-pink-500' },
    { id: 'podcasts', label: 'Podcasts', icon: <Headphones />, color: 'bg-indigo-500' },
    { id: 'community', label: 'Community', icon: <Users />, color: 'bg-orange-500' },
  ];

  const filteredResources = useMemo(() => {
    let filtered = allResources;

    // Search filter
    if (searchQuery) {
      filtered = searchResources(searchQuery);
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(r => r.category === selectedCategory);
    }

    // Difficulty filter
    if (selectedDifficulty !== 'all') {
      filtered = filtered.filter(r => r.difficulty === selectedDifficulty || r.difficulty === 'all');
    }

    // Free filter
    if (showFreeOnly) {
      filtered = filtered.filter(r => r.free);
    }

    // Featured filter
    if (showFeaturedOnly) {
      filtered = filtered.filter(r => r.featured);
    }

    return filtered;
  }, [searchQuery, selectedCategory, selectedDifficulty, showFreeOnly, showFeaturedOnly]);

  const getCategoryIcon = (category: ResourceCategory) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.icon : <FileText />;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'text-green-400';
      case 'intermediate': return 'text-yellow-400';
      case 'advanced': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <Book className="w-10 h-10 text-orange-500" />
            Bitcoin Resource Library
          </h1>
          <p className="text-gray-400 text-lg">
            Curated collection of the best Bitcoin learning resources - all free and open
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search resources by title, description, or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-400" />
            <h2 className="text-lg font-semibold text-white">Filters</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Category Filter */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as ResourceCategory | 'all')}
                className="w-full bg-gray-700 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.label}</option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">Difficulty</label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value as any)}
                className="w-full bg-gray-700 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="all">All Levels</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>

            {/* Toggles */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">Options</label>
              <div className="flex flex-col gap-2">
                <label className="flex items-center text-white cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showFreeOnly}
                    onChange={(e) => setShowFreeOnly(e.target.checked)}
                    className="mr-2"
                  />
                  <DollarSign className="w-4 h-4 mr-1 text-green-400" />
                  Free Only
                </label>
                <label className="flex items-center text-white cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showFeaturedOnly}
                    onChange={(e) => setShowFeaturedOnly(e.target.checked)}
                    className="mr-2"
                  />
                  <Star className="w-4 h-4 mr-1 text-yellow-400" />
                  Featured Only
                </label>
              </div>
            </div>

            {/* Results Count */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">Results</label>
              <div className="bg-gray-700 rounded-lg px-3 py-2 text-center">
                <span className="text-2xl font-bold text-orange-400">{filteredResources.length}</span>
                <p className="text-xs text-gray-400">resources found</p>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Paths */}
        <div className="bg-gradient-to-r from-orange-500/20 to-yellow-500/20 rounded-xl p-6 border border-orange-500/30 mb-8">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Award className="w-6 h-6 text-orange-400" />
            Recommended Learning Paths
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(learningPaths).map(([key, path]) => (
              <div key={key} className="bg-gray-800/50 rounded-lg p-4">
                <h3 className="font-semibold text-white capitalize mb-2">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </h3>
                <p className="text-sm text-gray-400">{path.length} resources</p>
              </div>
            ))}
          </div>
        </div>

        {/* Resource Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource, index) => (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`bg-gray-800 rounded-xl border border-gray-700 overflow-hidden hover:border-orange-500 transition-all ${
                resource.featured ? 'ring-2 ring-orange-500/50' : ''
              }`}
            >
              {/* Card Header */}
              <div className={`p-4 ${resource.featured ? 'bg-gradient-to-r from-orange-500/20 to-yellow-500/20' : ''}`}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {getCategoryIcon(resource.category)}
                    {resource.featured && (
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    )}
                  </div>
                  {resource.rating && (
                    <div className="flex items-center gap-1 text-yellow-400">
                      <Star className="w-4 h-4 fill-yellow-400" />
                      <span className="text-sm font-semibold">{resource.rating}</span>
                    </div>
                  )}
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{resource.title}</h3>
                {resource.author && (
                  <p className="text-sm text-gray-400 mb-2">by {resource.author}</p>
                )}
                <p className="text-sm text-gray-300 mb-3">{resource.description}</p>

                {/* Metadata */}
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(resource.difficulty)} bg-gray-700`}>
                    {resource.difficulty}
                  </span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${resource.free ? 'text-green-400 bg-green-500/20' : 'text-gray-400 bg-gray-700'}`}>
                    {resource.free ? 'Free' : 'Paid'}
                  </span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {resource.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="px-2 py-1 bg-gray-700 rounded text-xs text-gray-300 flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {tag}
                    </span>
                  ))}
                  {resource.tags.length > 3 && (
                    <span className="px-2 py-1 bg-gray-700 rounded text-xs text-gray-400">
                      +{resource.tags.length - 3}
                    </span>
                  )}
                </div>

                {/* Action Button */}
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white rounded-lg px-4 py-2 flex items-center justify-center gap-2 transition-colors"
                >
                  View Resource
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredResources.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-500 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No resources found</h3>
            <p className="text-gray-400">Try adjusting your filters or search query</p>
          </div>
        )}

        {/* Footer Stats */}
        <div className="mt-12 bg-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-orange-400">{allResources.length}</div>
              <div className="text-sm text-gray-400">Total Resources</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-400">{getFreeResources().length}</div>
              <div className="text-sm text-gray-400">Free Resources</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-yellow-400">{getFeaturedResources().length}</div>
              <div className="text-sm text-gray-400">Featured</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-400">{categories.length - 1}</div>
              <div className="text-sm text-gray-400">Categories</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourceLibrary;
