# 🍅 Pomodoro Timer Web App

A modern, feature-rich Pomodoro timer built with Next.js 14, TypeScript, Tailwind CSS, and Zustand for state management.

## ✨ Features

### Core Functionality
- ⏱️ **Pomodoro Timer**: 25-minute focus sessions
- ☕ **Short Breaks**: 5-minute breaks between pomodoros
- 🌴 **Long Breaks**: 15-minute breaks every 4 pomodoros
- 🔄 **Auto-switching**: Automatic transitions between work and break modes
- ⚙️ **Customizable Durations**: Adjust timer lengths to your preference

### User Experience
- 🎨 **Modern UI**: Clean, minimalist design with neumorphic elements
- 🌙 **Dark/Light Mode**: Toggle between themes
- 📱 **Responsive Design**: Works perfectly on mobile and desktop
- ⌨️ **Keyboard Shortcuts**: Full keyboard control
- 🔊 **Sound Notifications**: Audio alerts when timers complete
- 📊 **Statistics Tracking**: Monitor your productivity progress

### Advanced Features
- 💾 **Persistent Settings**: Your preferences are saved locally
- 🎯 **Progress Visualization**: Circular progress bar with smooth animations
- 📈 **Daily Goals**: Track completed pomodoros per day
- 🎭 **Smooth Animations**: Framer Motion powered transitions
- 🔧 **Settings Modal**: Easy access to all configuration options

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pomodoro-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Space` | Start/Pause timer |
| `R` | Reset timer |
| `P` | Switch to Pomodoro mode |
| `S` | Switch to Short Break mode |
| `L` | Switch to Long Break mode |
| `Esc` | Close modals/panels |

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel-ready

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main timer page
│   ├── settings/
│   │   └── page.tsx          # Settings page
│   ├── globals.css           # Global styles
│   └── layout.tsx           # Root layout
├── components/
│   ├── Timer.tsx            # Main timer component
│   ├── ProgressCircle.tsx   # Circular progress indicator
│   ├── ModeSelector.tsx     # Mode switching tabs
│   ├── Controls.tsx         # Start/pause/reset buttons
│   ├── SettingsModal.tsx    # Settings popup
│   └── Statistics.tsx       # Stats display
├── store/
│   └── useTimerStore.ts     # Zustand store
└── hooks/
    └── useTimer.ts          # Timer logic hook
```

## 🎨 Design Features

### Neumorphic Design
- Soft, subtle shadows
- Inset/outset button effects
- Smooth color transitions
- Modern glassmorphic elements

### Animations
- Smooth page transitions
- Progress bar animations
- Button hover effects
- Modal entrance/exit animations

### Responsive Layout
- Mobile-first design
- Adaptive component sizing
- Touch-friendly controls
- Optimized for all screen sizes

## ⚙️ Configuration

### Timer Settings
- **Pomodoro Duration**: 1-60 minutes (default: 25)
- **Short Break**: 1-30 minutes (default: 5)
- **Long Break**: 1-60 minutes (default: 15)
- **Auto-start**: Enable/disable automatic timer switching
- **Sound**: Toggle notification sounds

### Theme Options
- **Light Mode**: Clean, bright interface
- **Dark Mode**: Easy-on-eyes dark theme
- **Auto-save**: Preferences persist across sessions

## 📊 Statistics

Track your productivity with:
- Total completed pomodoros
- Daily pomodoro count
- Goal progress visualization
- Historical data (stored locally)

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

### Other Platforms
The app is compatible with any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Pomodoro Technique by Francesco Cirillo
- Next.js team for the amazing framework
- Tailwind CSS for the utility-first styling
- Framer Motion for smooth animations
- Lucide for beautiful icons

---

**Happy focusing! 🍅✨**