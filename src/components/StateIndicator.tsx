import { cn } from "@/lib/utils";
import { Mic, MicOff, Check, AlertCircle, Loader2, Volume2 } from "lucide-react";

interface StateIndicatorProps {
  state: 'idle' | 'listening' | 'awake' | 'processing' | 'result' | 'error';
  message?: string;
}

export const StateIndicator = ({ state, message }: StateIndicatorProps) => {
  const getStateConfig = () => {
    switch (state) {
      case 'idle':
        return {
          icon: MicOff,
          title: 'Idle',
          subtitle: 'Say "Hey Assistant" to wake up',
          color: 'text-muted-foreground',
          bgColor: 'bg-muted/20'
        };
      case 'listening':
        return {
          icon: Mic,
          title: 'Listening',
          subtitle: 'Waiting for wake word...',
          color: 'text-primary',
          bgColor: 'bg-primary/20'
        };
      case 'awake':
        return {
          icon: Volume2,
          title: 'Awake',
          subtitle: 'Speak your command',
          color: 'text-success',
          bgColor: 'bg-success/20'
        };
      case 'processing':
        return {
          icon: Loader2,
          title: 'Processing',
          subtitle: 'Analyzing your input...',
          color: 'text-warning',
          bgColor: 'bg-warning/20'
        };
      case 'result':
        return {
          icon: Check,
          title: 'Success',
          subtitle: message || 'Command received',
          color: 'text-success',
          bgColor: 'bg-success/20'
        };
      case 'error':
        return {
          icon: AlertCircle,
          title: 'Error',
          subtitle: message || 'Something went wrong',
          color: 'text-destructive',
          bgColor: 'bg-destructive/20'
        };
    }
  };

  const config = getStateConfig();
  const Icon = config.icon;

  return (
    <div className={cn(
      "flex items-center gap-4 p-6 rounded-2xl border border-border backdrop-blur-sm transition-all duration-500",
      config.bgColor
    )}>
      <div className={cn(
        "p-3 rounded-xl",
        config.color,
        config.bgColor
      )}>
        <Icon className={cn(
          "w-6 h-6",
          state === 'processing' && "animate-spin"
        )} />
      </div>
      <div className="flex-1">
        <h3 className={cn("font-semibold text-lg", config.color)}>
          {config.title}
        </h3>
        <p className="text-sm text-muted-foreground">
          {config.subtitle}
        </p>
      </div>
    </div>
  );
};
