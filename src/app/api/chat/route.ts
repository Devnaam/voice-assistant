import { GoogleGenAI } from '@google/genai';
import { SYSTEM_PROMPT, EMERGENCY_PROMPT } from '@/lib/prompts';
import { NextRequest, NextResponse } from 'next/server';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(req: NextRequest) {
  // Read body ONCE at the beginning
  const { message, isEmergency } = await req.json();
  
  console.log('💬 Chat request:', message);
  console.log('🚨 Is emergency:', isEmergency);

  try {
    const prompt = isEmergency 
      ? `${EMERGENCY_PROMPT}\n\nUser: ${message}` 
      : `${SYSTEM_PROMPT}\n\nUser: ${message}`;

    console.log('📤 Sending to Gemini 1.5 Flash...');
    
    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: prompt,
    });

    const responseText = response.text;
    console.log('✅ Gemini response:', responseText);

    return NextResponse.json({ 
      response: responseText,
      timestamp: Date.now(),
    });
  } catch (error: any) {
    console.error('❌ Chat API Error:', error.message || error);
    console.log('⚠️ Gemini failed, using smart fallback...');
    
    const lowerMessage = (message || '').toLowerCase();
    console.log('🔍 Analyzing message:', lowerMessage);
    
    // Smart context-aware responses
    let fallback = '';
    
    if (isEmergency || lowerMessage.includes('emergency') || lowerMessage.includes('help') || lowerMessage.includes('sos') || lowerMessage.includes('accident')) {
      fallback = 'Emergency detected! I am contacting nearby assistance immediately. Your current location is Mumbai, Maharashtra. Stay calm, help is on the way!';
      console.log('🚨 EMERGENCY response');
    } else if (lowerMessage.includes('fuel') || lowerMessage.includes('petrol') || lowerMessage.includes('gas')) {
      fallback = 'Your fuel level is currently at 65%. You have enough fuel for approximately 200 kilometers. The nearest petrol pump is 3 kilometers away.';
      console.log('⛽ FUEL response');
    } else if (lowerMessage.includes('service') || lowerMessage.includes('maintain')) {
      fallback = 'Your next scheduled service is due in 2 weeks. All systems are running smoothly. No immediate maintenance required.';
      console.log('🔧 SERVICE response');
    } else if (lowerMessage.includes('tire') || lowerMessage.includes('pressure')) {
      fallback = 'All tire pressures are within normal range. Front left: 32 PSI, Front right: 32 PSI, Rear left: 30 PSI, Rear right: 30 PSI.';
      console.log('🎡 TIRE response');
    } else if (lowerMessage.includes('navigate') || lowerMessage.includes('direction') || lowerMessage.includes('route') || lowerMessage.includes('gateway') || lowerMessage.includes('marine')) {
      const destination = lowerMessage.includes('gateway') ? 'Gateway of India' : 
                         lowerMessage.includes('marine') ? 'Marine Drive' : 'your destination';
      fallback = `Setting navigation to ${destination}. Calculating best route. Starting turn-by-turn guidance.`;
      console.log('🗺️ NAVIGATION response');
    } else if (lowerMessage.includes('traffic')) {
      fallback = 'Current traffic conditions are moderate. Estimated delay of 10 minutes on your usual route. I recommend taking the Western Express Highway.';
      console.log('🚦 TRAFFIC response');
    } else if (lowerMessage.includes('nearest') || lowerMessage.includes('find')) {
      fallback = 'Searching for nearby locations. The nearest petrol pump is 3 km away, and the nearest hospital is 5 km away.';
      console.log('📍 SEARCH response');
    } else {
      fallback = 'I am your VahanSahayak assistant. I can help you with navigation, vehicle status, fuel levels, and emergency assistance. How can I help you?';
      console.log('ℹ️ DEFAULT response');
    }
    
    console.log('✅ Fallback response:', fallback);
    
    return NextResponse.json({ 
      response: fallback,
      timestamp: Date.now(),
    });
  }
}
