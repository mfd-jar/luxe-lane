import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import chatbotData from "@/data/chatbot.json";

interface Message {
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { text: chatbotData.responses.greeting, sender: "bot", timestamp: new Date() }
  ]);
  const [input, setInput] = useState("");

  const handleQuickReply = (reply: string) => {
    handleSend(reply);
  };

  const handleSend = (text?: string) => {
    const message = text || input;
    if (!message.trim()) return;

    const userMessage: Message = { text: message, sender: "user", timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInput("");

    // Simple response logic
    setTimeout(() => {
      let response = chatbotData.responses.default;
      const lowerMessage = message.toLowerCase();

      if (lowerMessage.includes("track") || lowerMessage.includes("order")) {
        response = chatbotData.responses.track;
      } else if (lowerMessage.includes("return")) {
        response = chatbotData.responses.return;
      } else if (lowerMessage.includes("ship")) {
        response = chatbotData.responses.shipping;
      } else if (lowerMessage.includes("pay")) {
        response = chatbotData.responses.payment;
      } else if (lowerMessage.includes("contact") || lowerMessage.includes("support")) {
        response = chatbotData.responses.contact;
      }

      const botMessage: Message = { text: response, sender: "bot", timestamp: new Date() };
      setMessages(prev => [...prev, botMessage]);
    }, 500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <Button
          onClick={() => setIsOpen(true)}
          size="icon"
          className="h-14 w-14 rounded-full gold-gradient shadow-lg hover:scale-110 transition-transform"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      ) : (
        <div className="glass rounded-2xl w-96 h-[500px] flex flex-col shadow-2xl animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 gold-gradient rounded-full flex items-center justify-center">
                <MessageCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">LuxeStore Support</h3>
                <span className="text-xs text-muted-foreground">Online</span>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                  msg.sender === "user" 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-secondary"
                }`}>
                  <p className="text-sm">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Replies */}
          {messages.length <= 1 && (
            <div className="px-4 pb-2 flex flex-wrap gap-2">
              {chatbotData.quickReplies.map((reply, i) => (
                <Button
                  key={i}
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickReply(reply)}
                  className="text-xs"
                >
                  {reply}
                </Button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex space-x-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type a message..."
                className="flex-1"
              />
              <Button onClick={() => handleSend()} size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
