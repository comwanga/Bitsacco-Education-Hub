// Comprehensive Bitcoin Resource Library
// Curated books, courses, tools, documentation, and community resources

export interface Resource {
  id: string;
  title: string;
  description: string;
  category: ResourceCategory;
  type: ResourceType;
  url: string;
  author?: string;
  free: boolean;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'all';
  tags: string[];
  rating?: number;
  featured?: boolean;
}

export type ResourceCategory =
  | 'books'
  | 'courses'
  | 'documentation'
  | 'tools'
  | 'videos'
  | 'podcasts'
  | 'articles'
  | 'community'
  | 'research';

export type ResourceType =
  | 'book'
  | 'online-course'
  | 'video-series'
  | 'tutorial'
  | 'documentation'
  | 'tool'
  | 'podcast'
  | 'article'
  | 'forum'
  | 'newsletter'
  | 'research-paper';

// === ESSENTIAL BOOKS ===
export const essentialBooks: Resource[] = [
  {
    id: 'bitcoin-standard',
    title: 'The Bitcoin Standard',
    description: 'The decentralized alternative to central banking. Explores the history of money, economics of sound money, and Bitcoin\'s role as the hardest money ever created.',
    category: 'books',
    type: 'book',
    url: 'https://saifedean.com/thebitcoinstandard/',
    author: 'Saifedean Ammous',
    free: false,
    difficulty: 'beginner',
    tags: ['economics', 'history', 'sound-money', 'austrian-economics'],
    rating: 5,
    featured: true
  },
  {
    id: 'mastering-bitcoin',
    title: 'Mastering Bitcoin',
    description: 'The technical Bible of Bitcoin. Comprehensive guide to Bitcoin protocol, cryptography, and development. Essential for developers.',
    category: 'books',
    type: 'book',
    url: 'https://github.com/bitcoinbook/bitcoinbook',
    author: 'Andreas M. Antonopoulos',
    free: true,
    difficulty: 'intermediate',
    tags: ['technical', 'development', 'protocol', 'comprehensive'],
    rating: 5,
    featured: true
  },
  {
    id: 'programming-bitcoin',
    title: 'Programming Bitcoin',
    description: 'Learn how to program Bitcoin from scratch. Build your own Bitcoin library in Python. Perfect for developers who want to truly understand Bitcoin.',
    category: 'books',
    type: 'book',
    url: 'https://programmingbitcoin.com/',
    author: 'Jimmy Song',
    free: false,
    difficulty: 'advanced',
    tags: ['development', 'python', 'hands-on', 'technical'],
    rating: 5,
    featured: true
  },
  {
    id: 'mastering-lightning',
    title: 'Mastering the Lightning Network',
    description: 'Complete guide to Lightning Network. From fundamentals to running nodes to building Lightning apps.',
    category: 'books',
    type: 'book',
    url: 'https://github.com/lnbook/lnbook',
    author: 'Andreas M. Antonopoulos, Olaoluwa Osuntokun, René Pickhardt',
    free: true,
    difficulty: 'intermediate',
    tags: ['lightning', 'layer-2', 'scaling', 'development'],
    rating: 5,
    featured: true
  },
  {
    id: 'blocksize-war',
    title: 'The Blocksize War',
    description: 'The battle for control of Bitcoin\'s protocol. Essential history of Bitcoin\'s governance and the block size debate.',
    category: 'books',
    type: 'book',
    url: 'https://www.amazon.com/Blocksize-War-controls-Bitcoins-protocol/dp/B08YQMC2WM',
    author: 'Jonathan Bier',
    free: false,
    difficulty: 'intermediate',
    tags: ['history', 'governance', 'scaling', 'politics'],
    rating: 5,
    featured: true
  },
  {
    id: 'layered-money',
    title: 'Layered Money',
    description: 'From Gold and Dollars to Bitcoin and Central Bank Digital Currencies. Understanding money through its layers.',
    category: 'books',
    type: 'book',
    url: 'https://www.layeredmoney.com/',
    author: 'Nik Bhatia',
    free: false,
    difficulty: 'intermediate',
    tags: ['economics', 'monetary-theory', 'history', 'cbdc'],
    rating: 4.5
  },
  {
    id: 'digital-gold',
    title: 'Digital Gold',
    description: 'The untold story of Bitcoin. Journalistic account of Bitcoin\'s early days and the characters who shaped it.',
    category: 'books',
    type: 'book',
    url: 'https://www.amazon.com/Digital-Gold-Bitcoin-Millionaires-Reinvent/dp/006236250X',
    author: 'Nathaniel Popper',
    free: false,
    difficulty: 'beginner',
    tags: ['history', 'story', 'early-days', 'non-technical'],
    rating: 4.5
  },
  {
    id: 'book-of-satoshi',
    title: 'The Book of Satoshi',
    description: 'Collected writings of Bitcoin creator Satoshi Nakamoto. Every email and forum post, organized and annotated.',
    category: 'books',
    type: 'book',
    url: 'https://www.amazon.com/Book-Satoshi-Collected-Writings-Nakamoto/dp/0996061312',
    author: 'Phil Champagne',
    free: false,
    difficulty: 'all',
    tags: ['satoshi', 'history', 'primary-source', 'philosophy'],
    rating: 4.5
  }
];

