import { createClient } from '@deepgram/sdk';

export const initDeepgram = () => {
  const apiKey = process.env.NEXT_PUBLIC_DEEPGRAM_API_KEY!;
  return createClient(apiKey);
};

export const deepgramConfig = {
  model: 'nova-2',
  language: 'en-IN',
  smart_format: true,
  interim_results: true,
  utterance_end_ms: 1000,
  vad_events: true,
};
