// App.jsx
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { FiTrash2 } from "react-icons/fi";

function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([{ role: "assistant", content: getGreeting() }]);
  const [chats, setChats] = useState([{ id: Date.now(), name: "New Chat", history: [{ role: "assistant", content: getGreeting() }] }]);
  const [activeChatId, setActiveChatId] = useState(chats[0].id);
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Function to get time-based greeting
  function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning ☀️";
    if (hour < 18) return "Good afternoon 🌤️";
    return "Good evening 🌙";
  }

  // Handle sending message
  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessage = { role: "user", content: input };
    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);

    setChats((prevChats) =>
      prevChats.map((chat) =>
        chat.id === activeChatId
          ? {
             ...chat,
            history: updatedMessages,
            // Only set name if it's still "New Chat"
            name: chat.name === "New Chat" ? input.slice(0, 20) : chat.name,
          }
        : chat
      )
    );
    
    setInput("");
    setLoading(true);   // before API call
    try {
      const res = await axios.post("https://rag-chatbot-api-98ds.onrender.com/chat", { question: input });
      const botMessage = { role: "assistant", content: res.data.answer };

      setMessages((prev) => [...prev, botMessage]);

      setChats((prevChats) =>
        prevChats.map((chat) =>
          chat.id === activeChatId ? { ...chat, history: [...chat.history, botMessage] } : chat
        )
      );
    } catch (error) {
      console.error(error);
    }finally {
      setLoading(false);  // after response/error
    }
  };

  // Handle Enter key
  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  // Create new chat
  const createNewChat = () => {
    const newChat = {
      id: Date.now(),
      name: "New Chat",
      history: [{ role: "assistant", content: getGreeting() }],
    };
    setChats([...chats, newChat]);
    setActiveChatId(newChat.id);
    setMessages(newChat.history);
  };

  // Delete chat
  const deleteChat = (id) => {
    setChats(chats.filter((chat) => chat.id !== id));
    if (id === activeChatId && chats.length > 1) {
      setActiveChatId(chats[0].id);
      setMessages(chats[0].history);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white border-r flex flex-col">
        <div className="p-4 font-bold text-xl border-b border-gray-700">👽 HankSaw</div>
      {/* <div className="w-64 bg-white border-r flex flex-col">
        <div className="p-4 font-bold text-xl border-b">Personal RAG Bot</div> */}
        <button
          className="m-2 p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          onClick={createNewChat}
        >
          + New Chat
        </button>
        <div className="flex-1 overflow-y-auto">
          {chats.map((chat) => (
            <div
              key={chat.id}
              className={`flex justify-between items-center p-2 cursor-pointer hover:bg-gray-700 ${
                chat.id === activeChatId ? "bg-gray-800" : ""
              }`}
              onClick={() => {
                setActiveChatId(chat.id);
                setMessages(chat.history);
              }}
            >
              <span className="truncate">{chat.name}</span>
              <FiTrash2
                className="text-red-500 ml-2 cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteChat(chat.id);
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`p-3 rounded-lg max-w-xs ${
                  msg.role === "user"
                    ? "bg-blue-500 text-white self-end"
                    : "bg-gray-300 text-black self-start"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {loading && <p className="text-gray-500">🤔 Bot is thinking...</p>}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 flex border-t bg-white">
          <input
            className="flex-1 p-2 border rounded-lg"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
          />
          <button
            className={`ml-2 p-2 rounded text-white ${
              loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600"
            }`}
            onClick={sendMessage}
            disabled={loading}
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
