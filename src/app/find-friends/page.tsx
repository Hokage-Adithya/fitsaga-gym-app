'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Search,
  UserPlus,
  MessageCircle,
  Star,
  Users,
  MapPin,
  Filter,
  Trophy,
  Flame as Fire,
  Check,
  X
} from 'lucide-react'
import DashboardLayout from '../../components/DashboardLayout'
import { userStorage, User } from '../../lib/userStorage'
import { useRouter } from 'next/navigation'

// Mock users data with avatar info
const mockUsers = [
  {
    id: 1,
    name: 'Sarah Chen',
    avatar: 'SC',
    location: 'San Francisco, CA',
    streak: 23,
    level: 8,
    starPoints: 1250,
    bodyType: 'athletic',
    totalWorkouts: 156,
    mutualFriends: 3,
    bio: 'Fitness enthusiast, yoga lover, and marathon runner 🏃‍♀️',
    interests: ['Yoga', 'Running', 'Strength Training'],
    joined: '2023-08-15',
    isFriend: false,
    requestSent: false
  },
  {
    id: 2,
    name: 'Mike Rodriguez',
    avatar: 'MR',
    location: 'Austin, TX',
    streak: 15,
    level: 6,
    starPoints: 980,
    bodyType: 'muscular',
    totalWorkouts: 89,
    mutualFriends: 1,
    bio: 'Bodybuilding and powerlifting enthusiast. Always pushing limits! 💪',
    interests: ['Powerlifting', 'Bodybuilding', 'Nutrition'],
    joined: '2023-10-20',
    isFriend: true,
    requestSent: false
  },
  {
    id: 3,
    name: 'Emma Wilson',
    avatar: 'EW',
    location: 'New York, NY',
    streak: 31,
    level: 12,
    starPoints: 2100,
    bodyType: 'athletic',
    totalWorkouts: 201,
    mutualFriends: 5,
    bio: 'Personal trainer helping others achieve their fitness goals ✨',
    interests: ['Personal Training', 'CrossFit', 'Nutrition Coaching'],
    joined: '2023-06-01',
    isFriend: false,
    requestSent: false
  },
  {
    id: 4,
    name: 'David Kim',
    avatar: 'DK',
    location: 'Seattle, WA',
    streak: 8,
    level: 3,
    starPoints: 420,
    bodyType: 'slim',
    totalWorkouts: 45,
    mutualFriends: 2,
    bio: 'New to fitness but committed to the journey! Looking for motivation 🔥',
    interests: ['Cardio', 'Flexibility', 'Weight Loss'],
    joined: '2024-01-05',
    isFriend: false,
    requestSent: false
  },
  {
    id: 5,
    name: 'Lisa Zhang',
    avatar: 'LZ',
    location: 'Los Angeles, CA',
    streak: 19,
    level: 7,
    starPoints: 1150,
    bodyType: 'athletic',
    totalWorkouts: 124,
    mutualFriends: 4,
    bio: 'Dance fitness instructor spreading joy through movement 💃',
    interests: ['Dance Fitness', 'Pilates', 'Flexibility'],
    joined: '2023-09-12',
    isFriend: false,
    requestSent: false
  },
  {
    id: 6,
    name: 'Alex Thompson',
    avatar: 'AT',
    location: 'Chicago, IL',
    streak: 42,
    level: 15,
    starPoints: 3200,
    bodyType: 'bulky',
    totalWorkouts: 298,
    mutualFriends: 0,
    bio: 'Veteran lifter, gym owner, and fitness mentor. Here to inspire! 🏆',
    interests: ['Powerlifting', 'Gym Management', 'Mentoring'],
    joined: '2023-03-20',
    isFriend: false,
    requestSent: false
  }
]

const filterOptions = [
  { key: 'level', label: 'Similar Level', values: ['1-5', '6-10', '11-15', '16+'] },
  { key: 'interests', label: 'Shared Interests', values: ['Yoga', 'Running', 'Powerlifting', 'CrossFit', 'Dance'] },
  { key: 'location', label: 'Location', values: ['California', 'Texas', 'New York', 'Washington', 'Illinois'] }
]

