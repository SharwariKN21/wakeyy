# Wake Word Detection App

A voice-activated assistant application with real-time speech recognition, built with React and the Web Speech API.

## 🎯 Features

- **Wake Word Detection**: Continuously listens for "Hey Assistant" to activate
- **Voice Input Mode**: Captures spoken commands after wake word detection
- **Visual UI States**: Clear visual feedback for 6 states:
  - **Idle**: Ready to start
  - **Listening**: Waiting for wake word
  - **Awake**: Ready for command input
  - **Processing**: Analyzing speech
  - **Result**: Command received successfully
  - **Error**: Error state with helpful messages
- **Real-time Transcription**: Live speech-to-text conversion
- **Transcript History**: View all detected wake words and commands
- **Smooth Animations**: Professional animations and state transitions

## 🚀 Quick Start

### Prerequisites

- **Node.js**: v18.x or higher
- **npm**: v9.x or higher
- **Browser**: Chrome, Edge, or Safari (Web Speech API support required)

### Installation & Running

```bash
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to project directory
cd wake-word-detection

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:8080`

### Building for Production

```bash
# Build the project
npm run build

# Preview production build
npm run preview
```

## 🎤 How to Use

1. **Grant Permissions**: Allow microphone access when prompted
2. **Start Listening**: Click "Start Listening" button
3. **Say Wake Word**: Speak "Hey Assistant" clearly
4. **Give Command**: When system turns green, speak your command
5. **View Results**: See your command transcribed in real-time
6. **Check History**: Review all interactions in the transcript history

## 🔧 Permissions Required

- **Microphone Access**: Required for speech recognition
- Grant permission when your browser prompts you on first use

## 🌐 Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome  | ✅ Full | Recommended |
| Edge    | ✅ Full | Chromium-based |
| Safari  | ✅ Full | macOS/iOS |
| Firefox | ❌ Limited | No Web Speech API support |

## 📱 Deployment

This app is deployed and accessible at:
**[Your Deployment URL]**

To deploy your own version:
1. Visit [Lovable](https://lovable.dev/projects/df578108-fad5-4cdd-95d3-d5f9c257c2ec)
2. Click Share → Publish
3. Your app will be live!

## 🛠️ Technology Stack

- **React** 18.3.1 - UI Framework
- **TypeScript** - Type Safety
- **Vite** - Build Tool
- **Tailwind CSS** - Styling
- **Web Speech API** - Speech Recognition
- **shadcn/ui** - UI Components
- **Lucide React** - Icons

See [LIBRARIES.md](./LIBRARIES.md) for complete list and rationale.

## ⚠️ Limitations & Trade-offs

### Current Implementation
- Uses browser's Web Speech API (requires internet)
- Not truly offline - speech processing happens in cloud
- Wake word detection uses simple text matching (not AI-based)
- May have false positives with similar-sounding phrases
- Limited to English language

### For Production / Local Wake Word Detection

To implement true offline wake word detection, consider:

1. **Picovoice Porcupine** (Recommended)
   - Custom wake words
   - Runs on-device
   - Low power consumption
   - Requires API key

2. **TensorFlow.js**
   - Train custom wake word model
   - Runs in browser
   - More complex setup

3. **Snowboy** (Deprecated but functional)
   - Free, open-source
   - Pre-trained models available

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn UI components
│   ├── VoiceVisualizer.tsx  # Animated microphone visual
│   ├── StateIndicator.tsx   # State display component
│   └── TranscriptDisplay.tsx # Transcript history
├── hooks/
│   └── useSpeechRecognition.ts # Speech recognition logic
├── pages/
│   └── Index.tsx        # Main app page
└── lib/
    └── utils.ts         # Utility functions
```

## 🔐 Privacy & Security

- All speech processing happens through browser APIs
- No data is stored on external servers
- Transcripts are stored locally in browser memory only
- Refreshing the page clears all history

## 🐛 Known Issues

1. **No-speech errors**: Browser may report "no-speech" - app auto-restarts recognition
2. **Background noise**: May cause false wake word detection
3. **Accents**: Recognition accuracy varies with accents
4. **Timeout**: Wake state times out after 10 seconds of no speech

## 📝 Notes

See [notes.md](./notes.md) for detailed design choices and trade-off analysis.

## 📄 License

This project is part of a technical assessment. See DECLARATION.md.



