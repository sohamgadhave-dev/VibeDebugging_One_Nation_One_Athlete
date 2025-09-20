import { Link, useLocation } from "wouter";
import { Moon, Sun, Type, Contrast, User, Medal } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const [location] = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { cycleFontSize } = useAccessibility();

  const navLinks = [
    { href: "/", label: "Home", id: "nav-home" },
    { href: "/athlete", label: "Athletes", id: "nav-athlete" },
    { href: "/coach", label: "Coaches", id: "nav-coach" },
    { href: "/career", label: "Career", id: "nav-career" },
    { href: "/community", label: "Community", id: "nav-community" },
  ];

  const getThemeIcon = () => {
    switch (theme) {
      case "light":
        return <Sun className="h-4 w-4" />;
      case "high-contrast":
        return <Contrast className="h-4 w-4" />;
      default:
        return <Moon className="h-4 w-4" />;
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            href="/" 
            data-testid="logo-link"
            className="flex items-center space-x-3 cursor-pointer"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
              <Medal className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold gradient-text">One Nation, One Athlete</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                data-testid={link.id}
                className={`text-foreground hover:text-primary transition-colors cursor-pointer ${
                  location === link.href ? "text-primary font-medium" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Accessibility Controls */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="glass hover:bg-primary/10 transition-colors"
              data-testid="theme-toggle"
            >
              {getThemeIcon()}
            </Button>

            {/* Font Size Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={cycleFontSize}
              className="glass hover:bg-primary/10 transition-colors"
              data-testid="font-size-toggle"
            >
              <Type className="h-4 w-4" />
            </Button>

            {/* Profile Menu */}
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center cursor-pointer" data-testid="profile-menu">
              <User className="text-white" size={16} />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
