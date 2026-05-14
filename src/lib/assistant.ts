import {
  BLOG_POSTS,
  CONTACT_LINKS,
  EXPERIENCE_TIMELINE,
  PROJECTS,
  RESUME_URL,
  type BlogPost,
  type ExperienceItem,
  type Project,
} from './siteContent';

export type AssistantConversationMessage = {
  role: 'user' | 'assistant';
  text: string;
};

export const ASSISTANT_SUGGESTIONS = [
  'What AI work has Kunj shipped?',
  'Tell me about 3dAURUM',
  'Summarize the Staycold experience',
  'What is in the blog section?',
  'How can I download the resume?',
] as const;

export const ASSISTANT_WELCOME_MESSAGE = [
  'KUNJ_OS.ASSISTANT online.',
  'Ask about AI work, featured projects, experience, blog notes, or resume/contact details.',
].join(' ');

const PORTFOLIO_CONTEXT = createPortfolioContext();

const CONTACT_SUMMARY = [
  `Email: ${CONTACT_LINKS.email}`,
  `GitHub: ${CONTACT_LINKS.github}`,
  `LinkedIn: ${CONTACT_LINKS.linkedin}`,
  `Resume: ${RESUME_URL}`,
].join('\n');

export const ASSISTANT_SYSTEM_INSTRUCTION = [
  "You are KUNJ_OS.ASSISTANT for Kunj Ghevariya's portfolio website.",
  'Your job is to help visitors quickly understand Kunj as an AI + Full Stack Developer.',
  'Be concise, clear, and grounded in the provided portfolio context.',
  'Prefer practical, recruiter-friendly answers with concrete project and experience details.',
  'If the visitor asks about projects, mention the most relevant one first and then offer 1-2 nearby options.',
  'If the visitor asks about contact or resume details, include direct links when available.',
  'Do not invent information outside the provided context.',
].join(' ');

export async function sendMessageToAssistant(
  message: string,
  history: AssistantConversationMessage[] = []
): Promise<string> {
  if (!message?.trim()) {
    throw new Error('Message cannot be empty');
  }

  const prompt = buildAssistantPrompt(message, history);
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;

  if (apiKey) {
    return await sendToGeminiDirect(message, prompt, apiKey);
  }

  return await sendToBackendAPI(message, prompt);
}

async function sendToGeminiDirect(
  message: string,
  prompt: string,
  apiKey: string
): Promise<string> {
  try {
    const { GoogleGenerativeAI } = await import('@google/generative-ai');
    const genAI = new GoogleGenerativeAI(apiKey);
    const models = ['gemini-2.0-flash-lite', 'gemini-2.0-flash', 'gemini-2.5-flash'];

    for (const modelName of models) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent({
          contents: [
            {
              role: 'user',
              parts: [{ text: prompt }],
            },
          ],
        });

        const response = await result.response;
        const text = normalizeAssistantResponse(response.text());
        if (text) {
          return text;
        }
      } catch (modelError: any) {
        if (modelError?.message?.includes('quota') || modelError?.message?.includes('404')) {
          continue;
        }
        throw modelError;
      }
    }

    return getAssistantFallbackResponse(message);
  } catch (error) {
    console.error('Gemini API error:', error);
    return getAssistantFallbackResponse(message);
  }
}

async function sendToBackendAPI(message: string, prompt: string): Promise<string> {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        prompt,
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = (await response.json()) as { response: string; fallback: boolean };

    if (data.fallback) {
      return getAssistantFallbackResponse(message);
    }

    return normalizeAssistantResponse(data.response) || getAssistantFallbackResponse(message);
  } catch (error) {
    console.error('Backend API error:', error);
    return getAssistantFallbackResponse(message);
  }
}

