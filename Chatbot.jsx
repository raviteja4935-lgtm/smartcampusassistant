import { useState } from "react";

function Chatbot() {
  const [messages, setMessages] = useState([{ sender: "bot", text: "Hi! Ask me about schedules, dining, library, or admin." }]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { sender: "user", text: input };
    setMessages([...messages, userMsg]);

    const res = await fetch(`http://127.0.0.1:8000/ask?query=${input}`);
    const data = await res.json();

    const botMsg = { sender: "bot", text: data.answer };
    setMessages(prev => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="w-96 bg-white shadow-lg rounded-2xl p-4">
      <h1 className="text-xl font-bold mb-3">🎓 Smart Campus Assistant</h1>
      <div className="h-80 overflow-y-auto border p-2 rounded mb-2">
        {messages.map((msg, i) => (
          <div key={i} className={msg.sender === "bot" ? "text-blue-600 mb-2" : "text-gray-800 text-right mb-2"}>
            <b>{msg.sender === "bot" ? "Bot: " : "You: "}</b>{msg.text}
          </div>
        ))}
      </div>
      <div className="flex">
        <input
          className="flex-1 border p-2 rounded-l"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something..."
        />
        <button onClick={sendMessage} className="bg-blue-500 text-white px-4 rounded-r">Send</button>
      </div>
    </div>
  );
}

export default Chatbot;
