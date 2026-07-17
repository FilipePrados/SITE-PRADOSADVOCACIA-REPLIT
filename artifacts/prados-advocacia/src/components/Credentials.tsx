import { FadeIn } from './motion';
import photoLibrary from '@assets/1_(3)_1784324287678.png';

export function Credentials() {
  return (
    <section id="credentials" className="py-24 md:py-32 relative bg-[#050505]">
      {/* Background divider */}
      <div className="absolute top-0 left-0 w-full gold-divider" />
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative order-2 lg:order-1">
            <FadeIn direction="right">
              <div className="relative">
                <div className="absolute inset-0 bg-primary mix-blend-multiply opacity-20 z-10" />
                <img 
                  src={photoLibrary} 
                  alt="Dr. Prados na biblioteca" 
                  className="w-full h-auto object-cover filter brightness-[0.8] contrast-125 relative z-0"
                />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-primary/20 -z-10" />
            </FadeIn>
          </div>

          <div className="order-1 lg:order-2">
            <FadeIn>
              <span className="text-primary text-sm font-medium tracking-[0.3em] uppercase mb-4 block">
                A Base Institucional
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-8 leading-tight">
                Autoridade construída no <br/>
                <span className="gold-gradient-text italic">rigor do tribunal.</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="p-8 border border-primary/20 bg-card/50 backdrop-blur-sm relative">
                <div className="absolute top-0 left-0 w-2 h-full bg-primary" />
                
                <h3 className="text-2xl font-serif text-foreground mb-4">Tribunal de Justiça do Paraná</h3>
                <p className="text-foreground/70 font-light mb-6">
                  Foram 15 anos de atuação ininterrupta como Assessor Jurídico de Desembargador no TJPR. 
                  Uma trajetória marcada pela análise profunda de recursos, elaboração de votos 
                  em matérias de alta indagação e convívio diário com a cúpula do judiciário paranaense.
                </p>
                
                <p className="text-foreground/70 font-light mb-6">
                  Essa bagagem institucional confere ao escritório um lastro de credibilidade e uma 
                  compreensão tática que raramente se encontra na advocacia privada. Sabemos exatamente 
                  o que é relevante para o magistrado.
                </p>

                <div className="pt-6 border-t border-primary/20 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <p className="text-foreground/60 text-sm font-light">Graduado em Direito — UniiBrasil, Curitiba/PR</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <p className="text-foreground/60 text-sm font-light">Pós-graduado em Processo Civil — ABDConst (Academia Brasileira de Direito Constitucional)</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <p className="text-foreground/60 text-sm font-light">OAB/PR 132.838</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
          
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full gold-divider" />
    </section>
  );
}