// === ONLINE COURSES ===
export const onlineCourses: Resource[] = [
  {
    id: 'mit-bitcoin',
    title: 'MIT Bitcoin and Cryptocurrency Technologies',
    description: 'Free course from MIT covering Bitcoin fundamentals, cryptography, consensus, and blockchain applications.',
    category: 'courses',
    type: 'online-course',
    url: 'https://ocw.mit.edu/courses/15-s12-blockchain-and-money-fall-2018/',
    author: 'Gary Gensler',
    free: true,
    difficulty: 'intermediate',
    tags: ['academic', 'comprehensive', 'mit', 'video-lectures'],
    rating: 5,
    featured: true
  },
  {
    id: 'chaincode-seminars',
    title: 'Chaincode Labs Seminars',
    description: 'Technical seminars by leading Bitcoin developers. Deep dives into Bitcoin Core, Lightning, and protocol development.',
    category: 'courses',
    type: 'video-series',
    url: 'https://learning.chaincode.com/',
    author: 'Chaincode Labs',
    free: true,
    difficulty: 'advanced',
    tags: ['technical', 'development', 'expert-level', 'bitcoin-core'],
    rating: 5,
    featured: true
  },
  {
    id: 'saylor-bitcoin',
    title: 'Saylor Academy - Bitcoin for Everybody',
    description: 'Free comprehensive course on Bitcoin for all skill levels. From basics to advanced topics.',
    category: 'courses',
    type: 'online-course',
    url: 'https://learn.saylor.org/course/view.php?id=500',
    author: 'Saylor Academy',
    free: true,
    difficulty: 'beginner',
    tags: ['comprehensive', 'free', 'structured', 'beginner-friendly'],
    rating: 4.5,
    featured: true
  },
  {
    id: 'btc-learning-command-line',
    title: 'Learning Bitcoin from the Command Line',
    description: 'Comprehensive tutorial for Bitcoin Core. Learn by doing through command-line exercises.',
    category: 'courses',
    type: 'tutorial',
    url: 'https://github.com/BlockchainCommons/Learning-Bitcoin-from-the-Command-Line',
    author: 'Blockchain Commons',
    free: true,
    difficulty: 'intermediate',
    tags: ['practical', 'bitcoin-core', 'hands-on', 'cli'],
    rating: 5
  }
];

