import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save, Trash2, RotateCcw } from "lucide-react";
import botAvatar1 from "@/assets/bot-avatar-1.png";
import botAvatar2 from "@/assets/bot-avatar-2.png";

const PERSONALITY_TRAITS = [
  { id: "empathetic", label: "Empathetic", color: "bg-blue-500" },
  { id: "funny", label: "Funny", color: "bg-yellow-500" },
  { id: "supportive", label: "Supportive", color: "bg-green-500" },
  { id: "logical", label: "Logical", color: "bg-purple-500" },
  { id: "quirky", label: "Quirky", color: "bg-pink-500" },
  { id: "honest", label: "Honest", color: "bg-orange-500" },
  { id: "adventurous", label: "Adventurous", color: "bg-red-500" },
  { id: "calm", label: "Calm", color: "bg-indigo-500" },
];

const AVATARS = [
  { id: "cute-robot", src: botAvatar1, name: "Cute Robot" },
  { id: "abstract-ai", src: botAvatar2, name: "Abstract AI" },
];

interface BuddyConfig {
  name: string;
  greeting: string;
  purpose: string;
  backstory: string;
  avatar: string;
  traits: string[];
}

const Settings = () => {
  const navigate = useNavigate();
  const [buddy, setBuddy] = useState<BuddyConfig>({
    name: "",
    greeting: "",
    purpose: "",
    backstory: "",
    avatar: "cute-robot",
    traits: [],
  });

  useEffect(() => {
    const savedBuddy = localStorage.getItem('botBuddy');
    if (savedBuddy) {
      setBuddy(JSON.parse(savedBuddy));
    } else {
      navigate('/create');
    }
  }, [navigate]);

  const handleSave = () => {
    localStorage.setItem('botBuddy', JSON.stringify(buddy));
    navigate('/chat');
  };

  const handleTraitToggle = (traitId: string) => {
    setBuddy(prev => ({
      ...prev,
      traits: prev.traits.includes(traitId)
        ? prev.traits.filter(t => t !== traitId)
        : [...prev.traits, traitId]
    }));
  };

  const handleResetMood = () => {
    sessionStorage.removeItem('currentMood');
    navigate('/mood');
  };

  const handleDeleteBuddy = () => {
    if (confirm('Are you sure you want to delete your buddy? This cannot be undone.')) {
      localStorage.removeItem('botBuddy');
      sessionStorage.removeItem('currentMood');
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate('/chat')}
            className="absolute left-4 top-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Chat
          </Button>
          
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Settings
          </h1>
          <p className="text-muted-foreground">
            Customize your Bot Buddy
          </p>
        </div>

        <div className="space-y-6">
          {/* Basic Info */}
          <Card className="p-6 shadow-card bg-gradient-card border-0">
            <h2 className="text-xl font-semibold mb-4">Basic Information</h2>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Buddy Name</Label>
                <Input
                  id="name"
                  value={buddy.name}
                  onChange={(e) => setBuddy(prev => ({ ...prev, name: e.target.value }))}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="avatar">Avatar</Label>
                <div className="grid grid-cols-2 gap-4 mt-2">
                  {AVATARS.map(avatar => (
                    <button
                      key={avatar.id}
                      onClick={() => setBuddy(prev => ({ ...prev, avatar: avatar.id }))}
                      className={`p-4 border-2 rounded-lg transition-all ${
                        buddy.avatar === avatar.id 
                          ? 'border-primary shadow-soft' 
                          : 'border-muted hover:border-primary/50'
                      }`}
                    >
                      <img 
                        src={avatar.src} 
                        alt={avatar.name}
                        className="w-16 h-16 mx-auto rounded-full object-cover mb-2"
                      />
                      <p className="text-sm font-medium">{avatar.name}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Personality */}
          <Card className="p-6 shadow-card bg-gradient-card border-0">
            <h2 className="text-xl font-semibold mb-4">Personality</h2>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="greeting">Greeting Message</Label>
                <Input
                  id="greeting"
                  value={buddy.greeting}
                  onChange={(e) => setBuddy(prev => ({ ...prev, greeting: e.target.value }))}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="purpose">Purpose</Label>
                <Textarea
                  id="purpose"
                  value={buddy.purpose}
                  onChange={(e) => setBuddy(prev => ({ ...prev, purpose: e.target.value }))}
                  className="mt-2"
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="backstory">Backstory</Label>
                <Textarea
                  id="backstory"
                  value={buddy.backstory}
                  onChange={(e) => setBuddy(prev => ({ ...prev, backstory: e.target.value }))}
                  className="mt-2"
                  rows={3}
                />
              </div>
            </div>
          </Card>

          {/* Personality Traits */}
          <Card className="p-6 shadow-card bg-gradient-card border-0">
            <h2 className="text-xl font-semibold mb-4">Personality Traits</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {PERSONALITY_TRAITS.map(trait => (
                <Badge
                  key={trait.id}
                  variant={buddy.traits.includes(trait.id) ? "default" : "secondary"}
                  className={`cursor-pointer p-3 text-center justify-center transition-all ${
                    buddy.traits.includes(trait.id) 
                      ? 'bg-primary text-primary-foreground shadow-soft' 
                      : 'hover:shadow-soft'
                  }`}
                  onClick={() => handleTraitToggle(trait.id)}
                >
                  {trait.label}
                </Badge>
              ))}
            </div>
          </Card>

          {/* Actions */}
          <Card className="p-6 shadow-card bg-gradient-card border-0">
            <h2 className="text-xl font-semibold mb-4">Actions</h2>
            
            <div className="space-y-4">
              <Button
                onClick={handleResetMood}
                variant="outline"
                className="w-full justify-start"
              >
                <RotateCcw className="w-4 h-4" />
                Reset Mood Selection
              </Button>

              <Button
                onClick={handleDeleteBuddy}
                variant="destructive"
                className="w-full justify-start"
              >
                <Trash2 className="w-4 h-4" />
                Delete Buddy
              </Button>
            </div>
          </Card>

          {/* Save Button */}
          <Button
            onClick={handleSave}
            variant="hero"
            size="lg"
            className="w-full"
          >
            <Save className="w-5 h-5" />
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Settings;