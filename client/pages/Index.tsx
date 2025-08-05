import { Link } from "react-router-dom";
import { ShoppingBag, Star, Truck, Shield, RotateCcw } from "lucide-react";
import { Helmet } from "react-helmet-async";

const maleProducts = [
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
];

const femaleProducts = [
  {
    id: 4,
    name: "Vestido Floral Feminino",
    description: "Vestido feminino com estampa floral delicada",
    price: "R$ 0,00",
    image: "/placeholder.svg",
    category: "Vestidos",
  },
  {
    id: 5,
    name: "Blusa Cropped Feminina",
    description: "Blusa cropped moderna e confortável",
    price: "R$ 0,00",
    image: "/placeholder.svg",
    category: "Blusas",
  },
  {
    id: 6,
    name: "Saia Midi Feminina",
    description: "Saia midi elegante para diversas ocasiões",
    price: "R$ 0,00",
    image: "/placeholder.svg",
    category: "Saias",
  },
];

const benefits = [
  {
    icon: Truck,
    title: "Frete Grátis",
    description: "Acima de R$ 200",
  },
  {
    icon: RotateCcw,
    title: "Troca Fácil",
    description: "30 dias para trocar",
  },
  {
    icon: Shield,
    title: "Compra Segura",
    description: "Seus dados protegidos",
  },
];

