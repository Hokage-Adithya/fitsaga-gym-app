'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Calendar, 
  TrendingUp, 
  Users, 
  Trophy, 
  Flame as Fire, 
  Target, 
  Clock,
  Dumbbell,
  Heart,
  Star,
  MessageCircle,
  ThumbsUp,
  Menu,
  X,
  LogOut,
  User as UserIcon,
  Medal,
  Award,
  Zap,
  Crown,
  Shield,
  Rocket,
  Lock,
  CheckCircle
} from 'lucide-react'
import Link from 'next/link'
import { userStorage, User } from '../../lib/userStorage'
import { useRouter } from 'next/navigation'

// Mock achievements data
const achievements = [
  {
    id: 1,
    title: 'First Steps',
    description: 'Complete your first workout',
    icon: Star,
    category: 'Milestone',
    points: 50,
    unlocked: true,
    unlockedDate: '2024-01-10',
    progress: 100,
    requirement: 'Complete 1 workout'
  },
  {
    id: 2,
    title: 'Week Warrior',
    description: 'Workout for 7 consecutive days',
    icon: Fire,
    category: 'Streak',
    points: 100,
    unlocked: true,
    unlockedDate: '2024-01-12',
    progress: 100,
    requirement: '7 day streak'
  },
  {
    id: 3,
    title: 'Consistency King',
    description: 'Maintain a 15-day workout streak',
    icon: Crown,
    category: 'Streak',
    points: 200,
    unlocked: true,
    unlockedDate: '2024-01-15',
    progress: 100,
    requirement: '15 day streak'
  },
  {
    id: 4,
    title: 'Social Butterfly',
    description: 'Connect with 5 friends',
    icon: Users,
    category: 'Social',
    points: 75,
    unlocked: true,
    unlockedDate: '2024-01-13',
    progress: 100,
    requirement: '5 friends'
  },
  {
    id: 5,
    title: 'Marathon Master',
    description: 'Complete 30 workouts',
    icon: Medal,
    category: 'Milestone',
    points: 300,
    unlocked: false,
    unlockedDate: null,
    progress: 67,
    requirement: '30 workouts (20/30)'
  },
  {
    id: 6,
    title: 'Iron Will',
    description: 'Maintain a 30-day workout streak',
    icon: Shield,
    category: 'Streak',
    points: 500,
    unlocked: false,
    unlockedDate: null,
    progress: 50,
    requirement: '30 day streak (15/30)'
  },
  {
    id: 7,
    title: 'Community Leader',
    description: 'Get 100 likes on your posts',
    icon: Heart,
    category: 'Social',
    points: 150,
    unlocked: false,
    unlockedDate: null,
    progress: 42,
    requirement: '100 likes (42/100)'
  },
  {
    id: 8,
    title: 'Speed Demon',
    description: 'Complete 10 workouts in one week',
    icon: Zap,
    category: 'Challenge',
    points: 250,
    unlocked: false,
    unlockedDate: null,
    progress: 0,
    requirement: '10 workouts in one week'
  },
  {
    id: 9,
    title: 'Legendary',
    description: 'Reach a 100-day workout streak',
    icon: Rocket,
    category: 'Streak',
    points: 1000,
    unlocked: false,
    unlockedDate: null,
    progress: 15,
    requirement: '100 day streak (15/100)'
  }
]

const categories = [
  { name: 'All', count: achievements.length },
  { name: 'Milestone', count: achievements.filter(a => a.category === 'Milestone').length },
  { name: 'Streak', count: achievements.filter(a => a.category === 'Streak').length },
  { name: 'Social', count: achievements.filter(a => a.category === 'Social').length },
  { name: 'Challenge', count: achievements.filter(a => a.category === 'Challenge').length }
]

const stats = {
  totalPoints: achievements.filter(a => a.unlocked).reduce((sum, a) => sum + a.points, 0),
  unlockedCount: achievements.filter(a => a.unlocked).length,
  totalCount: achievements.length,
  nextMilestone: 1000
}

