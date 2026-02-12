import { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const ChatWithGemini = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const sendMessage = async () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { role: "user", text: input }]);
    setInput("");

    try {
      const result = await model.generateContent(input);
      const response = result.response.text();
      setMessages((prev) => [...prev, { role: "assistant", text: response }]);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      style={{
        width: "600px",
        margin: "40px auto",
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        height: "80vh",
        overflow: "hidden",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          backgroundColor: "#007bff",
          color: "white",
          textAlign: "center",
          padding: "16px",
          fontSize: "22px",
          fontWeight: "bold",
        }}
      >
        💬 Chat avec Gemini
      </div>

      {/* MESSAGES */}
      <div
        style={{
          flex: 1,
          padding: "20px",
          overflowY: "auto",
          backgroundColor: "#f8f9fa",
        }}
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
              backgroundColor: msg.role === "user" ? "#007bff" : "#e9ecef",
              color: msg.role === "user" ? "white" : "black",
              padding: "12px 16px",
              borderRadius: "10px",
              marginBottom: "10px",
              maxWidth: "75%",
            }}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* INPUT */}
      <div
        style={{
          display: "flex",
          padding: "12px",
          borderTop: "1px solid #ddd",
          backgroundColor: "white",
        }}
      >
        <input
          value={input}
          placeholder="Tapez votre message..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) =>
            e.key === "Enter" && !e.shiftKey && (e.preventDefault(), sendMessage())
          }
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            outline: "none",
          }}
        />
        <button
          onClick={sendMessage}
          style={{
            marginLeft: "10px",
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#007bff",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Envoyer
        </button>
      </div>
    </div>
  );
};

export default ChatWithGemini;
