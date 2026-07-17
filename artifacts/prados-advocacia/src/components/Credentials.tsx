import { FadeIn } from './motion';
import photoLibrary from '@assets/1_(3)_1784324287678.png';

export function Credentials() {
  return (
    <section id="credentials" className="py-24 md:py-32 relative bg-[#050505]">
      <div className="absolute top-0 left-0 w-full gold-divider" />
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative order-2 lg:order-1">
            <FadeIn direction="right">
              <div className="relative">
                <div className="absolute inset-0 bg-primary mix-blend-multiply opacity-20 z-10" />
                <img 
                  src={photoLibrary} 
                  alt="Dr. Filipe Leon Prados — biblioteca jurídica" 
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
                Experiência institucional <br/>
                <span className="gold-gradient-text italic">que se transforma em estratégia.</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="p-8 border border-primary/20 bg-card/50 backdrop-blur-sm relative">
                <div className="absolute top-0 left-0 w-2 h-full bg-primary" />
                
                <h3 className="text-2xl font-serif text-foreground mb-4">Tribunal de Justiça do Paraná</h3>
                <p className="text-foreground/70 font-light mb-5 leading-relaxed">
                  Quinze anos de atuação ininterrupta em gabinete de Desembargador proporcionaram 
                  uma compreensão profunda da lógica decisória dos tribunais: como recursos são 
                  analisados, como votos são estruturados e como matérias jurídicas complexas 
                  são avaliadas no plano institucional.
                </p>
                
                <p className="text-foreground/70 font-light mb-6 leading-relaxed">
                  Esse contato intenso com jurisprudência, doutrina aplicada e argumentação 
                  jurídica em alto nível formou uma visão prática sobre o que efetivamente 
                  contribui para a solidez de uma tese e para a clareza de uma pretensão 
                  perante o Judiciário.
                </p>

                <div className="pt-6 border-t border-primary/20 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-[6px] flex-shrink-0" />
                    <p className="text-foreground/65 text-sm font-light">Graduado em Direito — UniBrasil, Curitiba/PR</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-[6px] flex-shrink-0" />
                    <p className="text-foreground/65 text-sm font-light">Pós-graduado em Processo Civil — ABDConst (Academia Brasileira de Direito Constitucional)</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-[6px] flex-shrink-0" />
                    <p className="text-foreground/65 text-sm font-light">OAB/PR 132.838</p>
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
