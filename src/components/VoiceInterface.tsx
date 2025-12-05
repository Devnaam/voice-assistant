'use client';

import { useVoiceAgent } from '@/hooks/useVoiceAgent';
import { Mic, MicOff, Zap } from 'lucide-react';

export default function VoiceInterface() {
  const {
    isListening,
    isSpeaking,
    isProcessing,
    transcript,
    response,
    latency,
    startListening,
    stopListening,
  } = useVoiceAgent();

  const handleToggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 p-8 max-w-4xl mx-auto">
      {/* Voice Button */}
      <button
        onClick={handleToggleListening}
        disabled={isSpeaking || isProcessing}
        className={`
          w-40 h-40 rounded-full flex items-center justify-center
          transition-all duration-300 shadow-2xl
          ${isListening 
            ? 'bg-red-600 scale-110 animate-pulse' 
            : 'bg-blue-600 hover:bg-blue-700'
          }
          ${(isSpeaking || isProcessing) && 'opacity-50 cursor-not-allowed'}
        `}
      >
        {isListening ? (
          <MicOff className="w-20 h-20 text-white" />
        ) : (
          <Mic className="w-20 h-20 text-white" />
        )}
      </button>

      {/* Status Indicator */}
      <div className="text-center min-h-[40px]">
        {isListening && (
          <p className="text-blue-400 font-semibold text-xl">
            🎤 Listening to you...
          </p>
        )}
        {isSpeaking && (
          <p className="text-blue-400 font-semibold text-xl">
            🔊 VahanSahayak is speaking...
          </p>
        )}
        {isProcessing && (
          <p className="text-blue-400 font-semibold text-xl">
            ⚙️ Processing your request...
          </p>
        )}
        {!isListening && !isSpeaking && !isProcessing && (
          <p className="text-gray-400 text-lg">
            Click the microphone to start
          </p>
        )}
      </div>

      {/* Transcript Display */}
      {transcript && (
        <div className="bg-gray-800 rounded-xl p-6 w-full border border-gray-700">
          <p className="text-gray-400 text-sm font-semibold mb-3">YOU SAID:</p>
          <p className="text-white text-xl">{transcript}</p>
        </div>
      )}

      {/* Response Display */}
      {response && (
        <div className="bg-blue-900 rounded-xl p-6 w-full border border-blue-700">
          <p className="text-gray-400 text-sm font-semibold mb-3">VAHANSAHAYAK:</p>
          <p className="text-white text-xl">{response}</p>
        </div>
      )}

      {/* Latency Metric */}
      {latency > 0 && (
        <div className="bg-gray-800 rounded-xl px-6 py-3 border border-blue-500">
          <p className="text-blue-400 text-lg flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Response Time: <span className="font-bold text-2xl">{latency}ms</span>
            <span className="text-xs text-gray-400 ml-2">⚡ Murf Falcon</span>
          </p>
        </div>
      )}
    </div>
  );
}
