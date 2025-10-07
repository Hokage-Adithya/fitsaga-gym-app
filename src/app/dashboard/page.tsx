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
  Edit3,
  Check,
  Plus,
  UserPlus,
  Eye,
  X
} from 'lucide-react'
import Link from 'next/link'
import DashboardLayout from '../../components/DashboardLayout'
import { userStorage, User } from '../../lib/userStorage'
import { useRouter } from 'next/navigation'

// Mock user stats
const mockUserStats = {
  currentStreak: 15,
  totalWorkouts: 89,
  achievements: 12,
  level: 'Intermediate'
}

const mockFriends = [
  { id: 1, name: 'Sarah Chen', streak: 23, status: 'Just finished leg day! 💪' },
  { id: 2, name: 'Mike Rodriguez', streak: 8, status: 'Morning cardio session ✅' },
  { id: 3, name: 'Emma Wilson', streak: 31, status: 'New PR on deadlifts! 🎉' },
  { id: 4, name: 'David Kim', streak: 12, status: 'Rest day but staying active 🚶‍♂️' }
]

const mockRecentWorkouts = [
  { date: '2024-01-15', type: 'Upper Body', duration: '45 min' },
  { date: '2024-01-14', type: 'Cardio', duration: '30 min' },
  { date: '2024-01-13', type: 'Legs', duration: '60 min' },
  { date: '2024-01-12', type: 'Full Body', duration: '50 min' }
]

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [currentStreak, setCurrentStreak] = useState(mockUserStats.currentStreak)
  const [isEditingName, setIsEditingName] = useState(false)
  const [tempName, setTempName] = useState('')
  const [showSuccessToast, setShowSuccessToast] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const userData = userStorage.getUser()
    if (userData) {
      setUser(userData)
      setIsLoading(false)
    } else {
      router.push('/auth/login')
    }
  }, [router])

  const handleEditName = () => {
    setTempName(user?.name || '')
    setIsEditingName(true)
  }

  const handleSaveName = () => {
    if (tempName.trim() && user) {
      const updatedUser = { ...user, name: tempName.trim() }
      userStorage.setUser(updatedUser)
      setUser(updatedUser)
      setIsEditingName(false)
      setShowSuccessToast(true)
      setTimeout(() => setShowSuccessToast(false), 3000)
    }
  }

  const handleCancelEdit = () => {
    setTempName('')
    setIsEditingName(false)
  }

  const getStreakColor = (streak: number) => {
    if (streak >= 30) return 'text-red-400'
    if (streak >= 20) return 'text-orange-400'
    if (streak >= 10) return 'text-yellow-400'
    return 'text-blue-400'
  }

  const getStreakMessage = (streak: number) => {
    if (streak >= 30) return "You're on fire! 🔥"
    if (streak >= 20) return "Incredible dedication! 💪"
    if (streak >= 10) return "Great momentum! 🚀"
    if (streak >= 5) return "Building strong habits! 💯"
    return "Keep going! 💪"
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    )
  }

  return (
    <DashboardLayout 
      title={`Welcome back, ${user?.name || 'User'}!`}
      headerContent={
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm text-gray-400">Current Level</p>
            <p className="font-semibold text-yellow-400">{mockUserStats.level}</p>
          </div>
          {user?.avatar && (
            <div className="flex items-center space-x-2">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-medium text-yellow-400">{user.avatar.starPoints || 0} SP</span>
            </div>
          )}
        </div>
      }
    >
      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="bg-gray-800 rounded-2xl p-6 border border-gray-700 mb-8"
      >
        <h2 className="text-xl font-bold mb-6 flex items-center">
          <Dumbbell className="w-6 h-6 mr-2 text-yellow-400" />
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link href="/log-workout" className="group">
            <div className="p-4 bg-blue-600 hover:bg-blue-700 rounded-lg text-center transition-colors cursor-pointer">
              <Plus className="w-8 h-8 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-semibold">Log Workout</span>
            </div>
          </Link>
          <Link href="/find-friends" className="group">
            <div className="p-4 bg-green-600 hover:bg-green-700 rounded-lg text-center transition-colors cursor-pointer">
              <UserPlus className="w-8 h-8 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-semibold">Find Friends</span>
            </div>
          </Link>
          <Link href="/view-goals" className="group">
            <div className="p-4 bg-purple-600 hover:bg-purple-700 rounded-lg text-center transition-colors cursor-pointer">
              <Eye className="w-8 h-8 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-semibold">View Goals</span>
            </div>
          </Link>
          <Link href="/achievements" className="group">
            <div className="p-4 bg-yellow-600 hover:bg-yellow-700 rounded-lg text-center transition-colors cursor-pointer">
              <Trophy className="w-8 h-8 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-semibold">Achievements</span>
            </div>
          </Link>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 rounded-2xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Current Streak</p>
              <p className={`text-3xl font-bold ${getStreakColor(currentStreak)}`}>
                {currentStreak}
              </p>
              <p className="text-blue-100 text-xs">{getStreakMessage(currentStreak)}</p>
            </div>
            <Fire className={`w-12 h-12 ${getStreakColor(currentStreak)}`} />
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
              <p className="text-gray-400 text-sm">Total Workouts</p>
              <p className="text-3xl font-bold text-green-400">{mockUserStats.totalWorkouts}</p>
              <p className="text-gray-400 text-xs">All time</p>
            </div>
            <Target className="w-12 h-12 text-green-400" />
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
              <p className="text-gray-400 text-sm">Achievements</p>
              <p className="text-3xl font-bold text-yellow-400">{mockUserStats.achievements}</p>
              <p className="text-gray-400 text-xs">Badges earned</p>
            </div>
            <Trophy className="w-12 h-12 text-yellow-400" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-gray-800 p-6 rounded-2xl border border-gray-700"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Weekly Goal</p>
              <p className="text-3xl font-bold text-purple-400">5/7</p>
              <p className="text-gray-400 text-xs">Days completed</p>
            </div>
            <Clock className="w-12 h-12 text-purple-400" />
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}