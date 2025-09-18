import { useState } from "react";
import ChatWindow from "./components/ChatWindow";
import "./App.scss"; // Import the new styles

function App() {
  // A unique session ID is still a great idea.
  const [sessionId] = useState(
    () => "sess_" + Math.random().toString(36).substring(2, 10)
  );

  return (
    // 'light-theme' can be toggled to 'dark-theme'
    <div className="app-container light-theme">
      <header className="app-header">
        <h1>RAG Chatbot ✨</h1>
        <p>A modern chat interface built with React.</p>
      </header>
      <ChatWindow sessionId={sessionId} />
    </div>
  );
}

export default App;
