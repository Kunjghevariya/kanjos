/**
 * Serverless function for handling AI chat requests
 * This keeps the API key secure on the server side
 */

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

interface ChatRequest {
  message: string;
  prompt?: string;
}

interface ChatResponse {
  response: string;
  fallback: boolean;
}

interface ErrorResponse {
  error: string;
  fallback?: boolean;
}

export default async function handler(req: any, res: any) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' } as ErrorResponse);
  }

  try {
    const { message, prompt } = req.body as ChatRequest;

    // Validate input
    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Invalid message' } as ErrorResponse);
    }

    if (message.length > 1000) {
      return res.status(400).json({ error: 'Message too long (max 1000 characters)' } as ErrorResponse);
    }

    // Check if API key is available
    if (!GEMINI_API_KEY) {
      return res.status(503).json({
        error: 'AI service unavailable',
        fallback: true,
      } as ErrorResponse);
    }

    // Rate limiting check (basic)
    // In production, implement proper rate limiting with Redis or similar
    const userIP = (req.headers['x-forwarded-for'] as string) || req.socket?.remoteAddress;
    if (userIP) {
      console.warn(`Request from IP: ${userIP}`); // For monitoring
    }

    const requestBody = {
      contents: [
        {
          parts: [
            {
              text: prompt?.trim() || message,
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 500,
        topP: 0.95,
        topK: 40,
      },
    };

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Gemini API error: ${response.status} - ${errorText}`);
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse =
      data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated';

    return res.status(200).json({
      response: aiResponse,
      fallback: false,
    } as ChatResponse);
  } catch (error) {
    console.error('Chat API error:', error);
    return res.status(500).json({
      error: 'Internal server error',
      fallback: true,
    } as ErrorResponse);
  }
}
