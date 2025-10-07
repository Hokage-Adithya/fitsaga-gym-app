'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Target,
  Plus,
  Calendar,
  TrendingUp,
  Star,
  Trophy,
  Clock,
  CheckCircle,
  XCircle,
  BarChart3,
  Flame as Fire,
  Dumbbell,
  Heart,
  Zap
} from 'lucide-react'
import DashboardLayout from '../../components/DashboardLayout'
import { userStorage, User } from '../../lib/userStorage'
import { useRouter } from 'next/navigation'

interface Goal {
  id: number
  title: string
  description: string
  category: 'weight_loss' | 'muscle_gain' | 'strength' | 'endurance' | 'general'
  targetValue: number
  currentValue: number
  unit: string
  deadline: string
  status: 'active' | 'completed' | 'paused' | 'failed'
  priority: 'low' | 'medium' | 'high'
  starPointsReward: number
  createdAt: string
  completedAt?: string
  milestones: Array<{
    value: number
    description: string
    completed: boolean
    completedAt?: string
    starPoints: number
  }>
}

const goalCategories = [
  { key: 'weight_loss', label: 'Weight Loss', icon: TrendingUp, color: 'from-red-500 to-pink-500' },
  { key: 'muscle_gain', label: 'Muscle Gain', icon: Dumbbell, color: 'from-purple-500 to-blue-500' },
  { key: 'strength', label: 'Strength', icon: Zap, color: 'from-yellow-500 to-orange-500' },
  { key: 'endurance', label: 'Endurance', icon: Heart, color: 'from-green-500 to-teal-500' },
  { key: 'general', label: 'General Fitness', icon: Target, color: 'from-blue-500 to-indigo-500' }
]

// Mock goals data
const mockGoals: Goal[] = [
  {
    id: 1,
    title: 'Lose 20 pounds',
    description: 'Reach my target weight for summer',
    category: 'weight_loss',
    targetValue: 20,
    currentValue: 8,
    unit: 'lbs',
    deadline: '2024-06-01',
    status: 'active',
    priority: 'high',
    starPointsReward: 500,
    createdAt: '2024-01-01',
    milestones: [
      { value: 5, description: 'First 5 pounds', completed: true, completedAt: '2024-01-15', starPoints: 50 },
      { value: 10, description: 'Halfway there!', completed: false, starPoints: 100 },
      { value: 15, description: 'Almost done', completed: false, starPoints: 150 },
      { value: 20, description: 'Goal achieved!', completed: false, starPoints: 200 }
    ]
  },
  {
    id: 2,
    title: 'Bench Press 200 lbs',
    description: 'Increase bench press max to 200 lbs',
    category: 'strength',
    targetValue: 200,
    currentValue: 165,
    unit: 'lbs',
    deadline: '2024-08-01',
    status: 'active',
    priority: 'medium',
    starPointsReward: 400,
    createdAt: '2024-01-15',
    milestones: [
      { value: 170, description: 'Break 170 barrier', completed: true, completedAt: '2024-02-01', starPoints: 50 },
      { value: 180, description: 'Getting stronger', completed: false, starPoints: 75 },
      { value: 190, description: 'Almost there', completed: false, starPoints: 100 },
      { value: 200, description: '200 club!', completed: false, starPoints: 175 }
    ]
  },
  {
    id: 3,
    title: 'Run 5K under 25 minutes',
    description: 'Improve my 5K running time',
    category: 'endurance',
    targetValue: 25,
    currentValue: 28.5,
    unit: 'minutes',
    deadline: '2024-05-15',
    status: 'active',
    priority: 'medium',
    starPointsReward: 300,
    createdAt: '2024-02-01',
    milestones: [
      { value: 28, description: 'Break 28 minutes', completed: false, starPoints: 50 },
      { value: 27, description: 'Getting faster', completed: false, starPoints: 75 },
      { value: 26, description: 'Almost sub-26', completed: false, starPoints: 100 },
      { value: 25, description: 'Sub-25 achieved!', completed: false, starPoints: 75 }
    ]
  },
  {
    id: 4,
    title: 'Complete 100 workouts',
    description: 'Consistency is key - reach 100 logged workouts',
    category: 'general',
    targetValue: 100,
    currentValue: 67,
    unit: 'workouts',
    deadline: '2024-12-31',
    status: 'active',
    priority: 'low',
    starPointsReward: 600,
    createdAt: '2023-12-01',
    milestones: [
      { value: 25, description: 'Quarter century', completed: true, completedAt: '2024-01-10', starPoints: 100 },
      { value: 50, description: 'Halfway milestone', completed: true, completedAt: '2024-02-20', starPoints: 150 },
      { value: 75, description: 'Three quarters', completed: false, starPoints: 175 },
      { value: 100, description: 'Century club!', completed: false, starPoints: 175 }
    ]
  }
]

