# Idea Pressure

A time-pressured brainstorming application designed to promote spontaneous creativity through strict time constraints.

## Project Structure

```
ideaPressure/
├── app/                 # React application
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── screens/     # Main screen components
│   │   ├── hooks/       # Custom React hooks
│   │   ├── types/       # TypeScript definitions
│   │   └── utils/       # Utility functions
│   ├── package.json
│   └── README.md
├── CLAUDE.md           # Development guidance (Japanese)
└── REQUIREMENTS.md     # Project requirements

## Features

- **Session Configuration**: Set overall session duration (minutes) and per-idea timer (seconds)
- **Real-time Timer**: High-precision countdown with visual pressure indicators
- **Animated UI**: Smooth color transitions and visual feedback
- **Session Results**: Statistics and idea collection review
- **Responsive Design**: Works on desktop and tablet

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

```bash
cd app
npm install
```

### Development

```bash
cd app
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the application.

### Build

```bash
cd app
npm run build
```

### Preview Production Build

```bash
cd app
npm run preview
```

## How to Use

1. **Configure Session**: Set your desired session duration and per-idea timer
2. **Start Brainstorming**: Ideas will be prompted one at a time with countdown timers
3. **Review Results**: See all your ideas and session statistics

## Technology Stack

- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **Custom Hooks** for state management
- **RequestAnimationFrame** for high-precision timers

## Architecture

The application follows a component-based architecture with:
- Session-only data storage (no persistence)
- High-precision timer management
- Responsive design principles
- Performance-optimized animations