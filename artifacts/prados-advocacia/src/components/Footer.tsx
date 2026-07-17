import logoImg from '@assets/logotipo_1784324287679.png';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#030303] pt-20 pb-10 border-t border-primary/20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 mb-16">
          <div className="flex-shrink-0">
            <img 
              src={logoImg} 
              alt="Prados Advocacia" 
              className="h-20 w-auto opacity-90"
              style={{ filter: 'brightness(1.1) contrast(1.2) saturate(1.1)' }}
            />
          </div>
          
          <div className="text-center md:text-right">
            <p className="font-serif text-xl gold-gradient-text italic mb-2">
              Estratégia Jurídica. Resultados Reais.
            </p>
            <p className="text-foreground/50 text-sm tracking-widest uppercase">
              Confiança que Gera Valor
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-10 border-t border-white/5 text-sm text-foreground/40 font-light">
          <div className="text-center md:text-left">
            <p>&copy; {year} Prados Advocacia.</p>
            <p>Todos os direitos reservados.</p>
          </div>
          
          <div className="text-center md:text-left">
            <p className="text-foreground/60 mb-1">Dr. Filipe Leon Prados</p>
            <p>OAB/PR 132.838</p>
          </div>

          <div className="text-center">
            <p>Rua Matos Costa, Centro</p>
            <p>Porto União — PR, Brasil</p>
          </div>

          <div className="text-center md:text-right space-y-1">
            <a 
              href="https://instagram.com/prados.advocacia" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block hover:text-primary transition-colors"
            >
              @prados.advocacia
            </a>
            <a href="mailto:filipe.prados@pradosadvocacia.com.br" className="block hover:text-primary transition-colors">
              filipe.prados@pradosadvocacia.com.br
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
