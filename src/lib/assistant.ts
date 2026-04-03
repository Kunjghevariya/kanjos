const PROJECT_SUMMARY = [
  '3dAURUM is a 3D jewellery SaaS platform focused on customization, performance, and live sales workflows.',
  'MyBot is an AI chatbot project built around Mistral-7B fine-tuning, LoRA training, and a FastAPI deployment pipeline.',
  'Other portfolio work includes a finance dashboard, multiplayer games, real-time voice apps, and IoT automation systems.',
];

const SKILLS_SUMMARY = [
  'Kunj works across React, TypeScript, Node.js, Python, FastAPI, MongoDB, PostgreSQL, Redis, WebRTC, and AWS.',
  'The portfolio highlights full-stack systems, AI integration, 3D interfaces, and real-time products.',
];

const CONTACT_SUMMARY =
  'You can reach Kunj at kunj.ghevariya@gmail.com, on GitHub at github.com/Kunjghevariya, or on LinkedIn at linkedin.com/in/kunjghevariya.';

export const ASSISTANT_SYSTEM_INSTRUCTION =
  "You are the AI assistant for Kunj Ghevariya's portfolio website. Be concise, helpful, and specific to the portfolio content.";

export function getAssistantFallbackResponse(input: string) {
  const normalizedInput = input.toLowerCase();

  if (matches(normalizedInput, ['hello', 'hi', 'hey'])) {
    return 'Hello. I can help with projects, skills, experience, and contact details for Kunj Ghevariya.';
  }

  if (matches(normalizedInput, ['project', 'work', 'portfolio', 'build'])) {
    return PROJECT_SUMMARY.join(' ');
  }

  if (matches(normalizedInput, ['skill', 'stack', 'tech', 'technology'])) {
    return SKILLS_SUMMARY.join(' ');
  }

  if (matches(normalizedInput, ['contact', 'email', 'github', 'linkedin', 'resume'])) {
    return CONTACT_SUMMARY;
  }

  if (matches(normalizedInput, ['experience', 'education', 'certification', 'cert'])) {
    return 'Kunj is pursuing a B.Tech in Computer Engineering at P. P. Savani University and has completed AWS Academy and Android development certifications.';
  }

  return 'I am running in local portfolio mode right now. Ask about projects, skills, experience, or contact details and I can help from the site knowledge base.';
}

function matches(input: string, keywords: string[]) {
  return keywords.some((keyword) => input.includes(keyword));
}
