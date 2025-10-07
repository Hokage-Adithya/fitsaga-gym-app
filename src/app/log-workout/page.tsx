'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Plus,
  Minus,
  Clock,
  Dumbbell,
  Check,
  X,
  Star,
  Target,
  Timer,
  Save
} from 'lucide-react'
import DashboardLayout from '../../components/DashboardLayout'
import { userStorage, User } from '../../lib/userStorage'
import { useRouter } from 'next/navigation'

const exerciseTemplates = [
  { name: 'Push-ups', category: 'Bodyweight', sets: 3, reps: 12, weight: 0 },
  { name: 'Squats', category: 'Bodyweight', sets: 3, reps: 15, weight: 0 },
  { name: 'Bench Press', category: 'Chest', sets: 3, reps: 10, weight: 135 },
  { name: 'Deadlift', category: 'Back', sets: 3, reps: 8, weight: 185 },
  { name: 'Shoulder Press', category: 'Shoulders', sets: 3, reps: 10, weight: 85 },
  { name: 'Bicep Curls', category: 'Arms', sets: 3, reps: 12, weight: 25 },
  { name: 'Tricep Dips', category: 'Arms', sets: 3, reps: 10, weight: 0 },
  { name: 'Lunges', category: 'Legs', sets: 3, reps: 12, weight: 0 },
  { name: 'Pull-ups', category: 'Back', sets: 3, reps: 8, weight: 0 },
  { name: 'Plank', category: 'Core', sets: 3, reps: 1, weight: 0, duration: 60 }
]