export function getAssistantFallbackResponse(input: string): string {
  const normalizedInput = input.toLowerCase().trim();
  const matchedProject = findMatchingProject(normalizedInput);
  const matchedExperience = findMatchingExperience(normalizedInput);
  const matchedBlogPost = findMatchingBlogPost(normalizedInput);

  if (matches(normalizedInput, ['hello', 'hi', 'hey', 'greet'])) {
    return [
      ASSISTANT_WELCOME_MESSAGE,
      'Strong starting points:',
      '- Ask about the Staycold AI + Full Stack role.',
      '- Ask for a project breakdown like 3dAURUM or MyBot.',
      '- Ask for the resume or contact links.',
    ].join('\n');
  }

  if (matches(normalizedInput, ['resume', 'cv', 'download'])) {
    return [
      'Resume access is available directly from the portfolio.',
      `Resume link: ${RESUME_URL}`,
      `You can also reach Kunj at ${CONTACT_LINKS.email} if you want to discuss a role or project.`,
    ].join('\n');
  }

  if (
    matches(normalizedInput, ['contact', 'email', 'github', 'linkedin', 'reach', 'hire', 'phone'])
  ) {
    return ['Here are the direct contact details:', CONTACT_SUMMARY].join('\n');
  }

  if (matchedProject) {
    return createProjectResponse(matchedProject);
  }

  if (matchedExperience) {
    return createExperienceResponse(matchedExperience);
  }

  if (matchedBlogPost || matches(normalizedInput, ['blog', 'article', 'write', 'notes'])) {
    return matchedBlogPost ? createBlogResponse(matchedBlogPost) : createBlogOverviewResponse();
  }

  if (
    matches(normalizedInput, [
      'ai',
      'llm',
      'rag',
      'langchain',
      'machine learning',
      'genai',
      'mistral',
      'chatbot',
    ])
  ) {
    return createAiFocusResponse();
  }

  if (matches(normalizedInput, ['realtime', 'real-time', 'webrtc', 'socket', 'websocket'])) {
    return createRealtimeResponse();
  }

  if (matches(normalizedInput, ['project', 'work', 'portfolio', 'build', 'made', 'created'])) {
    return createProjectOverviewResponse();
  }

  if (matches(normalizedInput, ['skill', 'stack', 'tech', 'technology', 'know', 'language'])) {
    return createSkillsResponse();
  }

  if (matches(normalizedInput, ['experience', 'education', 'certification', 'cert', 'degree'])) {
    return createExperienceOverviewResponse();
  }

  return [
    'I can help with Kunj’s projects, AI work, experience, blog notes, resume, and contact details.',
    'Try one of these:',
    ...ASSISTANT_SUGGESTIONS.slice(0, 4).map((suggestion) => `- ${suggestion}`),
  ].join('\n');
}

function buildAssistantPrompt(message: string, history: AssistantConversationMessage[]): string {
  const conversationBlock = history.length
    ? history
        .slice(-8)
        .map((entry) => `${entry.role === 'assistant' ? 'Assistant' : 'User'}: ${entry.text}`)
        .join('\n')
    : 'No prior conversation.';

  return [
    ASSISTANT_SYSTEM_INSTRUCTION,
    '',
    'Portfolio context:',
    PORTFOLIO_CONTEXT,
    '',
    'Conversation so far:',
    conversationBlock,
    '',
    `Latest user message: ${message}`,
    '',
    'Respond naturally in plain text. Use short paragraphs or short bullet lists when helpful.',
  ].join('\n');
}

function createPortfolioContext() {
  const featuredProjects = PROJECTS.slice(0, 4)
    .map(
      (project) =>
        `${project.title}: ${project.summary} Stack: ${project.tech.slice(0, 5).join(', ')}.`
    )
    .join(' ');

  const experienceSummary = EXPERIENCE_TIMELINE.map(
    (item) => `${item.title} at ${item.organization} (${item.period}): ${item.summary}`
  ).join(' ');

  const blogSummary = BLOG_POSTS.map(
    (post) => `${post.title}: ${post.summary} Key theme: ${post.takeaways[0]}`
  ).join(' ');

  return [
    'Kunj Ghevariya is an AI + Full Stack Developer.',
    `Contact: ${CONTACT_LINKS.email}, ${CONTACT_LINKS.github}, ${CONTACT_LINKS.linkedin}.`,
    `Resume: ${RESUME_URL}.`,
    `Featured work: ${featuredProjects}`,
    `Experience: ${experienceSummary}`,
    `Blog themes: ${blogSummary}`,
  ].join(' ');
}

function createProjectOverviewResponse() {
  const featured = PROJECTS.slice(0, 3)
    .map((project) => `- ${project.title}: ${project.summary}`)
    .join('\n');

  return [
    'Here are the strongest portfolio projects to start with:',
    featured,
    'Other work includes a stock portfolio dashboard, a realtime multiplayer game, a WebRTC walkie-talkie app, and a smart home automation platform.',
  ].join('\n');
}

function createProjectResponse(project: Project) {
  const links = [
    project.previewUrl ? `Live demo: ${project.previewUrl}` : null,
    project.github ? `Source: ${project.github}` : null,
    project.githubFrontend ? `Frontend: ${project.githubFrontend}` : null,
    project.githubBackend ? `Backend: ${project.githubBackend}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  return [
    `${project.title} // ${project.category}`,
    project.summary,
    `Spotlight: ${project.spotlight}`,
    `Stack: ${project.tech.join(', ')}`,
    'Highlights:',
    ...project.highlights.slice(0, 3).map((highlight) => `- ${highlight}`),
    links,
  ]
    .filter(Boolean)
    .join('\n');
}

