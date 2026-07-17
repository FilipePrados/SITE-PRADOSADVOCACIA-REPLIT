import { FadeIn, StaggerContainer, StaggerItem } from './motion';
import { Briefcase, Building2, Scale, HeartPulse, UserCheck, Search } from 'lucide-react';

const PRACTICES = [
  {
    icon: Building2,
    title: 'Direito Empresarial',
    description: 'Assessoria jurídica consultiva e contenciosa para empresas. Estruturação societária, contratos estratégicos, prevenção e resolução de conflitos com rigor técnico e visão de negócio.',
    featured: true,
  },
  {
    icon: Briefcase,
    title: 'Direito Tributário',
    description: 'Planejamento tributário, defesa em processos administrativos e judiciais, recuperação de créditos e mitigação de riscos fiscais. Atuação técnica e estratégica na relação entre contribuinte e Fisco.',
    featured: true,
  },
  {
    icon: UserCheck,
    title: 'BPC/LOAS',
    description: 'Atuação especializada na concessão do Benefício de Prestação Continuada. Análise criteriosa dos requisitos legais, condução administrativa e contenciosa para a efetivação do direito.',
    featured: true,
  },
  {
    icon: Scale,
    title: 'Direitos da Pessoa com Deficiência',
    description: 'Tutela das garantias constitucionais e legais asseguradas à pessoa com deficiência. Atuação em acessibilidade, inclusão, benefícios e defesa de direitos fundamentais nas esferas administrativa e judicial.',
    featured: false,
  },
  {
    icon: HeartPulse,
    title: 'Direito à Saúde',
    description: 'Medidas judiciais urgentes contra planos de saúde e entes públicos para fornecimento de medicamentos de alto custo, realização de tratamentos e cirurgias essenciais. Celeridade e precisão técnica.',
    featured: false,
  },
  {
    icon: Search,
    title: 'Atuações Incidentais',
    description: 'Pareceres jurídicos, consultoria especializada e intervenções estratégicas em processos em curso. Análise técnica independente para reversão de cenários desfavoráveis ou reforço de teses já apresentadas.',
    featured: false,
  }
];

export function PracticeAreas() {
  return (
    <section id="practice-areas" className="py-24 md:py-32 relative bg-[#070707] border-y border-primary/10">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
            <span className="text-primary text-sm font-medium tracking-[0.3em] uppercase mb-4 block">
              Áreas de Atuação
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-6">
              Expertise <span className="gold-gradient-text italic">Focada</span>
            </h2>
            <p className="text-foreground/70 font-light text-lg">
              Soluções jurídicas construídas com rigor técnico, estratégia e profundo 
              conhecimento da dinâmica dos tribunais.
            </p>
          </FadeIn>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {PRACTICES.map((practice, index) => (
            <StaggerItem key={index}>
              <div className={`group h-full p-8 border transition-all duration-500 hover:-translate-y-2 relative overflow-hidden
                ${practice.featured 
                  ? 'bg-card border-primary/25 hover:border-primary/60' 
                  : 'bg-card border-primary/10 hover:border-primary/35'
                }`}>
                <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {practice.featured && (
                  <div className="absolute top-0 right-0 w-12 h-[2px] bg-primary" />
                )}

                <practice.icon 
                  className={`w-9 h-9 mb-6 group-hover:scale-110 transition-transform duration-500
                    ${practice.featured ? 'text-primary' : 'text-primary/70'}`} 
                  strokeWidth={1.2} 
                />
                
                <h3 className={`text-xl font-serif mb-4 transition-colors duration-300
                  ${practice.featured ? 'text-foreground group-hover:text-primary' : 'text-foreground/90 group-hover:text-primary/80'}`}>
                  {practice.title}
                </h3>
                
                <p className="text-foreground/60 font-light leading-relaxed text-sm">
                  {practice.description}
                </p>

                <div className="mt-8 w-8 h-[1px] bg-primary/30 group-hover:w-full transition-all duration-700" />
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
}
