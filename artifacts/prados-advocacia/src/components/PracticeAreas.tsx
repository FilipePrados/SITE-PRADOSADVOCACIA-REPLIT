import { FadeIn, StaggerContainer, StaggerItem } from './motion';
import { Briefcase, Building2, Scale, HeartPulse, UserCheck, Search } from 'lucide-react';

const PRACTICES = [
  {
    icon: Building2,
    title: 'Direito Empresarial',
    description: 'Assessoria consultiva e contenciosa focada na proteção e no crescimento sustentável de sua empresa. Estruturação societária, contratos complexos e resolução de conflitos.'
  },
  {
    icon: Briefcase,
    title: 'Direito Tributário',
    description: 'Planejamento e defesa tributária. Mitigação de riscos, recuperação de créditos e atuação contenciosa em instâncias administrativas e judiciais.'
  },
  {
    icon: UserCheck,
    title: 'BPC/LOAS',
    description: 'Atuação especializada na obtenção do Benefício de Prestação Continuada. Superamos as barreiras administrativas e judiciais para garantir o seu direito.'
  },
  {
    icon: Scale,
    title: 'Direitos da Pessoa com Deficiência',
    description: 'Defesa intransigente das garantias constitucionais e legais, assegurando acessibilidade, inclusão e o respeito irrestrito aos direitos da pessoa com deficiência.'
  },
  {
    icon: HeartPulse,
    title: 'Direito à Saúde',
    description: 'Medidas de urgência contra planos de saúde e o Estado para fornecimento de medicamentos de alto custo, tratamentos e cirurgias essenciais.'
  },
  {
    icon: Search,
    title: 'Atuações Incidentais',
    description: 'Consultoria jurídica de alta complexidade e emissão de pareceres. Intervenções estratégicas em processos já em curso para reverter cenários desfavoráveis.'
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
              Oferecemos soluções jurídicas personalizadas em áreas críticas, 
              combinando rigor técnico com a vivência dos corredores dos tribunais.
            </p>
          </FadeIn>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRACTICES.map((practice, index) => (
            <StaggerItem key={index}>
              <div className="group h-full p-8 bg-card border border-primary/10 hover:border-primary/40 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <practice.icon className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform duration-500" strokeWidth={1.5} />
                
                <h3 className="text-xl font-serif text-foreground mb-4">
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