// === DOCUMENTATION & REFERENCES ===
export const documentation: Resource[] = [
  {
    id: 'bitcoin-org-dev-docs',
    title: 'Bitcoin.org Developer Documentation',
    description: 'Official Bitcoin protocol documentation. Reference guide for developers.',
    category: 'documentation',
    type: 'documentation',
    url: 'https://developer.bitcoin.org/',
    free: true,
    difficulty: 'intermediate',
    tags: ['official', 'reference', 'protocol', 'comprehensive'],
    rating: 5,
    featured: true
  },
  {
    id: 'bitcoin-whitepaper',
    title: 'Bitcoin: A Peer-to-Peer Electronic Cash System',
    description: 'The original Bitcoin whitepaper by Satoshi Nakamoto. 9 pages that changed the world.',
    category: 'documentation',
    type: 'research-paper',
    url: 'https://bitcoin.org/bitcoin.pdf',
    author: 'Satoshi Nakamoto',
    free: true,
    difficulty: 'intermediate',
    tags: ['whitepaper', 'satoshi', 'original', 'must-read'],
    rating: 5,
    featured: true
  },
  {
    id: 'bolt-specs',
    title: 'Lightning Network BOLT Specifications',
    description: 'Official Lightning Network protocol specifications. The BOLTs (Basis of Lightning Technology).',
    category: 'documentation',
    type: 'documentation',
    url: 'https://github.com/lightning/bolts',
    free: true,
    difficulty: 'advanced',
    tags: ['lightning', 'protocol', 'specifications', 'technical'],
    rating: 5,
    featured: true
  },
  {
    id: 'bitcoin-optech',
    title: 'Bitcoin Optech',
    description: 'Bitcoin Operations Technology Group. Weekly newsletter and documentation of Bitcoin tech.',
    category: 'documentation',
    type: 'newsletter',
    url: 'https://bitcoinops.org/',
    free: true,
    difficulty: 'advanced',
    tags: ['technical', 'weekly', 'newsletter', 'up-to-date'],
    rating: 5,
    featured: true
  },
  {
    id: 'bips',
    title: 'Bitcoin Improvement Proposals (BIPs)',
    description: 'Official Bitcoin improvement proposals. How Bitcoin evolves through community consensus.',
    category: 'documentation',
    type: 'documentation',
    url: 'https://github.com/bitcoin/bips',
    free: true,
    difficulty: 'advanced',
    tags: ['bips', 'protocol', 'improvements', 'technical'],
    rating: 5
  }
];

// === DEVELOPER TOOLS ===
export const developerTools: Resource[] = [
  {
    id: 'bitcoin-core',
    title: 'Bitcoin Core',
    description: 'The reference Bitcoin node implementation. Essential for development and running a full node.',
    category: 'tools',
    type: 'tool',
    url: 'https://bitcoincore.org/',
    free: true,
    difficulty: 'intermediate',
    tags: ['node', 'core', 'essential', 'open-source'],
    rating: 5,
    featured: true
  },
  {
    id: 'bitcoinjs-lib',
    title: 'BitcoinJS',
    description: 'Bitcoin JavaScript library for node.js and browsers. Build Bitcoin apps in JavaScript/TypeScript.',
    category: 'tools',
    type: 'tool',
    url: 'https://github.com/bitcoinjs/bitcoinjs-lib',
    free: true,
    difficulty: 'intermediate',
    tags: ['javascript', 'library', 'development', 'transactions'],
    rating: 5,
    featured: true
  },
  {
    id: 'btcpay-server',
    title: 'BTCPay Server',
    description: 'Self-hosted Bitcoin payment processor. Accept Bitcoin payments without third parties.',
    category: 'tools',
    type: 'tool',
    url: 'https://btcpayserver.org/',
    free: true,
    difficulty: 'intermediate',
    tags: ['payments', 'merchant', 'self-hosted', 'lightning'],
    rating: 5,
    featured: true
  },
  {
    id: 'mempool-space',
    title: 'Mempool.space',
    description: 'Best Bitcoin block explorer with real-time mempool visualization. Open source.',
    category: 'tools',
    type: 'tool',
    url: 'https://mempool.space/',
    free: true,
    difficulty: 'beginner',
    tags: ['explorer', 'visualization', 'mempool', 'free'],
    rating: 5,
    featured: true
  },
  {
    id: 'polar',
    title: 'Polar - Lightning Network Testing',
    description: 'One-click Lightning Network for local app development and testing.',
    category: 'tools',
    type: 'tool',
    url: 'https://lightningpolar.com/',
    free: true,
    difficulty: 'intermediate',
    tags: ['lightning', 'testing', 'development', 'docker'],
    rating: 5
  },
  {
    id: 'bitcoin-cli',
    title: 'Bitcoin CLI Cheat Sheet',
    description: 'Comprehensive Bitcoin Core command-line reference. Every RPC command explained.',
    category: 'tools',
    type: 'documentation',
    url: 'https://github.com/ChristopherA/Learning-Bitcoin-from-the-Command-Line/blob/master/A1_0_Appendix_Bitcoin_Core_Commands.md',
    free: true,
    difficulty: 'intermediate',
    tags: ['cli', 'reference', 'commands', 'bitcoin-core'],
    rating: 4.5
  }
];