export default function AchievementsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const router = useRouter()

  useEffect(() => {
    const userData = userStorage.getUser()
    if (userData) {
      setUser(userData)
      setIsLoading(false)
    } else {
      router.push('/auth/login')
    }
  }, [])

  const handleSignOut = () => {
    userStorage.clearUser()
    router.push('/')
  }

  const filteredAchievements = selectedCategory === 'All' 
    ? achievements 
    : achievements.filter(a => a.category === selectedCategory)

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Milestone': return 'text-yellow-400 bg-yellow-400/10'
      case 'Streak': return 'text-orange-400 bg-orange-400/10'
      case 'Social': return 'text-blue-400 bg-blue-400/10'
      case 'Challenge': return 'text-purple-400 bg-purple-400/10'
      default: return 'text-gray-400 bg-gray-400/10'
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white relative">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-800 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <Dumbbell className="w-8 h-8 text-yellow-400" />
            <span className="text-xl font-bold">GymMotivation</span>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="p-1 lg:hidden"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <nav className="mt-8 px-4 pb-20">
          <div className="space-y-2">
            <Link href="/dashboard" className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-gray-700 rounded-lg transition-colors">
              <TrendingUp className="w-5 h-5" />
              <span>Dashboard</span>
            </Link>
            <Link href="/workouts" className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-gray-700 rounded-lg transition-colors">
              <Calendar className="w-5 h-5" />
              <span>Workouts</span>
            </Link>
            <Link href="/community" className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-gray-700 rounded-lg transition-colors">
              <Users className="w-5 h-5" />
              <span>Community</span>
            </Link>
            <Link href="/achievements" className="flex items-center space-x-3 px-4 py-3 bg-blue-600 rounded-lg">
              <Trophy className="w-5 h-5" />
              <span>Achievements</span>
            </Link>
            <Link href="/profile" className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-gray-700 rounded-lg transition-colors">
              <UserIcon className="w-5 h-5" />
              <span>Profile</span>
            </Link>
          </div>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gray-800 border-t border-gray-700">
          <button onClick={handleSignOut} className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-red-600 hover:text-white rounded-lg w-full transition-colors">
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Header */}
        <header className="bg-gray-800 shadow-sm border-b border-gray-700">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center group">
                <button
                  onClick={() => setIsSidebarOpen(true)}
                  className="p-2 rounded-md text-gray-400 hover:text-white lg:hidden"
                >
                  <Menu className="w-6 h-6" />
                </button>
                <div className="ml-2 flex items-center space-x-2">
                  <h1 className="text-2xl font-bold">Achievements</h1>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-4 sm:p-6 lg:p-8">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-gradient-to-r from-yellow-600 to-yellow-500 p-6 rounded-2xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-100 text-sm">Total Points</p>
                  <p className="text-3xl font-bold text-white">{stats.totalPoints}</p>
                  <p className="text-yellow-100 text-xs">Next: {stats.nextMilestone}</p>
                </div>
                <Trophy className="w-12 h-12 text-yellow-200" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gray-800 p-6 rounded-2xl border border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Unlocked</p>
                  <p className="text-3xl font-bold text-green-400">{stats.unlockedCount}</p>
                  <p className="text-gray-400 text-xs">of {stats.totalCount}</p>
                </div>
                <CheckCircle className="w-12 h-12 text-green-400" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-gray-800 p-6 rounded-2xl border border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Completion</p>
                  <p className="text-3xl font-bold text-blue-400">{Math.round((stats.unlockedCount / stats.totalCount) * 100)}%</p>
                  <p className="text-gray-400 text-xs">Progress</p>
                </div>
                <Target className="w-12 h-12 text-blue-400" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gray-800 p-6 rounded-2xl border border-gray-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Rank</p>
                  <p className="text-3xl font-bold text-purple-400">#5</p>
                  <p className="text-gray-400 text-xs">Global</p>
                </div>
                <Medal className="w-12 h-12 text-purple-400" />
              </div>
            </motion.div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category.name
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAchievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`bg-gray-800 rounded-2xl p-6 border transition-all ${
                  achievement.unlocked 
                    ? 'border-yellow-500 shadow-lg shadow-yellow-500/20' 
                    : 'border-gray-700 hover:border-gray-600'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                    achievement.unlocked 
                      ? 'bg-gradient-to-r from-yellow-500 to-yellow-400' 
                      : 'bg-gray-700'
                  }`}>
                    {achievement.unlocked ? (
                      <achievement.icon className="w-8 h-8 text-white" />
                    ) : (
                      <Lock className="w-8 h-8 text-gray-400" />
                    )}
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${getCategoryColor(achievement.category)}`}>
                      {achievement.category}
                    </span>
                    <p className="text-lg font-bold text-yellow-400 mt-1">+{achievement.points}</p>
                  </div>
                </div>
                
                <h3 className={`font-bold text-lg mb-2 ${achievement.unlocked ? 'text-white' : 'text-gray-400'}`}>
                  {achievement.title}
                </h3>
                <p className={`text-sm mb-4 ${achievement.unlocked ? 'text-gray-300' : 'text-gray-500'}`}>
                  {achievement.description}
                </p>
                
                {achievement.unlocked ? (
                  <div className="flex items-center space-x-2 text-green-400">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm">Unlocked on {achievement.unlockedDate}</span>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
                      <span>Progress</span>
                      <span>{achievement.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${achievement.progress}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500">{achievement.requirement}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Recent Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 bg-gray-800 rounded-2xl p-6 border border-gray-700"
          >
            <h2 className="text-xl font-bold mb-6 flex items-center">
              <Star className="w-6 h-6 mr-2 text-yellow-400" />
              Recent Achievements
            </h2>
            <div className="space-y-4">
              {achievements.filter(a => a.unlocked).slice(0, 3).map((achievement) => (
                <div key={achievement.id} className="flex items-center space-x-4 p-4 bg-gray-700 rounded-lg">
                  <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-yellow-400 rounded-full flex items-center justify-center">
                    <achievement.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white">{achievement.title}</h3>
                    <p className="text-sm text-gray-400">{achievement.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-yellow-400">+{achievement.points}</p>
                    <p className="text-xs text-gray-400">{achievement.unlockedDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  )
}