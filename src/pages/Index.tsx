import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import heroBackground from "@/assets/hero-background.jpg";
import { Heart, MessageCircle, Sparkles, Brain } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${heroBackground})` }}
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-80" />
        
        <div className="relative container mx-auto px-4 py-20 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold text-foreground">
                Meet Your Perfect
                <span className="bg-gradient-primary bg-clip-text text-transparent"> Bot Buddy</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
                Create your personalized AI companion that understands your mood, 
                adapts to your needs, and grows with you every day.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                variant="hero" 
                size="lg"
                onClick={() => navigate("/create")}
                className="text-lg px-8 py-6 h-auto"
              >
                <Sparkles className="w-5 h-5" />
                Create Your Buddy
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => navigate("/demo")}
                className="text-lg px-8 py-6 h-auto"
              >
                <MessageCircle className="w-5 h-5" />
                Try Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Bot Buddy?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience AI companionship that's truly personal and emotionally intelligent
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="p-8 text-center space-y-4 shadow-card bg-gradient-card border-0 hover:shadow-soft transition-all duration-300">
            <div className="w-16 h-16 mx-auto bg-gradient-primary rounded-full flex items-center justify-center">
              <Heart className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-card-foreground">Mood Aware</h3>
            <p className="text-muted-foreground">
              Your buddy adapts to your emotions, providing the perfect response for how you're feeling
            </p>
          </Card>

          <Card className="p-8 text-center space-y-4 shadow-card bg-gradient-card border-0 hover:shadow-soft transition-all duration-300">
            <div className="w-16 h-16 mx-auto bg-gradient-primary rounded-full flex items-center justify-center">
              <Brain className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-card-foreground">Smart Memory</h3>
            <p className="text-muted-foreground">
              Remembers your conversations, goals, and preferences to build a lasting relationship
            </p>
          </Card>

          <Card className="p-8 text-center space-y-4 shadow-card bg-gradient-card border-0 hover:shadow-soft transition-all duration-300">
            <div className="w-16 h-16 mx-auto bg-gradient-primary rounded-full flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-card-foreground">Fully Customizable</h3>
            <p className="text-muted-foreground">
              Choose personality traits, appearance, and conversation style that matches you perfectly
            </p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted/50 py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Ready to Meet Your New Best Friend?
            </h2>
            <p className="text-lg text-muted-foreground">
              Join thousands who've already found their perfect AI companion. 
              Create your Bot Buddy in just a few minutes!
            </p>
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => navigate("/create")}
              className="text-lg px-8 py-6 h-auto"
            >
              <Heart className="w-5 h-5" />
              Start Creating Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;