// === VIDEO RESOURCES ===
export const videoResources: Resource[] = [
  {
    id: 'aantonop-youtube',
    title: 'Andreas Antonopoulos YouTube Channel',
    description: 'The Bitcoin educator. Hundreds of talks on Bitcoin, Lightning, and cryptocurrency.',
    category: 'videos',
    type: 'video-series',
    url: 'https://www.youtube.com/@aantonop',
    author: 'Andreas M. Antonopoulos',
    free: true,
    difficulty: 'all',
    tags: ['education', 'talks', 'comprehensive', 'expert'],
    rating: 5,
    featured: true
  },
  {
    id: '3blue1brown-bitcoin',
    title: '3Blue1Brown - How Bitcoin Works',
    description: 'Visual, intuitive explanation of how Bitcoin works. Perfect introduction.',
    category: 'videos',
    type: 'video-series',
    url: 'https://www.youtube.com/watch?v=bBC-nXj3Ng4',
    author: '3Blue1Brown',
    free: true,
    difficulty: 'beginner',
    tags: ['visual', 'beginner', 'animation', 'math'],
    rating: 5,
    featured: true
  },
  {
    id: 'bitcoin-magazine-youtube',
    title: 'Bitcoin Magazine YouTube',
    description: 'Bitcoin news, interviews, and educational content.',
    category: 'videos',
    type: 'video-series',
    url: 'https://www.youtube.com/@BitcoinMagazine',
    free: true,
    difficulty: 'all',
    tags: ['news', 'interviews', 'education', 'current'],
    rating: 4.5
  }
];

// === PODCASTS ===
export const podcasts: Resource[] = [
  {
    id: 'bitcoin-audible',
    title: 'Bitcoin Audible',
    description: 'Guy Swann reads and discusses the best Bitcoin content. Perfect for commutes.',
    category: 'podcasts',
    type: 'podcast',
    url: 'https://bitcoinaudible.com/',
    author: 'Guy Swann',
    free: true,
    difficulty: 'all',
    tags: ['education', 'audiobook', 'comprehensive', 'daily'],
    rating: 5,
    featured: true
  },
  {
    id: 'what-bitcoin-did',
    title: 'What Bitcoin Did',
    description: 'Peter McCormack interviews Bitcoin experts, entrepreneurs, and thought leaders.',
    category: 'podcasts',
    type: 'podcast',
    url: 'https://www.whatbitcoindid.com/',
    author: 'Peter McCormack',
    free: true,
    difficulty: 'intermediate',
    tags: ['interviews', 'weekly', 'comprehensive', 'beginner-friendly'],
    rating: 5,
    featured: true
  },
  {
    id: 'stephan-livera',
    title: 'Stephan Livera Podcast',
    description: 'Technical Bitcoin podcast. Austrian economics, protocol development, and Lightning.',
    category: 'podcasts',
    type: 'podcast',
    url: 'https://stephanlivera.com/',
    author: 'Stephan Livera',
    free: true,
    difficulty: 'advanced',
    tags: ['technical', 'austrian', 'expert', 'lightning'],
    rating: 5
  }
];

