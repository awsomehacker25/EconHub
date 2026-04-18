import React, { useEffect, useRef, useState } from 'react';
import { JSX } from 'react';
import { askQuestion } from '../../../lib/chatbotService';

type Message = { role: 'user' | 'assistant' | 'error'; text: string; ts: number };

const STORAGE_KEY = 'econ-chatbot-messages';

export default function Chatbot(): JSX.Element {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesRef = useRef<HTMLDivElement | null>(null);

  // load from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setMessages(JSON.parse(raw));
    } catch (e) {
      // ignore
    }
  }, []);

  // persist
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch (e) {}
  }, [messages]);

  // scroll to bottom when messages change or panel opens
  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages, open]);

  async function handleSend() {
    const q = input.trim();
    if (!q || loading) return;
    const userMsg: Message = { role: 'user', text: q, ts: Date.now() };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setLoading(true);
    try {
      const answer = await askQuestion(q);
      const assistantMsg: Message = { role: 'assistant', text: answer, ts: Date.now() };
      setMessages((m) => [...m, assistantMsg]);
    } catch (err) {
      const errMsg: Message = { role: 'error', text: 'Error: ' + String(err), ts: Date.now() };
      setMessages((m) => [...m, errMsg]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void handleSend();
    }
  }

  function clearChat() {
    localStorage.removeItem(STORAGE_KEY);
    setMessages([]);
  }

  function formatTs(ts: number) {
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  return (
    <div>
      {/* Floating button */}
      <button
        aria-label={open ? 'Close chat' : 'Open chat'}
        onClick={() => setOpen((s) => !s)}
        className={
          'fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-colors ' +
          'bg-primary text-primary-foreground hover:bg-primary/90 dark:bg-primary/90 dark:text-primary-foreground'
        }
      >
        {open ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8-1.42 0-2.768-.245-3.996-.686L3 21l1.686-4.004C4.245 15.768 4 14.42 4 13c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
      </button>

      {/* Minimized feature removed */}

      {/* Modal panel */}
      {open && (
        <div className="fixed bottom-22 right-6 z-50 w-[95vw] max-w-md transform rounded-lg border border-border bg-card p-2 shadow-lg transition-all duration-200">
          <div className="flex items-center justify-between gap-3 px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 flex items-center justify-center rounded-md bg-primary text-primary-foreground font-semibold">E</div>
              <div>
                <div className="text-sm font-medium text-foreground">Econ Chatbot</div>
                <div className="text-xs text-muted-foreground">Ask economics questions — concise, practical answers</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {messages.length > 0 && (
                <button onClick={clearChat} className="p-2 rounded-md hover:bg-muted" title="Clear chat">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-destructive" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22" />
                  </svg>
                </button>
              )}
              <button onClick={() => setOpen(false)} className="p-2 rounded-md hover:bg-muted" title="Close">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
          <div ref={messagesRef} className="max-h-80 space-y-4 overflow-y-auto px-6 py-4">
            {messages.length === 0 && (
              <div className="text-sm text-muted-foreground">
                <div className="mb-2">Ask me anything about economics.</div>
                <div className="text-xs text-muted-foreground">Try: "What is opportunity cost?"</div>
              </div>
            )}
            {messages.map((m, idx) => (
              <div key={idx} className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                <div
                  className={
                    (m.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : m.role === 'assistant'
                      ? 'bg-input-background text-foreground dark:bg-input/30 dark:text-foreground'
                      : 'bg-destructive/10 text-destructive dark:bg-destructive/20') +
                    ' max-w-[85%] rounded-lg px-4 py-3 text-sm leading-6'
                  }
                >
                  <div className="whitespace-pre-wrap">{m.text}</div>
                  <div className={
                    (m.role === 'user' 
                      ? 'text-primary-foreground/70' 
                      : m.role === 'assistant'
                      ? 'text-muted-foreground'
                      : 'text-destructive/70') + ' text-[11px] mt-2 text-right'
                  }>{formatTs(m.ts)}</div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="text-sm text-muted-foreground">Thinking...</div>
            )}
          </div>

          <div className="mt-2 flex items-center gap-3 border-t border-border px-6 py-4">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your question and press Enter"
              className="h-12 w-full resize-none rounded-md border border-border bg-input-background dark:bg-input/30 px-4 py-3 text-sm focus:outline-none text-foreground"
            />
            <button
              onClick={() => void handleSend()}
              disabled={loading || !input.trim()}
              className="rounded-md bg-primary text-primary-foreground px-4 py-2 text-sm font-medium disabled:opacity-50 hover:bg-primary/90"
            >
              {loading ? '...' : 'Send'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
