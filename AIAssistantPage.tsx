import { useEffect, useRef, useState } from 'react';
import { Bot, Send, Trash2, Sparkles, User as UserIcon } from 'lucide-react';
import type { Certificate, ChatMessage, Employee } from '@/types';
import { getCertificates, getEmployees } from '@/services/api';
import { getAIResponse } from '@/services/aiService';
import { generateId } from '@/lib/utils';
import { PageHeader } from '@/components/ui/PageHeader';
import { ConfirmModal } from '@/components/ui/ConfirmModal';

const SUGGESTED_QUESTIONS = [
  'What certificates do I have?',
  'When does my AWS certificate expire?',
  'What is my Java certificate ID?',
  'Which organization issued my Spring Boot certificate?',
];

export function AIAssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [showClear, setShowClear] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    (async () => {
      const [certs, emps] = await Promise.all([getCertificates(), getEmployees()]);
      setCertificates(certs);
      setEmployees(emps);
    })();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  // Welcome message on mount
  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: "Hello! I'm InfoVault AI, your intelligent certificate assistant. I can answer questions about your certificates and employee records. Try asking me something!",
        timestamp: new Date().toISOString(),
      },
    ]);
  }, []);

  const handleSend = async (question?: string) => {
    const q = question ?? input.trim();
    if (!q || typing) return;

    const userMsg: ChatMessage = {
      id: generateId('msg'),
      role: 'user',
      content: q,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    const response = await getAIResponse(q, certificates, employees);

    setTyping(false);
    setMessages((prev) => [
      ...prev,
      {
        id: generateId('msg'),
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString(),
      },
    ]);
  };

  const handleClear = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: "Chat cleared. How can I help you?",
        timestamp: new Date().toISOString(),
      },
    ]);
  };

  const formatTime = (ts: string) =>
    new Date(ts).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

  return (
    <div className="space-y-6">
      <PageHeader
        title="InfoVault AI Assistant"
        subtitle="Ask questions about your certificates and employee information."
        action={
          <button onClick={() => setShowClear(true)} className="btn-secondary">
            <Trash2 className="h-4 w-4" />
            Clear Chat
          </button>
        }
      />

      <div className="card flex h-[calc(100vh-280px)] min-h-[500px] flex-col overflow-hidden">
        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="mx-auto max-w-3xl space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 animate-slide-up ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                {/* Avatar */}
                <div
                  className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl ${
                    msg.role === 'user'
                      ? 'bg-slate-200 dark:bg-slate-700'
                      : 'bg-gradient-to-br from-primary-500 to-primary-700 shadow-md'
                  }`}
                >
                  {msg.role === 'user' ? (
                    <UserIcon className="h-5 w-5 text-slate-600 dark:text-slate-300" />
                  ) : (
                    <Bot className="h-5 w-5 text-white" />
                  )}
                </div>

                {/* Message bubble */}
                <div className={`flex flex-col gap-1 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                      msg.role === 'user'
                        ? 'bg-primary-600 text-white rounded-tr-sm'
                        : 'bg-slate-100 text-slate-800 rounded-tl-sm dark:bg-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.content}</p>
                  </div>
                  <span className="px-2 text-xs text-slate-400">{formatTime(msg.timestamp)}</span>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {typing && (
              <div className="flex gap-3 animate-fade-in">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-md">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div className="flex items-center gap-1.5 rounded-2xl bg-slate-100 px-4 py-3 dark:bg-slate-700">
                  <span className="h-2 w-2 rounded-full bg-primary-400 animate-typing" />
                  <span className="h-2 w-2 rounded-full bg-primary-400 animate-typing" style={{ animationDelay: '0.2s' }} />
                  <span className="h-2 w-2 rounded-full bg-primary-400 animate-typing" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Suggested questions */}
        {messages.length <= 2 && (
          <div className="border-t border-slate-200 px-4 py-3 dark:border-slate-700 sm:px-6">
            <div className="mx-auto max-w-3xl">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Sparkles className="h-3.5 w-3.5" />
                Try asking
              </p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => handleSend(q)}
                    className="rounded-full bg-primary-50 px-3 py-1.5 text-xs font-medium text-primary-700 ring-1 ring-primary-200 transition-all hover:bg-primary-100 hover:ring-primary-300 dark:bg-primary-900/20 dark:text-primary-300 dark:ring-primary-800"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Input */}
        <div className="border-t border-slate-200 p-4 dark:border-slate-700 sm:p-6">
          <div className="mx-auto flex max-w-3xl items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Ask a question about your certificates..."
              className="input-field flex-1"
              disabled={typing}
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || typing}
              className="btn-primary h-[42px] w-[42px] p-0"
              aria-label="Send message"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
          <p className="mx-auto mt-3 max-w-3xl text-center text-xs text-slate-400">
            InfoVault AI only answers using information available in your stored documents.
          </p>
        </div>
      </div>

      <ConfirmModal
        isOpen={showClear}
        onClose={() => setShowClear(false)}
        onConfirm={handleClear}
        title="Clear Chat"
        message="Are you sure you want to clear the conversation?"
        confirmLabel="Clear"
        danger={false}
      />
    </div>
  );
}
