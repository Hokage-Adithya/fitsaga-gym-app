// Simple user storage using localStorage
export interface User {
  name: string
  email: string
  avatar?: {
    gender: 'male' | 'female'
    level: number
    starPoints: number
    faceImage?: string
    bodyType: 'slim' | 'athletic' | 'muscular' | 'bulky'
    experience: number
    nextLevelExp: number
  }
  stats?: {
    totalWorkouts: number
    currentStreak: number
    achievements: number
    weekProgress: number
  }
}

export const userStorage = {
  setUser: (user: User) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('gymMotivationUser', JSON.stringify(user))
    }
  },

  getUser: (): User | null => {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('gymMotivationUser')
      return userData ? JSON.parse(userData) : null
    }
    return null
  },

  clearUser: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('gymMotivationUser')
    }
  }
}