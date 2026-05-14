import { describe, expect, it } from 'vitest';
import {
  ASSISTANT_SUGGESTIONS,
  ASSISTANT_SYSTEM_INSTRUCTION,
  ASSISTANT_WELCOME_MESSAGE,
  getAssistantFallbackResponse,
} from '../assistant';

describe('Assistant fallback responses', () => {
  it('returns a richer greeting for hello messages', () => {
    const response = getAssistantFallbackResponse('hello');
    expect(response).toContain('KUNJ_OS.ASSISTANT online');
    expect(response).toContain('Staycold');
  });

  it('returns detailed project info for specific project queries', () => {
    const response = getAssistantFallbackResponse('tell me about 3dAURUM');
    expect(response).toContain('3dAURUM');
    expect(response).toContain('Three.js');
    expect(response).toContain('Live demo');
  });

  it('returns AI-specific information for AI queries', () => {
    const response = getAssistantFallbackResponse('what AI work has Kunj shipped?');
    expect(response).toContain('RAG-based chatbots');
    expect(response).toContain('Mistral-7B');
  });

  it('returns blog information for blog queries', () => {
    const response = getAssistantFallbackResponse('what is in the blog section?');
    expect(response).toContain('Shipping AI Features That Still Feel Like Product Work');
    expect(response).toContain('three themes');
  });

  it('returns resume information for resume queries', () => {
    const response = getAssistantFallbackResponse('how do I download the resume?');
    expect(response).toContain('/Kunj_Ghevariya_Resume.pdf');
    expect(response).toContain('Resume access');
  });

  it('returns experience info for education queries', () => {
    const response = getAssistantFallbackResponse('what is your education?');
    expect(response).toContain('P. P. Savani University');
    expect(response).toContain('Bachelor of Technology');
  });

  it('returns default guidance for unknown queries', () => {
    const response = getAssistantFallbackResponse('asdfghjkl qwerty zxcvbn');
    expect(response).toContain('Try one of these');
    expect(response).toContain(ASSISTANT_SUGGESTIONS[0]);
  });

  it('has a strong system instruction and welcome message defined', () => {
    expect(ASSISTANT_SYSTEM_INSTRUCTION).toContain('KUNJ_OS.ASSISTANT');
    expect(ASSISTANT_SYSTEM_INSTRUCTION).toContain('Kunj Ghevariya');
    expect(ASSISTANT_WELCOME_MESSAGE).toContain('KUNJ_OS.ASSISTANT online');
  });
});
