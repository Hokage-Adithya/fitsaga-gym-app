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
  Search,
  UserPlus,
  Medal,
  Send,
  Image as ImageIcon,
  MoreHorizontal
} from 'lucide-react'
import Link from 'next/link'
import { userStorage, User } from '../../lib/userStorage'
import { useRouter } from 'next/navigation'

// Mock community data
const mockPosts = [
  {
    id: 1,
    user: { name: 'Sarah Chen', avatar: 'SC', streak: 23, level: 'Advanced' },
    content: 'Just crushed my leg day workout! 🔥 New personal record on squats - 185lbs! The grind never stops. Who else is hitting legs today?',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    timestamp: '2 hours ago',
    likes: 24,
    comments: 8,
    liked: false
  },
  {
    id: 2,
    user: { name: 'Mike Rodriguez', avatar: 'MR', streak: 15, level: 'Intermediate' },
    content: 'Morning run complete! 5 miles in 35 minutes. The sunrise was incredible today. Nothing beats starting the day with endorphins! 🌅🏃‍♂️',
    image: null,
    timestamp: '4 hours ago',
    likes: 18,
    comments: 5,
    liked: true
  },
  {
    id: 3,
    user: { name: 'Emma Wilson', avatar: 'EW', streak: 31, level: 'Expert' },
    content: 'Meal prep Sunday is done! 💪 Grilled chicken, quinoa, and veggies for the week. Consistency in the kitchen = consistency in the gym. What\'s your go-to meal prep?',
    image: 'https://images.unsplash.com/photo-1546554137-f86b9593a222?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    timestamp: '6 hours ago',
    likes: 32,
    comments: 12,
    liked: false
  },
  {
    id: 4,
    user: { name: 'David Kim', avatar: 'DK', streak: 8, level: 'Beginner' },
    content: 'Week 2 of my fitness journey complete! Still struggling with form on some exercises, but I can already feel myself getting stronger. Thanks for all the encouragement! 🙏',
    image: null,
    timestamp: '1 day ago',
    likes: 45,
    comments: 15,
    liked: true
  }
]

const mockFriends = [
  { id: 1, name: 'Sarah Chen', avatar: 'SC', streak: 23, status: 'online', mutualFriends: 5 },
  { id: 2, name: 'Mike Rodriguez', avatar: 'MR', streak: 15, status: 'offline', mutualFriends: 3 },
  { id: 3, name: 'Emma Wilson', avatar: 'EW', streak: 31, status: 'online', mutualFriends: 8 },
  { id: 4, name: 'David Kim', avatar: 'DK', streak: 8, status: 'online', mutualFriends: 2 },
  { id: 5, name: 'Lisa Zhang', avatar: 'LZ', streak: 19, status: 'offline', mutualFriends: 4 }
]

const leaderboard = [
  { rank: 1, name: 'Emma Wilson', streak: 31, points: 1250 },
  { rank: 2, name: 'Sarah Chen', streak: 23, points: 980 },
  { rank: 3, name: 'Lisa Zhang', streak: 19, points: 850 },
  { rank: 4, name: 'Mike Rodriguez', streak: 15, points: 720 },
  { rank: 5, name: 'You', streak: 15, points: 650 }
]

