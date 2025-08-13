import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sword, Shield, Zap, Trophy, Code, BookOpen, Target, Star, Crown, Sparkles } from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: "Epic Story Quests",
      description: "Journey through mystical lands while mastering Java fundamentals. Each lesson is an adventure!",
      color: "text-blue-500"
    },
    {
      icon: <Code className="h-8 w-8" />,
      title: "Interactive Coding",
      description: "Write real Java code in your browser with instant feedback and helpful hints from ancient mentors.",
      color: "text-green-500"
    },
    {
      icon: <Trophy className="h-8 w-8" />,
      title: "XP & Leaderboards",
      description: "Earn experience points, level up, and compete with fellow code warriors on the global leaderboard.",
      color: "text-yellow-500"
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Progressive Learning",
      description: "From greeting runes to complex algorithms, each quest builds upon the last in perfect harmony.",
      color: "text-purple-500"
    }
  ];

  const questTypes = [
    { icon: <Sword className="h-6 w-6" />, name: "Algorithm Battles", count: "6 Quests" },
    { icon: <Shield className="h-6 w-6" />, name: "Logic Challenges", count: "4 Quests" },
    { icon: <Zap className="h-6 w-6" />, name: "Code Mysteries", count: "8 Quests" },
    { icon: <Crown className="h-6 w-6" />, name: "Master Trials", count: "Coming Soon" }
  ];

  return (
    <main className="min-h-screen">
      <SEO title="Java Quest Saga – Master Java Through Epic Adventures" description="Embark on story-driven Java quests. Learn programming through mystical adventures, earn XP, and become a code warrior!" />
      
      {/* Hero Section */}
      <section className="gradient-hero">
        <div className="mx-auto max-w-6xl px-6 py-24 text-center">
          <div className="mb-6 flex justify-center">
            <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold px-4 py-2 text-sm">
              <Sparkles className="h-4 w-4 mr-2" />
              ⚔️ NEW: 6 Epic Java Quests Available!
            </Badge>
          </div>
          
          <h1 className="mb-6 text-6xl font-extrabold tracking-tight bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            ⚔️ Java Quest Saga
          </h1>
          <p className="mx-auto mb-4 max-w-3xl text-xl text-muted-foreground leading-relaxed">
            🏰 Step into a world where coding meets adventure! Master Java through epic story-driven quests, 
            from enchanted greeting runes to the mysterious Fibonacci Garden.
          </p>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground">
            Write real code, earn XP, climb leaderboards, and become the ultimate Java warrior! ⚡
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button asChild variant="hero" size="lg" className="text-lg px-8 py-6">
              <Link to="/lessons">🚀 Begin Your Quest</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6">
              <Link to="/quests">⚔️ Epic Quests</Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {questTypes.map((quest, index) => (
              <Card key={index} className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <div className="text-white mb-2 flex justify-center">{quest.icon}</div>
                  <div className="text-white font-medium text-sm">{quest.name}</div>
                  <div className="text-white/70 text-xs">{quest.count}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">🌟 Why Choose Java Quest Saga?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experience the most engaging way to learn Java programming through immersive storytelling and hands-on coding.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                <CardHeader>
                  <div className={`mx-auto mb-4 ${feature.color}`}>
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quest Preview Section */}
      <section className="py-20 bg-secondary/20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">🗺️ Your Adventure Awaits</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From ancient greeting runes to mystical algorithms, each quest tells a story while teaching essential Java concepts.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/20 dark:to-blue-900/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <div className="text-2xl">🏛️</div>
                  <CardTitle className="text-lg">Guild Initiation</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">Learn Java basics through enchanted greeting runes and mystical welcome spells.</p>
                <Badge variant="secondary">Beginner • 50 XP</Badge>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/20 dark:to-purple-900/20 border-purple-200 dark:border-purple-800">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <div className="text-2xl">⚡</div>
                  <CardTitle className="text-lg">Crystal Caverns</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">Master conditionals with the legendary Evenstone that reacts to numbers.</p>
                <Badge variant="secondary">Beginner • 50 XP</Badge>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/20 dark:to-green-900/20 border-green-200 dark:border-green-800">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <div className="text-2xl">🌻</div>
                  <CardTitle className="text-lg">Fibonacci Garden</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">Discover the mathematical beauty of recursive sequences in an enchanted garden.</p>
                <Badge variant="secondary">Advanced • 150 XP</Badge>
              </CardContent>
            </Card>
          </div>
          
          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6">
              <Link to="/lessons">🔍 Explore All Quests</Link>
            </Button>
            <Button asChild variant="subtle" size="lg" className="text-lg px-8 py-6 ml-4">
              <Link to="/quests">⚔️ Epic Challenges</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">🚀 Ready to Become a Java Master?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of adventurers who've already begun their coding journey. 
            Your epic Java quest starts with a single line of code!
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild variant="hero" size="lg" className="text-lg px-10 py-6">
              <Link to="/lessons">⚔️ Start Your Quest Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-10 py-6">
              <Link to="/quests">🏆 Epic Challenges</Link>
            </Button>
          </div>
          
          <div className="mt-8 flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-yellow-500" />
              <span>6 Epic Quests</span>
            </div>
            <div className="flex items-center gap-2">
              <Trophy className="h-4 w-4 text-yellow-500" />
              <span>XP & Leaderboards</span>
            </div>
            <div className="flex items-center gap-2">
              <Code className="h-4 w-4 text-green-500" />
              <span>Real Java Code</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;
