"use client";

import { MessageCircle, Send, X, Bot } from "lucide-react";
import { useState, useRef, useEffect } from "react";

type Message = {
  id: number;
  text: string;
  sender: "user" | "ai";
};

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! 👋 I'm your AI Travel Assistant. Where would you like to go?",
      sender: "ai",
    },
    {
      id: 2,
      text: "I can help you with destinations, budgets, itineraries, and travel tips!",
      sender: "ai",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIResponse = (userText: string) => {
    const lowerText = userText.toLowerCase();

    if (lowerText.includes("goa") || lowerText.includes("beach")) {
      return "Goa is a great choice! 🏖️ Would you prefer North Goa for parties or South Goa for a peaceful stay? Also, what's your budget?";
    }
    if (lowerText.includes("budget") || lowerText.includes("price") || lowerText.includes("cost")) {
      return "Got it! Please tell me your total budget and number of days. I'll suggest the best options for you.";
    }
    if (lowerText.includes("family") || lowerText.includes("kids")) {
      return "Family trip sounds wonderful! 👨‍👩‍👧‍👦 I recommend destinations that are safe and have good activities for kids. Any preferred location?";
    }
    if (lowerText.includes("manali") || lowerText.includes("hill") || lowerText.includes("mountain")) {
      return "Manali is perfect for a hill station getaway! ❄️ Do you prefer adventure activities or a relaxing stay?";
    }
    if (lowerText.includes("hello") || lowerText.includes("hi") || lowerText.includes("hey")) {
      return "Hi there! 😊 How can I help you plan your next trip today?";
    }

    return "Interesting! Could you tell me more about your preferred destination, budget, or travel dates so I can give better suggestions?";
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: input,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMessage]);
    const userText = input;
    setInput("");

    // AI reply after short delay
    setTimeout(() => {
      const aiMessage: Message = {
        id: Date.now() + 1,
        text: getAIResponse(userText),
        sender: "ai",
      };
      setMessages((prev) => [...prev, aiMessage]);
    }, 700);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(true)}
        className="
          fixed bottom-6 right-6
          bg-gradient-to-br from-indigo-600 to-violet-600
          hover:from-indigo-500 hover:to-violet-500
          text-white p-4 rounded-full
          shadow-lg shadow-indigo-500/30
          z-50 transition-all duration-300
          hover:scale-105 active:scale-95
        "
      >
        <MessageCircle size={26} />
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-24 right-6 w-[380px] max-w-[calc(100vw-3rem)] h-[520px] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col z-[999] overflow-hidden">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-full">
                <Bot size={20} className="text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm">TripGenie AI</h3>
                <p className="text-indigo-100 text-xs flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block"></span>
                  Online
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-white/80 hover:text-white transition p-1"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`
                    max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed
                    ${
                      msg.sender === "user"
                        ? "bg-indigo-600 text-white rounded-br-md"
                        : "bg-white text-gray-800 border border-gray-100 rounded-bl-md shadow-sm"
                    }
                  `}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} className="p-3 border-t border-gray-100 bg-white">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="
                  flex-1 px-4 py-2.5
                  bg-gray-50 border border-gray-200
                  rounded-full text-sm
                  focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                  transition
                "
              />
              <button
                type="submit"
                className="
                  bg-indigo-600 hover:bg-indigo-500
                  text-white p-2.5 rounded-full
                  transition-all active:scale-95
                "
              >
                <Send size={18} />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}