import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href: string;
}

export function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  const getBreadcrumbs = (): BreadcrumbItem[] => {
    const breadcrumbs: BreadcrumbItem[] = [{ label: "Início", href: "/" }];

    let currentPath = "";

    pathnames.forEach((pathname, index) => {
      currentPath += `/${pathname}`;

      let label = pathname;

      // Convert URL segments to readable labels
      switch (pathname) {
        case "masculino":
          label = "Roupas Masculinas";
          break;
        case "feminino":
          label = "Roupas Femininas";
          break;
        case "acessorios":
          label = "Acessórios";
          break;
        case "sobre":
          label = "Sobre";
          break;
        case "contato":
          label = "Contato";
          break;
        case "produtos":
          label = "Todos os Produtos";
          break;
        case "camisetas":
          label = "Camisetas";
          break;
        case "regatas":
          label = "Regatas";
          break;
        case "calcas-jeans":
          label = "Calças Jeans";
          break;
        case "bermudas":
          label = "Bermudas";
          break;
        case "jaquetas":
          label = "Jaquetas";
          break;
        case "calcados":
          label = "Calçados";
          break;
        case "vestidos":
          label = "Vestidos";
          break;
        case "saias":
          label = "Saias";
          break;
        case "blusas":
          label = "Blusas";
          break;
        case "croppeds":
          label = "Croppeds";
          break;
        case "calcas":
          label = "Calças";
          break;
        case "bolsas":
          label = "Bolsas";
          break;
        case "cintos":
          label = "Cintos";
          break;
        case "oculos":
          label = "Óculos";
          break;
        case "relogios":
          label = "Relógios";
          break;
        case "joias":
          label = "Joias";
          break;
        case "bones":
          label = "Bonés";
          break;
        default:
          // Convert kebab-case to title case
          label = pathname
            .split("-")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");
      }

      breadcrumbs.push({
        label,
        href: currentPath,
      });
    });

    return breadcrumbs;
  };

  const breadcrumbs = getBreadcrumbs();

  // Don't show breadcrumbs on homepage
  if (pathnames.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Breadcrumb"
      className="bg-neutral-50 border-b border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <ol className="flex items-center space-x-2 text-sm">
          {breadcrumbs.map((breadcrumb, index) => (
            <li key={breadcrumb.href} className="flex items-center">
              {index === 0 && (
                <Home className="h-4 w-4 mr-1 text-neutral-500" />
              )}

              {index === breadcrumbs.length - 1 ? (
                <span className="text-black font-medium" aria-current="page">
                  {breadcrumb.label}
                </span>
              ) : (
                <>
                  <Link
                    to={breadcrumb.href}
                    className="text-neutral-600 hover:text-black transition-colors duration-200"
                  >
                    {breadcrumb.label}
                  </Link>
                  <ChevronRight className="h-4 w-4 mx-2 text-neutral-400" />
                </>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
