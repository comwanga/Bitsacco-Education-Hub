import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Code, 
  Zap,
  ChevronRight,
  Clock,
  Award,
  Target,
  TrendingUp,
  CheckCircle,
  Play,
  BookMarked,
  ExternalLink,
  Bookmark
} from 'lucide-react';
import {
  bitcoinFoundationsModules,
  bitcoinProtocolModules,
  bitcoinDevelopmentModules,
  lightningNetworkModules
} from '../../data/bitcoinCourses';
import type { BitcoinModule, BitcoinLesson } from '../../data/bitcoinCourses/foundations';
import MarkdownContent from './MarkdownContent';
import { useProgress } from '../../contexts/ProgressContext';
import { Breadcrumbs } from '../ui/Breadcrumbs';

const BitcoinEducationHub: React.FC = () => {
  const [selectedTrack, setSelectedTrack] = useState<string | null>(null);
  const [selectedModule, setSelectedModule] = useState<BitcoinModule | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<BitcoinLesson | null>(null);
  const [lessonStartTime, setLessonStartTime] = useState<number>(Date.now());

  const { 
    isLessonCompleted, 
    isLessonBookmarked,
    completeLesson, 
    toggleBookmark,
    accessLesson,
    getModuleProgress,
    getTrackProgress,
    progress
  } = useProgress();

  const tracks = [
    {
      id: 'foundations',
      title: 'Bitcoin Foundations',
      description: 'Master the history, economics, and philosophy behind Bitcoin',
      level: 'Beginner',
      icon: <BookOpen className="w-6 h-6" />,
      gradient: 'from-orange-500 to-red-600',
      modules: bitcoinFoundationsModules,
      hours: 12
    },
    {
      id: 'protocol',
      title: 'Bitcoin Protocol',
      description: 'Deep technical understanding of how Bitcoin actually works',
      level: 'Intermediate',
      icon: <Code className="w-6 h-6" />,
      gradient: 'from-blue-500 to-purple-600',
      modules: bitcoinProtocolModules,
      hours: 24,
      prereq: 'Bitcoin Foundations'
    },
    {
      id: 'development',
      title: 'Bitcoin Development',
      description: 'Build applications and tools on the Bitcoin network',
      level: 'Advanced',
      icon: <Code className="w-6 h-6" />,
      gradient: 'from-cyan-500 to-blue-600',
      modules: bitcoinDevelopmentModules,
      hours: 32,
      prereq: 'Bitcoin Protocol'
    },
    {
      id: 'lightning',
      title: 'Lightning Network',
      description: 'Master Layer 2 scaling and payment channel technology',
      level: 'Expert',
      icon: <Zap className="w-6 h-6" />,
      gradient: 'from-yellow-400 to-orange-500',
      modules: lightningNetworkModules,
      hours: 28,
      prereq: 'Bitcoin Development'
    }
  ];

  const selectedTrackData = tracks.find(t => t.id === selectedTrack);

  // Track lesson access
  useEffect(() => {
    if (selectedLesson && selectedModule && selectedTrack) {
      accessLesson(selectedTrack, selectedModule.id, selectedLesson.id);
      setLessonStartTime(Date.now());
    }
  }, [selectedLesson?.id]);

  const handleBack = () => {
    if (selectedLesson) {
      setSelectedLesson(null);
    } else if (selectedModule) {
      setSelectedModule(null);
    } else if (selectedTrack) {
      setSelectedTrack(null);
    }
  };

  const handleCompleteLesson = () => {
    if (selectedLesson && selectedModule && selectedTrack) {
      const timeSpent = Math.round((Date.now() - lessonStartTime) / 60000); // minutes
      completeLesson(selectedTrack, selectedModule.id, selectedLesson.id, timeSpent);
      
      // Find next lesson
      const currentIndex = selectedModule.lessons.findIndex(l => l.id === selectedLesson.id);
      if (currentIndex < selectedModule.lessons.length - 1) {
        // Move to next lesson
        setSelectedLesson(selectedModule.lessons[currentIndex + 1]);
      } else {
        // Module completed, go back to module view
        setSelectedLesson(null);
      }
    }
  };

  const handleToggleBookmark = () => {
    if (selectedLesson && selectedModule && selectedTrack) {
      toggleBookmark(selectedTrack, selectedModule.id, selectedLesson.id);
    }
  };

  // Lesson Content View
  if (selectedLesson && selectedModule) {
    const lessonCompleted = isLessonCompleted(selectedTrack!, selectedModule.id, selectedLesson.id);
    const lessonBookmarked = isLessonBookmarked(selectedTrack!, selectedModule.id, selectedLesson.id);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs items={[
            { label: selectedTrackData?.title || 'Track', onClick: () => { setSelectedLesson(null); setSelectedModule(null); } },
            { label: selectedModule.title, onClick: () => setSelectedLesson(null) },
            { label: selectedLesson.title },
          ]} />

          <div className="mb-8 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-purple-600/20 blur-3xl -z-10" />
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 lg:p-8">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    {selectedLesson.title}
                  </h1>
                </div>
                <button
                  onClick={handleToggleBookmark}
                  className={`ml-4 p-3 rounded-lg transition-all ${lessonBookmarked ? 'bg-orange-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                  title={lessonBookmarked ? 'Remove bookmark' : 'Bookmark this lesson'}
                >
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>
              <p className="text-gray-400 mb-4 text-lg">{selectedLesson.description}</p>
              <div className="flex flex-wrap items-center gap-3">
                <span className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                  selectedLesson.difficulty === 'beginner' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                  selectedLesson.difficulty === 'intermediate' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                  'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                }`}>
                  {selectedLesson.difficulty.charAt(0).toUpperCase() + selectedLesson.difficulty.slice(1)}
                </span>
                <span className="text-gray-400 flex items-center gap-1.5 bg-gray-900/50 px-3 py-1.5 rounded-full">
                  <Clock className="w-4 h-4" />
                  {selectedLesson.duration} minutes
                </span>
                <span className="text-gray-400 capitalize bg-gray-900/50 px-3 py-1.5 rounded-full">
                  {selectedLesson.type}
                </span>
                {lessonCompleted && (
                  <span className="flex items-center gap-1.5 bg-green-500/20 text-green-400 px-3 py-1.5 rounded-full border border-green-500/30">
                    <CheckCircle className="w-4 h-4" />
                    Completed
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 lg:p-12 mb-8 shadow-2xl">
            <MarkdownContent content={selectedLesson.content} />
          </div>

          {!lessonCompleted && (
            <div className="mb-8 p-6 bg-gradient-to-r from-orange-600/20 to-purple-600/20 border border-orange-500/30 rounded-xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Ready to continue?</h3>
                  <p className="text-gray-400 text-sm">Mark this lesson as complete to track your progress</p>
                </div>
                <button
                  onClick={handleCompleteLesson}
                  className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors flex items-center gap-2 font-medium"
                >
                  <CheckCircle className="w-5 h-5" />
                  Complete Lesson
                </button>
              </div>
            </div>
          )}

          {selectedLesson.resources && selectedLesson.resources.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <BookMarked className="w-6 h-6 text-orange-500" />
                Additional Resources
              </h2>
              <div className="grid gap-3">
                {selectedLesson.resources.map((resource, index) => (
                  <a
                    key={index}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 bg-gray-800/50 border border-gray-700 rounded-xl hover:border-orange-500/50 hover:bg-gray-800/70 transition-all group"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-white font-semibold group-hover:text-orange-400 transition-colors">
                            {resource.title}
                          </h3>
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                            resource.free ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'
                          }`}>
                            {resource.free ? 'Free' : 'Paid'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-400 mb-2">{resource.description}</p>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          <span className="capitalize bg-gray-900/50 px-2 py-1 rounded">{resource.type}</span>
                        </div>
                      </div>
                      <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-orange-400 transition-colors flex-shrink-0" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleBack}
            className="w-full py-4 rounded-xl font-semibold transition-all bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700"
          >
            Back to Lessons
          </button>
        </div>
      </div>
    );
  }

  // Lesson Selection View
  if (selectedModule) {
    const moduleProgress = getModuleProgress(selectedTrack!, selectedModule.id, selectedModule.lessons.length);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs items={[
            { label: selectedTrackData?.title || 'Track', onClick: () => { setSelectedModule(null); setSelectedTrack(null); } },
            { label: selectedModule.title },
          ]} />

          <div className="mb-8 p-6 bg-gray-800/50 border border-gray-700 rounded-xl">
            <h1 className="text-2xl font-bold text-white mb-3">{selectedModule.title}</h1>
            <p className="text-gray-300 mb-3">{selectedModule.description}</p>
            <div className="flex items-center justify-between gap-4">
              <p className="text-gray-400 text-sm">{selectedModule.estimatedDuration}</p>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-400">Progress:</span>
                <span className="text-orange-400 font-semibold">{moduleProgress}%</span>
              </div>
            </div>
            {moduleProgress > 0 && (
              <div className="mt-4 h-2 bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${moduleProgress}%` }}
                  className="h-full bg-gradient-to-r from-orange-500 to-orange-600"
                />
              </div>
            )}
          </div>

          <div className="space-y-4">
            {selectedModule.lessons.map((lesson, index) => {
              const completed = isLessonCompleted(selectedTrack!, selectedModule.id, lesson.id);
              const bookmarked = isLessonBookmarked(selectedTrack!, selectedModule.id, lesson.id);
              
              return (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedLesson(lesson)}
                  className="group cursor-pointer bg-gray-800/50 border border-gray-700 rounded-xl p-5 hover:border-orange-500/50 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-2 rounded-lg flex-shrink-0 ${
                      completed ? 'bg-green-500/20' : 'bg-gray-700'
                    }`}>
                      {completed ? (
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      ) : (
                        <Play className="w-5 h-5 text-gray-400 group-hover:text-orange-400 transition-colors" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="text-lg font-semibold text-white group-hover:text-orange-400 transition-colors">
                          {lesson.title}
                        </h3>
                        {bookmarked && (
                          <Bookmark className="w-5 h-5 text-orange-400 flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-gray-400 text-sm mb-3">{lesson.description}</p>
                      <div className="flex items-center gap-3 text-xs">
                        <span className={`px-2 py-1 rounded ${
                          lesson.difficulty === 'beginner' ? 'bg-green-500/20 text-green-400' :
                          lesson.difficulty === 'intermediate' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-purple-500/20 text-purple-400'
                        }`}>
                          {lesson.difficulty}
                        </span>
                        <span className="text-gray-500">{lesson.duration} min</span>
                        <span className="text-gray-500 capitalize">{lesson.type}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Module Selection View
  if (selectedTrackData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs items={[
            { label: selectedTrackData.title, onClick: () => setSelectedTrack(null) },
            { label: 'Modules' },
          ]} />

          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className={`p-4 bg-gradient-to-br ${selectedTrackData.gradient} rounded-xl`}>
                {selectedTrackData.icon}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">{selectedTrackData.title}</h1>
                <p className="text-gray-400">{selectedTrackData.description}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <span className={`px-3 py-1 rounded-full ${
                selectedTrackData.level === 'Beginner' ? 'bg-green-500/20 text-green-400' :
                selectedTrackData.level === 'Intermediate' ? 'bg-blue-500/20 text-blue-400' :
                selectedTrackData.level === 'Advanced' ? 'bg-purple-500/20 text-purple-400' :
                'bg-orange-500/20 text-orange-400'
              }`}>
                {selectedTrackData.level}
              </span>
              <span>{selectedTrackData.modules.length} modules</span>
              <span>{selectedTrackData.hours}+ hours</span>
            </div>
          </div>

          <div className="grid gap-6">
            {selectedTrackData.modules.map((module, i) => {
              const moduleProgress = getModuleProgress(selectedTrackData.id, module.id, module.lessons.length);

              return (
                <motion.div
                  key={module.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setSelectedModule(module)}
                  className="group cursor-pointer bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-orange-400 transition-colors">
                        {module.title}
                      </h3>
                      <p className="text-gray-300 mb-4">{module.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <BookMarked className="w-4 h-4" />
                          <span>{module.lessons.length} lessons</span>
                        </div>
                        <span>{module.estimatedDuration}</span>
                        {moduleProgress > 0 && (
                          <div className="flex items-center gap-1 text-green-400">
                            <CheckCircle className="w-4 h-4" />
                            <span>{moduleProgress}% complete</span>
                          </div>
                        )}
                      </div>

                      {moduleProgress > 0 && (
                        <div className="mt-4">
                          <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                            <div 
                              className={`h-full bg-gradient-to-r ${selectedTrackData.gradient} transition-all`}
                              style={{ width: `${moduleProgress}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-orange-400 group-hover:translate-x-1 transition-all flex-shrink-0 ml-4" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Home View - Learning Path Selection
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/10 to-purple-600/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Master Bitcoin
            </h1>
            <p className="text-xl text-gray-300 mb-4 max-w-3xl mx-auto">
              A comprehensive, structured curriculum from Bitcoin basics to advanced development
            </p>
            <p className="text-gray-400 mb-8">
              Progressive learning paths for everyone - from beginners to expert developers
            </p>
            
            <div className="flex justify-center gap-8 mt-12 flex-wrap">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-500">{progress.totalLessonsCompleted}</div>
                <div className="text-sm text-gray-400">Lessons Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-500">{Math.round(progress.totalTimeSpent / 60)}</div>
                <div className="text-sm text-gray-400">Hours Learned</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-500">{progress.certificates.length}</div>
                <div className="text-sm text-gray-400">Certificates</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Resume Learning */}
        {progress.currentLesson && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 p-6 bg-gradient-to-r from-orange-600/20 to-purple-600/20 border border-orange-500/30 rounded-xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 mb-1">Continue Learning</p>
                <h3 className="text-xl font-bold text-white">
                  Resume where you left off
                </h3>
                <p className="text-gray-300 text-sm mt-1">
                  {progress.totalLessonsCompleted} lessons completed
                </p>
              </div>
              <button
                onClick={() => {
                  const { trackId, moduleId, lessonId } = progress.currentLesson!;
                  setSelectedTrack(trackId);
                  const track = tracks.find(t => t.id === trackId);
                  if (track) {
                    const module = track.modules.find(m => m.id === moduleId);
                    if (module) {
                      setSelectedModule(module);
                      const lesson = module.lessons.find(l => l.id === lessonId);
                      if (lesson) setSelectedLesson(lesson);
                    }
                  }
                }}
                className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 flex items-center gap-2"
              >
                <Play className="w-5 h-5" />
                Resume
              </button>
            </div>
          </motion.div>
        )}
        
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-3">Choose Your Learning Path</h2>
          <p className="text-gray-400">Select a track based on your current knowledge level</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tracks.map((track, i) => {
            const trackProgress = getTrackProgress(track.id, track.modules.length);
            
            return (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setSelectedTrack(track.id)}
                className="group cursor-pointer"
              >
                <div className="bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden hover:border-gray-600 transition-all h-full">
                  <div className={`h-2 bg-gradient-to-r ${track.gradient}`} />
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-3 bg-gradient-to-br ${track.gradient} rounded-lg`}>
                          {track.icon}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
                            {track.title}
                          </h3>
                          <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full mt-1 ${
                            track.level === 'Beginner' ? 'bg-green-500/20 text-green-400' :
                          track.level === 'Intermediate' ? 'bg-blue-500/20 text-blue-400' :
                          track.level === 'Advanced' ? 'bg-purple-500/20 text-purple-400' :
                          'bg-orange-500/20 text-orange-400'
                        }`}>
                          {track.level}
                        </span>
                        </div>
                      </div>
                      <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-orange-400 group-hover:translate-x-1 transition-all" />
                    </div>
                    <p className="text-gray-300 mb-4">{track.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span>{track.modules.length} modules</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {track.hours}+ hours
                      </span>
                    </div>
                  {trackProgress > 0 && (
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-gray-400 mb-1">
                        <span>Your Progress</span>
                        <span>{trackProgress}%</span>
                      </div>
                      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${trackProgress}%` }}
                          className={`h-full bg-gradient-to-r ${track.gradient}`}
                        />
                      </div>
                    </div>
                  )}
                  {track.prereq && (
                    <div className="mt-4 pt-4 border-t border-gray-700">
                      <p className="text-xs text-gray-500">Prerequisite: {track.prereq}</p>
                    </div>
                  )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-gray-800/30 border border-gray-700 rounded-xl">
            <TrendingUp className="w-8 h-8 text-orange-500 mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Progressive Learning</h3>
            <p className="text-gray-400 text-sm">
              Each track builds on the previous one, ensuring solid understanding before advancing.
            </p>
          </div>
          <div className="p-6 bg-gray-800/30 border border-gray-700 rounded-xl">
            <Target className="w-8 h-8 text-orange-500 mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Clear Structure</h3>
            <p className="text-gray-400 text-sm">
              No confusion about what to learn next. Follow the path from beginner to expert.
            </p>
          </div>
          <div className="p-6 bg-gray-800/30 border border-gray-700 rounded-xl">
            <Award className="w-8 h-8 text-orange-500 mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Industry Standard</h3>
            <p className="text-gray-400 text-sm">
              Curriculum based on best practices from Bitcoin developers and educators worldwide.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BitcoinEducationHub;
