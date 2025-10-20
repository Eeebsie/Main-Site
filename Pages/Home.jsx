import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Swords, Shield, Sparkles, BookOpen, ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-[#0A0612] to-[#0A0612]" />
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(245, 158, 11, 0.1) 0%, transparent 50%)',
        }} />
        
        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-purple-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`,
                opacity: Math.random() * 0.5 + 0.2,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="float-animation">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-sm text-purple-300">A New Era Begins</span>
            </div>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
            <span className="block bg-gradient-to-r from-purple-400 via-purple-300 to-amber-400 bg-clip-text text-transparent glow-text">
              Welcome to
            </span>
            <span className="block mt-2 bg-gradient-to-r from-amber-400 to-purple-400 bg-clip-text text-transparent text-6xl sm:text-7xl lg:text-8xl">
              Ashyn Zadius
            </span>
          </h1>

          <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            A realm where ancient magic collides with legendary warriors. 
            Choose your path and forge your destiny in a world reborn from chaos.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to={createPageUrl("Classes")}>
              <Button className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-purple-500/30 transition-all transform hover:scale-105">
                <Swords className="w-5 h-5 mr-2" />
                Choose Your Class
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to={createPageUrl("Lore")}>
              <Button variant="outline" className="border-2 border-amber-500/50 text-amber-300 hover:bg-amber-500/10 px-8 py-6 text-lg rounded-xl transition-all transform hover:scale-105">
                <BookOpen className="w-5 h-5 mr-2" />
                Explore the Lore
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-purple-400 to-amber-400 bg-clip-text text-transparent mb-4">
              Forge Your Legend
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Master powerful abilities, explore vast realms, and become the hero Ashyn Zadius needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-gradient-to-br from-purple-900/20 to-[#1A1625] border-purple-500/30 p-8 hover:border-purple-400/50 transition-all transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-purple-500/30">
                <Swords className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-purple-300 mb-3">Epic Classes</h3>
              <p className="text-gray-400">
                Choose from diverse character classes, each with unique abilities and playstyles. Master the arts of war, magic, or stealth.
              </p>
            </Card>

            <Card className="bg-gradient-to-br from-amber-900/20 to-[#1A1625] border-amber-500/30 p-8 hover:border-amber-400/50 transition-all transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-amber-500/30">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-amber-300 mb-3">Dynamic Combat</h3>
              <p className="text-gray-400">
                Engage in fast-paced, strategic battles. Combine abilities, exploit weaknesses, and unleash devastating combos.
              </p>
            </Card>

            <Card className="bg-gradient-to-br from-blue-900/20 to-[#1A1625] border-blue-500/30 p-8 hover:border-blue-400/50 transition-all transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-300 mb-3">Rich Lore</h3>
              <p className="text-gray-400">
                Uncover the mysteries of Ashyn Zadius through deep lore, ancient legends, and epic storylines woven throughout the world.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-purple-900/40 to-amber-900/40 border-purple-500/50 p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-amber-500/10" />
            <div className="relative z-10">
              <Shield className="w-16 h-16 mx-auto mb-6 text-amber-400" />
              <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-300 to-amber-300 bg-clip-text text-transparent mb-4">
                Your Journey Awaits
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                The fate of Ashyn Zadius rests in your hands. Will you answer the call?
              </p>
              <Link to={createPageUrl("Classes")}>
                <Button className="bg-gradient-to-r from-purple-600 to-amber-600 hover:from-purple-500 hover:to-amber-500 text-white px-10 py-6 text-lg rounded-xl shadow-lg shadow-purple-500/30 transition-all transform hover:scale-105">
                  Begin Your Adventure
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}