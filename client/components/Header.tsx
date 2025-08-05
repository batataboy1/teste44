import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [dropdownTimeout, setDropdownTimeout] = useState<NodeJS.Timeout | null>(
    null,
  );

  const menCategories = [
    "Camisetas",
    "Regatas",
    "Calças Jeans",
    "Bermudas",
    "Jaquetas",
    "Calçados",
  ];

  const womenCategories = [
    "Vestidos",
    "Saias",
    "Blusas",
    "Croppeds",
    "Calças",
    "Calçados",
  ];

  const accessoriesCategories = [
    "Bolsas",
    "Cintos",
    "Óculos",
    "Relógios",
    "Joias",
    "Bonés",
  ];

  const handleDropdownEnter = (dropdown: string) => {
    if (dropdownTimeout) {
      clearTimeout(dropdownTimeout);
      setDropdownTimeout(null);
    }
    setActiveDropdown(dropdown);
  };

  const handleDropdownLeave = () => {
    const timeout = setTimeout(() => {
      setActiveDropdown(null);
    }, 150); // 150ms delay before hiding
    setDropdownTimeout(timeout);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-neutral-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <Logo size="md" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-neutral-700 hover:text-black transition-colors duration-200"
            >
              Início
            </Link>

            {/* Men's Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleDropdownEnter("men")}
              onMouseLeave={handleDropdownLeave}
            >
              <button className="flex items-center text-neutral-700 hover:text-black transition-colors duration-200">
                Roupas Masculinas
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>

              {activeDropdown === "men" && (
                <div
                  className="absolute top-full left-0 mt-1 w-48 bg-white border border-neutral-200 rounded-md shadow-lg z-50"
                  onMouseEnter={() => handleDropdownEnter("men")}
                  onMouseLeave={handleDropdownLeave}
                >
                  <div className="py-2">
                    {menCategories.map((category) => (
                      <Link
                        key={category}
                        to={`/masculino/${category.toLowerCase().replace(/\s+/g, "-")}`}
                        className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-black transition-colors duration-200"
                        onClick={() => setActiveDropdown(null)}
                      >
                        {category}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Women's Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleDropdownEnter("women")}
              onMouseLeave={handleDropdownLeave}
            >
              <button className="flex items-center text-neutral-700 hover:text-black transition-colors duration-200">
                Roupas Femininas
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>

              {activeDropdown === "women" && (
                <div
                  className="absolute top-full left-0 mt-1 w-48 bg-white border border-neutral-200 rounded-md shadow-lg z-50"
                  onMouseEnter={() => handleDropdownEnter("women")}
                  onMouseLeave={handleDropdownLeave}
                >
                  <div className="py-2">
                    {womenCategories.map((category) => (
                      <Link
                        key={category}
                        to={`/feminino/${category.toLowerCase().replace(/\s+/g, "-")}`}
                        className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-black transition-colors duration-200"
                        onClick={() => setActiveDropdown(null)}
                      >
                        {category}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Accessories Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleDropdownEnter("accessories")}
              onMouseLeave={handleDropdownLeave}
            >
              <button className="flex items-center text-neutral-700 hover:text-black transition-colors duration-200">
                Acessórios
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>

              {activeDropdown === "accessories" && (
                <div
                  className="absolute top-full left-0 mt-1 w-48 bg-white border border-neutral-200 rounded-md shadow-lg z-50"
                  onMouseEnter={() => handleDropdownEnter("accessories")}
                  onMouseLeave={handleDropdownLeave}
                >
                  <div className="py-2">
                    {accessoriesCategories.map((category) => (
                      <Link
                        key={category}
                        to={`/acessorios/${category.toLowerCase().replace(/\s+/g, "-")}`}
                        className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-black transition-colors duration-200"
                        onClick={() => setActiveDropdown(null)}
                      >
                        {category}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/sobre"
              className="text-neutral-700 hover:text-black transition-colors duration-200"
            >
              Sobre
            </Link>

            <Link
              to="/contato"
              className="text-neutral-700 hover:text-black transition-colors duration-200"
            >
              Contato
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-md text-neutral-700 hover:text-black hover:bg-neutral-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-neutral-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                to="/"
                className="block px-3 py-2 text-base font-medium text-neutral-700 hover:text-black hover:bg-neutral-50 rounded-md"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Início
              </Link>

              {/* Mobile Men's Categories */}
              <div className="px-3 py-2">
                <div className="text-base font-medium text-black mb-2">
                  Roupas Masculinas
                </div>
                <div className="pl-4 space-y-1">
                  {menCategories.map((category) => (
                    <Link
                      key={category}
                      to={`/masculino/${category.toLowerCase().replace(/\s+/g, "-")}`}
                      className="block py-1 text-sm text-neutral-600 hover:text-black"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {category}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Mobile Women's Categories */}
              <div className="px-3 py-2">
                <div className="text-base font-medium text-black mb-2">
                  Roupas Femininas
                </div>
                <div className="pl-4 space-y-1">
                  {womenCategories.map((category) => (
                    <Link
                      key={category}
                      to={`/feminino/${category.toLowerCase().replace(/\s+/g, "-")}`}
                      className="block py-1 text-sm text-neutral-600 hover:text-black"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {category}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Mobile Accessories Categories */}
              <div className="px-3 py-2">
                <div className="text-base font-medium text-black mb-2">
                  Acessórios
                </div>
                <div className="pl-4 space-y-1">
                  {accessoriesCategories.map((category) => (
                    <Link
                      key={category}
                      to={`/acessorios/${category.toLowerCase().replace(/\s+/g, "-")}`}
                      className="block py-1 text-sm text-neutral-600 hover:text-black"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {category}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to="/sobre"
                className="block px-3 py-2 text-base font-medium text-neutral-700 hover:text-black hover:bg-neutral-50 rounded-md"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Sobre
              </Link>

              <Link
                to="/contato"
                className="block px-3 py-2 text-base font-medium text-neutral-700 hover:text-black hover:bg-neutral-50 rounded-md"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contato
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
