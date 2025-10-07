'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Star,
  Upload,
  User as UserIcon,
  Trophy,
  TrendingUp,
  Zap,
  Crown,
  Camera,
  RefreshCw,
  Settings,
  Award,
  Target
} from 'lucide-react'
import DashboardLayout from '../../components/DashboardLayout'
import { userStorage, User } from '../../lib/userStorage'
import { useRouter } from 'next/navigation'

// Avatar body types and their requirements
const bodyTypes = {
  slim: { name: 'Novice', minExp: 0, color: 'from-gray-500 to-gray-600' },
  athletic: { name: 'Warrior', minExp: 500, color: 'from-blue-500 to-blue-600' },
  muscular: { name: 'Champion', minExp: 1500, color: 'from-purple-500 to-purple-600' },
  bulky: { name: 'Legend', minExp: 3000, color: 'from-yellow-500 to-yellow-600' }
}

const levelBenefits = [
  { level: 1, benefit: 'Basic Avatar', points: 0 },
  { level: 5, benefit: 'Custom Face Upload', points: 250 },
  { level: 10, benefit: 'Athletic Transformation', points: 500 },
  { level: 15, benefit: 'Muscular Build', points: 750 },
  { level: 20, benefit: 'Legendary Status', points: 1000 },
  { level: 25, benefit: 'Crown & Special Effects', points: 1250 }
]