// === COMMUNITY RESOURCES ===
export const communityResources: Resource[] = [
  {
    id: 'bitcoin-stackexchange',
    title: 'Bitcoin Stack Exchange',
    description: 'Q&A site for Bitcoin developers and enthusiasts. Best place to get technical answers.',
    category: 'community',
    type: 'forum',
    url: 'https://bitcoin.stackexchange.com/',
    free: true,
    difficulty: 'all',
    tags: ['qa', 'technical', 'community', 'help'],
    rating: 5,
    featured: true
  },
  {
    id: 'bitcoin-dev-mailing-list',
    title: 'Bitcoin-Dev Mailing List',
    description: 'Technical development discussions for Bitcoin Core. Where protocol changes are discussed.',
    category: 'community',
    type: 'forum',
    url: 'https://lists.linuxfoundation.org/mailman/listinfo/bitcoin-dev',
    free: true,
    difficulty: 'advanced',
    tags: ['development', 'protocol', 'technical', 'expert'],
    rating: 5
  },
  {
    id: 'reddit-bitcoin',
    title: 'r/Bitcoin',
    description: 'The main Bitcoin subreddit. News, discussions, and Bitcoin culture.',
    category: 'community',
    type: 'forum',
    url: 'https://reddit.com/r/bitcoin',
    free: true,
    difficulty: 'all',
    tags: ['community', 'news', 'discussion', 'culture'],
    rating: 4
  },
  {
    id: 'reddit-bitcoin-beginners',
    title: 'r/BitcoinBeginners',
    description: 'Friendly Bitcoin community for newcomers. No question too basic.',
    category: 'community',
    type: 'forum',
    url: 'https://reddit.com/r/bitcoinbeginners',
    free: true,
    difficulty: 'beginner',
    tags: ['beginner', 'questions', 'friendly', 'learning'],
    rating: 4.5
  }
];

// === COMBINED RESOURCE LIBRARY ===
export const allResources: Resource[] = [
  ...essentialBooks,
  ...onlineCourses,
  ...documentation,
  ...developerTools,
  ...videoResources,
  ...podcasts,
  ...communityResources
];

// === RESOURCE FILTERING HELPERS ===
export function getResourcesByCategory(category: ResourceCategory): Resource[] {
  return allResources.filter(r => r.category === category);
}

export function getResourcesByDifficulty(difficulty: 'beginner' | 'intermediate' | 'advanced'): Resource[] {
  return allResources.filter(r => r.difficulty === difficulty || r.difficulty === 'all');
}

export function getFreeResources(): Resource[] {
  return allResources.filter(r => r.free);
}

export function getFeaturedResources(): Resource[] {
  return allResources.filter(r => r.featured);
}

export function searchResources(query: string): Resource[] {
  const lowerQuery = query.toLowerCase();
  return allResources.filter(r => 
    r.title.toLowerCase().includes(lowerQuery) ||
    r.description.toLowerCase().includes(lowerQuery) ||
    r.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}

export function getResourcesByTag(tag: string): Resource[] {
  return allResources.filter(r => r.tags.includes(tag));
}

// === CURATED LEARNING PATHS ===
export const learningPaths = {
  absoluteBeginner: [
    'bitcoin-standard',
    'digital-gold',
    '3blue1brown-bitcoin',
    'saylor-bitcoin',
    'reddit-bitcoin-beginners'
  ],
  developer: [
    'mastering-bitcoin',
    'programming-bitcoin',
    'bitcoin-org-dev-docs',
    'bitcoinjs-lib',
    'chaincode-seminars',
    'bitcoin-stackexchange'
  ],
  lightning: [
    'mastering-lightning',
    'bolt-specs',
    'polar',
    'btcpay-server',
    'stephan-livera'
  ],
  economist: [
    'bitcoin-standard',
    'layered-money',
    'bitcoin-audible',
    'what-bitcoin-did'
  ]
};


