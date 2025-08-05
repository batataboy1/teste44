import { useParams } from "react-router-dom";
import { ShoppingBag, ArrowRight, MessageCircle } from "lucide-react";
import CategoryPage from "./CategoryPage";

interface CategoryPlaceholderProps {
  category: string;
  title?: string;
}

export default function CategoryPlaceholder({
  category,
  title,
}: CategoryPlaceholderProps) {
  const { subcategory } = useParams();

  // Use CategoryPage for main categories
  if (
    category === "masculino" ||
    category === "feminino" ||
    category === "acessorios"
  ) {
    return (
      <CategoryPage
        category={category as "masculino" | "feminino" | "acessorios"}
      />
    );
  }

  const getPageInfo = () => {
    if (title) {
      return {
        title,
        description:
          "Esta página está sendo preparada com carinho para você. Em breve teremos todo o conteúdo disponível.",
        suggestions: [
          "Visite nossa página inicial para conhecer nossos produtos em destaque",
          "Entre em contato conosco para mais informações",
          "Siga nossas redes sociais para acompanhar as novidades",
        ],
      };
    }

    switch (category) {
      case "masculino":
        return {
          title: subcategory
            ? `${subcategory.charAt(0).toUpperCase() + subcategory.slice(1).replace(/-/g, " ")} Masculino`
            : "Roupas Masculinas",
          description:
            "Nossa coleção masculina está sendo preparada com as últimas tendências em moda. Peças versáteis e modernas para o homem contemporâneo.",
          suggestions: [
            "Explore nossa página inicial para ver produtos em destaque",
            "Confira também nossa seção feminina",
            "Entre em contato para ser notificado sobre novos lançamentos",
          ],
        };

      case "feminino":
        return {
          title: subcategory
            ? `${subcategory.charAt(0).toUpperCase() + subcategory.slice(1).replace(/-/g, " ")} Feminino`
            : "Roupas Femininas",
          description:
            "Nossa coleção feminina está sendo cuidadosamente curada com peças elegantes e confortáveis. Moda que traduz personalidade e estilo.",
          suggestions: [
            "Visite nossa página inicial para conhecer produtos disponíveis",
            "Confira também nossa seção masculina",
            "Cadastre-se para receber novidades em primeira mão",
          ],
        };

      case "todos":
        return {
          title: "Todos os Produtos",
          description:
            "Nosso catálogo completo está sendo organizado para oferecer a melhor experiência de navegação. Em breve você terá acesso a toda nossa coleção.",
          suggestions: [
            "Confira os produtos em destaque na página inicial",
            "Navegue pelas categorias masculina e feminina",
            "Entre em contato para atendimento personalizado",
          ],
        };

      default:
        return {
          title: "Página em Construção",
          description:
            "Esta seção está sendo preparada com muito cuidado. Em breve teremos todo o conteúdo disponível para você.",
          suggestions: [
            "Volte à página inicial para explorar nossos produtos",
            "Entre em contato conosco para mais informações",
            "Acompanhe nossas redes sociais para novidades",
          ],
        };
    }
  };

  const pageInfo = getPageInfo();

  return (
    <div className="min-h-screen bg-white">
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <ShoppingBag className="h-16 w-16 text-neutral-400 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-black mb-6">
              {pageInfo.title}
            </h1>
            <p className="text-lg md:text-xl text-neutral-600 leading-relaxed max-w-2xl mx-auto">
              {pageInfo.description}
            </p>
          </div>

          <div className="bg-neutral-50 rounded-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold text-black mb-6">
              Enquanto isso, você pode:
            </h2>
            <div className="space-y-4">
              {pageInfo.suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center space-x-3 text-neutral-700"
                >
                  <ArrowRight className="h-5 w-5 text-neutral-400 flex-shrink-0" />
                  <span>{suggestion}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/"
              className="bg-black text-white px-8 py-3 rounded-md hover:bg-neutral-800 transition-colors duration-200 font-medium"
            >
              Voltar ao Início
            </a>
            <a
              href="/contato"
              className="border border-black text-black px-8 py-3 rounded-md hover:bg-black hover:text-white transition-colors duration-200 font-medium inline-flex items-center space-x-2"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Entre em Contato</span>
            </a>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-black text-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Fique por Dentro</h2>
          <p className="text-neutral-300 mb-8">
            Cadastre-se em nossa newsletter e seja o primeiro a saber sobre
            novos produtos, promoções exclusivas e tendências de moda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Seu melhor e-mail"
              className="flex-1 px-4 py-3 rounded-md text-black focus:ring-2 focus:ring-white focus:outline-none"
            />
            <button className="bg-white text-black px-6 py-3 rounded-md hover:bg-neutral-200 transition-colors duration-200 font-medium">
              Cadastrar
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
