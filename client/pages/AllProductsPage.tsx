import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Star, Filter, Grid, List } from "lucide-react";

type CategoryTab = "masculino" | "feminino";

const allMaleProducts = [
  {
    id: 1,
    name: "Camiseta Básica Masculina",
    description: "Camiseta confortável e versátil para o dia a dia",
    price: "R$ 0,00",
    image: "/placeholder.svg",
    category: "Camisetas",
  },
  {
    id: 2,
    name: "Calça Jeans Masculina",
    description: "Calça jeans moderna com corte slim",
    price: "R$ 0,00",
    image: "/placeholder.svg",
    category: "Calças",
  },
  {
    id: 3,
    name: "Jaqueta Bomber Masculina",
    description: "Jaqueta bomber estilosa para looks casuais",
    price: "R$ 0,00",
    image: "/placeholder.svg",
    category: "Jaquetas",
  },
  {
    id: 4,
    name: "Regata Fitness Masculina",
    description: "Regata para treinos e atividades físicas",
    price: "R$ 0,00",
    image: "/placeholder.svg",
    category: "Regatas",
  },
  {
    id: 5,
    name: "Bermuda Cargo Masculina",
    description: "Bermuda cargo com bolsos funcionais",
    price: "R$ 0,00",
    image: "/placeholder.svg",
    category: "Bermudas",
  },
  {
    id: 6,
    name: "Tênis Casual Masculino",
    description: "Tênis confortável para o dia a dia",
    price: "R$ 0,00",
    image: "/placeholder.svg",
    category: "Calçados",
  },
];

const allFemaleProducts = [
  {
    id: 7,
    name: "Vestido Floral Feminino",
    description: "Vestido feminino com estampa floral delicada",
    price: "R$ 0,00",
    image: "/placeholder.svg",
    category: "Vestidos",
  },
  {
    id: 8,
    name: "Blusa Cropped Feminina",
    description: "Blusa cropped moderna e confortável",
    price: "R$ 0,00",
    image: "/placeholder.svg",
    category: "Blusas",
  },
  {
    id: 9,
    name: "Saia Midi Feminina",
    description: "Saia midi elegante para diversas ocasiões",
    price: "R$ 0,00",
    image: "/placeholder.svg",
    category: "Saias",
  },
  {
    id: 10,
    name: "Calça Legging Feminina",
    description: "Calça legging com modelagem ajustada",
    price: "R$ 0,00",
    image: "/placeholder.svg",
    category: "Calças",
  },
  {
    id: 11,
    name: "Top Cropped Feminino",
    description: "Top cropped ideal para looks descontraídos",
    price: "R$ 0,00",
    image: "/placeholder.svg",
    category: "Croppeds",
  },
  {
    id: 12,
    name: "Sandália Feminina",
    description: "Sandália elegante para diversas ocasiões",
    price: "R$ 0,00",
    image: "/placeholder.svg",
    category: "Calçados",
  },
];

