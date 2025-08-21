import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, MessageCircle } from "lucide-react";

const MOODS = [
  {
    id: "happy",
    emoji: "😃",
    label: "Happy",
    description: "Feeling great and energetic!",
    color: "mood-happy"
  },
  {
    id: "neutral",
    emoji: "😐",
    label: "Neutral",
    description: "Just a regular day",
    color: "mood-neutral"
  },
  {
    id: "sad",
    emoji: "😟",
    label: "Sad",
    description: "Feeling down or upset",
    color: "mood-sad"
  },
  {
    id: "angry",
    emoji: "😡",
    label: "Angry",
    description: "Frustrated or irritated",
    color: "mood-angry"
  },
  {
    id: "stressed",
    emoji: "😩",
    label: "Stressed",
    description: "Overwhelmed or anxious",
    color: "mood-stressed"
  }
];

const MoodSelection = () => {
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState<string>("");

  const handleMoodSelect = (moodId: string) => {
    setSelectedMood(moodId);
    // Save mood to session storage
    sessionStorage.setItem('currentMood', moodId);
  };

  const handleContinue = () => {
    if (selectedMood) {
      navigate('/chat');
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate('/create')}
            className="absolute left-4 top-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          
          <h1 className="text-3xl font-bold text-foreground mb-2">
            How Are You Feeling?
          </h1>
          <p className="text-muted-foreground">
            Your buddy will adapt their responses based on your current mood
          </p>
        </div>

        <Card className="p-8 shadow-card bg-gradient-card border-0">
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-xl font-semibold mb-2">Select Your Current Mood</h2>
              <p className="text-sm text-muted-foreground">
                This helps your buddy understand how to best support you right now
              </p>
            </div>

            <div className="grid gap-4">
              {MOODS.map(mood => (
                <Button
                  key={mood.id}
                  variant="mood"
                  onClick={() => handleMoodSelect(mood.id)}
                  className={`p-6 h-auto text-left justify-start transition-all ${
                    selectedMood === mood.id 
                      ? 'border-primary shadow-soft bg-primary/5' 
                      : ''
                  }`}
                >
                  <div className="flex items-center space-x-4 w-full">
                    <div className="text-3xl">{mood.emoji}</div>
                    <div className="flex-1">
                      <div className="font-semibold text-lg">{mood.label}</div>
                      <div className="text-sm text-muted-foreground">{mood.description}</div>
                    </div>
                    {selectedMood === mood.id && (
                      <div className="w-4 h-4 bg-primary rounded-full flex-shrink-0" />
                    )}
                  </div>
                </Button>
              ))}
            </div>

            {selectedMood && (
              <div className="text-center space-y-4 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  Great choice! Your buddy will adjust their tone and responses accordingly.
                </p>
                <Button
                  variant="hero"
                  onClick={handleContinue}
                  size="lg"
                  className="px-8"
                >
                  <MessageCircle className="w-5 h-5" />
                  Start Chatting
                </Button>
              </div>
            )}
          </div>
        </Card>

        {/* Mood Explanations */}
        {selectedMood && (
          <Card className="mt-6 p-6 shadow-card bg-gradient-card border-0">
            <h3 className="font-semibold mb-2">What This Means:</h3>
            <div className="text-sm text-muted-foreground">
              {selectedMood === 'happy' && "Your buddy will match your positive energy and share in your enthusiasm!"}
              {selectedMood === 'neutral' && "Your buddy will provide balanced, calm conversation suited for everyday chat."}
              {selectedMood === 'sad' && "Your buddy will be extra gentle and supportive, offering comfort and understanding."}
              {selectedMood === 'angry' && "Your buddy will help you process your feelings and provide a calming presence."}
              {selectedMood === 'stressed' && "Your buddy will focus on being soothing and may suggest relaxation techniques."}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default MoodSelection;