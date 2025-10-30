import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

interface TranscriptItem {
  id: string;
  text: string;
  timestamp: Date;
  type: 'wake' | 'command';
}

interface TranscriptDisplayProps {
  transcripts: TranscriptItem[];
}

export const TranscriptDisplay = ({ transcripts }: TranscriptDisplayProps) => {
  if (transcripts.length === 0) {
    return null;
  }

  return (
    <Card className="p-6 bg-card/50 backdrop-blur-sm border-border">
      <h3 className="font-semibold text-lg mb-4">Transcript History</h3>
      <ScrollArea className="h-64">
        <div className="space-y-3">
          {transcripts.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-lg bg-secondary/50 border border-border"
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-medium px-2 py-1 rounded ${
                  item.type === 'wake' 
                    ? 'bg-primary/20 text-primary' 
                    : 'bg-success/20 text-success'
                }`}>
                  {item.type === 'wake' ? 'Wake Word' : 'Command'}
                </span>
                <span className="text-xs text-muted-foreground">
                  {item.timestamp.toLocaleTimeString()}
                </span>
              </div>
              <p className="text-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </ScrollArea>
    </Card>
  );
};
