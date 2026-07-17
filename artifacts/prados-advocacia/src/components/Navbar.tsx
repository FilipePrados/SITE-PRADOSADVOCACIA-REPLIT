import { useScroll } from '@/hooks/use-scroll';
import { cn } from '@/lib/utils';
import logoImg from '@assets/logotipo_1784324287679.png';

const NAV_LINKS = [
  { name: 'Início', href: '#hero' },
  { name: 'O Escritório', href: '#about' },
  { name: 'Áreas de Atuação', href: '#practice-areas' },
  { name: 'Diferenciais', href: '#differentials' },
  { name: 'Trajetória', href: '#credentials' },
  { name: 'Contato', href: '#contact' },
];

export function Navbar() {
  const scrollY = useScroll();
  const isScrolled = scrollY > 50;

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled
          ? 'bg-background/90 backdrop-blur-md border-b border-primary/20 py-4 shadow-lg'
          : 'bg-transparent py-8'
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <a 
          href="#hero" 
          onClick={(e) => handleNavClick(e, '#hero')}
          className="flex items-center gap-3 group"
        >
          <img 
            src={logoImg} 
            alt="Prados Advocacia Logo" 
            className="h-12 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
            style={{ filter: 'brightness(1.1) contrast(1.3) saturate(1.1)' }}
          />
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm font-medium tracking-widest uppercase text-foreground/80 hover:text-primary transition-colors duration-300 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.name}
            </a>
          ))}
          
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="ml-4 px-6 py-2.5 border border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-sm tracking-widest uppercase"
          >
            Consulta
          </a>
        </div>
      </div>
    </nav>
  );
}
