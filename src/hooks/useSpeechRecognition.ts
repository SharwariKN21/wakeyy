import { useState, useEffect, useRef, useCallback } from 'react';

type AppState = 'idle' | 'listening' | 'awake' | 'processing' | 'result' | 'error';

interface TranscriptItem {
  id: string;
  text: string;
  timestamp: Date;
  type: 'wake' | 'command';
}

const WAKE_WORDS = ['hey assistant', 'hey assistance', 'a assistant', 'a assistance'];
const WAKE_TIMEOUT = 10000; 

export const useSpeechRecognition = () => {
  const [state, setState] = useState<AppState>('idle');
  const [currentTranscript, setCurrentTranscript] = useState('');
  const [transcripts, setTranscripts] = useState<TranscriptItem[]>([]);
  const [error, setError] = useState<string>('');
  const [isSupported, setIsSupported] = useState(false);

  const recognitionRef = useRef<any>(null);
  const wakeTimeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    setIsSupported(!!SpeechRecognition);

    if (!SpeechRecognition) {
      setError('Speech recognition not supported in this browser');
      setState('error');
      return;
    }

    
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognitionRef.current = recognition;

    recognition.onstart = () => {
      console.log('Speech recognition started');
    };

    recognition.onresult = (event: any) => {
      const last = event.results.length - 1;
      const transcript = event.results[last][0].transcript.toLowerCase().trim();
      
      console.log('Transcript:', transcript);
      setCurrentTranscript(transcript);

      
      if (state === 'listening') {
        const containsWakeWord = WAKE_WORDS.some(word => 
          transcript.includes(word)
        );

        if (containsWakeWord && event.results[last].isFinal) {
          console.log('Wake word detected!');
          handleWakeWordDetected(transcript);
        }
      }

      
      if (state === 'awake' && event.results[last].isFinal && transcript.length > 0) {
        handleCommandReceived(transcript);
      }
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      
      if (event.error === 'not-allowed') {
        setError('Microphone access denied. Please allow microphone access.');
      } else if (event.error === 'no-speech') {
      
        if (state === 'listening' || state === 'awake') {
          setTimeout(() => {
            try {
              recognition.start();
            } catch (e) {
              console.log('Recognition already started');
            }
          }, 100);
        }
      } else {
        setError(`Error: ${event.error}`);
      }
    };

    recognition.onend = () => {
      console.log('Speech recognition ended');
      
      if (state === 'listening' || state === 'awake') {
        setTimeout(() => {
          try {
            recognition.start();
          } catch (e) {
            console.log('Recognition already started');
          }
        }, 100);
      }
    };

    return () => {
      recognition.stop();
      if (wakeTimeoutRef.current) {
        clearTimeout(wakeTimeoutRef.current);
      }
    };
  }, [state]);

  const handleWakeWordDetected = useCallback((transcript: string) => {
    setState('processing');
    
    
    setTranscripts(prev => [{
      id: Date.now().toString(),
      text: transcript,
      timestamp: new Date(),
      type: 'wake'
    }, ...prev]);

    
    setTimeout(() => {
      setState('awake');
      setCurrentTranscript('');
      
      
      wakeTimeoutRef.current = setTimeout(() => {
        console.log('Wake timeout - returning to listening');
        setState('listening');
        setCurrentTranscript('');
      }, WAKE_TIMEOUT);
    }, 500);
  }, []);

  const handleCommandReceived = useCallback((transcript: string) => {
    if (wakeTimeoutRef.current) {
      clearTimeout(wakeTimeoutRef.current);
    }

    setState('processing');

    
    setTranscripts(prev => [{
      id: Date.now().toString(),
      text: transcript,
      timestamp: new Date(),
      type: 'command'
    }, ...prev]);

    
    setTimeout(() => {
      setState('result');
      
    
      setTimeout(() => {
        setState('listening');
        setCurrentTranscript('');
      }, 3000);
    }, 500);
  }, []);

  const startListening = useCallback(() => {
    if (!recognitionRef.current) return;
    
    setState('listening');
    setError('');
    
    try {
      recognitionRef.current.start();
    } catch (e) {
      console.log('Recognition already started');
    }
  }, []);

  const stopListening = useCallback(() => {
    if (!recognitionRef.current) return;
    
    if (wakeTimeoutRef.current) {
      clearTimeout(wakeTimeoutRef.current);
    }
    
    setState('idle');
    setCurrentTranscript('');
    
    try {
      recognitionRef.current.stop();
    } catch (e) {
      console.log('Recognition already stopped');
    }
  }, []);

  return {
    state,
    currentTranscript,
    transcripts,
    error,
    isSupported,
    startListening,
    stopListening
  };
};
