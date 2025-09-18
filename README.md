# Modern RAG Chatbot UI

A clean, modern, and responsive front-end interface for a Retrieval-Augmented Generation (RAG) chatbot. Built with React, this project provides a polished user experience with smooth animations, session handling, and a themable UI, ready to connect to any conversational AI backend.

![Screenshot](screenshot.png)

## ✨ Features

- **Modern & Clean UI**: Aesthetically pleasing design focused on readability and user experience.  
- **Session Management**: Automatically generates a session ID to maintain conversation history.  
- **Real-time Feel**: Optimistic UI updates and a typing indicator provide instant feedback to the user.  
- **Smooth Animations**: Messages and UI elements feature subtle animations for a polished feel.  
- **Themable**: Uses CSS variables for easy customization of colors and themes (e.g., light/dark mode).  
- **Easy Backend Integration**: Designed to connect seamlessly with a backend API (e.g., Flask/FastAPI) that handles the RAG logic.  
- **Responsive Design**: Looks great on both desktop and mobile devices.  

## 🛠️ Tech Stack

- **Framework**: React  
- **HTTP Client**: Axios for making API requests.  
- **Styling**: SCSS  
- **Build Tool**: Vite (or Create React App).  

This project assumes you have a running backend server that exposes the following endpoints:

- **POST /chat**: Receives `{ sessionId, query }` and returns the updated conversation history.  
- **GET /history/:sessionId**: Returns the history for a given session.  
- **DELETE /history/:sessionId**: Clears the history for a given session.  

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

- Node.js (v16 or later recommended)  
- npm or yarn  
- A running instance of the backend chatbot server.  

### Installation & Setup

Clone the repository:

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

Install dependencies:

```bash
npm install
# or
yarn install
```

Configure Environment Variables:  
Create a `.env` file in the project root:

```bash
# .env
VITE_API_BASE_URL=http://localhost:5000
```

Update axios calls in `ChatWindow.jsx` to use this variable:

```javascript
const API_URL = import.meta.env.VITE_API_BASE_URL;
axios.get(`${API_URL}/history/${sessionId}`);
```

Run the development server:

```bash
npm run dev
# or
yarn dev
```

The application should now be running on **http://localhost:5173** (or another port as indicated in your terminal).

## 📁 Project Structure

```
/
├── public/
└── src/
    ├── components/
    │   ├── ChatMessage.jsx       # Renders a single chat bubble
    │   ├── ChatWindow.jsx        # Main component for the chat interface
    │   └── TypingIndicator.jsx   # Animation for when the bot is responding
    ├── App.css                   # All styles for the application
    ├── App.jsx                   # Main application component
    └── main.jsx                  # Entry point of the React app
├── .env                          # Environment variables (optional, recommended)
├── package.json
└── README.md
```

---
