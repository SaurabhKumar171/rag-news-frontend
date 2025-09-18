import { useState, useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";
import TypingIndicator from "./TypingIndicator";
import axios from "axios";

// SVG Icons for buttons
const SendIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3.4 20.4L20.85 12.02L3.4 3.6V10.1L15.35 12.02L3.4 13.9V20.4Z"
      fill="currentColor"
    />
  </svg>
);

const ResetIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M17.65 6.35C16.2 4.9 14.21 4 12 4C7.58 4 4.01 7.58 4.01 12C4.01 16.42 7.58 20 12 20C15.73 20 18.84 17.45 19.73 14H17.65C16.83 16.33 14.61 18 12 18C8.69 18 6 15.31 6 12C6 8.69 8.69 6 12 6C13.66 6 15.14 6.69 16.22 7.78L13 11H20V4L17.65 6.35Z"
      fill="currentColor"
    />
  </svg>
);

export default function ChatWindow({ sessionId }) {
  const [messages, setMessages] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to the latest message
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  // Fetch initial session history
  useEffect(() => {
    setLoading(true);
    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/history/${sessionId}`)
      .then((res) => setMessages(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [sessionId]);

  const sendMessage = async () => {
    if (!query.trim()) return;

    // Add user's message to state immediately for a snappy UI
    const userMessage = { role: "user", content: query };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setQuery("");
    setLoading(true);

    try {
      const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/chat`, {
        sessionId,
        query,
      });
      // The backend now returns the full history, so we just replace our state
      setMessages(res.data.history);
    } catch (err) {
      console.error("Error sending message:", err);
      const errorMessage = {
        role: "assistant",
        content: "Sorry, something went wrong. Please try again.",
      };
      setMessages((prev) => [...prev.slice(0, -1), userMessage, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const resetSession = async () => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_BACKEND_URL}/history/${sessionId}`
      );
      setMessages([]);
    } catch (err) {
      console.error("Error resetting session:", err);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chat-window">
      <div className="chat-messages">
        {messages.map((msg, i) => (
          <ChatMessage key={i} role={msg.role} content={msg.content} />
        ))}
        {loading && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        <textarea
          className="chat-input"
          placeholder="Ask me anything..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1} // Auto-expands with CSS
        />
        <button
          className="chat-tool-button"
          onClick={sendMessage}
          disabled={loading || !query.trim()}
        >
          <SendIcon />
        </button>
        <button className="chat-tool-button reset-btn" onClick={resetSession}>
          <ResetIcon />
        </button>
      </div>
    </div>
  );
}
