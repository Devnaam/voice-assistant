import { useState, useRef } from 'react';
import { useDeepgram } from './useDeepgram';
import { useMurfTTS } from './useMurfTTS';

export const useVoiceAgent = () => {
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [latency, setLatency] = useState<number>(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const processingRef = useRef(false);

  const { speak, isSpeaking, stopSpeaking } = useMurfTTS();

  const handleTranscript = async (text: string) => {
    // Prevent multiple simultaneous processing
    if (processingRef.current) {
      console.log('⚠️ Already processing, skipping...');
      return;
    }

    processingRef.current = true;
    setTranscript(text);
    setIsProcessing(true);

    // Stop listening immediately after getting transcript
    stopListening();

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

      if (!chatResponse.ok) {
        throw new Error('Chat API failed');
      }

      const { response: aiResponse } = await chatResponse.json();
      
      if (!aiResponse) {
        throw new Error('Empty response from AI');
      }

      setResponse(aiResponse);
      console.log('🤖 AI Response:', aiResponse);

      // Speak response
      const ttsLatency = await speak(aiResponse);
      setLatency(ttsLatency);
    } catch (error) {
      console.error('❌ Voice agent error:', error);
      setResponse('Sorry, I encountered an error. Please try again.');
      await speak('Sorry, I encountered an error. Please try again.');
    } finally {
      setIsProcessing(false);
      processingRef.current = false;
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
