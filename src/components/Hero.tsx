import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Route, CheckCircle } from 'lucide-react';
import { ContactDialog } from '@/components/ContactDialog';

export function Hero() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  return (
    <section className="relative min-h-screen bg-hero-gradient overflow-hidden">
      {/* Logo at the top of the hero section - in the big empty space */}
          <div className="absolute top-[10%] left-[50%] -translate-x-1/2 sm:top-[12%] sm:left-[35%] sm:-translate-x-0 md:top-[14%] md:left-[27%] z-80 animate-fade-in-up">
        <img 
          src="/images/hovmark-logo-cropped.png" 
          alt="Hovmark Data Logo" 
          className="h-32 md:h-44 lg:h-56 w-auto object-contain drop-shadow-2xl"
        />
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] bg-accent/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-cyan-bright/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,hsl(195_85%_45%_/_0.1),transparent_50%)]" />
      </div>

      <div className="container mx-auto px-4 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-8rem)] pt-32 md:pt-40 lg:pt-48">
          {/* Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full border border-primary-foreground/20 animate-fade-in-up">
              <Route className="w-4 h-4 text-accent" />
              <span className="text-primary-foreground/90 text-sm font-medium">Tourplanner - Ny løsning</span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              Slut med omveje og dårlige undskyldninger
            </h1>

            <p className="text-xl text-primary-foreground/80 max-w-xl animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              Vores produkt Tourplanner sender dine medarbejdere ud på en vel planlagt rute, og kommer hjem fra tilfredse kunder til planlagt fyraften.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
              <Button variant="hero" size="xl" onClick={() => setIsContactOpen(true)}>
                Få en gratis demo
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button
                variant="heroOutline"
                size="xl"
                onClick={() => setIsContactOpen(true)}
              >
                Kontakt os
              </Button>
            </div>
            <ContactDialog open={isContactOpen} onOpenChange={setIsContactOpen} />

            <div className="flex flex-wrap gap-6 pt-4 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
              {['Optimeret ruteplanlægning', 'Tilfredse kunder', 'Reduceret køretid'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-primary-foreground/80">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="relative hidden lg:block animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            <div className="relative">
              <div className="absolute inset-0 bg-accent/20 rounded-3xl blur-2xl transform rotate-3" />
              <div className="relative bg-card/10 backdrop-blur-md rounded-3xl border border-primary-foreground/20 p-8 transform hover:scale-[1.02] transition-transform duration-500">
                <div className="aspect-[4/3] bg-gradient-to-br from-primary-foreground/5 to-accent/10 rounded-2xl flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-20 h-20 mx-auto bg-accent/20 rounded-2xl flex items-center justify-center">
                      <Route className="w-10 h-10 text-accent" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-primary-foreground font-display font-semibold text-xl">Tourplanner</h3>
                      <p className="text-primary-foreground/60 text-sm">Intelligent ruteplanlægning</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary-foreground/50 rounded-full mt-2 animate-fade-in" />
          </div>
        </div>
      </div>
    </section>
  );
}