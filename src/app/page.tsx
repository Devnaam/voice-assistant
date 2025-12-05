import VoiceInterface from '@/components/VoiceInterface';
import CarDashboard from '@/components/CarDashboard';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-900">
      <div className="container mx-auto py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="text-6xl">🚗</span>
            <h1 className="text-6xl md:text-7xl font-bold text-blue-500">
              VahanSahayak
            </h1>
          </div>
          <p className="text-gray-400 text-xl md:text-2xl mb-2">
            Your AI Voice Co-Pilot for Safer Driving
          </p>
          <p className="text-sm text-blue-400 mt-3">
            ⚡ Powered by Murf Falcon - The Fastest TTS API
          </p>
        </div>

        {/* Car Dashboard */}
        <CarDashboard />

        {/* Voice Interface */}
        <VoiceInterface />

        {/* Instructions */}
        <div className="max-w-3xl mx-auto mt-16 bg-gray-800 rounded-xl p-8 border border-gray-700">
          <h3 className="text-2xl font-bold text-white mb-6">
            💡 Try saying:
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gray-900 rounded-lg p-4 border border-gray-700 hover:border-blue-500 transition-all">
              <p className="text-gray-300 text-lg">🗺️ "Navigate to Gateway of India"</p>
            </div>
            <div className="bg-gray-900 rounded-lg p-4 border border-gray-700 hover:border-blue-500 transition-all">
              <p className="text-gray-300 text-lg">⛽ "Check my fuel level"</p>
            </div>
            <div className="bg-gray-900 rounded-lg p-4 border border-gray-700 hover:border-blue-500 transition-all">
              <p className="text-gray-300 text-lg">🔧 "When is my next service?"</p>
            </div>
            <div className="bg-gray-900 rounded-lg p-4 border border-gray-700 hover:border-blue-500 transition-all">
              <p className="text-gray-300 text-lg">📍 "Find nearest petrol pump"</p>
            </div>
            <div className="bg-red-900 rounded-lg p-4 border border-red-500 hover:border-red-400 transition-all md:col-span-2">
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
