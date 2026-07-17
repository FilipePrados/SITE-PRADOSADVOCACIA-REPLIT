import { FadeIn } from './motion';
import { Mail, MapPin, Phone } from 'lucide-react';
import photoContact from '@assets/1_(4)_1784324287678.png';

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 relative bg-background overflow-hidden">
      <div className="absolute right-0 top-0 w-1/2 h-full bg-[#070707] -z-10 hidden lg:block" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          <div className="flex flex-col justify-center">
            <FadeIn>
              <span className="text-primary text-sm font-medium tracking-[0.3em] uppercase mb-4 block">
                Agende sua Consulta
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-8">
                Pronto para definir sua <br/>
                <span className="gold-gradient-text italic">estratégia.</span>
              </h2>
              <p className="text-foreground/70 font-light text-lg mb-12">
                Agende uma reunião confidencial para discutirmos seu caso. 
                Oferecemos atendimento presencial em Curitiba ou por videoconferência.
              </p>
            </FadeIn>

            <FadeIn delay={0.2} className="space-y-8">
              <a href="https://wa.me/5541999999999" target="_blank" rel="noopener noreferrer" className="flex items-start gap-6 group cursor-pointer">
                <div className="w-14 h-14 border border-primary/30 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <Phone className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-sm tracking-widest uppercase text-foreground/50 mb-1">WhatsApp / Telefone</h4>
                  <p className="text-xl font-serif text-foreground group-hover:text-primary transition-colors">+55 (41) 99999-9999</p>
                </div>
              </a>

              <a href="mailto:contato@pradosadvocacia.com.br" className="flex items-start gap-6 group cursor-pointer">
                <div className="w-14 h-14 border border-primary/30 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <Mail className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-sm tracking-widest uppercase text-foreground/50 mb-1">E-mail</h4>
                  <p className="text-lg font-serif text-foreground group-hover:text-primary transition-colors">contato@pradosadvocacia.com.br</p>
                </div>
              </a>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 border border-primary/30 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-sm tracking-widest uppercase text-foreground/50 mb-1">Endereço</h4>
                  <p className="text-lg font-serif text-foreground">Curitiba, Paraná — Brasil</p>
                  <p className="text-sm text-foreground/50 mt-1 font-light">Atendimento com hora marcada</p>
                </div>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.4} className="mt-12 pt-12 border-t border-primary/10">
              <a 
                href="https://wa.me/5541999999999" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-medium tracking-widest uppercase text-sm hover:bg-primary/90 transition-all duration-300 w-full sm:w-auto"
              >
                Falar com o Escritório
              </a>
            </FadeIn>
          </div>

          <div className="relative">
            <FadeIn direction="left" className="h-full">
              <div className="gold-border-gradient p-1 h-full">
                <img 
                  src={photoContact} 
                  alt="Dr. Prados" 
                  className="w-full h-full object-cover filter contrast-125 brightness-90"
                />
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
