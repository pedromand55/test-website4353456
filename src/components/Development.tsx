import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Globe, Database, BarChart3, Layout } from 'lucide-react';

const services = [
  {
    icon: Layout,
    title: 'Intranet',
    description: 'Interne systemer er en stor del af en virksomhed. Vi laver web baserede løsninger til løn, rapporter, overvågning, data-indsamling og meget mere.',
    image: '/images/intranet.png',
  },
  {
    icon: Database,
    title: 'Data opsamling',
    description: 'Data opsamling er processen der kræves for at måle elektriske eller fysiske fænomener som spænding, temperatur, tryk eller lyd. Vi leverer SCADA-lignende systemer.',
    image: '/images/praesentation.png', //Det er meningen at billederne ved "Data opsamling" og "Præsentation" skal være byttet om. Det passer bedre til layout!
  },
  {
    icon: BarChart3,
    title: 'Præsentation',
    description: 'Vi arbejder med data og skaber visninger i form af grafer, tabeller samt kort. F.eks. har vi leveret miljøovervågning af 400+ køleskabe på et regionalt sygehus.',
    image: '/images/data-opsamling.png',
  },
  {
    icon: Globe,
    title: 'Hjemmesider',
    description: 'Udvikling og hosting af hjemmesider bygget med WordPress. Vi tager os af både design, udvikling og drift.',
    image: '/images/hjemmesider.png',
  },
];

export function Development() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="udvikling" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div
          ref={ref}
          className={`max-w-3xl mx-auto text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
            Udvikling
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Fra idé til færdigt produkt
          </h2>
          <p className="text-lg text-muted-foreground">
            Hos Hovmark Data har vi vores egen udviklingsafdeling, hvor vi laver alt fra interne systemer til databehandling. 
            Vi er med i hele projektets forløb.
          </p>
        </div>

        <div className="space-y-16">
          {services.map((service, index) => (
            <DevelopmentItem key={service.title} service={service} index={index} reversed={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DevelopmentItem({ 
  service, 
  index, 
  reversed 
}: { 
  service: typeof services[0]; 
  index: number; 
  reversed: boolean;
}) {
  const { ref, isVisible } = useScrollAnimation();
  const Icon = service.icon;

  return (
    <div
      ref={ref}
      className={`grid lg:grid-cols-2 gap-12 items-center transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className={`space-y-6 ${reversed ? 'lg:order-2' : ''}`}>
        <div className="w-14 h-14 bg-hero-gradient rounded-2xl flex items-center justify-center">
          <Icon className="w-7 h-7 text-primary-foreground" />
        </div>
        <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground">
          {service.title}
        </h3>
        <p className="text-muted-foreground text-lg leading-relaxed">
          {service.description}
        </p>
      </div>
      
      <div className={`${reversed ? 'lg:order-1' : ''}`}>
        <div className="relative group">
          <div className="absolute inset-0 bg-accent/20 rounded-2xl blur-xl transform group-hover:scale-105 transition-transform duration-500" />
          <div className="relative overflow-hidden rounded-2xl shadow-medium">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-64 md:h-80 object-cover transform group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
