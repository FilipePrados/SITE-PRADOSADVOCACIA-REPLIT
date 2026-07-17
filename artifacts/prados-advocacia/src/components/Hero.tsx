import { FadeIn } from './motion';
import heroPhoto from '@assets/1_(1)_1784324287676.png';
import logoImg from '@assets/logotipo_1784324287679.png';

export function Hero() {
  return (
    <section 
      id="hero" 
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with dramatic overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroPhoto} 
          alt="Dr. Filipe Leon Prados" 
          className="w-full h-full object-cover object-top opacity-55 filter brightness-[0.65] contrast-[1.15]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/15" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/75 to-transparent w-full md:w-2/3" />
      </div>

      <div className="container relative z-10 px-6 md:px-12 pt-32 pb-20 mx-auto flex flex-col justify-center">
        <div className="max-w-3xl">
          <FadeIn delay={0.2} duration={1}>
            <div className="mb-10">
               <img 
                src={logoImg} 
                alt="Prados Advocacia" 
                className="h-20 md:h-28 w-auto object-contain drop-shadow-2xl opacity-90"
                style={{ filter: 'brightness(1.1) contrast(1.3) saturate(1.1)' }}
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.4} duration={1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif leading-[1.1] text-foreground mb-6">
              Estratégia Jurídica. <br/>
              <span className="gold-gradient-text">Resultados Reais.</span> <br/>
              Confiança que Gera Valor.
            </h1>
          </FadeIn>

          <FadeIn delay={0.6} duration={1}>
            <p className="text-lg md:text-xl text-foreground/65 mb-12 max-w-xl leading-relaxed font-light">
              Quinze anos de experiência no Tribunal de Justiça do Paraná, 
              convertidos em advocacia estratégica, técnica e personalizada.
            </p>
          </FadeIn>

          <FadeIn delay={0.8} duration={1}>
            <div className="flex flex-col sm:flex-row gap-5">
              <a 
                href="#contact"
                className="px-8 py-4 bg-primary text-primary-foreground font-medium tracking-widest uppercase text-sm hover:bg-primary/90 transition-all duration-300 text-center"
              >
                Agendar Consulta
              </a>
              <a 
                href="#about"
                className="px-8 py-4 border border-primary/30 text-primary font-medium tracking-widest uppercase text-sm hover:border-primary hover:bg-primary/5 transition-all duration-300 text-center"
              >
                Conheça a Trajetória
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <FadeIn delay={1.5} duration={1} className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 hidden md:block">
        <div className="flex flex-col items-center gap-2 opacity-40">
          <span className="text-xs uppercase tracking-[0.3em]">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
        </div>
      </FadeIn>
    </section>
  );
}
