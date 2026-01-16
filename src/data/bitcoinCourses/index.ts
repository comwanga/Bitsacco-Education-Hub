// Central export for all Bitcoin course modules

export * from './foundations';
export * from './protocol';
export * from './development';
export * from './lightning';
// Export resources separately to avoid name conflicts
export { 
  allResources, 
  getFreeResources, 
  getFeaturedResources, 
  searchResources, 
  learningPaths
} from './resources';
export type { ResourceCategory } from './resources';

import { bitcoinFoundationsModules } from './foundations';
import { bitcoinProtocolModules } from './protocol';
import { bitcoinDevelopmentModules } from './development';
import { lightningNetworkModules } from './lightning';

// Export all modules grouped by category
export {
  bitcoinFoundationsModules,
  bitcoinProtocolModules,
  bitcoinDevelopmentModules,
  lightningNetworkModules
};

// Combined array of all modules
export const allBitcoinModules = [
  ...bitcoinFoundationsModules,
  ...bitcoinProtocolModules,
  ...bitcoinDevelopmentModules,
  ...lightningNetworkModules
];

// Course tracks metadata
export const courseTracks = [
  {
    id: 'foundations',
    title: 'Bitcoin Foundations',
    description: 'Learn Bitcoin from inception to current stage - history, economics, and philosophy',
    modules: bitcoinFoundationsModules,
    estimatedHours: 8,
    difficulty: 'beginner' as const,
    icon: 'BookOpen',
    color: 'from-orange-600 to-red-600'
  },
  {
    id: 'protocol',
    title: 'Bitcoin Protocol',
    description: 'Master the technical architecture - blockchain, cryptography, consensus, and Script',
    modules: bitcoinProtocolModules,
    estimatedHours: 22,
    difficulty: 'intermediate' as const,
    icon: '🔗',
    color: 'from-blue-600 to-purple-600'
  },
  {
    id: 'development',
    title: 'Bitcoin Development',
    description: 'Build Bitcoin applications - wallets, transactions, and payment processing',
    modules: bitcoinDevelopmentModules,
    estimatedHours: 18,
    difficulty: 'advanced' as const,
    icon: '💻',
    color: 'from-cyan-600 to-blue-600'
  },
  {
    id: 'lightning',
    title: 'Lightning Network',
    description: 'Master Bitcoin\'s Layer 2 - payment channels, node operation, and Lightning development',
    modules: lightningNetworkModules,
    estimatedHours: 19,
    difficulty: 'advanced' as const,
    icon: 'Zap',
    color: 'from-yellow-500 to-orange-500'
  }
];

// Total course statistics
export const courseStats = {
  totalModules: allBitcoinModules.length,
  totalLessons: allBitcoinModules.reduce((sum, module) => sum + module.lessons.length, 0),
  totalHours: courseTracks.reduce((sum, track) => sum + track.estimatedHours, 0),
  totalResources: allBitcoinModules.reduce((sum, module) => 
    sum + module.lessons.reduce((lessonSum, lesson) => 
      lessonSum + (lesson.resources?.length || 0), 0
    ), 0
  )
};


