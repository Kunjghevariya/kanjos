import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import {
  ASSISTANT_SYSTEM_INSTRUCTION,
  getAssistantFallbackResponse,
} from '../lib/assistant';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  text: string;
};

const INITIAL_MESSAGE: Message = {
  id: 'welcome',
  role: 'assistant',
  text: 'Hello. I am the KUNJ OS Assistant. Ask me about projects, skills, experience, or contact info.',
};
const MAX_CONTEXT_MESSAGES = 8;

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    inputRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    const conversation = [
      ...messages,
      createMessage('user', userMsg),
    ];

    setInput('');
    setMessages(conversation);
    setIsLoading(true);

    try {
      const replyText = await getAssistantReply(conversation, userMsg);
      setMessages((prev) => [...prev, createMessage('assistant', replyText)]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) => [
        ...prev,
        createMessage(
          'assistant',
          'System error: Unable to connect to neural network. Falling back to local portfolio knowledge.',
        ),
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: 'spring' }}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open assistant"
        className={`interactive fixed bottom-6 right-6 w-14 h-14 rounded-full glass-panel border border-cyan-400/30 flex items-center justify-center text-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.2)] hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-shadow z-40 ${isOpen ? 'hidden' : 'flex'}`}
      >
        <MessageSquare size={24} />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 w-80 sm:w-96 h-[500px] max-h-[80vh] glass-panel rounded-2xl border border-white/10 shadow-2xl flex flex-col z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/5 bg-slate-900/50 flex items-center justify-between">
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-sm">
                <Bot size={18} />
                <span>{__GEMINI_API_KEY__ ? 'KUNJ_OS.ASSISTANT' : 'KUNJ_OS.ASSISTANT // LOCAL MODE'}</span>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                className="interactive text-slate-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-3 rounded-xl text-sm ${
                      msg.role === 'user' 
                        ? 'bg-cyan-500/20 text-cyan-100 border border-cyan-500/30 rounded-tr-none' 
                        : 'bg-slate-800/50 text-slate-300 border border-white/5 rounded-tl-none'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-800/50 border border-white/5 p-3 rounded-xl rounded-tl-none flex gap-1">
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-2 h-2 bg-cyan-400 rounded-full" />
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 bg-cyan-400 rounded-full" />
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 bg-cyan-400 rounded-full" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/5 bg-slate-900/50">
              <div className="relative flex items-center">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type a command..."
                  className="interactive w-full bg-slate-950 border border-white/10 rounded-lg pl-4 pr-10 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50"
                />
                <button 
                  type="button"
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="interactive absolute right-2 text-cyan-400 hover:text-cyan-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function createMessage(role: Message['role'], text: string): Message {
  return {
    id: `${role}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    role,
    text,
  };
}

async function getAssistantReply(messages: Message[], latestUserMessage: string) {
  if (!__GEMINI_API_KEY__) {
    return getAssistantFallbackResponse(latestUserMessage);
  }

  try {
    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey: __GEMINI_API_KEY__ });
    const transcript = messages
      .slice(-MAX_CONTEXT_MESSAGES)
      .map((message) => `${message.role === 'user' ? 'User' : 'Assistant'}: ${message.text}`)
      .join('\n');

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `${transcript}\nAssistant:`,
      config: {
        systemInstruction: ASSISTANT_SYSTEM_INSTRUCTION,
      },
    });

    return response.text?.trim() || getAssistantFallbackResponse(latestUserMessage);
  } catch (error) {
    console.error('Gemini request failed, falling back to local mode.', error);
    return getAssistantFallbackResponse(latestUserMessage);
  }
}
