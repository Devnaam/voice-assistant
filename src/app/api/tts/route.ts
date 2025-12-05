import { NextRequest } from 'next/server';
import { MURF_CONFIG } from '@/lib/murf';

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    const response = await fetch(
      `${MURF_CONFIG.baseUrl}${MURF_CONFIG.streamEndpoint}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-key': process.env.MURF_API_KEY!,
        },
        body: JSON.stringify({
          text,
          voiceId: MURF_CONFIG.voiceId,
          format: MURF_CONFIG.format,
          sampleRate: MURF_CONFIG.sampleRate,
          speed: 1.0,
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Murf API error:', response.status, errorText);
      throw new Error(`Murf API error: ${response.status}`);
    }

    // Return audio stream
    return new Response(response.body, {
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'no-cache',
      },
    });
  } catch (error) {
    console.error('TTS API Error:', error);
    return new Response('TTS generation failed', { status: 500 });
  }
}
