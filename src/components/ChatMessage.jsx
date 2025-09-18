export default function ChatMessage({ role, content }) {
  return (
    <div className={`chat-message-wrapper ${role}`}>
      <div className="chat-message">{content}</div>
    </div>
  );
}
