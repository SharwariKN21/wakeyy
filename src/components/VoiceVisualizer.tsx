import { cn } from "@/lib/utils";

interface VoiceVisualizerProps {
  isActive: boolean;
  state: 'idle' | 'listening' | 'awake' | 'processing' | 'result' | 'error';
}

export const VoiceVisualizer = ({ isActive, state }: VoiceVisualizerProps) => {
  const getStateColors = () => {
    switch (state) {
      case 'listening':
        return 'bg-primary';
      case 'awake':
      case 'result':
        return 'bg-success';
      case 'processing':
        return 'bg-warning';
      case 'error':
        return 'bg-destructive';
      default:
        return 'bg-muted';
    }
  };

  const getGlowClass = () => {
    switch (state) {
      case 'listening':
        return 'shadow-glow';
      case 'awake':
      case 'result':
        return 'shadow-glow-success';
      case 'processing':
        return 'shadow-glow-warning';
      default:
        return '';
    }
  };

  return (
    <div className="relative flex items-center justify-center h-64">
      {/* Ripple effects */}
      {isActive && (
        <>
          <div className={cn(
            "absolute w-48 h-48 rounded-full border-2 animate-ripple",
            state === 'listening' && "border-primary/50",
            state === 'awake' && "border-success/50",
            state === 'processing' && "border-warning/50"
          )} style={{ animationDelay: '0s' }} />
          <div className={cn(
            "absolute w-48 h-48 rounded-full border-2 animate-ripple",
            state === 'listening' && "border-primary/50",
            state === 'awake' && "border-success/50",
            state === 'processing' && "border-warning/50"
          )} style={{ animationDelay: '0.5s' }} />
          <div className={cn(
            "absolute w-48 h-48 rounded-full border-2 animate-ripple",
            state === 'listening' && "border-primary/50",
            state === 'awake' && "border-success/50",
            state === 'processing' && "border-warning/50"
          )} style={{ animationDelay: '1s' }} />
        </>
      )}

      
      <div className={cn(
        "relative w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500",
        getStateColors(),
        isActive && "animate-pulse-glow",
        isActive && getGlowClass()
      )}>
        <svg
          className="w-16 h-16"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
          />
        </svg>
      </div>

      {/* Wave bars */}
      {isActive && state === 'listening' && (
        <div className="absolute flex items-center justify-center gap-2">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className={cn("w-1 bg-primary rounded-full animate-wave")}
              style={{
                height: `${20 + i * 10}px`,
                animationDelay: `${i * 0.1}s`
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};
