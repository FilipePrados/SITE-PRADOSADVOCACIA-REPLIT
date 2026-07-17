import { FadeIn } from './motion';
import photoSignature from '@assets/foto_business_1784324287679.jpeg';

export function Differentials() {
  return (
    <section id="differentials" className="py-24 md:py-32 relative bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <FadeIn>
              <span className="text-primary text-sm font-medium tracking-[0.3em] uppercase mb-4 block">
                O Método Prados
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-12">
                A diferença entre <br/>
                <span className="text-foreground/50">demandar e </span> 
                <span className="gold-gradient-text italic">resolver.</span>
              </h2>
            </FadeIn>

            <div className="space-y-12">
              <FadeIn delay={0.1}>
                <div className="relative pl-8 border-l border-primary/20 hover:border-primary transition-colors duration-500">
                  <div className="absolute w-2 h-2 rounded-full bg-primary -left-[4.5px] top-2" />
                  <h3 className="text-xl font-serif text-foreground mb-3">Visão de Julgador</h3>
                  <p className="text-foreground/70 font-light leading-relaxed">
                    A longa experiência na análise e redação de decisões judiciais permite 
                    estruturar teses e peças processuais com maior compreensão da lógica 
                    decisória dos tribunais — buscando clareza, persuasão técnica e precisão 
                    argumentativa em cada caso.
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <div className="relative pl-8 border-l border-primary/20 hover:border-primary transition-colors duration-500">
                  <div className="absolute w-2 h-2 rounded-full bg-primary -left-[4.5px] top-2" />
                  <h3 className="text-xl font-serif text-foreground mb-3">Artesania Jurídica</h3>
                  <p className="text-foreground/70 font-light leading-relaxed">
                    Soluções genéricas e modelos padronizados não têm lugar aqui. Cada caso é 
                    tratado como objeto de análise singular, com estratégia própria e construção 
                    técnica adequada às suas particularidades e objetivos específicos.
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.3}>
                <div className="relative pl-8 border-l border-primary/20 hover:border-primary transition-colors duration-500">
                  <div className="absolute w-2 h-2 rounded-full bg-primary -left-[4.5px] top-2" />
                  <h3 className="text-xl font-serif text-foreground mb-3">Comprometimento de Elite</h3>
                  <p className="text-foreground/70 font-light leading-relaxed">
                    Atuação próxima, seletiva e personalizada. O advogado responsável acompanha 
                    diretamente cada caso relevante, garantindo atenção estratégica real — não 
                    delegação impessoal.
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>

          <div className="relative h-full min-h-[500px]">
            <FadeIn direction="left" className="h-full">
              <img 
                src={photoSignature} 
                alt="Dr. Filipe Leon Prados — Prados Advocacia" 
                className="w-full h-full object-cover grayscale-[0.3] contrast-125"
              />
              <div className="absolute inset-0 border-[1px] border-primary/20 m-6 mix-blend-overlay" />
            </FadeIn>
          </div>
          
        </div>
      </div>
    </section>
  );
}
