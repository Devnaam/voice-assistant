import { useState, useRef } from 'react';

export const useMurfTTS = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const speak = async (text: string): Promise<number> => {
    const startTime = Date.now();
    
    try {
      setIsSpeaking(true);
      console.log('🔊 Speaking:', text);

      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error(`TTS failed: ${response.status}`);
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);

      // Play audio
      const audio = new Audio(audioUrl);
      audioRef.current = audio;

      await new Promise((resolve, reject) => {
        audio.onended = resolve;
        audio.onerror = reject;
        audio.play();
      });

      const latency = Date.now() - startTime;
      console.log(`⏱️ TTS Latency: ${latency}ms`);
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