export default function ViewGoalsPage() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [goals, setGoals] = useState<Goal[]>(mockGoals)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [showCreateGoal, setShowCreateGoal] = useState(false)
  const [newGoal, setNewGoal] = useState({
    title: '',
    description: '',
    category: 'general' as Goal['category'],
    targetValue: 0,
    unit: '',
    deadline: '',
    priority: 'medium' as Goal['priority']
  })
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

  const getProgressPercentage = (goal: Goal) => {
    return Math.min((goal.currentValue / goal.targetValue) * 100, 100)
  }

  const getDaysUntilDeadline = (deadline: string) => {
    const today = new Date()
    const deadlineDate = new Date(deadline)
    const diffTime = deadlineDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const getStatusColor = (status: Goal['status']) => {
    switch (status) {
      case 'active': return 'text-blue-400'
      case 'completed': return 'text-green-400'
      case 'paused': return 'text-yellow-400'
      case 'failed': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const getPriorityColor = (priority: Goal['priority']) => {
    switch (priority) {
      case 'high': return 'border-red-500 bg-red-500/10'
      case 'medium': return 'border-yellow-500 bg-yellow-500/10'
      case 'low': return 'border-green-500 bg-green-500/10'
      default: return 'border-gray-500 bg-gray-500/10'
    }
  }

  const createGoal = () => {
    if (!newGoal.title || !newGoal.targetValue || !newGoal.deadline) return

    const goal: Goal = {
      id: goals.length + 1,
      ...newGoal,
      currentValue: 0,
      status: 'active',
      starPointsReward: Math.floor(newGoal.targetValue * 10), // Base reward calculation
      createdAt: new Date().toISOString(),
      milestones: [] // Could generate milestones based on target
    }

    setGoals([...goals, goal])
    setShowCreateGoal(false)
    setNewGoal({
      title: '',
      description: '',
      category: 'general',
      targetValue: 0,
      unit: '',
      deadline: '',
      priority: 'medium'
    })

    // Award star points for creating a goal
    if (user?.avatar) {
      const updatedUser: User = {
        ...user,
        avatar: {
          ...user.avatar,
          starPoints: (user.avatar.starPoints || 0) + 25 // 25 SP for setting a goal
        }
      }
      setUser(updatedUser)
      userStorage.setUser(updatedUser)
    }
  }

  const filteredGoals = selectedCategory === 'all' 
    ? goals 
    : goals.filter(goal => goal.category === selectedCategory)

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    )
  }

  return (
    <DashboardLayout 
      title="Your Fitness Goals"
      headerContent={
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-gray-700 rounded-lg p-1">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === 'all' ? 'bg-blue-600 text-white' : 'text-gray-300 hover:text-white'
              }`}
            >
              All Goals
            </button>
            {goalCategories.map((category) => (
              <button
                key={category.key}
                onClick={() => setSelectedCategory(category.key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === category.key ? 'bg-blue-600 text-white' : 'text-gray-300 hover:text-white'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowCreateGoal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>New Goal</span>
          </button>
        </div>
      }
    >
      <div className="max-w-6xl mx-auto">
        {/* Goals Overview Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <Target className="w-8 h-8 text-blue-400" />
              <span className="text-2xl font-bold text-white">{goals.length}</span>
            </div>
            <p className="text-gray-400">Total Goals</p>
          </div>
          
          <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <CheckCircle className="w-8 h-8 text-green-400" />
              <span className="text-2xl font-bold text-white">
                {goals.filter(g => g.status === 'completed').length}
              </span>
            </div>
            <p className="text-gray-400">Completed</p>
          </div>
          
          <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <Fire className="w-8 h-8 text-orange-400" />
              <span className="text-2xl font-bold text-white">
                {goals.filter(g => g.status === 'active').length}
              </span>
            </div>
            <p className="text-gray-400">Active Goals</p>
          </div>
          
          <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <Star className="w-8 h-8 text-yellow-400" />
              <span className="text-2xl font-bold text-white">
                {goals.reduce((sum, goal) => sum + goal.starPointsReward, 0)}
              </span>
            </div>
            <p className="text-gray-400">Total SP Rewards</p>
          </div>
        </motion.div>

        {/* Goals List */}
        <div className="space-y-6">
          {filteredGoals.map((goal, index) => {
            const progress = getProgressPercentage(goal)
            const daysLeft = getDaysUntilDeadline(goal.deadline)
            const CategoryIcon = goalCategories.find(c => c.key === goal.category)?.icon || Target
            const categoryColor = goalCategories.find(c => c.key === goal.category)?.color || 'from-gray-500 to-gray-600'
            
            return (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gray-800 rounded-2xl border-2 ${getPriorityColor(goal.priority)} overflow-hidden`}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 bg-gradient-to-r ${categoryColor} rounded-xl flex items-center justify-center`}>
                        <CategoryIcon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1">{goal.title}</h3>
                        <p className="text-gray-400 text-sm">{goal.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className={`text-sm font-medium ${getStatusColor(goal.status)}`}>
                          {goal.status.charAt(0).toUpperCase() + goal.status.slice(1)}
                        </p>
                        <p className="text-xs text-gray-500">
                          {daysLeft > 0 ? `${daysLeft} days left` : daysLeft === 0 ? 'Due today' : 'Overdue'}
                        </p>
                      </div>
                      <div className="flex items-center space-x-1 text-yellow-400">
                        <Star className="w-4 h-4" />
                        <span className="font-bold">{goal.starPointsReward}</span>
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-400">Progress</span>
                      <span className="text-sm font-medium text-white">
                        {goal.currentValue} / {goal.targetValue} {goal.unit}
                      </span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-3">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className={`h-3 bg-gradient-to-r ${categoryColor} rounded-full relative overflow-hidden`}
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                      </motion.div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{progress.toFixed(1)}% complete</p>
                  </div>

                  {/* Milestones */}
                  {goal.milestones.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-300 mb-3">Milestones</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                        {goal.milestones.map((milestone, mIndex) => (
                          <div
                            key={mIndex}
                            className={`p-3 rounded-lg border ${
                              milestone.completed 
                                ? 'bg-green-500/10 border-green-500 text-green-400' 
                                : 'bg-gray-700 border-gray-600 text-gray-400'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs font-medium">
                                {milestone.value} {goal.unit}
                              </span>
                              {milestone.completed ? (
                                <CheckCircle className="w-3 h-3" />
                              ) : (
                                <div className="w-3 h-3 border border-gray-500 rounded-full"></div>
                              )}
                            </div>
                            <p className="text-xs mb-1">{milestone.description}</p>
                            <div className="flex items-center space-x-1">
                              <Star className="w-3 h-3 text-yellow-400" />
                              <span className="text-xs">{milestone.starPoints} SP</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>Due: {new Date(goal.deadline).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>Created: {new Date(goal.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-colors">
                        Update Progress
                      </button>
                      <button className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg text-sm transition-colors">
                        Edit Goal
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {filteredGoals.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <Target className="w-16 h-16 text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No goals found</h3>
            <p className="text-gray-500 mb-6">Set your first fitness goal to get started!</p>
            <button
              onClick={() => setShowCreateGoal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Create Your First Goal
            </button>
          </motion.div>
        )}
      </div>

      {/* Create Goal Modal */}
      {showCreateGoal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-800 rounded-2xl p-6 w-full max-w-md border border-gray-700"
          >
            <h3 className="text-xl font-bold text-white mb-6">Create New Goal</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Goal Title</label>
                <input
                  type="text"
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                  placeholder="e.g., Lose 10 pounds"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                <textarea
                  value={newGoal.description}
                  onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                  rows={3}
                  placeholder="Describe your goal..."
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                  <select
                    value={newGoal.category}
                    onChange={(e) => setNewGoal({ ...newGoal, category: e.target.value as Goal['category'] })}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                  >
                    {goalCategories.map((category) => (
                      <option key={category.key} value={category.key}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Priority</label>
                  <select
                    value={newGoal.priority}
                    onChange={(e) => setNewGoal({ ...newGoal, priority: e.target.value as Goal['priority'] })}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Target Value</label>
                  <input
                    type="number"
                    value={newGoal.targetValue}
                    onChange={(e) => setNewGoal({ ...newGoal, targetValue: parseInt(e.target.value) })}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                    placeholder="20"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Unit</label>
                  <input
                    type="text"
                    value={newGoal.unit}
                    onChange={(e) => setNewGoal({ ...newGoal, unit: e.target.value })}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                    placeholder="lbs, minutes, reps..."
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Deadline</label>
                <input
                  type="date"
                  value={newGoal.deadline}
                  onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                />
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={createGoal}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors"
              >
                Create Goal
              </button>
              <button
                onClick={() => setShowCreateGoal(false)}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </DashboardLayout>
  )
}