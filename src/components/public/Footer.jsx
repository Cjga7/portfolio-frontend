import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <Link to="/" className="font-display text-2xl font-medium">
              Studio
            </Link>
            <p className="mt-4 text-neutral-400 text-sm leading-relaxed">
              Arquitectura con propósito. Diseñando espacios que inspiran y transforman.
            </p>
          </div>

          <div>
            <h4 className="font-medium mb-4">Navegación</h4>
            <div className="flex flex-col gap-2">
              <Link to="/proyectos" className="text-neutral-400 hover:text-white transition-colors text-sm">
                Proyectos
              </Link>
              <Link to="/about" className="text-neutral-400 hover:text-white transition-colors text-sm">
                Sobre mí
              </Link>
              <Link to="/contacto" className="text-neutral-400 hover:text-white transition-colors text-sm">
                Contacto
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-4">Conectemos</h4>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="p-2 bg-neutral-800 hover:bg-neutral-700 transition-colors rounded-full"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="#" 
                className="p-2 bg-neutral-800 hover:bg-neutral-700 transition-colors rounded-full"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a 
                href="mailto:contacto@portfolio.com" 
                className="p-2 bg-neutral-800 hover:bg-neutral-700 transition-colors rounded-full"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-800">
          <p className="text-neutral-500 text-sm text-center">
            © {currentYear} Studio. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}