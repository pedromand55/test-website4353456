import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { 
  Network, 
  Phone, 
  Mail, 
  Headphones, 
  HardDrive, 
  Shield, 
  Lock, 
  Camera 
} from 'lucide-react';

const services = [
  {
    icon: Network,
    title: 'Infrastruktur',
    description: 'Vi tilbyder opsætning af netværk, som bl.a. VPN mellem afdelinger eller hjem, trådløst og/eller kablet. Vi sørger for at udstyret skaleres til opgaven med fokus på sikkerhed.',
  },
  {
    icon: Phone,
    title: 'IP-telefoni',
    description: 'Vi har arbejdet med telefoni siden 1990 og kan tilbyde en komplet IP kommunikationsløsning med køer, viderestilling, ventemusik og meget mere.',
  },
  {
    icon: Mail,
    title: 'Mail løsninger',
    description: 'Office 365, Microsoft Exchange, IMAP hosting og eget spamfilter system optimeret mod forretningsbrug.',
  },
  {
    icon: Headphones,
    title: 'Support',
    description: 'Vi yder support på både Linux, Windows og Mac, klienter såvel som servere. Telefonisk, remote eller on-site.',
  },
  {
    icon: HardDrive,
    title: 'Backup',
    description: 'Vi lægger en plan for backup med 2-3 dobbelt sikring - lokal kopi til hurtig reetablering og fjernkopi til sikring ved total nedbrud.',
  },
  {
    icon: Shield,
    title: 'Sikkerhed',
    description: 'Overvågning, firewall, antivirus, penetrationstestning, kryptering, kodegennemgang, logning og netværksbegrænsning.',
  },
  {
    icon: Lock,
    title: 'Kryptering',
    description: 'Sikker kryptering af hjemmesider og webshops så jeres kunder er sikre når de handler hos jer.',
  },
  {
    icon: Camera,
    title: 'Overvågning',
    description: 'Kameraovervågning med optagelse, notifikationer og fjernadgang via mobil eller tablet.',
  },
];

export function ITServices() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="it" className="py-24 bg-secondary/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,hsl(var(--accent)_/_0.05),transparent_50%)]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div
          ref={ref}
          className={`max-w-3xl mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            IT løsninger
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Stabil og sikker IT-drift
          </h2>
          <p className="text-lg text-muted-foreground">
            For at sikre vores kunder den bedst mulige hverdag har vi fokus på gode IT-løsninger. 
            Vi er specialister i at forstå jeres situation og sikre succes i eksekveringen.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ITServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ITServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation();
  const Icon = service.icon;

  return (
    <div
      ref={ref}
      className={`group bg-card rounded-2xl p-6 shadow-soft hover:shadow-medium transition-all duration-500 border border-border hover-lift ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 75}ms` }}
    >
      <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
        <Icon className="w-6 h-6 text-accent" />
      </div>
      <h3 className="font-display text-lg font-semibold text-foreground mb-2">
        {service.title}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {service.description}
      </p>
    </div>
  );
}
