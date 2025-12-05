import { GoogleGenerativeAI } from '@google/generative-ai';
import { SYSTEM_PROMPT, EMERGENCY_PROMPT } from '@/lib/prompts';
import { NextRequest, NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: NextRequest) {
  try {
    const { message, isEmergency } = await req.json();
    
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-1.5-flash',
      systemInstruction: isEmergency ? EMERGENCY_PROMPT : SYSTEM_PROMPT,
    });

    const result = await model.generateContent(message);
    const response = result.response.text();

    return NextResponse.json({ 
      response,
      timestamp: Date.now(),
    });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}
