import { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";

function Chatbot() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMsg = { sender: "You", text: message };
    setChat((prev) => [...prev, userMsg]);

    try {
      const res = await axios.post("http://localhost:4001/api/chat", {
        message,
      });

      const botMsg = { sender: "Bot", text: res.data.reply };
      setChat((prev) => [...prev, botMsg]);
    } catch {
      setChat((prev) => [
        ...prev,
        { sender: "Bot", text: "Error getting response" },
      ]);
    }

    setMessage("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Doubt Solver</h2>

      {/* Chat box (UNCHANGED) */}
      <div
        style={{
          height: "350px",
          border: "1px solid #ccc",
          borderRadius: "10px",
          padding: "10px",
          overflowY: "auto",
          marginBottom: "10px",
          background: "#0f172a",
        }}
      >
        {chat.map((msg, i) => (
          <div
            key={i}
            style={{
              textAlign: msg.sender === "You" ? "right" : "left",
              marginBottom: "10px",
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "8px 12px",
                borderRadius: "10px",
                background:
                  msg.sender === "You" ? "#3b82f6" : "#1e293b",
                color: "white",
                maxWidth: "70%",
                wordWrap: "break-word",
              }}
            >
              {msg.sender === "Bot" ? (
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              ) : (
                msg.text
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Input + Fixed Button */}
      <div
        style={{
          position: "relative",
          marginTop: "15px",      // ✅ pushes it away from chatbox
        }}
      >
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask your doubt..."
          style={{
            width: "100%",
            height: "42px",
            padding: "0 75px 0 12px",
            borderRadius: "20px",
            border: "1px solid #ccc",
            fontSize: "14px",
            boxSizing: "border-box",
            outline: "none",
            display: "block",     // ✅ prevents inline weirdness
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            position: "absolute",
            top: "125%", 
            height: "26px",
            size: "small",
            padding: "0 10px",
            borderRadius: "13px",
            background: "#3b82f6",
            color: "white",
            border: "none",
            cursor: "pointer",
            fontSize: "11px",
            lineHeight: "26px",
            zIndex: 1,           // ✅ ensures proper layering
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default Chatbot;