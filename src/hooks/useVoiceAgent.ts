import { useState } from 'react';
import { useDeepgram } from './useDeepgram';
import { useMurfTTS } from './useMurfTTS';

export const useVoiceAgent = () => {
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [latency, setLatency] = useState<number>(0);
  const [isProcessing, setIsProcessing] = useState(false);

  const { speak, isSpeaking } = useMurfTTS();

  const handleTranscript = async (text: string) => {
    setTranscript(text);
    setIsProcessing(true);

    try {
      // Check for emergency keywords
      const isEmergency = /emergency|help|accident|sos/i.test(text);

      console.log(`💬 Processing: "${text}" ${isEmergency ? '🚨 EMERGENCY' : ''}`);

      // Get AI response
      const chatResponse = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, isEmergency }),
      });

      const { response: aiResponse } = await chatResponse.json();
      setResponse(aiResponse);
      console.log('🤖 AI Response:', aiResponse);

      // Speak response
      const ttsLatency = await speak(aiResponse);
      setLatency(ttsLatency);
    } catch (error) {
      console.error('❌ Voice agent error:', error);
      setResponse('Sorry, I encountered an error. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const { isListening, startListening, stopListening } = useDeepgram(handleTranscript);

  return {
    isListening,
    isSpeaking,
    isProcessing,
    transcript,
    response,
    latency,
    startListening,
    stopListening,
  };
};
