import { useState, useRef } from 'react';

export const useMurfTTS = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const speak = async (text: string): Promise<number> => {
    if (!text || text.trim() === '') {
      console.error('❌ Cannot speak empty text');
      return -1;
    }

    const startTime = Date.now();
    
    try {
      setIsSpeaking(true);
      console.log('🔊 Speaking:', text);

      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text.trim() }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
        throw new Error(`TTS failed: ${response.status} - ${JSON.stringify(errorData)}`);
      }

      const audioBlob = await response.blob();
      
      if (audioBlob.size === 0) {
        throw new Error('Received empty audio blob');
      }

      const audioUrl = URL.createObjectURL(audioBlob);

      // Play audio
      const audio = new Audio(audioUrl);
      audioRef.current = audio;

      await new Promise((resolve, reject) => {
        audio.onended = resolve;
        audio.onerror = reject;
        audio.play().catch(reject);
      });

      const latency = Date.now() - startTime;
      console.log(`⏱️ TTS Latency: ${latency}ms`);
      
      // Cleanup
      URL.revokeObjectURL(audioUrl);
      
      return latency;
    } catch (error) {
      console.error('❌ TTS Error:', error);
      return -1;
    } finally {
      setIsSpeaking(false);
    }
  };

  const stopSpeaking = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setIsSpeaking(false);
  };

  return { isSpeaking, speak, stopSpeaking };
};
