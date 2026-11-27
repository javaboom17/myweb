import { useEffect, useRef, useState } from 'react';
import ChatMessage from './ChatMessage.jsx';
import useSpeechRecognition from '../hooks/useSpeechRecognition.js';
import './ChatWindow.css';

const CHAT_API_URL = 'http://localhost:3001/api/chat';

const GREETING =
  "Hi! I'm Javohir's AI assistant. Ask me about his skills, projects, or anything IT-related.";

export default function ChatWindow({ onClose }) {
  const [messages, setMessages] = useState([{ role: 'assistant', content: GREETING }]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const listRef = useRef(null);

  // Auto-scroll to the newest message / typing indicator.
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  const { supported, listening, start, stop } = useSpeechRecognition({
    onResult: (transcript) =>
      setInput((prev) => (prev ? `${prev} ${transcript}` : transcript)),
  });

  const send = async () => {
    const text = input.trim();
    if (!text || typing) return;

    const history = [...messages, { role: 'user', content: text }];
    setMessages(history);
    setInput('');
    setTyping(true);

    try {
      const res = await fetch(CHAT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(-12) }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.error || `Backend responded with HTTP ${res.status}.`);
      }
      if (typeof data?.reply !== 'string' || !data.reply.trim()) {
        throw new Error('The backend response did not contain a reply.');
      }
      setMessages([...history, { role: 'assistant', content: data.reply }]);
    } catch (error) {
      const reason = error instanceof Error ? error.message : 'Unknown request error.';
      setMessages([
        ...history,
        {
          role: 'assistant',
          content: `Sorry, I couldn't get a reply from the chat service. ${reason} Check that the backend is running on port 3001 and that GEMINI_API_KEY is configured in backend/.env.`,
        },
      ]);
    } finally {
      setTyping(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const toggleMic = () => (listening ? stop() : start());

  return (
    <section className="chat-window" aria-label="Chat with Javohir's AI assistant">
      <div className="chat-header">
        <span className="dot" aria-hidden="true" />
        <div>
          <h3>Javohir's AI Assistant</h3>
          <p>Powered by Gemini · answers about Javohir & IT</p>
        </div>
        <button
          className="chat-close"
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          title="Close chat"
        >
          ×
        </button>
      </div>

      <div className="chat-body" ref={listRef}>
        {messages.map((m, i) => (
          <ChatMessage key={i} role={m.role} content={m.content} />
        ))}
        {typing && (
          <div className="msg assistant typing" aria-label="Assistant is typing">
            <div className="bubble">
              <span />
              <span />
              <span />
            </div>
          </div>
        )}
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder={listening ? 'Listening…' : 'Ask me anything…'}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={typing}
        />
        {supported && (
          <button
            className={`icon-btn mic ${listening ? 'listening' : ''}`}
            onClick={toggleMic}
            aria-label={listening ? 'Stop voice input' : 'Start voice input'}
            title={listening ? 'Stop listening' : 'Speak'}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="9" y="2" width="6" height="12" rx="3" />
              <path d="M5 10a7 7 0 0 0 14 0M12 19v3" />
            </svg>
          </button>
        )}
        <button
          className="icon-btn send"
          onClick={send}
          disabled={typing || !input.trim()}
          aria-label="Send message"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m22 2-7 20-4-9-9-4z" />
            <path d="M22 2 11 13" />
          </svg>
        </button>
      </div>
    </section>
  );
}