export default function CommunityPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('feed')
  const [newPost, setNewPost] = useState('')
  const [posts, setPosts] = useState(mockPosts)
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

  const handleLike = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
        : post
    ))
  }

  const handlePostSubmit = () => {
    if (newPost.trim()) {
      const post = {
        id: posts.length + 1,
        user: { 
          name: user?.name || 'You', 
          avatar: user?.name?.charAt(0).toUpperCase() || 'U', 
          streak: 15, 
          level: 'Intermediate' 
        },
        content: newPost,
        image: null,
        timestamp: 'Just now',
        likes: 0,
        comments: 0,
        liked: false
      }
      setPosts([post, ...posts])
      setNewPost('')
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
            <Link href="/community" className="flex items-center space-x-3 px-4 py-3 bg-blue-600 rounded-lg">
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
                  <h1 className="text-2xl font-bold">Community</h1>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search community..."
                    className="bg-gray-700 border border-gray-600 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-4 sm:p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">
            {/* Tab Navigation */}
            <div className="flex space-x-1 mb-8 bg-gray-800 p-1 rounded-lg">
              <button
                onClick={() => setActiveTab('feed')}
                className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'feed' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Feed
              </button>
              <button
                onClick={() => setActiveTab('friends')}
                className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'friends' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Friends
              </button>
              <button
                onClick={() => setActiveTab('leaderboard')}
                className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'leaderboard' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Leaderboard
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                {activeTab === 'feed' && (
                  <>
                    {/* Create Post */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-gray-800 rounded-2xl p-6 border border-gray-700 mb-6"
                    >
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                          <span className="text-lg font-bold">{user?.name?.charAt(0) || 'U'}</span>
                        </div>
                        <div className="flex-1">
                          <textarea
                            value={newPost}
                            onChange={(e) => setNewPost(e.target.value)}
                            placeholder="Share your fitness journey..."
                            className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                            rows={3}
                          />
                          <div className="flex items-center justify-between mt-3">
                            <button className="flex items-center space-x-2 text-gray-400 hover:text-blue-400">
                              <ImageIcon className="w-5 h-5" />
                              <span>Add photo</span>
                            </button>
                            <button
                              onClick={handlePostSubmit}
                              disabled={!newPost.trim()}
                              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors"
                            >
                              <Send className="w-4 h-4" />
                              <span>Post</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    {/* Posts Feed */}
                    <div className="space-y-6">
                      {posts.map((post, index) => (
                        <motion.div
                          key={post.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="bg-gray-800 rounded-2xl p-6 border border-gray-700"
                        >
                          <div className="flex items-start space-x-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                              <span className="text-lg font-bold">{post.user.avatar}</span>
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <div>
                                  <h3 className="font-semibold text-white">{post.user.name}</h3>
                                  <div className="flex items-center space-x-2 text-sm text-gray-400">
                                    <span>{post.timestamp}</span>
                                    <span>•</span>
                                    <span className="flex items-center">
                                      <Fire className="w-3 h-3 mr-1 text-orange-400" />
                                      {post.user.streak} day streak
                                    </span>
                                    <span>•</span>
                                    <span className={`px-2 py-1 rounded text-xs ${
                                      post.user.level === 'Beginner' ? 'bg-green-400/10 text-green-400' :
                                      post.user.level === 'Intermediate' ? 'bg-yellow-400/10 text-yellow-400' :
                                      post.user.level === 'Advanced' ? 'bg-orange-400/10 text-orange-400' :
                                      'bg-red-400/10 text-red-400'
                                    }`}>
                                      {post.user.level}
                                    </span>
                                  </div>
                                </div>
                                <button className="text-gray-400 hover:text-white">
                                  <MoreHorizontal className="w-5 h-5" />
                                </button>
                              </div>
                              <p className="text-gray-200 mb-4">{post.content}</p>
                              {post.image && (
                                <img
                                  src={post.image}
                                  alt="Post content"
                                  className="w-full h-64 object-cover rounded-lg mb-4"
                                />
                              )}
                              <div className="flex items-center space-x-6 text-gray-400">
                                <button
                                  onClick={() => handleLike(post.id)}
                                  className={`flex items-center space-x-2 hover:text-red-400 transition-colors ${
                                    post.liked ? 'text-red-400' : ''
                                  }`}
                                >
                                  <Heart className={`w-5 h-5 ${post.liked ? 'fill-current' : ''}`} />
                                  <span>{post.likes}</span>
                                </button>
                                <button className="flex items-center space-x-2 hover:text-blue-400 transition-colors">
                                  <MessageCircle className="w-5 h-5" />
                                  <span>{post.comments}</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </>
                )}

                {activeTab === 'friends' && (
                  <div className="space-y-4">
                    {mockFriends.map((friend, index) => (
                      <motion.div
                        key={friend.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-gray-800 rounded-2xl p-6 border border-gray-700"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="relative">
                              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                                <span className="text-xl font-bold">{friend.avatar}</span>
                              </div>
                              <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-gray-800 ${
                                friend.status === 'online' ? 'bg-green-400' : 'bg-gray-500'
                              }`}></div>
                            </div>
                            <div>
                              <h3 className="font-semibold text-white text-lg">{friend.name}</h3>
                              <div className="flex items-center space-x-3 text-sm text-gray-400">
                                <span className="flex items-center">
                                  <Fire className="w-4 h-4 mr-1 text-orange-400" />
                                  {friend.streak} day streak
                                </span>
                                <span>•</span>
                                <span>{friend.mutualFriends} mutual friends</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
                              Message
                            </button>
                            <button className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors">
                              View Profile
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}

                {activeTab === 'leaderboard' && (
                  <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
                    <h2 className="text-xl font-bold mb-6 flex items-center">
                      <Trophy className="w-6 h-6 mr-2 text-yellow-400" />
                      Weekly Leaderboard
                    </h2>
                    <div className="space-y-4">
                      {leaderboard.map((entry, index) => (
                        <motion.div
                          key={entry.rank}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className={`flex items-center justify-between p-4 rounded-lg ${
                            entry.name === 'You' ? 'bg-blue-600/20 border border-blue-500' : 'bg-gray-700'
                          }`}
                        >
                          <div className="flex items-center space-x-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                              entry.rank === 1 ? 'bg-yellow-500 text-black' :
                              entry.rank === 2 ? 'bg-gray-400 text-black' :
                              entry.rank === 3 ? 'bg-orange-600 text-white' :
                              'bg-gray-600 text-white'
                            }`}>
                              {entry.rank <= 3 ? <Medal className="w-5 h-5" /> : entry.rank}
                            </div>
                            <div>
                              <h3 className={`font-semibold ${entry.name === 'You' ? 'text-blue-400' : 'text-white'}`}>
                                {entry.name}
                              </h3>
                              <p className="text-sm text-gray-400 flex items-center">
                                <Fire className="w-3 h-3 mr-1 text-orange-400" />
                                {entry.streak} day streak
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-lg text-white">{entry.points}</p>
                            <p className="text-sm text-gray-400">points</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Quick Stats */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gray-800 rounded-2xl p-6 border border-gray-700"
                >
                  <h3 className="font-bold text-lg mb-4">Your Stats</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Current Streak</span>
                      <span className="font-bold text-orange-400">15 days</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Friends</span>
                      <span className="font-bold text-blue-400">{mockFriends.length}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Posts</span>
                      <span className="font-bold text-green-400">23</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Rank</span>
                      <span className="font-bold text-purple-400">#5</span>
                    </div>
                  </div>
                </motion.div>

                {/* Suggested Friends */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-gray-800 rounded-2xl p-6 border border-gray-700"
                >
                  <h3 className="font-bold text-lg mb-4">Suggested Friends</h3>
                  <div className="space-y-3">
                    {mockFriends.slice(0, 3).map((friend) => (
                      <div key={friend.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold">{friend.avatar}</span>
                          </div>
                          <div>
                            <p className="font-medium text-white text-sm">{friend.name}</p>
                            <p className="text-xs text-gray-400">{friend.mutualFriends} mutual</p>
                          </div>
                        </div>
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition-colors">
                          <UserPlus className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}