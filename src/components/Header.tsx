import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, Wrench } from 'lucide-react';
import { ContactDialog } from '@/components/ContactDialog';

const navItems = [
  { label: 'IT', href: '#it' },
  { label: 'Udvikling', href: '#udvikling' },
  { label: 'Industri', href: '#industri' },
  { label: 'Sikkerhed', href: '#sikkerhed' },
  { label: 'Om os', href: '#om-os' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-card/95 backdrop-blur-md shadow-soft'
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-hero-gradient rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-xl">H</span>
              </div>
              <span className={`font-display font-semibold text-xl transition-colors ${
                isScrolled ? 'text-foreground' : 'text-primary-foreground'
              }`}>
                Hovmark Data
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`font-medium transition-colors hover:text-accent ${
                    isScrolled ? 'text-foreground' : 'text-primary-foreground/90'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="https://help.hovmark.dk"
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2 font-medium transition-colors hover:text-accent ${
                  isScrolled ? 'text-foreground' : 'text-primary-foreground/90'
                }`}
              >
                <Wrench className="w-4 h-4" />
                Help Me
              </a>
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:+4576125900"
                className={`flex items-center gap-2 font-medium transition-colors ${
                  isScrolled ? 'text-foreground' : 'text-primary-foreground'
                }`}
              >
                <Phone className="w-4 h-4" />
                +45 7612 5900
              </a>
              <Button 
                variant={isScrolled ? 'default' : 'hero'} 
                size="default"
                onClick={() => setIsContactOpen(true)}
              >
                Kontakt os
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className={`lg:hidden p-2 transition-colors ${
                isScrolled ? 'text-foreground' : 'text-primary-foreground'
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-card border-t border-border animate-fade-in">
            <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-foreground font-medium py-2 hover:text-accent transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="https://help.hovmark.dk"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-foreground font-medium py-2 hover:text-accent transition-colors"
              >
                <Wrench className="w-4 h-4" />
                Help Me
              </a>
              <div className="pt-4 border-t border-border">
                <a
                  href="tel:+4576125900"
                  className="flex items-center gap-2 text-foreground font-medium py-2"
                >
                  <Phone className="w-4 h-4" />
                  +45 7612 5900
                </a>
                <Button 
                  variant="default" 
                  className="w-full mt-4"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsContactOpen(true);
                  }}
                >
                  Kontakt os
                </Button>
              </div>
            </nav>
          </div>
        )}
      </header>

      <ContactDialog open={isContactOpen} onOpenChange={setIsContactOpen} />
    </>
  );
}
