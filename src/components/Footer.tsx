import logo from '../assets/logoWhite.webp';
import { Instagram, Youtube, Music2 } from 'lucide-react';
import { useScrollToSection } from '../hooks/useScrollToSection';
import { PRIVACY_URL, SCHOOL_LEGAL, TERMS_URL } from '../legal';
import { IS_LANGUAGE_PAGE } from '../variant';

export default function Footer() {

  const { scrollToSection } = useScrollToSection();

  return (
    <footer className="bg-gradient-to-br from-cafe-navy to-cafe-blue text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="col-span-2">
            <img
              src={logo}
              alt="Café Idiomas"
              className="h-12 mb-4"
            />
            <p className="text-cafe-cream/80 leading-relaxed mb-4">
              Transformando vidas através do ensino de idiomas com qualidade, flexibilidade e paixão.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/escola.cafe.idiomas/" target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all" aria-label="Instagram da Café Idiomas">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.tiktok.com/@escola.cafe.idiomas" target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all" aria-label="TikTok da Café Idiomas">
                <Music2 className="w-5 h-5" />
              </a>
              <a href="https://www.youtube.com/@CafeIdiomas" target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all">
                <Youtube className="w-5 h-5" aria-label="YouTube da Café Idiomas" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Links Rápidos</h3>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-cafe-cream/80">
              <li><a href="#benefits" onClick={(e) => scrollToSection(e, '#benefits')} className="hover:text-cafe-coral transition-colors">Benefícios</a></li>
              <li><a href="#courses" onClick={(e) => scrollToSection(e, '#courses')} className="hover:text-cafe-coral transition-colors">Cursos</a></li>
              {!IS_LANGUAGE_PAGE && (
                <li><a href="#about" onClick={(e) => scrollToSection(e, '#about')} className="hover:text-cafe-coral transition-colors">Sobre Nós</a></li>
              )}
              <li><a href="#faq" onClick={(e) => scrollToSection(e, '#faq')} className="hover:text-cafe-coral transition-colors">FAQ</a></li>
              <li><a href="#testimonials" onClick={(e) => scrollToSection(e, '#testimonials')} className="hover:text-cafe-coral transition-colors">Depoimentos</a></li>
              <li><a href="#contact" onClick={(e) => scrollToSection(e, '#contact')} className="hover:text-cafe-coral transition-colors">Contato</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 border-t border-white/20 pt-8 text-center text-sm text-cafe-cream/80">
          <nav aria-label="Documentos legais" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="underline-offset-2 transition-colors hover:text-cafe-coral hover:underline">
              Política de Privacidade
            </a>
            <span aria-hidden="true">·</span>
            <a href={TERMS_URL} target="_blank" rel="noopener noreferrer" className="underline-offset-2 transition-colors hover:text-cafe-coral hover:underline">
              Termos de Uso do portal
            </a>
          </nav>
          <p>
            {SCHOOL_LEGAL.legalName} · CNPJ {SCHOOL_LEGAL.cnpj} · Escola 100% online ·{' '}
            <a href={`mailto:${SCHOOL_LEGAL.privacyEmail}`} className="underline-offset-2 hover:text-cafe-coral hover:underline">
              {SCHOOL_LEGAL.privacyEmail}
            </a>
          </p>
          {/* O ano do build pode diferir do ano do navegador na virada: não é erro de hidratação. */}
          <p suppressHydrationWarning>&copy; {new Date().getFullYear()} Café Idiomas. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}