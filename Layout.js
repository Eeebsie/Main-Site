
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Swords, BookOpen, Users, Scroll, Menu, X, User, Skull } from "lucide-react";
import { Button } from "@/components/ui/button";

const navigationItems = [
  { name: "Home", path: "Home", icon: Swords },
  { name: "Classes", path: "Classes", icon: Users },
  { name: "Characters", path: "Characters", icon: User },
  { name: "Creatures", path: "Creatures", icon: Skull },
  { name: "Lore", path: "Lore", icon: BookOpen },
  { name: "Builds", path: "Builds", icon: Scroll },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0612]">
      <style>{`
        :root {
          --primary-purple: #8B5CF6;
          --primary-gold: #F59E0B;
          --dark-bg: #0A0612;
          --dark-card: #1A1625;
        }
        
        body {
          background: var(--dark-bg);
          color: #E5E7EB;
        }

        .glow-text {
          text-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
        }

        .nav-link {
          position: relative;
          transition: all 0.3s ease;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, var(--primary-purple), var(--primary-gold));
          transition: width 0.3s ease;
        }

        .nav-link:hover::after,
        .nav-link.active::after {
          width: 100%;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        .float-animation {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0A0612]/95 backdrop-blur-lg border-b border-purple-500/20' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to={createPageUrl("Home")} className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-amber-500 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform">
                <Swords className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-amber-400 bg-clip-text text-transparent">
                  Ashyn Zadius
                </h1>
                <p className="text-xs text-gray-400">A World Reborn</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === createPageUrl(item.path);
                return (
                  <Link
                    key={item.name}
                    to={createPageUrl(item.path)}
                    className={`nav-link flex items-center gap-2 text-sm font-medium transition-colors ${
                      isActive ? 'text-purple-400 active' : 'text-gray-300 hover:text-purple-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.name}
                  </Link>
                );
              })}
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-gray-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#1A1625] border-t border-purple-500/20">
            <div className="px-4 py-4 space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === createPageUrl(item.path);
                return (
                  <Link
                    key={item.name}
                    to={createPageUrl(item.path)}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive ? 'bg-purple-500/20 text-purple-400' : 'text-gray-300 hover:bg-purple-500/10'
                    }`}
                  >
                                        <Icon className="w-5 h-5" />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="relative border-t border-purple-500/20 bg-[#0A0612] mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-bold bg-gradient-to-r from-purple-400 to-amber-400 bg-clip-text text-transparent mb-3">
                Ashyn Zadius
              </h3>
              <p className="text-gray-400 text-sm">
                Embark on an epic journey through a world of magic, mystery, and adventure.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-300 mb-3">Quick Links</h4>
              <div className="space-y-2">
                {navigationItems.map((item) => (
                  <Link
                    key={item.name}
                    to={createPageUrl(item.path)}
                    className="block text-sm text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-300 mb-3">Community</h4>
              <p className="text-sm text-gray-400">
                Join our growing community of adventurers and shape the future of Ashyn Zadius.
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-purple-500/10 text-center">
            <p className="text-sm text-gray-500">
              © 2025 Ashyn Zadius. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}