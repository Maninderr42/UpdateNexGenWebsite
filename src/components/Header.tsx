import { useState } from 'react';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onConsultClick: () => void;
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function Header({ onConsultClick, currentPage, onPageChange }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: 'home' },
    { label: 'Services', href: 'services' },
    { label: 'Our Work', href: 'portfolio' },
    { label: 'Blog', href: 'blog' },
    { label: 'About', href: 'about' },
    { label: 'Career', href: 'career' },
    { label: 'Contact', href: 'contact' },
  ];

  const handleNavClick = (href: string) => {
    if (href === 'home') {
      onPageChange('home');
    } else {
      onPageChange(href);
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center ml-8"
              style={{ background: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
            >
              <span className="text-white font-bold text-sm">N</span>
             
            </div>
            <span className="text-2xl font-semibold text-foreground">enGen </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-10">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className={`text-foreground hover:text-primary transition-colors duration-200 font-medium text-lg ${
                  currentPage === item.href ? 'text-primary' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center">
            <Button 
              onClick={onConsultClick}
              className="text-white font-semibold"
              style={{ background: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
            >
              Consult Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-border">
            <nav className="py-4 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  className={`block text-left w-full text-foreground hover:text-primary transition-colors duration-200 font-medium py-3 text-lg ${
                    currentPage === item.href ? 'text-primary' : ''
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 border-t border-border">
                <Button 
                  onClick={() => {
                    onConsultClick();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full text-white font-semibold"
                  style={{ background: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
                >
                  Consult Now
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}