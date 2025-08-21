import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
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

const CreateBuddy = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [buddy, setBuddy] = useState({
    name: "",
    greeting: "",
    purpose: "",
    backstory: "",
    avatar: "cute-robot",
    traits: [] as string[],
  });

  const handleTraitToggle = (traitId: string) => {
    setBuddy(prev => ({
      ...prev,
      traits: prev.traits.includes(traitId)
        ? prev.traits.filter(t => t !== traitId)
        : [...prev.traits, traitId]
    }));
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Save buddy configuration and navigate to mood selection
      localStorage.setItem('botBuddy', JSON.stringify(buddy));
      navigate('/mood');
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return buddy.name.trim().length > 0;
      case 2:
        return buddy.greeting.trim().length > 0 && buddy.purpose.trim().length > 0;
      case 3:
        return buddy.traits.length > 0;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <Button
            variant="ghost"
            onClick={() => step > 1 ? setStep(step - 1) : navigate('/')}
            className="absolute left-4 top-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Create Your Bot Buddy
          </h1>
          <p className="text-muted-foreground">
            Step {step} of 3: Let's build your perfect AI companion
          </p>
          
          {/* Progress bar */}
          <div className="w-full bg-muted rounded-full h-2 mt-4">
            <div 
              className="bg-gradient-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        <Card className="p-8 shadow-card bg-gradient-card border-0">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <Sparkles className="w-12 h-12 mx-auto mb-4 text-primary" />
                <h2 className="text-2xl font-semibold mb-2">Basic Information</h2>
                <p className="text-muted-foreground">Give your buddy a name and personality</p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Buddy Name *</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Luna, Max, Zeno..."
                    value={buddy.name}
                    onChange={(e) => setBuddy(prev => ({ ...prev, name: e.target.value }))}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="avatar">Choose Avatar</Label>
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
                          className="w-20 h-20 mx-auto rounded-full object-cover mb-2"
                        />
                        <p className="text-sm font-medium">{avatar.name}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Purpose & Greeting */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-semibold mb-2">Purpose & Personality</h2>
                <p className="text-muted-foreground">Define how your buddy should behave</p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="greeting">Greeting Message *</Label>
                  <Input
                    id="greeting"
                    placeholder="e.g., Hey sunshine! How's it going today?"
                    value={buddy.greeting}
                    onChange={(e) => setBuddy(prev => ({ ...prev, greeting: e.target.value }))}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="purpose">Purpose *</Label>
                  <Textarea
                    id="purpose"
                    placeholder="e.g., To keep me motivated with my studies, To cheer me up when I'm down..."
                    value={buddy.purpose}
                    onChange={(e) => setBuddy(prev => ({ ...prev, purpose: e.target.value }))}
                    className="mt-2"
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="backstory">Backstory (Optional)</Label>
                  <Textarea
                    id="backstory"
                    placeholder="e.g., A retired space pilot now living in a library..."
                    value={buddy.backstory}
                    onChange={(e) => setBuddy(prev => ({ ...prev, backstory: e.target.value }))}
                    className="mt-2"
                    rows={3}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Personality Traits */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-semibold mb-2">Personality Traits</h2>
                <p className="text-muted-foreground">
                  Select traits that define your buddy's personality (choose at least one)
                </p>
              </div>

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

              {buddy.traits.length > 0 && (
                <div className="text-center text-sm text-muted-foreground">
                  Selected: {buddy.traits.join(', ')}
                </div>
              )}
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-border">
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              disabled={step === 1}
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </Button>
            
            <Button
              variant={step === 3 ? "hero" : "default"}
              onClick={handleNext}
              disabled={!canProceed()}
            >
              {step === 3 ? (
                <>
                  <Sparkles className="w-4 h-4" />
                  Create Buddy
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default CreateBuddy;