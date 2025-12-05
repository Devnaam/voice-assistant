import { useEffect, useRef, useState } from 'react';
import { initDeepgram, deepgramConfig } from '@/lib/deepgram';
import { LiveClient, LiveTranscriptionEvents } from '@deepgram/sdk';

export const useDeepgram = (onTranscript: (text: string) => void) => {
  const [isListening, setIsListening] = useState(false);
  const deepgramRef = useRef<LiveClient | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);

  const startListening = async () => {
    try {
      // Get microphone stream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Initialize Deepgram
      const deepgram = initDeepgram();
      const connection = deepgram.listen.live(deepgramConfig);
      
      connection.on(LiveTranscriptionEvents.Open, () => {
        console.log('✓ Deepgram connection opened');
        setIsListening(true);
      });

      connection.on(LiveTranscriptionEvents.Transcript, (data) => {
        const transcript = data.channel.alternatives[0].transcript;
        
        if (transcript && data.is_final) {
          console.log('📝 Final transcript:', transcript);
          onTranscript(transcript);
        }
      });

      connection.on(LiveTranscriptionEvents.Error, (error) => {
        console.error('❌ Deepgram error:', error);
        setIsListening(false);
      });

      connection.on(LiveTranscriptionEvents.Close, () => {
        console.log('🔌 Deepgram connection closed');
        setIsListening(false);
      });

      // Send audio to Deepgram
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm',
      });

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0 && connection.getReadyState() === 1) {
          connection.send(event.data);
        }
      };

      mediaRecorder.start(250); // Send data every 250ms

      deepgramRef.current = connection;
      mediaRecorderRef.current = mediaRecorder;
    } catch (error) {
      console.error('❌ Failed to start listening:', error);
      setIsListening(false);
      alert('Microphone access denied. Please allow microphone permission.');
    }
  };

  const stopListening = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
    
    if (deepgramRef.current) {
      deepgramRef.current.finish();
    }
    
    setIsListening(false);
  };

  useEffect(() => {
    return () => {
      stopListening();
    };
  }, []);

  return { isListening, startListening, stopListening };
};
