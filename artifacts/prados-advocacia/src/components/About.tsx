import { FadeIn } from './motion';
import photoAbout from '@assets/1_(2)_1784324287677.png';

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <div className="order-2 lg:order-1 relative">
            <FadeIn direction="right">
              <div className="relative z-10 gold-border-gradient p-2">
                <img 
                  src={photoAbout} 
                  alt="Dr. Filipe Leon Prados analisando documentos" 
                  className="w-full h-auto object-cover grayscale-[0.2] contrast-[1.1]"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 border border-primary/20 z-0 hidden md:block" />
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-accent/10 blur-3xl z-0" />
            </FadeIn>
          </div>

          <div className="order-1 lg:order-2">
            <FadeIn>
              <span className="text-primary text-sm font-medium tracking-[0.3em] uppercase mb-4 block">
                O Escritório
              </span>
              <h2 className="text-3xl md:text-5xl font-serif mb-8 text-foreground leading-tight">
                Mais de uma década <br/>
                <span className="gold-gradient-text italic">no centro das decisões.</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="space-y-6 text-foreground/80 font-light leading-relaxed text-lg">
                <p>
                  Comandado pelo Dr. Filipe Leon Prados, o escritório é fruto de 15 anos de 
                  atuação como assessor jurídico em gabinete de Desembargador no Tribunal de 
                  Justiça do Paraná — uma trajetória construída na análise, redação e revisão 
                  de decisões judiciais de alta complexidade.
                </p>
                <p>
                  Essa vivência prolongada dentro da estrutura do judiciário paranaense formou 
                  uma visão estratégica singular: a compreensão aprofundada de como argumentos 
                  jurídicos são construídos, avaliados e decididos nos tribunais.
                </p>
                <p>
                  Graduado em Direito pela UniBrasil (Curitiba) e pós-graduado em Processo Civil 
                  pela Academia Brasileira de Direito Constitucional (ABDConst), Dr. Filipe Leon Prados 
                  alia formação sólida à experiência prática institucional construída ao longo de 
                  mais de uma década no centro do judiciário paranaense.
                </p>
              </div>
              
              <div className="mt-12 pt-12 border-t border-primary/20">
                <div className="flex flex-col sm:flex-row gap-10">
                  <div>
                    <span className="block text-4xl font-serif gold-gradient-text mb-2">15+</span>
                    <span className="text-sm tracking-widest uppercase text-foreground/60">Anos no TJPR</span>
                  </div>
                  <div className="hidden sm:block w-[1px] bg-primary/20" />
                  <div>
                    <span className="block text-4xl font-serif gold-gradient-text mb-2">Milhares</span>
                    <span className="text-sm tracking-widest uppercase text-foreground/60">de análises e minutas</span>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
          
        </div>
      </div>
    </section>
  );
}