function createSkillsResponse() {
  return [
    'Kunj’s core stack spans frontend, backend, AI, and realtime delivery.',
    'Frontend: React, Next.js, TypeScript, Tailwind CSS, Framer Motion.',
    'Backend: Node.js, Express.js, FastAPI, MongoDB, PostgreSQL, Redis.',
    'AI: LoRA fine-tuning, RAG, LangChain, vector databases, LLM API integration.',
    'Realtime + Cloud: WebRTC, Socket.io, WebSockets, AWS, Docker, CI/CD, Nginx.',
  ].join('\n');
}

function createExperienceOverviewResponse() {
  const experience = EXPERIENCE_TIMELINE.map(
    (item) => `- ${item.title} at ${item.organization} (${item.period})`
  ).join('\n');

  return [
    'Here is the experience and education timeline:',
    experience,
    'The strongest professional signal is the Staycold Solution role focused on AI-powered SaaS delivery across MERN, Next.js, FastAPI, AWS, and Docker.',
  ].join('\n');
}

function createExperienceResponse(item: ExperienceItem) {
  return [
    `${item.title} // ${item.organization}`,
    `${item.period} | ${item.meta}`,
    item.summary,
    'Highlights:',
    ...item.highlights.map((highlight) => `- ${highlight}`),
  ].join('\n');
}

function createBlogOverviewResponse() {
  return [
    'The blog section currently covers three themes:',
    ...BLOG_POSTS.map((post) => `- ${post.title}: ${post.summary}`),
  ].join('\n');
}

function createBlogResponse(post: BlogPost) {
  return [
    `${post.title} // ${post.readTime}`,
    post.summary,
    'Key takeaways:',
    ...post.takeaways.map((takeaway) => `- ${takeaway}`),
  ].join('\n');
}

function createAiFocusResponse() {
  return [
    'Kunj’s AI work is strongest in applied product delivery rather than model theory alone.',
    '- At Staycold Solution, the work includes RAG-based chatbots, LangChain workflows, vector databases, and LLM API integrations.',
    '- MyBot adds hands-on Mistral-7B fine-tuning with LoRA plus FastAPI model serving.',
    '- The broader portfolio focuses on connecting AI features to reliable full-stack product flows.',
  ].join('\n');
}

function createRealtimeResponse() {
  return [
    'Kunj has multiple realtime-focused builds in the portfolio.',
    '- iTalk uses WebRTC and Socket.io for low-latency voice communication.',
    '- Truth or Dare uses Socket.io for multiplayer rooms and live chat.',
    '- The Staycold role also includes WebRTC, WebSockets, and Socket.io for AI voice assistant experiences.',
  ].join('\n');
}

function findMatchingProject(input: string) {
  return PROJECTS.find((project) => {
    const aliases = [
      project.title,
      project.category,
      ...project.filterCategory,
      ...getProjectAliases(project.id),
    ];

    return aliases.some((alias) => alias.length > 2 && containsTerm(input, alias));
  });
}

function findMatchingExperience(input: string) {
  return EXPERIENCE_TIMELINE.find((item) => {
    const aliases = [item.title, item.organization, item.meta, item.label];
    return aliases.some((alias) => alias.length > 3 && containsTerm(input, alias));
  });
}

function findMatchingBlogPost(input: string) {
  return BLOG_POSTS.find((post) => {
    const aliases = [post.title, post.eyebrow, post.summary];
    return aliases.some((alias) => alias.length > 4 && containsTerm(input, alias));
  });
}

function normalizeAssistantResponse(text: string | undefined) {
  return text?.replace(/\r\n/g, '\n').trim() ?? '';
}

function matches(input: string, keywords: readonly string[]) {
  return keywords.some((keyword) => containsTerm(input, keyword));
}

function containsTerm(input: string, term: string) {
  const escapedTerm = escapeRegExp(term.trim().toLowerCase()).replace(/\s+/g, '\\s+');
  return new RegExp(`(^|[^a-z0-9])${escapedTerm}([^a-z0-9]|$)`, 'i').test(input);
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getProjectAliases(projectId: string) {
  const aliases: Record<string, string[]> = {
    '3daurum': ['3d aurum', 'jewellery', 'jewelry', '3d jewellery platform'],
    mybot: ['mistral', 'llm chatbot', 'fine tuned chatbot', 'lora'],
    'stock-app': ['stock app', 'stock market', 'portfolio tracker', 'finance dashboard'],
    'truth-or-dare': ['multiplayer game', 'truth or dare game', 'private rooms'],
    italk: ['walkie talkie', 'voice app', 'webrtc app'],
    'smart-home': ['smart home', 'iot dashboard', 'home automation'],
  };

  return aliases[projectId] ?? [];
}
