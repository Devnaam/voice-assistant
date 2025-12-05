'use client';

import { useVoiceAgent } from '@/hooks/useVoiceAgent';
import { Mic, MicOff, Activity, Zap } from 'lucide-react';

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
      <div className="relative">
        <button
          onClick={handleToggleListening}
          disabled={isSpeaking || isProcessing}
          className={`
            w-40 h-40 rounded-full flex items-center justify-center
            transition-all duration-300 shadow-2xl relative z-10
            ${isListening 
              ? 'bg-gradient-to-br from-red-500 to-red-600 scale-110' 
              : 'bg-gradient-to-br from-blue-500 to-blue-600 hover:scale-105'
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
        
        {/* Pulsing ring animation when listening */}
        {isListening && (
          <div className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-75"></div>
        )}
      </div>

      {/* Status Indicator */}
      <div className="text-center min-h-[40px]">
        {isListening && (
          <div className="flex items-center gap-3 text-green-400 font-semibold text-xl">
            <Activity className="animate-pulse w-6 h-6" />
            <span>Listening to you...</span>
          </div>
        )}
        {isSpeaking && (
          <div className="flex items-center gap-3 text-blue-400 font-semibold text-xl">
            <Zap className="animate-pulse w-6 h-6" />
            <span>VahanSahayak is speaking...</span>
          </div>
        )}
        {isProcessing && (
          <div className="flex items-center gap-3 text-yellow-400 font-semibold text-xl">
            <div className="w-6 h-6 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
            <span>Processing your request...</span>
          </div>
        )}
        {!isListening && !isSpeaking && !isProcessing && (
          <p className="text-gray-400 text-lg">
            Click the microphone to start
          </p>
        )}
      </div>

      {/* Transcript Display */}
      {transcript && (
        <div className="bg-gray-800/90 backdrop-blur rounded-2xl p-6 w-full border border-gray-700 shadow-xl">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider">You said:</p>
          </div>
          <p className="text-white text-xl leading-relaxed">{transcript}</p>
        </div>
      )}

      {/* Response Display */}
      {response && (
        <div className="bg-gradient-to-br from-blue-900/40 to-purple-900/40 backdrop-blur rounded-2xl p-6 w-full border border-blue-500/30 shadow-xl">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
            <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider">VahanSahayak:</p>
          </div>
          <p className="text-white text-xl leading-relaxed">{response}</p>
        </div>
      )}

      {/* Latency Metric - IMPORTANT FOR DEMO */}
      {latency > 0 && (
        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 backdrop-blur rounded-xl px-6 py-3 border border-green-500/30">
          <p className="text-green-400 text-lg flex items-center gap-2">
            <Zap className="w-5 h-5" />
            <span>Response Time: <span className="font-bold text-2xl">{latency}ms</span></span>
            <span className="text-xs text-green-300 ml-2">⚡ Powered by Murf Falcon</span>
          </p>
        </div>
      )}
    </div>
  );
}
