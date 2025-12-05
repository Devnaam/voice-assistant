import VoiceInterface from '@/components/VoiceInterface';
import CarDashboard from '@/components/CarDashboard';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto py-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="text-6xl">🚗</span>
            <h1 className="text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              VahanSahayak
            </h1>
          </div>
          <p className="text-gray-300 text-xl md:text-2xl font-light mb-2">
            Your AI Voice Co-Pilot for Safer Driving
          </p>
          <p className="text-sm text-gray-500 mt-3 flex items-center justify-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Powered by Murf Falcon - The Fastest TTS API
          </p>
        </div>

        {/* Car Dashboard */}
        <CarDashboard />

        {/* Voice Interface */}
        <VoiceInterface />

        {/* Instructions */}
        <div className="max-w-3xl mx-auto mt-16 bg-gray-800/50 backdrop-blur rounded-2xl p-8 border border-gray-700 shadow-2xl">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">💡</span>
            Try saying:
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-600 hover:border-blue-500 transition-all">
              <p className="text-gray-300 text-lg">🗺️ "Navigate to Gateway of India"</p>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-600 hover:border-blue-500 transition-all">
              <p className="text-gray-300 text-lg">⛽ "Check my fuel level"</p>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-600 hover:border-blue-500 transition-all">
              <p className="text-gray-300 text-lg">🔧 "When is my next service?"</p>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-600 hover:border-blue-500 transition-all">
              <p className="text-gray-300 text-lg">📍 "Find nearest petrol pump"</p>
            </div>
            <div className="bg-red-900/30 rounded-lg p-4 border border-red-500 hover:border-red-400 transition-all md:col-span-2">
              <p className="text-red-300 text-lg font-semibold">🚨 "Emergency! I need help"</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500 text-sm">
          <p>Built for Murf Voice Agent Hackathon - Techfest IIT Bombay 2025</p>
        </div>
      </div>
    </main>
  );
}