export default function AllProductsPage() {
  const [activeTab, setActiveTab] = useState<CategoryTab>("masculino");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const getCurrentProducts = () => {
    return activeTab === "masculino" ? allMaleProducts : allFemaleProducts;
  };

  const getCurrentCategoryInfo = () => {
    if (activeTab === "masculino") {
      return {
        title: "Roupas Masculinas",
        description:
          "Descubra nossa coleção masculina completa com peças modernas e versáteis para o homem contemporâneo.",
        count: allMaleProducts.length,
      };
    } else {
      return {
        title: "Roupas Femininas",
        description:
          "Explore nossa coleção feminina com peças elegantes e confortáveis que valorizam sua personalidade.",
        count: allFemaleProducts.length,
      };
    }
  };

  const categoryInfo = getCurrentCategoryInfo();
  const products = getCurrentProducts();

  return (
    <>
      <Helmet>
        <title>
          Todos os Produtos - Annyla Store | Roupas Masculinas e Femininas
        </title>
        <meta
          name="description"
          content="Confira todos os produtos da Annyla Store. Roupas masculinas e femininas com qualidade superior e estilo único. Encontre sua peça ideal."
        />
        <meta
          name="keywords"
          content="todos produtos, roupas masculinas, roupas femininas, moda, annyla store"
        />
        <meta property="og:title" content="Todos os Produtos - Annyla Store" />
        <meta
          property="og:description"
          content="Confira todos os produtos da Annyla Store com qualidade e estilo únicos."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Header */}
        <section className="bg-neutral-50 py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-black mb-4 text-center">
              Todos os Produtos
            </h1>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto text-center">
              Explore toda nossa coleção de moda unissex. Qualidade, estilo e
              conforto em cada peça.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Sidebar with Tabs */}
              <div className="lg:w-64 flex-shrink-0">
                <div className="bg-neutral-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-black mb-4">
                    Categorias
                  </h3>

                  <div className="space-y-2">
                    <button
                      onClick={() => setActiveTab("masculino")}
                      className={`w-full text-left px-4 py-3 rounded-md transition-colors duration-200 font-medium ${
                        activeTab === "masculino"
                          ? "bg-black text-white"
                          : "bg-white text-neutral-700 hover:bg-neutral-100 border border-neutral-200"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span>Roupas Masculinas</span>
                        <span className="text-sm opacity-75">
                          ({allMaleProducts.length})
                        </span>
                      </div>
                    </button>

                    <button
                      onClick={() => setActiveTab("feminino")}
                      className={`w-full text-left px-4 py-3 rounded-md transition-colors duration-200 font-medium ${
                        activeTab === "feminino"
                          ? "bg-black text-white"
                          : "bg-white text-neutral-700 hover:bg-neutral-100 border border-neutral-200"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span>Roupas Femininas</span>
                        <span className="text-sm opacity-75">
                          ({allFemaleProducts.length})
                        </span>
                      </div>
                    </button>
                  </div>

                  {/* Mobile Category Info */}
                  <div className="mt-6 lg:hidden">
                    <h4 className="font-medium text-black mb-2">
                      {categoryInfo.title}
                    </h4>
                    <p className="text-sm text-neutral-600">
                      {categoryInfo.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Products Area */}
              <div className="flex-1">
                {/* Category Header */}
                <div className="hidden lg:block mb-8">
                  <h2 className="text-2xl font-bold text-black mb-2">
                    {categoryInfo.title}
                  </h2>
                  <p className="text-neutral-600">{categoryInfo.description}</p>
                </div>

                {/* Filters and View Toggle */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-2 px-4 py-2 border border-neutral-300 rounded-md hover:bg-neutral-50 transition-colors">
                      <Filter className="h-4 w-4" />
                      <span>Filtros</span>
                    </button>
                    <span className="text-sm text-neutral-600">
                      {products.length} produtos encontrados
                    </span>
                  </div>

                  <div className="flex items-center space-x-4">
                    <select className="px-3 py-2 border border-neutral-300 rounded-md text-sm focus:ring-2 focus:ring-black focus:border-transparent">
                      <option>Mais Populares</option>
                      <option>Menor Preço</option>
                      <option>Maior Preço</option>
                      <option>Mais Recentes</option>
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

                {/* Products Grid */}
                <div
                  className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}
                >
                  {products.map((product) => (
                    <div
                      key={product.id}
                      className={`group cursor-pointer ${viewMode === "list" ? "flex space-x-4" : ""}`}
                    >
                      <div
                        className={`relative overflow-hidden rounded-lg bg-neutral-100 ${viewMode === "list" ? "w-48 h-48 flex-shrink-0" : "aspect-w-1 aspect-h-1 w-full mb-4"}`}
                      >
                        <img
                          src={product.image}
                          alt={`${product.name} - ${product.description} na Annyla Store`}
                          className={`object-cover object-center group-hover:opacity-75 transition-opacity duration-200 ${viewMode === "list" ? "w-full h-full" : "h-80 w-full"}`}
                          loading="lazy"
                        />
                      </div>

                      <div className={viewMode === "list" ? "flex-1" : ""}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-neutral-500 uppercase tracking-wide">
                            {product.category}
                          </span>
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className="h-4 w-4 text-yellow-400 fill-current"
                              />
                            ))}
                          </div>
                        </div>

                        <h3 className="text-lg font-medium text-black group-hover:text-neutral-600 transition-colors duration-200 mb-2">
                          {product.name}
                        </h3>

                        <p className="text-sm text-neutral-600 mb-3">
                          {product.description}
                        </p>

                        <p className="text-lg font-bold text-black">
                          {product.price}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Load More Button */}
                <div className="text-center mt-12">
                  <button className="bg-black text-white px-8 py-3 rounded-md hover:bg-neutral-800 transition-colors duration-200 font-medium">
                    Carregar Mais Produtos
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
