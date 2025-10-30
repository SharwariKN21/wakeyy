import { Button } from "@/components/ui/button";
import { VoiceVisualizer } from "@/components/VoiceVisualizer";
import { StateIndicator } from "@/components/StateIndicator";
import { TranscriptDisplay } from "@/components/TranscriptDisplay";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const Index = () => {
  const {
    state,
    currentTranscript,
    transcripts,
    error,
    isSupported,
    startListening,
    stopListening
  } = useSpeechRecognition();

  const isActive = state !== 'idle' && state !== 'error';

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <header className="text-center space-y-4 animate-float">
          <h1 className="text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Wake Word Detection
          </h1>
          <p className="text-lg text-muted-foreground">
            Voice-activated assistant with real-time speech recognition
          </p>
        </header>

        {/* Browser Support Alert */}
        {!isSupported && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Browser Not Supported</AlertTitle>
            <AlertDescription>
              Your browser doesn't support the Web Speech API. Please use Chrome, Edge, or Safari.
            </AlertDescription>
          </Alert>
        )}

        {/* Error Display */}
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Main Control */}
        <div className="space-y-6">
          <VoiceVisualizer isActive={isActive} state={state} />
          
          <StateIndicator state={state} message={currentTranscript} />

          {/* Current Transcript */}
          {currentTranscript && (
            <div className="p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">
                Current Speech:
              </h3>
              <p className="text-xl font-medium text-foreground">
                {currentTranscript}
              </p>
            </div>
          )}

          {/* Control Buttons */}
          <div className="flex gap-4 justify-center">
            {state === 'idle' || state === 'error' ? (
              <Button
                size="lg"
                onClick={startListening}
                disabled={!isSupported}
                className="bg-gradient-primary hover:opacity-90 shadow-glow transition-all duration-300"
              >
                Start Listening
              </Button>
            ) : (
              <Button
                size="lg"
                variant="destructive"
                onClick={stopListening}
              >
                Stop Listening
              </Button>
            )}
          </div>
        </div>

        {/* Transcript History */}
        <TranscriptDisplay transcripts={transcripts} />

        {/* Information Card */}
        <div className="p-6 rounded-2xl bg-card/30 backdrop-blur-sm border border-border space-y-4">
          <h3 className="font-semibold text-lg">How to Use:</h3>
          <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
            <li>Click "Start Listening" to begin wake word detection</li>
            <li>Say "Hey Assistant" to wake up the system</li>
            <li>When the system is awake (green), speak your command</li>
            <li>Your command will be processed and displayed</li>
            <li>The system returns to listening mode automatically</li>
          </ol>
          
          <div className="pt-4 border-t border-border">
            <h4 className="font-medium mb-2">Limitations:</h4>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>Uses browser's built-in speech recognition (requires Chrome, Edge, or Safari)</li>
              <li>Requires internet connection for speech processing</li>
              <li>Wake word detection may have false positives with similar-sounding phrases</li>
              <li>Microphone permission required</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
