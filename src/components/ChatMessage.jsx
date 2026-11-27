export default function ChatMessage({ role, content }) {
  const messageRole = role === 'user' ? 'user' : 'assistant';

  return (
    <div className={`msg ${messageRole}`}>
      <div className="bubble">{content}</div>
    </div>
  );
}