export default function LogWorkoutPage() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [workoutName, setWorkoutName] = useState('')
  const [exercises, setExercises] = useState<any[]>([])
  const [workoutTimer, setWorkoutTimer] = useState(0)
  const [isTimerActive, setIsTimerActive] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)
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

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isTimerActive) {
      interval = setInterval(() => {
        setWorkoutTimer(timer => timer + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isTimerActive])

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return hrs > 0 
      ? `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
      : `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const addExercise = (template?: any) => {
    const newExercise = template || {
      name: '',
      category: 'Custom',
      sets: 3,
      reps: 10,
      weight: 0,
      completed: false
    }
    setExercises([...exercises, { ...newExercise, id: Date.now(), completed: false }])
    setShowTemplates(false)
  }

  const updateExercise = (id: number, field: string, value: any) => {
    setExercises(exercises.map(ex => 
      ex.id === id ? { ...ex, [field]: value } : ex
    ))
  }

  const removeExercise = (id: number) => {
    setExercises(exercises.filter(ex => ex.id !== id))
  }

  const toggleExerciseComplete = (id: number) => {
    setExercises(exercises.map(ex => 
      ex.id === id ? { ...ex, completed: !ex.completed } : ex
    ))
  }

  const startWorkout = () => {
    setIsTimerActive(true)
    if (workoutTimer === 0) {
      setWorkoutName(`Workout - ${new Date().toLocaleDateString()}`)
    }
  }

  const finishWorkout = () => {
    setIsTimerActive(false)
    
    // Calculate star points based on workout
    const completedExercises = exercises.filter(ex => ex.completed).length
    const starPoints = completedExercises * 10 + Math.floor(workoutTimer / 60) // 10 SP per exercise + 1 SP per minute
    
    // Update user data
    if (user) {
      const updatedUser: User = {
        ...user,
        avatar: {
          ...user.avatar!,
          starPoints: (user.avatar?.starPoints || 0) + starPoints,
          experience: (user.avatar?.experience || 0) + starPoints
        },
        stats: {
          ...user.stats!,
          totalWorkouts: (user.stats?.totalWorkouts || 0) + 1
        }
      }
      setUser(updatedUser)
      userStorage.setUser(updatedUser)
    }
    
    alert(`Workout completed! You earned ${starPoints} Star Points! 🌟`)
    router.push('/dashboard')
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
      title="Log Workout"
      headerContent={
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-gray-700 rounded-lg px-3 py-2">
            <Timer className="w-5 h-5 text-blue-400" />
            <span className="font-mono text-lg">{formatTime(workoutTimer)}</span>
          </div>
          <div className="flex space-x-2">
            {!isTimerActive ? (
              <button
                onClick={startWorkout}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Start Workout
              </button>
            ) : (
              <button
                onClick={finishWorkout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Finish Workout
              </button>
            )}
          </div>
        </div>
      }
    >
      {/* Exercise Templates Modal */}
      {showTemplates && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-800 rounded-2xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Choose Exercise</h3>
              <button
                onClick={() => setShowTemplates(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {exerciseTemplates.map((template, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => addExercise(template)}
                  className="p-4 bg-gray-700 hover:bg-gray-600 rounded-lg text-left transition-colors"
                >
                  <h4 className="font-semibold text-white mb-1">{template.name}</h4>
                  <p className="text-sm text-gray-400 mb-2">{template.category}</p>
                  <p className="text-xs text-gray-500">
                    {template.sets} sets × {template.reps} reps
                    {template.weight > 0 && ` @ ${template.weight}lbs`}
                  </p>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      <div className="max-w-4xl mx-auto">
        {/* Workout Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-800 rounded-2xl p-6 border border-gray-700 mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <input
              type="text"
              value={workoutName}
              onChange={(e) => setWorkoutName(e.target.value)}
              placeholder="Enter workout name..."
              className="text-2xl font-bold bg-transparent border-none focus:outline-none text-white placeholder-gray-400 flex-1"
            />
            <div className="flex items-center space-x-2 text-yellow-400">
              <Star className="w-5 h-5" />
              <span className="font-semibold">Star Points to Earn: {exercises.filter(ex => ex.completed).length * 10 + Math.floor(workoutTimer / 60)}</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
              <Target className="w-6 h-6 text-blue-400" />
              <div>
                <p className="text-sm text-gray-400">Exercises</p>
                <p className="font-bold text-white">{exercises.length}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
              <Check className="w-6 h-6 text-green-400" />
              <div>
                <p className="text-sm text-gray-400">Completed</p>
                <p className="font-bold text-white">{exercises.filter(ex => ex.completed).length}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
              <Clock className="w-6 h-6 text-purple-400" />
              <div>
                <p className="text-sm text-gray-400">Duration</p>
                <p className="font-bold text-white">{formatTime(workoutTimer)}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Add Exercise Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="flex space-x-4">
            <button
              onClick={() => setShowTemplates(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span>Add From Templates</span>
            </button>
            <button
              onClick={() => addExercise()}
              className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span>Add Custom Exercise</span>
            </button>
          </div>
        </motion.div>

        {/* Exercises List */}
        <div className="space-y-4">
          {exercises.map((exercise, index) => (
            <motion.div
              key={exercise.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: (index + 2) * 0.1 }}
              className={`bg-gray-800 rounded-2xl p-6 border transition-all ${
                exercise.completed ? 'border-green-500 bg-green-500/10' : 'border-gray-700'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <input
                    type="text"
                    value={exercise.name}
                    onChange={(e) => updateExercise(exercise.id, 'name', e.target.value)}
                    placeholder="Exercise name"
                    className="text-lg font-semibold bg-transparent border-none focus:outline-none text-white placeholder-gray-400 w-full"
                  />
                  <p className="text-sm text-gray-400">{exercise.category}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => toggleExerciseComplete(exercise.id)}
                    className={`p-2 rounded-lg transition-colors ${
                      exercise.completed 
                        ? 'bg-green-600 text-white' 
                        : 'bg-gray-600 hover:bg-gray-700 text-gray-300'
                    }`}
                  >
                    <Check className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => removeExercise(exercise.id)}
                    className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Sets</label>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => updateExercise(exercise.id, 'sets', Math.max(1, exercise.sets - 1))}
                      className="p-1 bg-gray-600 hover:bg-gray-700 rounded text-white"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="number"
                      value={exercise.sets}
                      onChange={(e) => updateExercise(exercise.id, 'sets', parseInt(e.target.value) || 1)}
                      className="w-16 text-center bg-gray-700 border border-gray-600 rounded px-2 py-1 text-white"
                    />
                    <button
                      onClick={() => updateExercise(exercise.id, 'sets', exercise.sets + 1)}
                      className="p-1 bg-gray-600 hover:bg-gray-700 rounded text-white"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Reps</label>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => updateExercise(exercise.id, 'reps', Math.max(1, exercise.reps - 1))}
                      className="p-1 bg-gray-600 hover:bg-gray-700 rounded text-white"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="number"
                      value={exercise.reps}
                      onChange={(e) => updateExercise(exercise.id, 'reps', parseInt(e.target.value) || 1)}
                      className="w-16 text-center bg-gray-700 border border-gray-600 rounded px-2 py-1 text-white"
                    />
                    <button
                      onClick={() => updateExercise(exercise.id, 'reps', exercise.reps + 1)}
                      className="p-1 bg-gray-600 hover:bg-gray-700 rounded text-white"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Weight (lbs)</label>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => updateExercise(exercise.id, 'weight', Math.max(0, exercise.weight - 5))}
                      className="p-1 bg-gray-600 hover:bg-gray-700 rounded text-white"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="number"
                      value={exercise.weight}
                      onChange={(e) => updateExercise(exercise.id, 'weight', parseInt(e.target.value) || 0)}
                      className="w-20 text-center bg-gray-700 border border-gray-600 rounded px-2 py-1 text-white"
                    />
                    <button
                      onClick={() => updateExercise(exercise.id, 'weight', exercise.weight + 5)}
                      className="p-1 bg-gray-600 hover:bg-gray-700 rounded text-white"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {exercises.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center py-12"
          >
            <Dumbbell className="w-16 h-16 text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No exercises added yet</h3>
            <p className="text-gray-500 mb-6">Add exercises to start tracking your workout</p>
            <button
              onClick={() => setShowTemplates(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
            >
              Add Your First Exercise
            </button>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  )
}