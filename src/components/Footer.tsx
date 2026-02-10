import { Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-hero-gradient text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary-foreground/10 backdrop-blur-sm rounded-lg flex items-center justify-center border border-primary-foreground/20">
                <span className="font-display font-bold text-xl">H</span>
              </div>
              <span className="font-display font-semibold text-xl">Hovmark Data</span>
            </div>
            <p className="text-primary-foreground/70 text-sm">
              IT-løsninger til erhvervslivet med fokus på kvalitet og stabilitet.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold mb-4">Tjenester</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><a href="#it" className="hover:text-primary-foreground transition-colors">IT løsninger</a></li>
              <li><a href="#udvikling" className="hover:text-primary-foreground transition-colors">Udvikling</a></li>
              <li><a href="#industri" className="hover:text-primary-foreground transition-colors">Industri</a></li>
              <li><a href="#sikkerhed" className="hover:text-primary-foreground transition-colors">Sikkerhed</a></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display font-semibold mb-4">Produkter</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Tourplanner</a></li>
              <li><a href="http://www.cranelog.eu/" target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors">Cranelog</a></li>
              <li><a href="#industri" className="hover:text-primary-foreground transition-colors">Transport tracking</a></li>
              <li><a href="#industri" className="hover:text-primary-foreground transition-colors">Port systemer</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold mb-4">Kontakt</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-primary-foreground/70">
                <MapPin className="w-4 h-4 text-accent" />
                Darumvej 87, 6700 Esbjerg
              </li>
              <li>
                <a href="tel:+4576125900" className="flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  <Phone className="w-4 h-4 text-accent" />
                  +45 7612 5900
                </a>
              </li>
              <li>
                <a href="mailto:support@hovmark.dk" className="flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  <Mail className="w-4 h-4 text-accent" />
                  support@hovmark.dk
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/50">
            © {new Date().getFullYear()} Hovmark Data ApS. Alle rettigheder forbeholdes.
          </p>
          <div className="flex items-center gap-4">
            <a 
              href="https://www.facebook.com/hovmarkdata/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-primary-foreground/20 transition-colors border border-primary-foreground/10"
              aria-label="Følg os på Facebook"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
              </svg>
            </a>
            <a 
              href="https://www.linkedin.com/company/hovmark-data/mycompany/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-primary-foreground/20 transition-colors border border-primary-foreground/10"
              aria-label="Følg os på LinkedIn"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
          <p className="text-sm text-primary-foreground/50">
            CVR: 39588072
          </p>
        </div>
      </div>
    </footer>
  );
}
