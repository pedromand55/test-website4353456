import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { CoreServices } from '@/components/CoreServices';
import { ITServices } from '@/components/ITServices';
import { Development } from '@/components/Development';
import { Industry } from '@/components/Industry';
import { Security } from '@/components/Security';
import { About } from '@/components/About';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <CoreServices />
        <ITServices />
        <Development />
        <Industry />
        <Security />
        <About />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
