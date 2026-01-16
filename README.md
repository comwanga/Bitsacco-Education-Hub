# 🎓 Bitcoin Education Hub

A comprehensive, structured Bitcoin learning platform that takes you from complete beginner to expert developer through progressive learning paths.

## ✨ Features

### Core Functionality
- **Progressive Learning Paths**: Four structured tracks from Foundations to Lightning Network
- **Progress Tracking**: localStorage-based progress tracking with auto-save
- **Lesson Completion**: Mark lessons as complete and track your learning journey
- **Bookmarks**: Save lessons for later reference
- **Resume Learning**: Pick up exactly where you left off
- **Visual Progress Indicators**: See your progress at track, module, and lesson levels
- **Time Tracking**: Monitor how long you spend learning
- **Export/Import**: Backup and restore your progress
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### Learning Tracks

#### 🔶 Bitcoin Foundations (Beginner - 12+ hours)
- History, economics, and philosophy behind Bitcoin
- Perfect for newcomers to Bitcoin
- 4 comprehensive modules with multiple lessons each

#### 💻 Bitcoin Protocol (Intermediate - 24+ hours)
- Deep technical understanding of how Bitcoin works
- Transactions, cryptography, blockchain, mining, and nodes
- Requires Bitcoin Foundations completion

#### ⚡ Bitcoin Development (Advanced - 32+ hours)
- Build applications and tools on Bitcoin
- Bitcoin Script, wallet development, APIs, and security
- Requires Bitcoin Protocol completion

#### ⚡ Lightning Network (Expert - 28+ hours)
- Master Layer 2 scaling and payment channels
- Channel management, routing, and watchtowers
- Requires Bitcoin Development completion

### Resource Library
- 100+ curated Bitcoin learning resources
- Books, courses, videos, podcasts, and tools
- Organized by category and difficulty level
- Mix of free and premium content

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/comwanga/Bitsacco-Education-Hub.git
   cd Bitsacco-Education-Hub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🏗️ Architecture

### Tech Stack
- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion
- **State Management**: React Context API
- **Storage**: localStorage for progress persistence
- **Build Tool**: Vite
- **Icons**: Lucide React

### Project Structure
```
src/
├── components/          # React components
│   ├── bitcoin/        # Bitcoin education components
│   ├── resources/      # Resource library
│   ├── ui/             # Reusable UI components (Breadcrumbs, etc.)
│   └── ...
├── types/              # TypeScript type definitions
│   └── progress.ts     # Progress tracking types
├── utils/              # Utility functions
│   └── progressManager.ts  # localStorage progress management
└── styles.css          # Global styles
```

### Key Features

#### Progress Tracking System
- **ProgressManager**: localStorage-based persistence with auto-save
- **ProgressContext**: React Context for global progress state
- **Auto-Save**: Debounced saves every 500ms to prevent data loss
- **Export/Import**: JSON-based backup and restore functionality

#### Course Content
- **Structured Curriculum**: Progressive learning from beginner to expert
- **Rich Content**: Markdown-based lessons with resources
- **Multiple Formats**: Articles, videos, tutorials, and interactive content
- **Difficulty Levels**: Clear difficulty indicators for each lesson

#### User Experience
- **Breadcrumb Navigation**: Always know where you are in the curriculum
- **Visual Progress**: Progress bars at every level (lesson, module, track)
- **Resume Learning**: Instantly continue from your last lesson
- **Bookmarks**: Save important lessons for quick access

## 📚 Learning Journey

### How to Use

1. **Start with Foundations**: Begin with the Bitcoin Foundations track
2. **Complete Lessons**: Read through each lesson and complete it when done
3. **Track Progress**: Watch your progress grow across modules and tracks
4. **Bookmark Resources**: Save important lessons for later reference
5. **Advance Gradually**: Each track builds on the previous one

### Progress Tracking

- **Lessons**: Individual lesson completion status
- **Modules**: Percentage of lessons completed in each module
- **Tracks**: Overall progress across all modules in a track
- **Stats**: Total lessons completed, hours learned, certificates earned

## 🎨 Design System

### Color Palette
- **Primary**: Orange (#f97316) gradient theme
- **Track Colors**: Unique gradients for each learning track
- **Background**: Dark gray gradient (#111827 to #1f2937)
- **Success**: Green (#10b981) for completion states

### Typography
- **Headings**: Bold, gradient text effects
- **Body**: Clean, readable text with proper contrast
- **Code**: Monospace font for technical content

### Animations
- **Page Transitions**: Smooth fade and slide effects
- **Progress Bars**: Animated width transitions
- **Hover States**: Interactive feedback on all clickable elements

## 🔧 Configuration

### localStorage Schema

The app stores progress data in localStorage:

```typescript
{
  userId: string;
  lessons: {
    [lessonKey: string]: {
      completed: boolean;
      completedAt: number;
      timeSpent: number;
      bookmarked: boolean;
    }
  };
  currentLesson: { trackId, moduleId, lessonId };
  totalLessonsCompleted: number;
  totalTimeSpent: number;
  certificates: string[];
}
```

### Progress Data Management

- **Auto-Save**: Changes save automatically with 500ms debounce
- **Version Control**: Built-in version migration support
- **Quota Management**: Handles localStorage quota exceeded errors
- **Export**: Download progress as JSON file
- **Import**: Restore progress from JSON backup

## 🚀 Deployment

### GitHub Pages
```bash
npm run deploy
```

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Deploy automatically on push to main branch

### Netlify
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy

## 🧪 Testing

### Development Testing
```bash
# Run development server
npm run dev

# Type checking
npm run type-check

# Build for production
npm run build

# Preview production build
npm run preview
```

### Browser Testing
- Test on Chrome, Firefox, Safari, and Edge
- Test responsive design on mobile and tablet
- Verify progress tracking persists correctly
- Check localStorage quota handling
- Test export/import functionality

## 🔒 Privacy & Data

- All progress data is stored locally in your browser (localStorage)
- No user data is transmitted to external servers
- No tracking or analytics (privacy-first)
- Educational content loaded from trusted sources
- Export your progress anytime as JSON backup

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers with modern JavaScript support

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and test thoroughly
4. Commit your changes: `git commit -m 'Add feature'`
5. Push to the branch: `git push origin feature-name`
6. Submit a pull request

### Development Guidelines
- Follow TypeScript best practices
- Use consistent code formatting (Prettier)
- Add proper error handling
- Ensure responsive design works on all screen sizes
- Test localStorage persistence
- Update documentation for new features

## 🗺️ Roadmap

- [x] Progress tracking system with localStorage
- [x] Lesson completion and bookmarks
- [x] Resume learning functionality
- [ ] Complete all lesson content (15+ lessons per track)
- [ ] Quiz system for knowledge validation
- [ ] Certificate generation upon track completion
- [ ] Community features and discussions
- [ ] Mobile app (React Native)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Bitcoin community for educational resources and content
- Open-source contributors worldwide
- Framer Motion for beautiful animations
- Tailwind CSS for the design system
- Vite for lightning-fast development

## 📞 Support

For questions, issues, or suggestions:
- Open an issue on GitHub
- Check existing documentation
- Review closed issues for solutions

---

**Built with ❤️ for the Bitcoin education community**

For support and questions:
- Create an issue on GitHub
- Contact: support@bitsacco.com
- Documentation: [docs.bitsacco.com](https://docs.bitsacco.com)

---

**Built with ❤️ for the Bitcoin community**

*Educational content only. No real Bitcoin rewards. Always do your own research.*
