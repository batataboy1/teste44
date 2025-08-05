import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-neutral-900 via-purple-900 to-pink-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Annyla Store</h3>
            <p className="text-neutral-300 text-sm leading-relaxed">
              Sua loja de roupas unissex com as últimas tendências da moda.
              Qualidade, estilo e conforto em cada peça.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-neutral-300 hover:text-white transition-colors duration-200"
                >
                  Início
                </Link>
              </li>
              <li>
                <Link
                  to="/sobre"
                  className="text-neutral-300 hover:text-white transition-colors duration-200"
                >
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link
                  to="/contato"
                  className="text-neutral-300 hover:text-white transition-colors duration-200"
                >
                  Contato
                </Link>
              </li>
              <li>
                <Link
                  to="/masculino"
                  className="text-neutral-300 hover:text-white transition-colors duration-200"
                >
                  Roupas Masculinas
                </Link>
              </li>
              <li>
                <Link
                  to="/feminino"
                  className="text-neutral-300 hover:text-white transition-colors duration-200"
                >
                  Roupas Femininas
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Políticas</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/politica-troca"
                  className="text-neutral-300 hover:text-white transition-colors duration-200"
                >
                  Política de Troca
                </Link>
              </li>
              <li>
                <Link
                  to="/politica-privacidade"
                  className="text-neutral-300 hover:text-white transition-colors duration-200"
                >
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link
                  to="/termos-uso"
                  className="text-neutral-300 hover:text-white transition-colors duration-200"
                >
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="text-neutral-300 hover:text-white transition-colors duration-200"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-neutral-400" />
                <span className="text-neutral-300 text-sm">
                  contato@annylastore.com
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-neutral-400" />
                <span className="text-neutral-300 text-sm">(11) 9999-9999</span>
              </div>
            </div>

            <div className="mt-6">
              <h5 className="text-sm font-semibold mb-3">Redes Sociais</h5>
              <div className="flex space-x-3">
                <a
                  href="#"
                  className="text-neutral-400 hover:text-white transition-colors duration-200"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="text-neutral-400 hover:text-white transition-colors duration-200"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="text-neutral-400 hover:text-white transition-colors duration-200"
                  aria-label="Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-neutral-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-neutral-400 text-sm">
              © 2024 Annyla Store. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link
                to="/politica-privacidade"
                className="text-neutral-400 hover:text-white text-sm transition-colors duration-200"
              >
                Privacidade
              </Link>
              <Link
                to="/termos-uso"
                className="text-neutral-400 hover:text-white text-sm transition-colors duration-200"
              >
                Termos
              </Link>
              <Link
                to="/cookies"
                className="text-neutral-400 hover:text-white text-sm transition-colors duration-200"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
