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
  Edit3,
  Check,
  Plus,
  Play,
  Pause,
  RotateCcw,
  MapPin,
  Timer
} from 'lucide-react'
import Link from 'next/link'
import { userStorage, User } from '../../lib/userStorage'
import { useRouter } from 'next/navigation'

// Mock workout data
const mockWorkouts = [
  {
    id: 1,
    name: 'Upper Body Strength',
    duration: '45 min',
    exercises: 8,
    calories: 320,
    difficulty: 'Intermediate',
    date: '2024-01-15',
    completed: true
  },
  {
    id: 2,
    name: 'HIIT Cardio Blast',
    duration: '30 min',
    exercises: 6,
    calories: 280,
    difficulty: 'Advanced',
    date: '2024-01-14',
    completed: true
  },
  {
    id: 3,
    name: 'Leg Day Power',
    duration: '60 min',
    exercises: 10,
    calories: 400,
    difficulty: 'Intermediate',
    date: '2024-01-13',
    completed: true
  },
  {
    id: 4,
    name: 'Core & Flexibility',
    duration: '25 min',
    exercises: 5,
    calories: 180,
    difficulty: 'Beginner',
    date: null,
    completed: false
  }
]

const workoutCategories = [
  { name: 'Strength Training', count: 12, icon: Dumbbell },
  { name: 'Cardio', count: 8, icon: Heart },
  { name: 'Flexibility', count: 6, icon: Target },
  { name: 'HIIT', count: 4, icon: Fire }
]

export default function WorkoutsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [activeTimer, setActiveTimer] = useState<number | null>(null)
  const [timerSeconds, setTimerSeconds] = useState(0)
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

  const startWorkout = (workoutId: number) => {
    setActiveTimer(workoutId)
    setTimerSeconds(0)
    
    const interval = setInterval(() => {
      setTimerSeconds(prev => prev + 1)
    }, 1000)

    // Store interval ID for cleanup
    ;(window as any).workoutInterval = interval
  }

  const stopWorkout = () => {
    setActiveTimer(null)
    setTimerSeconds(0)
    if ((window as any).workoutInterval) {
      clearInterval((window as any).workoutInterval)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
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
            <Link href="/workouts" className="flex items-center space-x-3 px-4 py-3 bg-blue-600 rounded-lg">
              <Calendar className="w-5 h-5" />
              <span>Workouts</span>
            </Link>
            <Link href="/community" className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-gray-700 rounded-lg transition-colors">
              <Users className="w-5 h-5" />
              <span>Community</span>
            </Link>
            <Link href="/achievements" className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-gray-700 rounded-lg transition-colors">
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
                  <h1 className="text-2xl font-bold">My Workouts</h1>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
                  <Plus className="w-5 h-5" />
                  <span>New Workout</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-4 sm:p-6 lg:p-8">
          {/* Categories Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {workoutCategories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-blue-500 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between mb-4">
                  <category.icon className="w-8 h-8 text-blue-400" />
                  <span className="text-sm text-gray-400">{category.count} workouts</span>
                </div>
                <h3 className="font-semibold text-white">{category.name}</h3>
              </motion.div>
            ))}
          </div>

          {/* Active Timer */}
          {activeTimer && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-green-600 to-blue-600 p-6 rounded-2xl mb-8"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Play className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Workout in Progress</h3>
                    <p className="text-blue-100">Keep going, you're doing great!</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-white">{formatTime(timerSeconds)}</div>
                  <button
                    onClick={stopWorkout}
                    className="mt-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    Stop Workout
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Workouts List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Workouts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gray-800 rounded-2xl p-6 border border-gray-700"
            >
              <h2 className="text-xl font-bold mb-6 flex items-center">
                <Calendar className="w-6 h-6 mr-2 text-blue-400" />
                Recent Workouts
              </h2>
              <div className="space-y-4">
                {mockWorkouts.filter(w => w.completed).map((workout) => (
                  <div key={workout.id} className="p-4 bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-white">{workout.name}</h3>
                      <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded">
                        Completed
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-400">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {workout.duration}
                        </span>
                        <span className="flex items-center">
                          <Dumbbell className="w-4 h-4 mr-1" />
                          {workout.exercises} exercises
                        </span>
                      </div>
                      <span>{workout.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Available Workouts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-gray-800 rounded-2xl p-6 border border-gray-700"
            >
              <h2 className="text-xl font-bold mb-6 flex items-center">
                <Target className="w-6 h-6 mr-2 text-green-400" />
                Available Workouts
              </h2>
              <div className="space-y-4">
                {mockWorkouts.filter(w => !w.completed).map((workout) => (
                  <div key={workout.id} className="p-4 bg-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-white mb-1">{workout.name}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-400">
                          <span className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {workout.duration}
                          </span>
                          <span className="flex items-center">
                            <Dumbbell className="w-4 h-4 mr-1" />
                            {workout.exercises} exercises
                          </span>
                          <span className="flex items-center">
                            <Fire className="w-4 h-4 mr-1" />
                            {workout.calories} cal
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end space-y-2">
                        <span className={`text-xs px-2 py-1 rounded ${
                          workout.difficulty === 'Beginner' ? 'bg-green-400/10 text-green-400' :
                          workout.difficulty === 'Intermediate' ? 'bg-yellow-400/10 text-yellow-400' :
                          'bg-red-400/10 text-red-400'
                        }`}>
                          {workout.difficulty}
                        </span>
                        <button
                          onClick={() => startWorkout(workout.id)}
                          disabled={activeTimer !== null}
                          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm transition-colors flex items-center space-x-1"
                        >
                          <Play className="w-4 h-4" />
                          <span>Start</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Weekly Goals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 bg-gray-800 rounded-2xl p-6 border border-gray-700"
          >
            <h2 className="text-xl font-bold mb-6 flex items-center">
              <Trophy className="w-6 h-6 mr-2 text-yellow-400" />
              Weekly Goals
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Target className="w-8 h-8" />
                </div>
                <h3 className="font-semibold text-white mb-1">Workouts</h3>
                <p className="text-2xl font-bold text-blue-400">5/7</p>
                <p className="text-sm text-gray-400">This week</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Fire className="w-8 h-8" />
                </div>
                <h3 className="font-semibold text-white mb-1">Calories</h3>
                <p className="text-2xl font-bold text-green-400">1,280</p>
                <p className="text-sm text-gray-400">Burned</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-8 h-8" />
                </div>
                <h3 className="font-semibold text-white mb-1">Minutes</h3>
                <p className="text-2xl font-bold text-purple-400">245</p>
                <p className="text-sm text-gray-400">Active time</p>
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  )
}