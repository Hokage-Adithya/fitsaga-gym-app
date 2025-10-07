# GymMotivation - Fitness Motivation App

A modern, responsive web application built with Next.js and React to help users stay motivated in their fitness journey through streak tracking and community support.

## Features

### 🔥 Streak Tracking
- Track your daily workout streaks
- Visual feedback with fire animations for long streaks
- Motivational messages based on streak length
- Weekly goal tracking

### 🏋️‍♂️ User Authentication
- Beautiful login and signup pages with gym-themed backgrounds
- Secure form validation
- Responsive design for all devices

### 📊 Dashboard
- Personal fitness statistics
- Recent workout history
- Achievement tracking
- Level progression system

### 👥 Community Features
- Connect with friends and fitness enthusiasts
- Community feed with workout updates
- Like and comment on friend's achievements
- Motivational peer support

### 🎨 Modern UI/UX
- Responsive design that works on all devices
- Glass morphism effects
- Smooth animations with Framer Motion
- Beautiful gradient backgrounds
- Gym-themed imagery

## Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Next.js with App Directory

## Getting Started

### Prerequisites
- Node.js 18.0 or later
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd gym-motivation-app
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
src/
├── app/
│   ├── auth/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── signup/
│   │       └── page.tsx
│   ├── dashboard/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── (future components)
└── lib/
    └── (utilities and helpers)
```

## Features Overview

### Home Page
- Hero section with call-to-action buttons
- Feature highlights
- Responsive design with gym-themed backgrounds

### Authentication Pages
- Login page with email/password fields
- Signup page with form validation
- Beautiful glass morphism effects
- Gym-themed background images

### Dashboard
- Streak tracking with visual indicators
- Statistics cards (current streak, total workouts, achievements, weekly goals)
- Recent workouts list
- Community feed
- Quick action buttons
- Responsive sidebar navigation

## Customization

### Background Images
The app uses Unsplash images for backgrounds. You can replace these with your own images by updating the CSS classes in `globals.css`:

- `.hero-bg` - Home page background
- `.auth-bg` - Login/signup page background

### Color Scheme
Colors can be customized in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    50: '#f0f9ff',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
  },
  secondary: {
    500: '#f59e0b',
    600: '#d97706',
  }
}
```

### Animations
Animations are implemented using Framer Motion. You can customize them by modifying the `motion` components throughout the app.

## Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Images from [Unsplash](https://unsplash.com)
- Icons from [Lucide React](https://lucide.dev)
- UI inspiration from modern fitness apps

## Future Enhancements

- [ ] Backend integration with user authentication
- [ ] Real workout tracking and logging
- [ ] Social features with friend connections
- [ ] Achievement system with badges
- [ ] Workout plans and routines
- [ ] Progress photos and measurements
- [ ] Push notifications for workout reminders
- [ ] Mobile app version with React Native