export default function FindFriendsPage() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [users, setUsers] = useState(mockUsers)
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({})
  const [showFilters, setShowFilters] = useState(false)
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

  const handleSendFriendRequest = (userId: number) => {
    setUsers(users.map(u => 
      u.id === userId ? { ...u, requestSent: true } : u
    ))
    
    // Award star points for social interaction
    if (user?.avatar) {
      const updatedUser: User = {
        ...user,
        avatar: {
          ...user.avatar,
          starPoints: (user.avatar.starPoints || 0) + 5 // 5 SP for sending friend request
        }
      }
      setUser(updatedUser)
      userStorage.setUser(updatedUser)
    }
  }

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         u.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         u.location.toLowerCase().includes(searchQuery.toLowerCase())
    
    // Apply other filters here if selectedFilters has values
    return matchesSearch && !u.isFriend
  })

  const getBodyTypeColor = (bodyType: string) => {
    switch (bodyType) {
      case 'slim': return 'from-gray-500 to-gray-600'
      case 'athletic': return 'from-blue-500 to-blue-600'
      case 'muscular': return 'from-purple-500 to-purple-600'
      case 'bulky': return 'from-yellow-500 to-yellow-600'
      default: return 'from-gray-500 to-gray-600'
    }
  }

  const renderMiniAvatar = (user: any) => (
    <div className={`w-16 h-20 bg-gradient-to-b ${getBodyTypeColor(user.bodyType)} rounded-lg relative overflow-hidden`}>
      {/* Face */}
      <div className="absolute top-1 left-1/2 transform -translate-x-1/2">
        <div className="w-4 h-4 bg-gradient-to-r from-pink-400 to-orange-400 rounded-full flex items-center justify-center">
          <span className="text-xs font-bold text-white">{user.avatar}</span>
        </div>
      </div>
      
      {/* Body */}
      <div className="absolute top-5 left-1/2 transform -translate-x-1/2">
        <div className={`w-5 h-6 bg-gradient-to-b from-orange-200 to-orange-300 rounded ${
          user.bodyType === 'muscular' || user.bodyType === 'bulky' ? 'w-6' : ''
        }`}></div>
      </div>
      
      {/* Level Badge */}
      <div className="absolute bottom-0 right-0 bg-white rounded-full w-4 h-4 flex items-center justify-center">
        <span className="text-xs font-bold text-gray-800">{user.level}</span>
      </div>
    </div>
  )

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    )
  }

  return (
    <DashboardLayout 
      title="Find Fitness Friends"
      headerContent={
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, interests, or location..."
              className="bg-gray-700 border border-gray-600 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 w-80"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Filter className="w-5 h-5" />
            <span>Filters</span>
          </button>
        </div>
      }
    >
      {/* Filters Panel */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-800 rounded-2xl p-6 border border-gray-700 mb-6"
        >
          <h3 className="text-lg font-bold mb-4">Filters</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filterOptions.map((filter) => (
              <div key={filter.key}>
                <h4 className="font-semibold mb-2">{filter.label}</h4>
                <div className="space-y-2">
                  {filter.values.map((value) => (
                    <label key={value} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        className="rounded text-blue-600"
                      />
                      <span className="text-sm text-gray-300">{value}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      <div className="max-w-6xl mx-auto">
        {/* Suggested Friends */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <Star className="w-6 h-6 mr-2 text-yellow-400" />
            Suggested for You
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredUsers.slice(0, 6).map((suggestedUser, index) => (
              <motion.div
                key={suggestedUser.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-blue-500 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    {renderMiniAvatar(suggestedUser)}
                    <div>
                      <h3 className="font-bold text-lg text-white">{suggestedUser.name}</h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-400">
                        <MapPin className="w-3 h-3" />
                        <span>{suggestedUser.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="text-center p-2 bg-gray-700 rounded-lg">
                    <Fire className="w-4 h-4 text-orange-400 mx-auto mb-1" />
                    <p className="text-xs text-gray-400">Streak</p>
                    <p className="font-bold text-white text-sm">{suggestedUser.streak}</p>
                  </div>
                  <div className="text-center p-2 bg-gray-700 rounded-lg">
                    <Trophy className="w-4 h-4 text-yellow-400 mx-auto mb-1" />
                    <p className="text-xs text-gray-400">Level</p>
                    <p className="font-bold text-white text-sm">{suggestedUser.level}</p>
                  </div>
                  <div className="text-center p-2 bg-gray-700 rounded-lg">
                    <Star className="w-4 h-4 text-blue-400 mx-auto mb-1" />
                    <p className="text-xs text-gray-400">Points</p>
                    <p className="font-bold text-white text-sm">{suggestedUser.starPoints}</p>
                  </div>
                </div>

                <p className="text-sm text-gray-300 mb-4 line-clamp-2">{suggestedUser.bio}</p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {suggestedUser.interests.slice(0, 2).map((interest) => (
                    <span key={interest} className="text-xs bg-blue-600/20 text-blue-400 px-2 py-1 rounded">
                      {interest}
                    </span>
                  ))}
                  {suggestedUser.interests.length > 2 && (
                    <span className="text-xs bg-gray-600 text-gray-400 px-2 py-1 rounded">
                      +{suggestedUser.interests.length - 2}
                    </span>
                  )}
                </div>

                {suggestedUser.mutualFriends > 0 && (
                  <p className="text-xs text-gray-400 mb-4 flex items-center">
                    <Users className="w-3 h-3 mr-1" />
                    {suggestedUser.mutualFriends} mutual friends
                  </p>
                )}

                <div className="flex space-x-2">
                  <button
                    onClick={() => handleSendFriendRequest(suggestedUser.id)}
                    disabled={suggestedUser.requestSent}
                    className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                      suggestedUser.requestSent
                        ? 'bg-green-600 text-white cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    {suggestedUser.requestSent ? (
                      <div className="flex items-center justify-center space-x-1">
                        <Check className="w-4 h-4" />
                        <span>Request Sent</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center space-x-1">
                        <UserPlus className="w-4 h-4" />
                        <span>Add Friend</span>
                      </div>
                    )}
                  </button>
                  <button className="p-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors">
                    <MessageCircle className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* All Users */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <Users className="w-6 h-6 mr-2 text-blue-400" />
            All Users ({filteredUsers.length})
          </h2>
          
          <div className="space-y-4">
            {filteredUsers.map((foundUser, index) => (
              <motion.div
                key={foundUser.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-blue-500 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    {renderMiniAvatar(foundUser)}
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-bold text-xl text-white">{foundUser.name}</h3>
                        <div className="flex items-center space-x-4 text-sm">
                          <div className="flex items-center space-x-1 text-orange-400">
                            <Fire className="w-4 h-4" />
                            <span>{foundUser.streak} streak</span>
                          </div>
                          <div className="flex items-center space-x-1 text-yellow-400">
                            <Trophy className="w-4 h-4" />
                            <span>Level {foundUser.level}</span>
                          </div>
                          <div className="flex items-center space-x-1 text-blue-400">
                            <Star className="w-4 h-4" />
                            <span>{foundUser.starPoints} SP</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-400 mb-2">
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{foundUser.location}</span>
                        </div>
                        <span>•</span>
                        <span>{foundUser.totalWorkouts} workouts</span>
                        {foundUser.mutualFriends > 0 && (
                          <>
                            <span>•</span>
                            <div className="flex items-center space-x-1">
                              <Users className="w-4 h-4" />
                              <span>{foundUser.mutualFriends} mutual</span>
                            </div>
                          </>
                        )}
                      </div>
                      <p className="text-gray-300 mb-3">{foundUser.bio}</p>
                      <div className="flex flex-wrap gap-2">
                        {foundUser.interests.map((interest) => (
                          <span key={interest} className="text-xs bg-blue-600/20 text-blue-400 px-2 py-1 rounded">
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col space-y-2">
                    <button
                      onClick={() => handleSendFriendRequest(foundUser.id)}
                      disabled={foundUser.requestSent}
                      className={`py-2 px-6 rounded-lg text-sm font-medium transition-colors ${
                        foundUser.requestSent
                          ? 'bg-green-600 text-white cursor-not-allowed'
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                      }`}
                    >
                      {foundUser.requestSent ? (
                        <div className="flex items-center space-x-1">
                          <Check className="w-4 h-4" />
                          <span>Request Sent</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-1">
                          <UserPlus className="w-4 h-4" />
                          <span>Add Friend</span>
                        </div>
                      )}
                    </button>
                    <button className="py-2 px-6 bg-gray-600 hover:bg-gray-700 text-white rounded-lg text-sm transition-colors">
                      View Profile
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {filteredUsers.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <Users className="w-16 h-16 text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No users found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  )
}