export const MURF_CONFIG = {
  baseUrl: 'https://in.api.murf.ai/v1',
  voiceId: 'en-IN-nikhil',
  streamEndpoint: '/speech/stream',
  format: 'MP3',
  sampleRate: 24000,
};

export interface MurfStreamRequest {
  text: string;
  voiceId: string;
  style?: string;
  speed?: number;
  pitch?: number;
}
