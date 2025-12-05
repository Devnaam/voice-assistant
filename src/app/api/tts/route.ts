import { NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();
    
    console.log('🔊 TTS request for:', text);
    console.log('🔑 Murf API key exists:', !!process.env.MURF_API_KEY);

    const response = await fetch('https://in.api.murf.ai/v1/speech/stream', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': process.env.MURF_API_KEY!,
      },
      body: JSON.stringify({
        text: text,
        voiceId: 'en-IN-nikhil',
        format: 'MP3',
        sampleRate: 24000,
        speed: 1.0,
      }),
    });

    console.log('📡 Murf response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Murf API error:', response.status, errorText);
      throw new Error(`Murf API error: ${response.status} - ${errorText}`);
    }

    console.log('✅ TTS audio generated successfully');

    // Return audio stream
    return new Response(response.body, {
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'no-cache',
      },
    });
  } catch (error: any) {
    console.error('❌ TTS API Error:', error.message);
    console.error('Full error:', error);
    return new Response(
      JSON.stringify({ error: 'TTS generation failed', details: error.message }), 
      { 
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
}
