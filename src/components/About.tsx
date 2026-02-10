import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { MapPin, Phone, Mail, Clock, Wrench } from 'lucide-react';

const team = [
  { name: 'Thomas Nielsen', role: 'Support', phone: '76 12 59 00' },
  { name: 'Mathis CS', role: 'Elektronik', phone: '76 12 59 06' },
  { name: 'Patrick Dollerup', role: 'Udvikling og design', phone: '76 12 59 03' },
  { name: 'Johnny Jacobsen', role: 'Programmering', phone: '76 12 59 00' },
  { name: 'Gorm Jakobsen', role: 'Udvikling', phone: '76 12 59 00' },
  { name: 'Susan Jakobsen', role: 'Økonomi', phone: '76 12 59 00' },
];

export function About() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="om-os" className="py-24 bg-secondary/50 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div
          ref={ref}
          className={`max-w-3xl mx-auto text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Om os
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Hovmark Data ApS
          </h2>
          <p className="text-lg text-muted-foreground">
            Hovmark Data leverer IT-løsninger til erhvervslivet med fokus på kvalitet og stabilitet, 
            hvor fortrolighed og solidaritet er en vigtig del af vores DNA.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-2xl p-8 shadow-soft border border-border h-full">
              <h3 className="font-display text-xl font-bold text-foreground mb-6">
                Kontakt
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Adresse</p>
                    <p className="text-muted-foreground">Darumvej 87<br />6700 Esbjerg</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Telefon</p>
                    <a href="tel:+4576125900" className="text-muted-foreground hover:text-accent transition-colors">
                      +45 7612 5900
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Email</p>
                    <div className="text-muted-foreground space-y-1">
                      <a href="mailto:support@hovmark.dk" className="block hover:text-accent transition-colors">support@hovmark.dk</a>
                      <a href="mailto:job@hovmark.dk" className="block hover:text-accent transition-colors">job@hovmark.dk</a>
                      <a href="mailto:faktura@hovmark.dk" className="block hover:text-accent transition-colors">faktura@hovmark.dk</a>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Åbningstider</p>
                    <p className="text-muted-foreground">
                      Man-tor: 08:00 - 16:00<br />
                      Fredag: 08:00 - 15:00
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-3">CVR: 39588072</p>
                  <div className="flex gap-3">
                    <a 
                      href="https://www.facebook.com/hovmarkdata/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors"
                      aria-label="Facebook"
                    >
                      <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                      </svg>
                    </a>
                    <a 
                      href="https://www.linkedin.com/company/hovmark-data/mycompany/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors"
                      aria-label="LinkedIn"
                    >
                      <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                    <a 
                      href="https://help.hovmark.dk" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors"
                      aria-label="Help Me"
                    >
                      <Wrench className="w-5 h-5 text-accent" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Team */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-2xl p-8 shadow-soft border border-border">
              <h3 className="font-display text-xl font-bold text-foreground mb-6">
                Vores team
              </h3>
              
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {team.map((member, index) => (
                  <TeamMember key={member.name} member={member} index={index} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TeamMember({ member, index }: { member: typeof team[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`group p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-all duration-300 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 75}ms` }}
    >
      <div className="w-12 h-12 bg-hero-gradient rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
        <span className="text-primary-foreground font-display font-bold text-lg">
          {member.name.split(' ').map(n => n[0]).join('')}
        </span>
      </div>
      <h4 className="font-display font-semibold text-foreground">{member.name}</h4>
      <p className="text-sm text-muted-foreground">{member.role}</p>
      <a href={`tel:${member.phone.replace(/ /g, '')}`} className="text-xs text-accent hover:underline mt-1 block">
        {member.phone}
      </a>
    </div>
  );
}