export default function Index() {
  return (
    <>
      <Helmet>
        <title>
          Annyla Store - Moda Unissex de Qualidade | Roupas Masculinas e
          Femininas
        </title>
        <meta
          name="description"
          content="Descubra a Annyla Store: sua loja de moda unissex com roupas masculinas, femininas e acessórios. Qualidade, estilo e conforto em cada peça. Entrega rápida e segura."
        />
        <meta
          name="keywords"
          content="moda unissex, roupas masculinas, roupas femininas, acessórios, loja online, Annyla Store"
        />
        <meta
          property="og:title"
          content="Annyla Store - Moda Unissex de Qualidade"
        />
        <meta
          property="og:description"
          content="Sua loja de moda unissex com as últimas tendências. Roupas masculinas, femininas e acessórios com qualidade superior."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://annylastore.com/" />
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-purple-50 via-pink-50 to-amber-50 py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Background Clothing Elements */}
          <div className="absolute inset-0 opacity-10 text-black bg-white">
            {/* T-shirt */}
            <div className="absolute top-10 left-10 transform rotate-12">
              <svg
                width="60"
                height="60"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-neutral-400"
              >
                <path d="M20.84 12.01L19 10.5V8.5c0-.28-.22-.5-.5-.5h-2c0-1.66-1.34-3-3-3h-2c-1.66 0-3 1.34-3 3h-2c-.28 0-.5.22-.5.5v2l-1.84 1.51c-.21.17-.21.47 0 .64L6 11.5v7c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2v-7l1.84-1.35c.21-.17.21-.47 0-.64zM18 11v7.5c0 .28-.22.5-.5.5h-11c-.28 0-.5-.22-.5-.5V11l1.5-1.25V18.5c0 .28.22.5.5.5s.5-.22.5-.5V9.75L10 9h4l1 .75V18.5c0 .28.22.5.5.5s.5-.22.5-.5V9.75L18 11z" />
              </svg>
            </div>

            {/* Dress */}
            <div className="absolute top-16 right-16 transform -rotate-6">
              <svg
                width="50"
                height="50"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-neutral-400"
              >
                <path d="M15.5 8.5c.83 0 1.5-.67 1.5-1.5S16.33 5.5 15.5 5.5 14 6.17 14 7s.67 1.5 1.5 1.5zM8.5 8.5C9.33 8.5 10 7.83 10 7S9.33 5.5 8.5 5.5 7 6.17 7 7s.67 1.5 1.5 1.5zM12 2C9.24 2 7 4.24 7 7v2H5v11h14V9h-2V7c0-2.76-2.24-5-5-5z" />
              </svg>
            </div>

            {/* Pants */}
            <div className="absolute bottom-32 left-20 transform rotate-45">
              <svg
                width="45"
                height="45"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-neutral-300"
              >
                <path d="M8 2h8v7.5l-2 12h-4l-2-12V2z" />
              </svg>
            </div>

            {/* Jacket */}
            <div className="absolute bottom-20 right-24 transform -rotate-12">
              <svg
                width="55"
                height="55"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-neutral-300"
              >
                <path d="M12 2C9.24 2 7 4.24 7 7v1H5v12h14V8h-2V7c0-2.76-2.24-5-5-5zm0 2c1.66 0 3 1.34 3 3v1H9V7c0-1.66 1.34-3 3-3z" />
              </svg>
            </div>

            {/* Additional small clothing items */}
            <div className="absolute top-32 left-1/4 transform rotate-90">
              <svg
                width="35"
                height="35"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-neutral-400"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>

            <div className="absolute bottom-40 right-1/4 transform -rotate-45">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-neutral-300"
              >
                <path d="M19 7h-2V6c0-2.76-2.24-5-5-5S7 3.24 7 6v1H5c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v1H9V6zm10 13H5V9h2v1c0 .55.45 1 1 1s1-.45 1-1V9h6v1c0 .55.45 1 1 1s1-.45 1-1V9h2v10z" />
              </svg>
            </div>

            <div className="absolute top-24 right-32 transform rotate-30">
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-neutral-400"
              >
                <circle cx="12" cy="12" r="10" />
              </svg>
            </div>

            <div className="absolute bottom-16 left-32 transform -rotate-30">
              <svg
                width="42"
                height="42"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-neutral-300"
              >
                <path d="M6 2v20h12V2H6zm10 18H8V4h8v16z" />
              </svg>
            </div>
          </div>

          {/* Content with higher z-index */}
          <div className="relative z-10 max-w-7xl mx-auto text-center bg-gradient-to-r from-purple-100/80 via-pink-100/80 to-amber-100/80 backdrop-blur-sm rounded-2xl pb-6 pt-2 -mt-0.5 shadow-xl border border-white/20">
            <h1 className="text-4xl md:text-6xl font-bold text-black mb-6 pt-5.5">
              Moda Unissex
              <span className="block text-neutral-600">que Você Vai Amar</span>
            </h1>
            <p className="text-lg md:text-xl text-neutral-600 mb-8 max-w-2xl mx-auto">
              Descubra as últimas tendências em roupas masculinas e femininas.
              Qualidade, estilo e conforto em cada peça da Annyla Store.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/feminino"
                className="bg-gradient-to-r from-slate-700 to-slate-900 text-white px-8 py-3 rounded-lg hover:from-slate-800 hover:to-black transition-all duration-200 font-medium shadow-lg transform hover:scale-105"
              >
                Ver Coleção Feminina
              </Link>
              <Link
                to="/masculino"
                className="bg-gradient-to-r from-neutral-800 to-stone-900 text-white px-8 py-3 rounded-lg hover:from-neutral-900 hover:to-black transition-all duration-200 font-medium shadow-lg transform hover:scale-105"
              >
                Ver Coleção Masculina
              </Link>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-12 bg-gradient-to-r from-white via-purple-50/30 to-white border-b border-purple-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center space-x-4"
                >
                  <benefit.icon className="h-8 w-8 text-neutral-600" />
                  <div>
                    <h3 className="font-semibold text-black">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-neutral-600">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50/50 via-pink-50/50 to-amber-50/50 rounded-2xl shadow-lg border border-purple-100">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-700 via-neutral-700 to-stone-700 bg-clip-text text-transparent mb-4">
                Produtos em Destaque
              </h2>
              <p className="text-neutral-600 max-w-2xl mx-auto">
                Confira nossa seleção especial de peças que estão fazendo
                sucesso. Estilo e qualidade que você pode confiar.
              </p>
            </div>

            {/* Masculine Products Section */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-neutral-700 to-stone-700 bg-clip-text text-transparent mb-8 text-center">
                Coleção Masculina
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
                {maleProducts.map((product) => (
                  <div
                    key={product.id}
                    className="group cursor-pointer max-w-sm"
                  >
                    <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg bg-neutral-100 mb-4">
                      <img
                        src={product.image}
                        alt={`${product.name} - ${product.description} na Annyla Store`}
                        className="h-80 w-full object-cover object-center group-hover:opacity-75 transition-opacity duration-200"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-neutral-500 uppercase tracking-wide">
                        {product.category}
                      </span>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      </div>
                    </div>
                    <h3 className="text-lg font-medium text-black group-hover:text-neutral-600 transition-colors duration-200">
                      {product.name}
                    </h3>
                    <p className="text-sm text-neutral-600 mb-2">
                      {product.description}
                    </p>
                    <p className="text-lg font-bold text-black">
                      {product.price}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Feminine Products Section */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-slate-700 to-neutral-700 bg-clip-text text-transparent mb-8 text-center">
                Coleção Feminina
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
                {femaleProducts.map((product) => (
                  <div
                    key={product.id}
                    className="group cursor-pointer max-w-sm"
                  >
                    <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg bg-neutral-100 mb-4">
                      <img
                        src={product.image}
                        alt={`${product.name} - ${product.description} na Annyla Store`}
                        className="h-80 w-full object-cover object-center group-hover:opacity-75 transition-opacity duration-200"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-neutral-500 uppercase tracking-wide">
                        {product.category}
                      </span>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      </div>
                    </div>
                    <h3 className="text-lg font-medium text-black group-hover:text-neutral-600 transition-colors duration-200">
                      {product.name}
                    </h3>
                    <p className="text-sm text-neutral-600 mb-2">
                      {product.description}
                    </p>
                    <p className="text-lg font-bold text-black">
                      {product.price}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center mt-12">
              <Link
                to="/produtos"
                className="inline-flex items-center bg-gradient-to-r from-slate-800 via-neutral-800 to-stone-800 text-white px-8 py-4 rounded-lg hover:from-slate-900 hover:via-neutral-900 hover:to-stone-900 transition-all duration-200 font-medium shadow-lg transform hover:scale-105"
              >
                <ShoppingBag className="mr-2 h-5 w-5" />
                Ver Todos os Produtos
              </Link>
            </div>
          </div>
        </section>

        {/* About Preview */}
        <section className="py-16 bg-gradient-to-br from-purple-50 via-pink-50 to-amber-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-700 via-neutral-700 to-stone-700 bg-clip-text text-transparent mb-6">
                  Sobre a Annyla Store
                </h2>
                <p className="text-neutral-600 mb-6 leading-relaxed">
                  Na Annyla Store, acreditamos que a moda é uma forma de
                  expressão única. Nossa missão é oferecer roupas de qualidade
                  que combinam estilo, conforto e versatilidade para todos os
                  gêneros.
                </p>
                <p className="text-neutral-600 mb-8 leading-relaxed">
                  Com uma curadoria especial de peças modernas e atemporais,
                  trabalhamos para que você encontre sempre a roupa perfeita
                  para cada momento da sua vida.
                </p>
                <Link
                  to="/sobre"
                  className="inline-block border-2 border-slate-600 text-slate-700 px-6 py-3 rounded-lg hover:bg-gradient-to-r hover:from-slate-700 hover:to-neutral-800 hover:text-white transition-all duration-200 font-medium shadow-md transform hover:scale-105"
                >
                  Conheça Nossa História
                </Link>
              </div>
              <div className="aspect-w-4 aspect-h-3">
                <img
                  src="/placeholder.svg"
                  alt="Equipe da Annyla Store - Loja de moda unissex com qualidade e estilo"
                  className="rounded-lg object-cover h-96 w-full bg-neutral-200"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
