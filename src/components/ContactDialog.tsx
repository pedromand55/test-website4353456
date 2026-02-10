import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

interface ContactDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ContactDialog({ open, onOpenChange }: ContactDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Kontakt Hovmark Data</DialogTitle>
        </DialogHeader>
        
        <div className="grid gap-6">
          {/* Company Image Placeholder */}
          <div className="relative w-full h-48 bg-secondary rounded-xl overflow-hidden">
            <img
              src="/company-image.jpg"
              alt="Hovmark Data"
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback to gradient placeholder if image doesn't exist
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.classList.add('bg-hero-gradient');
              }}
            />
            <div className="absolute inset-0 bg-hero-gradient flex items-center justify-center">
              <div className="text-center text-primary-foreground">
                <div className="w-16 h-16 mx-auto bg-primary-foreground/10 rounded-2xl flex items-center justify-center mb-3 backdrop-blur-sm">
                  <span className="font-display font-bold text-3xl">H</span>
                </div>
                <p className="font-display font-semibold text-lg">Hovmark Data ApS</p>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-xl">
              <MapPin className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-foreground">Adresse</p>
                <p className="text-sm text-muted-foreground">
                  Darumvej 87<br />
                  6700 Esbjerg
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-xl">
              <Phone className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-foreground">Telefon</p>
                <a 
                  href="tel:+4576125900" 
                  className="text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  +45 7612 5900
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-xl">
              <Mail className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-foreground">Email</p>
                <a 
                  href="mailto:support@hovmark.dk" 
                  className="text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  support@hovmark.dk
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-xl">
              <Clock className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-foreground">Åbningstider</p>
                <p className="text-sm text-muted-foreground">
                  Man-tor: 08:00-16:00<br />
                  Fredag: 08:00-15:00
                </p>
              </div>
            </div>
          </div>

          <p className="text-sm text-muted-foreground text-center">
            CVR: 39588072
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
