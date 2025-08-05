import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Filter, Grid, List, Star, Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";

interface CategoryPageProps {
  category: "masculino" | "feminino" | "acessorios";
}

const mockProducts = [
  {
    id: 1,
    name: "Camiseta Básica Premium",
    description: "Camiseta 100% algodão com qualidade superior",
    price: "R$ 0,00",
    originalPrice: "R$ 0,00",
    image: "/placeholder.svg",
    rating: 4.8,
    reviews: 124,
    isNew: true,
    isSale: false,
  },
  {
    id: 2,
    name: "Calça Jeans Slim Fit",
    description: "Calça jeans com modelagem moderna e confortável",
    price: "R$ 0,00",
    originalPrice: "R$ 0,00",
    image: "/placeholder.svg",
    rating: 4.6,
    reviews: 89,
    isNew: false,
    isSale: true,
  },
  {
    id: 3,
    name: "Jaqueta Bomber Unissex",
    description: "Jaqueta versátil para looks casuais",
    price: "R$ 0,00",
    originalPrice: "R$ 0,00",
    image: "/placeholder.svg",
    rating: 4.9,
    reviews: 67,
    isNew: true,
    isSale: false,
  },
  {
    id: 4,
    name: "Vestido Floral Elegante",
    description: "Vestido feminino com estampa delicada",
    price: "R$ 0,00",
    originalPrice: "R$ 0,00",
    image: "/placeholder.svg",
    rating: 4.7,
    reviews: 156,
    isNew: false,
    isSale: false,
  },
  {
    id: 5,
    name: "Relógio Minimalista",
    description: "Relógio unissex com design clean",
    price: "R$ 0,00",
    originalPrice: "R$ 0,00",
    image: "/placeholder.svg",
    rating: 4.5,
    reviews: 234,
    isNew: false,
    isSale: true,
  },
  {
    id: 6,
    name: "Bolsa de Couro Sintético",
    description: "Bolsa elegante para o dia a dia",
    price: "R$ 0,00",
    originalPrice: "R$ 0,00",
    image: "/placeholder.svg",
    rating: 4.8,
    reviews: 98,
    isNew: true,
    isSale: false,
  },
];

