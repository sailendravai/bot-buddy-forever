import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  Send, 
  Settings, 
  MessageCircle, 
  CheckSquare, 
  Gamepad2, 
  Theater,
  User,
  Bot
} from "lucide-react";
import botAvatar1 from "@/assets/bot-avatar-1.png";
import botAvatar2 from "@/assets/bot-avatar-2.png";

interface Message {
  id: string;
  content: string;
  isBot: boolean;
  timestamp: Date;
}

interface BuddyConfig {
  name: string;
  greeting: string;
  purpose: string;
  backstory: string;
  avatar: string;
  traits: string[];
}

const CONVERSATION_MODULES = [
  {
    id: "life-chat",
    icon: MessageCircle,
    label: "Life Chat",
    description: "General conversation and support"
  },
  {
    id: "productivity",
    icon: CheckSquare,
    label: "Productivity",
    description: "Goals and motivation"
  },
  {
    id: "entertainment",
    icon: Gamepad2,
    label: "Entertainment",
    description: "Fun and games"
  },
  {
    id: "roleplay",
    icon: Theater,
    label: "Roleplay",
    description: "Creative scenarios"
  }
];

const Chat = () => {
  const navigate = useNavigate();
  const [buddy, setBuddy] = useState<BuddyConfig | null>(null);
  const [currentMood, setCurrentMood] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [selectedModule, setSelectedModule] = useState<string>("life-chat");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const avatarMap = {
    "cute-robot": botAvatar1,
    "abstract-ai": botAvatar2
  };

  useEffect(() => {
    // Load buddy configuration
    const savedBuddy = localStorage.getItem('botBuddy');
    const savedMood = sessionStorage.getItem('currentMood');
    
    if (!savedBuddy || !savedMood) {
      navigate('/create');
      return;
    }

    const buddyConfig = JSON.parse(savedBuddy);
    setBuddy(buddyConfig);
    setCurrentMood(savedMood);

    // Add initial greeting message
    const greetingMessage: Message = {
      id: '1',
      content: buddyConfig.greeting || `Hi there! I'm ${buddyConfig.name}, your AI buddy!`,
      isBot: true,
      timestamp: new Date()
    };
    setMessages([greetingMessage]);
  }, [navigate]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const generateBotResponse = (userMessage: string): string => {
    if (!buddy) return "I'm here to help!";
    
    // Simple mock responses based on mood and module
    const responses = {
      happy: [
        "That's awesome! I love your positive energy! 🌟",
        "Your enthusiasm is contagious! Tell me more!",
        "I'm so glad you're feeling great today!"
      ],
      sad: [
        "I'm here for you. It's okay to feel this way sometimes. 💙",
        "Thank you for sharing that with me. You're not alone.",
        "I hear you, and your feelings are completely valid."
      ],
      stressed: [
        "Take a deep breath with me. Everything will be okay. 🌸",
        "Let's break this down together. You've got this!",
        "I'm here to help you through this. One step at a time."
      ],
      angry: [
        "I can sense your frustration. Let's work through this together.",
        "It's okay to feel angry. Want to tell me what's bothering you?",
        "Take your time. I'm here to listen without judgment."
      ],
      neutral: [
        "I'm here and ready to chat about whatever's on your mind!",
        "How can I help you today?",
        "What would you like to talk about?"
      ]
    };

    const moodResponses = responses[currentMood as keyof typeof responses] || responses.neutral;
    return moodResponses[Math.floor(Math.random() * moodResponses.length)];
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim() || !buddy) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      isBot: false,
      timestamp: new Date()
    };

    const botResponse: Message = {
      id: (Date.now() + 1).toString(),
      content: generateBotResponse(inputMessage),
      isBot: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage, botResponse]);
    setInputMessage("");
  };

  const getMoodEmoji = (mood: string) => {
    const emojiMap = {
      happy: "😃",
      neutral: "😐",
      sad: "😟",
      angry: "😡",
      stressed: "😩"
    };
    return emojiMap[mood as keyof typeof emojiMap] || "😐";
  };

  if (!buddy) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card p-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={() => navigate('/mood')}
              size="sm"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            
            <div className="flex items-center space-x-3">
              <img 
                src={avatarMap[buddy.avatar as keyof typeof avatarMap]} 
                alt={buddy.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h2 className="font-semibold text-card-foreground">{buddy.name}</h2>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <span>Your mood: {getMoodEmoji(currentMood)}</span>
                  <Badge variant="secondary" className="text-xs">
                    {selectedModule.replace('-', ' ')}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          <Button
            variant="ghost"
            onClick={() => navigate('/settings')}
            size="sm"
          >
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* Module Selection */}
      <div className="border-b border-border bg-muted/30 p-4">
        <div className="container mx-auto">
          <div className="flex space-x-2 overflow-x-auto">
            {CONVERSATION_MODULES.map(module => {
              const IconComponent = module.icon;
              return (
                <Button
                  key={module.id}
                  variant={selectedModule === module.id ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setSelectedModule(module.id)}
                  className="flex-shrink-0"
                >
                  <IconComponent className="w-4 h-4" />
                  {module.label}
                </Button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="container mx-auto max-w-4xl space-y-4">
          {messages.map(message => (
            <div
              key={message.id}
              className={`flex ${message.isBot ? 'justify-start' : 'justify-end'} space-x-2`}
            >
              {message.isBot && (
                <img 
                  src={avatarMap[buddy.avatar as keyof typeof avatarMap]} 
                  alt={buddy.name}
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                />
              )}
              
              <Card className={`max-w-[80%] p-4 shadow-soft ${
                message.isBot 
                  ? 'bg-gradient-card border-0' 
                  : 'bg-primary text-primary-foreground'
              }`}>
                <div className="flex items-start justify-between">
                  <p className="text-sm">{message.content}</p>
                  {!message.isBot && (
                    <User className="w-4 h-4 ml-2 flex-shrink-0 opacity-70" />
                  )}
                </div>
                <div className="text-xs opacity-70 mt-2">
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </Card>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-border bg-card p-4">
        <div className="container mx-auto max-w-4xl">
          <div className="flex space-x-2">
            <Input
              placeholder={`Message ${buddy.name}...`}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim()}
              variant="hero"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;