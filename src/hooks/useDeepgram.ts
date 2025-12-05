import { useEffect, useRef, useState, useCallback } from 'react';
import { initDeepgram, deepgramConfig } from '@/lib/deepgram';
import { LiveClient, LiveTranscriptionEvents } from '@deepgram/sdk';

export const useDeepgram = (onTranscript: (text: string) => void) => {
  const [isListening, setIsListening] = useState(false);
  const deepgramRef = useRef<LiveClient | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const keepAliveIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const startListening = useCallback(async () => {
    try {
      console.log('🎤 Requesting microphone access...');
      
      // Get microphone stream
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: true
      });
      
      streamRef.current = stream;
      console.log('✓ Microphone access granted');
      
      // Initialize Deepgram connection
      const deepgram = initDeepgram();
      const connection = deepgram.listen.live({
        model: 'nova-2',
        language: 'en-IN',
        smart_format: true,
        interim_results: true,
        utterance_end_ms: 1000,
        vad_events: true,
      });

      deepgramRef.current = connection;
      
      connection.on(LiveTranscriptionEvents.Open, () => {
        console.log('✓ Deepgram connection opened');
        setIsListening(true);
        
        // Send keepalive every 5 seconds
        keepAliveIntervalRef.current = setInterval(() => {
          if (connection.getReadyState() === 1) {
            console.log('💓 Sending keepalive');
            connection.keepAlive();
          }
        }, 5000);
      });

      connection.on(LiveTranscriptionEvents.Transcript, (data) => {
        const transcript = data.channel.alternatives[0].transcript;
        
        if (transcript) {
          if (data.is_final) {
            console.log('📝 Final transcript:', transcript);
            onTranscript(transcript);
          } else {
            console.log('📝 Interim:', transcript);
          }
        }
      });

      connection.on(LiveTranscriptionEvents.Error, (error) => {
        console.error('❌ Deepgram error:', error);
      });

      connection.on(LiveTranscriptionEvents.Close, () => {
        console.log('🔌 Deepgram connection closed');
        if (keepAliveIntervalRef.current) {
          clearInterval(keepAliveIntervalRef.current);
          keepAliveIntervalRef.current = null;
        }
      });

      // Wait for connection to open before starting recorder
      await new Promise((resolve) => {
        connection.on(LiveTranscriptionEvents.Open, resolve);
      });

      // Start MediaRecorder
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm;codecs=opus',
      });

      let chunkCount = 0;
      
      mediaRecorder.ondataavailable = async (event) => {
        if (event.data.size > 0 && connection.getReadyState() === 1) {
          chunkCount++;
          console.log(`📤 Sending audio chunk #${chunkCount}, size: ${event.data.size} bytes`);
          connection.send(event.data);
        }
      };

      mediaRecorder.onerror = (event) => {
        console.error('❌ MediaRecorder error:', event);
      };

      mediaRecorder.onstart = () => {
        console.log('🎙️ Recording started');
      };

      mediaRecorder.start(100); // Send data every 100ms (faster chunks)
      mediaRecorderRef.current = mediaRecorder;
      
    } catch (error) {
      console.error('❌ Failed to start listening:', error);
      setIsListening(false);
      alert('Microphone error: ' + (error as Error).message);
    }
  }, [onTranscript]);

  const stopListening = useCallback(() => {
    console.log('🛑 Stopping listening...');
    
    if (keepAliveIntervalRef.current) {
      clearInterval(keepAliveIntervalRef.current);
      keepAliveIntervalRef.current = null;
    }
    
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current = null;
    }
    
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    
    if (deepgramRef.current) {
      deepgramRef.current.finish();
      deepgramRef.current = null;
    }
    
    setIsListening(false);
    console.log('✓ Stopped listening');
  }, []);

  useEffect(() => {
    return () => {
      stopListening();
    };
  }, [stopListening]);

  return { isListening, startListening, stopListening };
};
