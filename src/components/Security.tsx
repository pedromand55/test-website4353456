import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Shield, Eye, Scan, HardDrive, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { ContactDialog } from '@/components/ContactDialog';

const features = [
  {
    icon: Shield,
    title: 'NAC',
    description: 'Avanceret adgangsbegrænsning, både internt og eksternt',
  },
  {
    icon: Eye,
    title: 'IDS',
    description: 'Overvågning og logning af al netværksaktivitet med alarmering',
  },
  {
    icon: Scan,
    title: 'VAS',
    description: 'Intern scanning af pc\'er og enheder for kendte svagheder',
  },
  {
    icon: HardDrive,
    title: 'BACKUP',
    description: 'Løbende image og fil backup af pc\'er og servere',
  },
];

export function Security() {
  const { ref, isVisible } = useScrollAnimation();
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <>
      <section id="sikkerhed" className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_80%,hsl(var(--accent)_/_0.05),transparent_40%)]" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div
              ref={ref}
              className={`space-y-8 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-destructive/10 text-destructive rounded-full text-sm font-medium">
                <AlertTriangle className="w-4 h-4" />
                Cybersikkerhed
              </div>
              
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
                IT angreb bliver mere sofistikerede
              </h2>

              <p className="text-lg text-muted-foreground">
                Hovmark Data har lavet en sand kampvogn af en server til at modstå de IT-kriminelles forsøg. 
                Vores løsning er opbygget med inspiration fra Center for Cybersikkerheds vejledning.
              </p>

              <div className="bg-card rounded-2xl p-6 border border-border shadow-soft">
                <h3 className="font-display font-semibold text-lg text-foreground mb-4">
                  De 4 nøgleord:
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {['Forebyggelse', 'Overvågning', 'Reetablering', 'Testning'].map((word) => (
                    <div key={word} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full" />
                      <span className="text-foreground font-medium">{word}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button variant="accent" size="lg" onClick={() => setIsContactOpen(true)}>
                Få et uforpligtende tilbud
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className={`bg-card rounded-2xl p-6 border border-border shadow-soft hover:shadow-medium transition-all duration-300 hover-lift ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                    style={{ transitionDelay: `${200 + index * 100}ms` }}
                  >
                    <div className="w-12 h-12 bg-hero-gradient rounded-xl flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <h4 className="font-display font-bold text-xl text-foreground mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ContactDialog open={isContactOpen} onOpenChange={setIsContactOpen} />
    </>
  );
}