export default function AvatarPage() {
  const [user, setUser] = useState<User | null>(null)
  const [showUpload, setShowUpload] = useState(false)
  const [selectedGender, setSelectedGender] = useState<'male' | 'female'>('male')
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const userData = userStorage.getUser()
    if (userData) {
      // Initialize avatar if not exists
      if (!userData.avatar) {
        userData.avatar = {
          gender: 'male',
          level: 1,
          starPoints: 0,
          bodyType: 'slim',
          experience: 0,
          nextLevelExp: 100
        }
        userData.stats = {
          totalWorkouts: 89,
          currentStreak: 15,
          achievements: 12,
          weekProgress: 85
        }
        userStorage.setUser(userData)
      }
      setUser(userData)
      setSelectedGender(userData.avatar?.gender || 'male')
      setIsLoading(false)
    } else {
      router.push('/auth/login')
    }
  }, [])

  const handleGenderChange = (gender: 'male' | 'female') => {
    setSelectedGender(gender)
    if (user?.avatar) {
      const updatedUser = {
        ...user,
        avatar: {
          ...user.avatar,
          gender: gender
        }
      }
      setUser(updatedUser)
      userStorage.setUser(updatedUser)
    }
  }

  const getCurrentBodyType = () => {
    if (!user?.avatar) return 'slim'
    const exp = user.avatar.experience
    if (exp >= 3000) return 'bulky'
    if (exp >= 1500) return 'muscular'
    if (exp >= 500) return 'athletic'
    return 'slim'
  }

  const getNextLevelProgress = () => {
    if (!user?.avatar) return 0
    return (user.avatar.experience % 100)
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && user?.avatar) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const updatedUser: User = {
          ...user,
          avatar: {
            ...user.avatar!,
            faceImage: e.target?.result as string
          }
        }
        setUser(updatedUser)
        userStorage.setUser(updatedUser)
        setShowUpload(false)
      }
      reader.readAsDataURL(file)
    }
  }

  const renderAvatar = () => {
    const bodyType = getCurrentBodyType()
    const gender = user?.avatar?.gender || 'male'
    const level = user?.avatar?.level || 1
    
    return (
      <div className="relative">
        {/* Avatar Container */}
        <div className={`w-64 h-80 mx-auto bg-gradient-to-b ${bodyTypes[bodyType].color} rounded-3xl relative overflow-hidden shadow-2xl`}>
          {/* Crown for high levels */}
          {level >= 20 && (
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
            >
              <Crown className="w-12 h-12 text-yellow-400" />
            </motion.div>
          )}
          
          {/* Face */}
          <div className="absolute top-8 left-1/2 transform -translate-x-1/2">
            {user?.avatar?.faceImage ? (
              <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-lg">
                <img
                  src={user.avatar.faceImage}
                  alt="Avatar face"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="w-16 h-16 bg-gradient-to-r from-pink-400 to-orange-400 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                <UserIcon className="w-8 h-8 text-white" />
              </div>
            )}
          </div>
          
          {/* Body */}
          <div className="absolute top-24 left-1/2 transform -translate-x-1/2">
            {/* Torso */}
            <div className={`w-20 h-24 bg-gradient-to-b from-orange-200 to-orange-300 rounded-lg ${
              bodyType === 'muscular' || bodyType === 'bulky' ? 'w-24' : ''
            }`}>
              {/* Abs for athletic+ */}
              {(bodyType === 'athletic' || bodyType === 'muscular' || bodyType === 'bulky') && (
                <div className="absolute inset-2 flex flex-col space-y-1">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-orange-400 rounded"></div>
                    <div className="w-2 h-2 bg-orange-400 rounded"></div>
                  </div>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-orange-400 rounded"></div>
                    <div className="w-2 h-2 bg-orange-400 rounded"></div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Arms */}
            <div className="absolute -left-6 top-2">
              <div className={`w-4 h-16 bg-gradient-to-b from-orange-200 to-orange-300 rounded-full ${
                bodyType === 'muscular' || bodyType === 'bulky' ? 'w-5' : ''
              }`}></div>
            </div>
            <div className="absolute -right-6 top-2">
              <div className={`w-4 h-16 bg-gradient-to-b from-orange-200 to-orange-300 rounded-full ${
                bodyType === 'muscular' || bodyType === 'bulky' ? 'w-5' : ''
              }`}></div>
            </div>
            
            {/* Shorts/Sports Bra */}
            <div className="absolute top-16 left-1/2 transform -translate-x-1/2">
              {gender === 'female' ? (
                <div className="w-16 h-3 bg-pink-500 rounded"></div>
              ) : (
                <div className="w-16 h-8 bg-blue-600 rounded"></div>
              )}
            </div>
            
            {/* Legs */}
            <div className="absolute top-20 left-1/2 transform -translate-x-1/2 flex space-x-2">
              <div className={`w-6 h-20 bg-gradient-to-b from-orange-200 to-orange-300 rounded-full ${
                bodyType === 'muscular' || bodyType === 'bulky' ? 'w-7' : ''
              }`}></div>
              <div className={`w-6 h-20 bg-gradient-to-b from-orange-200 to-orange-300 rounded-full ${
                bodyType === 'muscular' || bodyType === 'bulky' ? 'w-7' : ''
              }`}></div>
            </div>
          </div>
          
          {/* Level Badge */}
          <div className="absolute bottom-4 right-4 bg-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg">
            <span className="text-lg font-bold text-gray-800">{level}</span>
          </div>
          
          {/* Star Points */}
          <div className="absolute bottom-4 left-4 bg-yellow-500 rounded-full px-3 py-1 flex items-center space-x-1 shadow-lg">
            <Star className="w-4 h-4 text-white" />
            <span className="text-sm font-bold text-white">{user?.avatar?.starPoints || 0}</span>
          </div>
        </div>
        
        {/* Upload Face Button */}
        {level >= 5 && (
          <button
            onClick={() => setShowUpload(true)}
            className="absolute top-8 right-8 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full shadow-lg transition-colors"
          >
            <Camera className="w-5 h-5" />
          </button>
        )}
      </div>
    )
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
      title="Avatar Realm"
      headerContent={
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-yellow-500 rounded-full px-4 py-2">
            <Star className="w-5 h-5 text-white" />
            <span className="font-bold text-white">{user?.avatar?.starPoints || 0} SP</span>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-400">Avatar Level</p>
            <p className="font-semibold text-yellow-400">{user?.avatar?.level || 1}</p>
          </div>
        </div>
      }
    >
      {/* Upload Modal */}
      {showUpload && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-800 rounded-2xl p-8 max-w-md w-full"
          >
            <h3 className="text-xl font-bold mb-4">Upload Your Face</h3>
            <p className="text-gray-400 mb-6">Choose a photo that clearly shows your face. It will be cropped to fit your avatar.</p>
            <div className="space-y-4">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white"
              />
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowUpload(false)}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        {/* Avatar Display */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800 rounded-2xl p-8 border border-gray-700"
          >
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Your Avatar</h2>
              <p className="text-gray-400">Level {user?.avatar?.level || 1} {bodyTypes[getCurrentBodyType()].name}</p>
            </div>
            
            {renderAvatar()}
            
            {/* Gender Selection */}
            <div className="mt-6 flex justify-center space-x-4">
              <button
                onClick={() => handleGenderChange('male')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedGender === 'male' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-400'
                }`}
              >
                Male
              </button>
              <button
                onClick={() => handleGenderChange('female')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedGender === 'female' ? 'bg-pink-600 text-white' : 'bg-gray-700 text-gray-400'
                }`}
              >
                Female
              </button>
            </div>
          </motion.div>

          {/* Stats and Progress */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-gray-800 rounded-2xl p-6 border border-gray-700"
            >
              <h3 className="text-xl font-bold mb-4">Experience Progress</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Level {user?.avatar?.level || 1}</span>
                    <span>{user?.avatar?.experience || 0} / {user?.avatar?.nextLevelExp || 100} XP</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${getNextLevelProgress()}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="text-center p-4 bg-gray-700 rounded-lg">
                    <Trophy className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-white">{user?.stats?.achievements || 0}</p>
                    <p className="text-sm text-gray-400">Achievements</p>
                  </div>
                  <div className="text-center p-4 bg-gray-700 rounded-lg">
                    <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-white">{user?.stats?.currentStreak || 0}</p>
                    <p className="text-sm text-gray-400">Day Streak</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gray-800 rounded-2xl p-6 border border-gray-700"
            >
              <h3 className="text-xl font-bold mb-4">This Week's Progress</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Workouts Completed</span>
                  <span className="font-bold text-green-400">5/7</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Star Points Earned</span>
                  <span className="font-bold text-yellow-400">+125 SP</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Body Progress</span>
                  <span className="font-bold text-blue-400">{user?.stats?.weekProgress || 0}%</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Level Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gray-800 rounded-2xl p-6 border border-gray-700 mb-8"
        >
          <h3 className="text-xl font-bold mb-6">Level Rewards</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {levelBenefits.map((benefit, index) => (
              <div
                key={benefit.level}
                className={`p-4 rounded-lg border-2 transition-all ${
                  (user?.avatar?.level || 1) >= benefit.level
                    ? 'border-green-500 bg-green-500/10'
                    : 'border-gray-600 bg-gray-700/50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold">Level {benefit.level}</span>
                  {(user?.avatar?.level || 1) >= benefit.level && (
                    <Award className="w-5 h-5 text-green-400" />
                  )}
                </div>
                <p className="text-sm text-gray-300 mb-2">{benefit.benefit}</p>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400" />
                  <span className="text-sm text-yellow-400">{benefit.points} SP reward</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Body Transformation Stages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gray-800 rounded-2xl p-6 border border-gray-700"
        >
          <h3 className="text-xl font-bold mb-6">Body Transformation Journey</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {Object.entries(bodyTypes).map(([type, info], index) => (
              <div
                key={type}
                className={`p-4 rounded-lg border-2 text-center transition-all ${
                  getCurrentBodyType() === type
                    ? 'border-blue-500 bg-blue-500/10'
                    : (user?.avatar?.experience || 0) >= info.minExp
                    ? 'border-green-500 bg-green-500/10'
                    : 'border-gray-600 bg-gray-700/50'
                }`}
              >
                <div className={`w-16 h-20 mx-auto mb-3 bg-gradient-to-b ${info.color} rounded-lg relative`}>
                  <div className="absolute bottom-1 right-1 text-xs text-white font-bold">
                    {index + 1}
                  </div>
                </div>
                <h4 className="font-bold mb-1">{info.name}</h4>
                <p className="text-sm text-gray-400">{info.minExp} XP required</p>
                {getCurrentBodyType() === type && (
                  <div className="mt-2">
                    <span className="inline-block bg-blue-500 text-white text-xs px-2 py-1 rounded">
                      Current
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  )
}