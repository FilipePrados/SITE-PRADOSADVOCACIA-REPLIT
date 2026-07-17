import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { PracticeAreas } from '@/components/PracticeAreas';
import { Differentials } from '@/components/Differentials';
import { Credentials } from '@/components/Credentials';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Navbar />
      <Hero />
      <About />
      <PracticeAreas />
      <Differentials />
      <Credentials />
      <Contact />
      <Footer />
    </main>
  );
}
