import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Wind, Truck, DoorOpen, CloudRain, Factory } from 'lucide-react';

const products = [
  {
    icon: Factory,
    title: 'Produktion',
    description: 'Produktionsmiljøer er en særlig udfordring. Vi har stor fokus på stabilitet og overvågning med en specialudviklet serverløsning til industri-netværk.',
  },
  {
    icon: Wind,
    title: 'Cranelog - Vind',
    description: 'I samarbejde med J2 Electronics og Lyster Wind har vi udviklet løsninger til kraner, hvor vi måler på vinden og skaber overblik. Bruges primært til vindturbine-installation.',
    link: 'http://www.cranelog.eu/',
  },
  {
    icon: Truck,
    title: 'Transport',
    description: 'Overvågning af lastvogne med position, retning, hastighed, temperatur, dørstatus og trailer-tilslutning. Administration af chauffører, biler, brændstof, løn og køre/hviletider.',
  },
  {
    icon: DoorOpen,
    title: 'Port system',
    description: 'Styring af hvem der har adgang og hvornår. Opret engangskoder eller flergangskoder. Populær løsning blandt transport- og engros-firmaer.',
  },
  {
    icon: CloudRain,
    title: 'Regnmåler',
    description: 'Specialudviklet regnmåler til shipping og byggepladser. Måler nedbørsmængde med præcist tidspunkt for start og slut. Log ind og dokumenter nedbørsdata.',
  },
];

export function Industry() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="industri" className="py-24 bg-hero-gradient text-primary-foreground relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-cyan-bright/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div
          ref={ref}
          className={`max-w-3xl mx-auto text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-2 bg-primary-foreground/10 text-primary-foreground rounded-full text-sm font-medium mb-4 backdrop-blur-sm">
            Industri
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Fra land til vand til luft
          </h2>
          <p className="text-xl text-primary-foreground/80">
            Med stor succes har vi haft med flere industrielle opgaver at gøre. 
            Vi kombinerer udvikling og industri for bedre sikkerhed og en nemmere hverdag.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <IndustryCard key={product.title} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function IndustryCard({ product, index }: { product: typeof products[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation();
  const Icon = product.icon;

  return (
    <div
      ref={ref}
      className={`group bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/30 transition-colors">
        <Icon className="w-6 h-6 text-accent" />
      </div>
      <h3 className="font-display text-xl font-semibold mb-3">
        {product.title}
      </h3>
      <p className="text-primary-foreground/70 text-sm leading-relaxed">
        {product.description}
      </p>
      {product.link && (
        <a
          href={product.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 text-accent hover:text-accent/80 text-sm font-medium transition-colors"
        >
          Besøg Cranelog →
        </a>
      )}
    </div>
  );
}