export default function CategoryPage({ category }: CategoryPageProps) {
  const { subcategory } = useParams();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("featured");

  const getCategoryInfo = () => {
    const baseInfo = {
      masculino: {
        title: "Roupas Masculinas",
        description:
          "Descubra nossa coleção masculina com peças modernas e versáteis. Camisetas, calças jeans, jaquetas e muito mais para o homem contemporâneo.",
        keywords:
          "roupas masculinas, camisetas masculinas, calças jeans, jaquetas masculinas, moda masculina",
        h1: "Roupas Masculinas - Estilo e Qualidade",
        metaDescription:
          "Compre roupas masculinas na Annyla Store. Camisetas, calças jeans, jaquetas e acessórios com qualidade e estilo. Entrega rápida e segura.",
      },
      feminino: {
        title: "Roupas Femininas",
        description:
          "Explore nossa coleção feminina com vestidos elegantes, blusas modernas, calças e acessórios. Moda feminina que valoriza sua personalidade.",
        keywords:
          "roupas femininas, vestidos, blusas femininas, moda feminina, saias",
        h1: "Roupas Femininas - Elegância e Estilo",
        metaDescription:
          "Descubra as melhores roupas femininas na Annyla Store. Vestidos, blusas, saias e acessórios para mulheres modernas. Qualidade garantida.",
      },
      acessorios: {
        title: "Acessórios",
        description:
          "Complete seu look com nossos acessórios únicos. Bolsas, relógios, óculos, cintos e joias para finalizar seu estilo com perfeição.",
        keywords: "acessórios, bolsas, relógios, óculos, cintos, joias",
        h1: "Acessórios - Complete Seu Estilo",
        metaDescription:
          "Encontre os melhores acessórios na Annyla Store. Bolsas, relógios, óculos e joias para complementar seu look com estilo.",
      },
    };

    const info = baseInfo[category];

    if (subcategory) {
      const subcategoryName =
        subcategory.charAt(0).toUpperCase() +
        subcategory.slice(1).replace(/-/g, " ");
      return {
        ...info,
        title: `${subcategoryName} - ${info.title}`,
        h1: `${subcategoryName} ${category === "masculino" ? "Masculino" : category === "feminino" ? "Feminino" : ""}`,
        metaDescription: `Compre ${subcategoryName.toLowerCase()} na Annyla Store. Qualidade, estilo e preços especiais. Entrega rápida e segura.`,
      };
    }

    return info;
  };

  const categoryInfo = getCategoryInfo();

  return (
    <>
      <Helmet>
        <title>{categoryInfo.title} | Annyla Store</title>
        <meta name="description" content={categoryInfo.metaDescription} />
        <meta name="keywords" content={categoryInfo.keywords} />
        <meta
          property="og:title"
          content={`${categoryInfo.title} | Annyla Store`}
        />
        <meta
          property="og:description"
          content={categoryInfo.metaDescription}
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Category Header */}
        <section className="bg-neutral-50 py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-black mb-4">
              {categoryInfo.h1}
            </h1>
            <p className="text-lg text-neutral-600 max-w-3xl">
              {categoryInfo.description}
            </p>
          </div>
        </section>

        {/* Filters and Sort */}
        <section className="bg-white border-b border-neutral-200 py-4 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-4">
                <button className="flex items-center space-x-2 px-4 py-2 border border-neutral-300 rounded-md hover:bg-neutral-50 transition-colors">
                  <Filter className="h-4 w-4" />
                  <span>Filtros</span>
                </button>
                <span className="text-sm text-neutral-600">
                  {mockProducts.length} produtos encontrados
                </span>
              </div>

              <div className="flex items-center space-x-4">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border border-neutral-300 rounded-md text-sm focus:ring-2 focus:ring-black focus:border-transparent"
                >
                  <option value="featured">Em Destaque</option>
                  <option value="price-low">Menor Preço</option>
                  <option value="price-high">Maior Preço</option>
                  <option value="newest">Mais Recentes</option>
                  <option value="rating">Melhor Avaliado</option>
                </select>

                <div className="flex border border-neutral-300 rounded-md">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 ${viewMode === "grid" ? "bg-black text-white" : "text-neutral-600 hover:bg-neutral-50"}`}
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 ${viewMode === "list" ? "bg-black text-white" : "text-neutral-600 hover:bg-neutral-50"}`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div
              className={`grid gap-8 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"}`}
            >
              {mockProducts.map((product) => (
                <div
                  key={product.id}
                  className={`group cursor-pointer ${viewMode === "list" ? "flex space-x-6" : ""}`}
                >
                  <div
                    className={`relative overflow-hidden rounded-lg bg-neutral-100 ${viewMode === "list" ? "w-48 h-48 flex-shrink-0" : "aspect-w-1 aspect-h-1 w-full mb-4"}`}
                  >
                    {product.isNew && (
                      <span className="absolute top-2 left-2 bg-black text-white text-xs px-2 py-1 rounded z-10">
                        Novo
                      </span>
                    )}
                    {product.isSale && (
                      <span className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded z-10">
                        Oferta
                      </span>
                    )}
                    <img
                      src={product.image}
                      alt={`${product.name} - ${categoryInfo.title} na Annyla Store`}
                      className={`object-cover object-center group-hover:opacity-75 transition-opacity duration-200 ${viewMode === "list" ? "w-full h-full" : "h-80 w-full"}`}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black bg-opacity-20">
                      <div className="flex space-x-2">
                        <button className="bg-white text-black p-2 rounded-full hover:bg-neutral-100 transition-colors">
                          <Heart className="h-4 w-4" />
                        </button>
                        <button className="bg-white text-black p-2 rounded-full hover:bg-neutral-100 transition-colors">
                          <ShoppingBag className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className={viewMode === "list" ? "flex-1" : ""}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-neutral-300"}`}
                          />
                        ))}
                        <span className="ml-2 text-sm text-neutral-600">
                          ({product.reviews})
                        </span>
                      </div>
                    </div>

                    <h3 className="text-lg font-medium text-black group-hover:text-neutral-600 transition-colors duration-200 mb-2">
                      {product.name}
                    </h3>

                    <p className="text-sm text-neutral-600 mb-3">
                      {product.description}
                    </p>

                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-black">
                        {product.price}
                      </span>
                      {product.isSale && (
                        <span className="text-sm text-neutral-500 line-through">
                          {product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SEO Content */}
        <section className="bg-neutral-50 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-black mb-6">
              Por que escolher {categoryInfo.title} na Annyla Store?
            </h2>
            <div className="prose prose-lg text-neutral-600">
              <p>
                Na Annyla Store, você encontra as melhores{" "}
                {categoryInfo.title.toLowerCase()} com qualidade superior e
                designs únicos. Nossa curadoria especial garante que cada peça
                combine estilo, conforto e durabilidade.
              </p>
              <p>
                Oferecemos uma ampla variedade de opções para todos os estilos e
                ocasiões, sempre com foco na qualidade e satisfação dos nossos
                clientes. Compre com confiança e receba em casa com entrega
                rápida e segura.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
