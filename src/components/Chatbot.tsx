import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, RotateCcw, Sparkles } from 'lucide-react';
import {
  ASSISTANT_SUGGESTIONS,
  ASSISTANT_WELCOME_MESSAGE,
  sendMessageToAssistant,
  type AssistantConversationMessage,
} from '../lib/assistant';

type Message = AssistantConversationMessage & {
  id: string;
};

const INITIAL_MESSAGE: Message = {
  id: 'welcome',
  role: 'assistant',
  text: ASSISTANT_WELCOME_MESSAGE,
};

const STORAGE_KEY = 'kunj-os-assistant-history';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messageScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const storedHistory = window.localStorage.getItem(STORAGE_KEY);
    if (!storedHistory) {
      return;
    }

    try {
      const parsedHistory = JSON.parse(storedHistory) as Message[];
      if (Array.isArray(parsedHistory) && parsedHistory.length > 0) {
        setMessages(parsedHistory);
      }
    } catch (error) {
      console.error('Failed to restore assistant history:', error);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-16)));
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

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

  const sendPrompt = async (messageText: string) => {
    if (!messageText.trim() || isLoading) {
      return;
    }

    const userText = messageText.trim();
    const userMessage = createMessage('user', userText);
    const historyBeforeMessage = messages.map(({ role, text }) => ({ role, text }));

    setInput('');
    setMessages((currentMessages) => [...currentMessages, userMessage]);
    setIsLoading(true);

    try {
      const replyText = await sendMessageToAssistant(userText, historyBeforeMessage);
      setMessages((currentMessages) => [...currentMessages, createMessage('assistant', replyText)]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((currentMessages) => [
        ...currentMessages,
        createMessage(
          'assistant',
          'System error: Unable to connect right now. Try again or use the contact section for a direct message.'
        ),
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  };

  const showSuggestions = messages.length <= 2;

  return (
    <>
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: 'spring' }}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open assistant"
        className={`interactive glass-panel fixed right-6 bottom-6 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-cyan-400/30 text-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-shadow hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] ${isOpen ? 'hidden' : 'flex'}`}
      >
        <MessageSquare size={24} />
      </motion.button>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            data-lenis-prevent-wheel
            onWheelCapture={(event) => {
              const scroller = messageScrollRef.current;
              if (!scroller) {
                return;
              }

              if (scroller.contains(event.target as Node)) {
                return;
              }

              const maxScrollTop = scroller.scrollHeight - scroller.clientHeight;
              if (maxScrollTop <= 0) {
                event.preventDefault();
                return;
              }

              scroller.scrollTop = Math.max(
                0,
                Math.min(maxScrollTop, scroller.scrollTop + event.deltaY)
              );
              event.preventDefault();
            }}
            className="glass-panel fixed right-6 bottom-6 z-50 flex h-[560px] max-h-[82vh] w-[calc(100vw-3rem)] max-w-[26rem] flex-col overflow-hidden rounded-2xl border border-white/10 shadow-2xl sm:w-[26rem]"
          >
            <div className="flex items-center justify-between border-b border-white/5 bg-slate-900/60 p-4">
              <div>
                <div className="flex items-center gap-2 font-mono text-sm text-cyan-400">
                  <Bot size={18} />
                  <span>KUNJ_OS.ASSISTANT</span>
                </div>
                <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(74,222,128,0.9)]" />
                  Context-aware portfolio assistant
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset assistant conversation"
                  className="interactive rounded-full p-2 text-slate-500 transition-colors hover:text-white"
                >
                  <RotateCcw size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close assistant"
                  className="interactive rounded-full p-2 text-slate-400 transition-colors hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div
              ref={messageScrollRef}
              data-lenis-prevent-wheel
              className="flex-1 overflow-y-auto overscroll-contain p-4"
            >
              {showSuggestions ? (
                <div className="mb-4 rounded-2xl border border-cyan-400/10 bg-cyan-400/5 p-4">
                  <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-[0.28em] text-cyan-300 uppercase">
                    <Sparkles size={14} />
                    Suggested prompts
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {ASSISTANT_SUGGESTIONS.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => sendPrompt(suggestion)}
                        className="interactive rounded-full border border-white/10 bg-white/5 px-3 py-2 text-left text-xs text-slate-300 transition-colors hover:border-cyan-400/30 hover:text-white"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[86%] rounded-xl p-3 text-sm leading-relaxed whitespace-pre-wrap ${
                        message.role === 'user'
                          ? 'rounded-tr-none border border-cyan-500/30 bg-cyan-500/20 text-cyan-100'
                          : 'rounded-tl-none border border-white/5 bg-slate-800/50 text-slate-300'
                      }`}
                    >
                      <MessageContent text={message.text} />
                    </div>
                  </div>
                ))}

                {isLoading ? (
                  <div className="flex justify-start">
                    <div className="rounded-xl rounded-tl-none border border-white/5 bg-slate-800/50 p-3">
                      <div className="mb-2 font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase">
                        Thinking
                      </div>
                      <div className="flex gap-1">
                        {[0, 0.2, 0.4].map((delay) => (
                          <motion.div
                            key={delay}
                            animate={{ y: [0, -5, 0] }}
                            transition={{ repeat: Infinity, duration: 0.6, delay }}
                            className="h-2 w-2 rounded-full bg-cyan-400"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                ) : null}
                <div ref={messagesEndRef} />
              </div>
            </div>

            <div className="border-t border-white/5 bg-slate-900/50 p-4">
              <div className="mb-3 text-[11px] tracking-[0.2em] text-slate-500 uppercase">
                Ask about projects, AI work, experience, blog, or resume
              </div>
              <div className="relative flex items-center">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      void sendPrompt(input);
                    }
                  }}
                  placeholder="Ask a portfolio question..."
                  className="interactive w-full rounded-lg border border-white/10 bg-slate-950 py-3 pr-11 pl-4 text-sm text-white placeholder-slate-500 focus:border-cyan-400/50 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => sendPrompt(input)}
                  disabled={isLoading || !input.trim()}
                  className="interactive absolute right-2 rounded-full p-2 text-cyan-400 transition-colors hover:text-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function MessageContent({ text }: { text: string }) {
  const tokens = text.split(
    /(https?:\/\/[^\s]+|github\.com\/[^\s]+|linkedin\.com\/[^\s]+|\/[A-Za-z0-9_.-]+\.pdf|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi
  );

  return (
    <>
      {tokens.map((token, index) => {
        const href = getHrefForToken(token);

        if (!href) {
          return <span key={`${token}-${index}`}>{token}</span>;
        }

        return (
          <a
            key={`${token}-${index}`}
            href={href}
            target={href.startsWith('/') || href.startsWith('mailto:') ? undefined : '_blank'}
            rel={href.startsWith('/') || href.startsWith('mailto:') ? undefined : 'noreferrer'}
            className="underline decoration-cyan-400/50 underline-offset-4 transition-colors hover:text-cyan-200"
          >
            {token}
          </a>
        );
      })}
    </>
  );
}

function getHrefForToken(token: string) {
  if (/^https?:\/\//i.test(token)) {
    return token;
  }

  if (/^github\.com\//i.test(token) || /^linkedin\.com\//i.test(token)) {
    return `https://${token}`;
  }

  if (/^\/[A-Za-z0-9_.-]+\.pdf$/i.test(token)) {
    return token;
  }

  if (/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(token)) {
    return `mailto:${token}`;
  }

  return '';
}

function createMessage(role: Message['role'], text: string): Message {
  return {
    id: `${role}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    role,
    text,
  };
}
