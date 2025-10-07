'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Calendar, 
  TrendingUp, 
  Users, 
  Trophy, 
  Dumbbell,
  X,
  LogOut,
  User as UserIcon,
  Star
} from 'lucide-react'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  onSignOut: () => void
}

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: TrendingUp },
  { name: 'Workouts', href: '/workouts', icon: Calendar },
  { name: 'Community', href: '/community', icon: Users },
  { name: 'Achievements', href: '/achievements', icon: Trophy },
  { name: 'Avatar Realm', href: '/avatar', icon: Star },
  { name: 'Profile', href: '/profile', icon: UserIcon },
]

export default function Sidebar({ isOpen, onClose, onSignOut }: SidebarProps) {
  const pathname = usePathname()

  return (
    <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-800 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 flex flex-col`}>
      {/* Header */}
      <div className="flex items-center justify-between h-16 px-6 border-b border-gray-700 flex-shrink-0">
        <div className="flex items-center space-x-3">
          <Dumbbell className="w-8 h-8 text-yellow-400" />
          <span className="text-xl font-bold">FitSaga</span>
        </div>
        <button 
          onClick={onClose}
          className="p-1 lg:hidden"
        >
          <X className="w-6 h-6" />
        </button>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 px-4 py-8 overflow-y-auto">
        <div className="space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Sign Out Button */}
      <div className="p-4 border-t border-gray-700 flex-shrink-0">
        <button 
          onClick={onSignOut}
          className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-red-600 hover:text-white rounded-lg w-full transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  )
}