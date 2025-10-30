# Third-Party Libraries Used

## Core Dependencies

### 1. **React** (v18.3.1)
- **Purpose:** UI library for building the component-based interface
- **Why:** Industry standard, excellent ecosystem, component reusability

### 2. **TypeScript**
- **Purpose:** Type safety and better developer experience
- **Why:** Catches errors early, improved code quality, better IDE support

### 3. **Vite**
- **Purpose:** Build tool and development server
- **Why:** Fast hot module replacement, optimized builds, modern tooling

### 4. **Tailwind CSS**
- **Purpose:** Utility-first CSS framework for styling
- **Why:** Rapid UI development, consistent design system, small bundle size

## UI Component Libraries

### 5. **shadcn/ui** (via Radix UI)
- **Purpose:** Accessible, customizable UI components
- **Why:** Production-ready components, accessibility built-in, highly customizable
- **Components used:** Button, Card, Alert, ScrollArea

### 6. **Lucide React** (v0.462.0)
- **Purpose:** Icon library
- **Why:** Comprehensive icon set, tree-shakeable, consistent design

## Utility Libraries

### 7. **class-variance-authority** (v0.7.1)
- **Purpose:** Managing component variants
- **Why:** Type-safe variant management, clean API

### 8. **clsx** (v2.1.1) & **tailwind-merge** (v2.6.0)
- **Purpose:** Conditional className management
- **Why:** Merge Tailwind classes intelligently, avoid conflicts

### 9. **React Router DOM** (v6.30.1)
- **Purpose:** Client-side routing
- **Why:** Standard routing solution for React SPAs

### 10. **TanStack Query** (v5.83.0)
- **Purpose:** Data fetching and caching (included in template)
- **Why:** Powerful async state management

## Native Browser APIs Used

### Web Speech API
- **Purpose:** Speech recognition for wake word and voice input
- **Why:** 
  - No additional dependencies required
  - Built into modern browsers (Chrome, Edge, Safari)
  - Real-time speech-to-text conversion
  - Supports continuous listening
  - Good accuracy for English speech

**Trade-offs:**
- ✅ No external API costs
- ✅ Fast real-time processing
- ✅ No additional setup required
- ❌ Requires internet connection
- ❌ Browser support limited (Chrome, Edge, Safari only)
- ❌ Not truly offline/local
- ❌ Accuracy depends on browser implementation

## Development Dependencies

- **@vitejs/plugin-react-swc:** Fast React refresh
- **ESLint & TypeScript ESLint:** Code linting
- **PostCSS & Autoprefixer:** CSS processing
- **tailwindcss-animate:** Animation utilities

---

## Why No Additional Speech Libraries?

I chose to use the native Web Speech API instead of third-party libraries like:
- **react-native-voice** (React Native only)
- **Vosk** (requires WASM build, larger bundle)
- **Picovoice Porcupine** (requires API key, paid)

**Reasoning:**
- Simpler implementation for web-based demo
- No additional setup or API keys needed
- Smaller bundle size
- Sufficient for demonstration purposes
- Easy to understand and modify

For a production app requiring true offline wake word detection, I would recommend:
- **Picovoice Porcupine** for custom wake words
- **Snowboy** (deprecated but still usable)
- **TensorFlow.js** with custom trained model
