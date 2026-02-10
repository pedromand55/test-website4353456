import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Monitor, Code2, Factory, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const services = [
  {
    icon: Monitor,
    title: 'IT',
    description: 'Infrastruktur, telefoni, mail, support, backup og sikkerhed. Vi sikrer en stabil og sikker IT-drift for din virksomhed.',
    href: '#it',
    features: ['Netværk & VPN', 'IP-telefoni', 'Mail løsninger', 'Support 24/7'],
  },
  {
    icon: Code2,
    title: 'Udvikling',
    description: 'Skræddersyede løsninger fra intranet systemer til dataopsamling og præsentation. Vi er med hele vejen.',
    href: '#udvikling',
    features: ['Intranet systemer', 'Data opsamling', 'Web udvikling', 'API integration'],
  },
  {
    icon: Factory,
    title: 'Industri',
    description: 'Specialiserede IT-løsninger til industrielle miljøer med fokus på stabilitet, overvågning og produktion.',
    href: '#industri',
    features: ['Cranelog', 'Transport tracking', 'Port systemer', 'Regnmålere'],
  },
];

export function CoreServices() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div
          ref={ref}
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
            Vores ekspertise
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Tre kerneområder, én partner
          </h2>
          <p className="text-lg text-muted-foreground">
            Hovmark Data leverer IT-løsninger til erhvervslivet med fokus på kvalitet og stabilitet
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation();
  const Icon = service.icon;

  return (
    <div
      ref={ref}
      className={`group relative transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="absolute inset-0 bg-accent/5 rounded-3xl transform group-hover:scale-105 transition-transform duration-500 opacity-0 group-hover:opacity-100" />
      
      <div className="relative bg-card rounded-3xl p-8 shadow-soft hover:shadow-medium transition-all duration-300 border border-border h-full flex flex-col">
        <div className="w-16 h-16 bg-hero-gradient rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-8 h-8 text-primary-foreground" />
        </div>

        <h3 className="font-display text-2xl font-bold text-foreground mb-4">
          {service.title}
        </h3>

        <p className="text-muted-foreground mb-6 flex-grow">
          {service.description}
        </p>

        <ul className="space-y-2 mb-6">
          {service.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
              <div className="w-1.5 h-1.5 bg-accent rounded-full" />
              {feature}
            </li>
          ))}
        </ul>

        <Button variant="ghost" className="justify-start p-0 h-auto text-accent hover:text-accent/80" asChild>
          <a href={service.href}>
            Læs mere
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </a>
        </Button>
      </div>
    </div>
  );
}
