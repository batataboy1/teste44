import { Heart, Users, Shield, Award } from "lucide-react";
import { Helmet } from "react-helmet-async";

const values = [
  {
    icon: Heart,
    title: "Paixão pela Moda",
    description:
      "Acreditamos que a moda é uma forma de expressão pessoal e trabalhamos com amor por cada peça que oferecemos.",
  },
  {
    icon: Users,
    title: "Inclusividade",
    description:
      "Nossa missão é criar roupas que sejam verdadeiramente unissex, respeitando todos os estilos e identidades.",
  },
  {
    icon: Shield,
    title: "Qualidade Garantida",
    description:
      "Selecionamos cuidadosamente nossos fornecedores para garantir que cada produto atenda aos mais altos padrões.",
  },
  {
    icon: Award,
    title: "Excelência no Atendimento",
    description:
      "Seu sucesso e satisfação são nossa prioridade. Estamos aqui para ajudar em cada etapa da sua jornada fashion.",
  },
];

const team = [
  {
    name: "Ana Silva",
    role: "Fundadora & CEO",
    description:
      "Com mais de 10 anos de experiência no mercado da moda, Ana criou a Annyla Store com a visão de democratizar o acesso à moda de qualidade.",
  },
  {
    name: "Carlos Mendes",
    role: "Diretor Criativo",
    description:
      "Especialista em tendências e design, Carlos é responsável pela curadoria de todas as peças que chegam à nossa loja.",
  },
  {
    name: "Marina Santos",
    role: "Gerente de Qualidade",
    description:
      "Marina garante que cada produto atenda aos nossos rigorosos padrões de qualidade antes de chegar até você.",
  },
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>
          Sobre a Annyla Store - Nossa História e Valores | Moda Unissex
        </title>
        <meta
          name="description"
          content="Conheça a história da Annyla Store, nossa missão e valores. Somos uma loja de moda unissex comprometida com qualidade, inclusividade e excelência no atendimento."
        />
        <meta
          name="keywords"
          content="sobre annyla store, história, missão, valores, moda unissex, qualidade"
        />
        <meta
          property="og:title"
          content="Sobre a Annyla Store - Nossa História e Valores"
        />
        <meta
          property="og:description"
          content="Conheça nossa história, missão e os valores que fazem da Annyla Store referência em moda unissex."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="bg-neutral-50 py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-black mb-6">
              Sobre a Annyla Store
            </h1>
            <p className="text-lg md:text-xl text-neutral-600 leading-relaxed">
              Somos uma loja de roupas unissex comprometida em oferecer
              qualidade, estilo e versatilidade para todos. Nossa jornada
              começou com uma simples missão: criar um espaço onde a moda não
              tem limites.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-black mb-6">
                  Nossa História
                </h2>
                <div className="space-y-4 text-neutral-600 leading-relaxed">
                  <p>
                    A Annyla Store nasceu em 2020 com o sonho de criar uma marca
                    de roupas que transcendesse as barreiras tradicionais de
                    gênero. Fundada por Ana Silva, nossa loja começou como um
                    pequeno projeto online que rapidamente ganhou reconhecimento
                    pela qualidade de seus produtos e pela proposta inovadora.
                  </p>
                  <p>
                    Desde então, nos tornamos referência em moda unissex,
                    oferecendo peças cuidadosamente selecionadas que combinam
                    conforto, estilo e durabilidade. Acreditamos que a roupa
                    perfeita é aquela que faz você se sentir confiante e
                    autêntico.
                  </p>
                  <p>
                    Hoje, atendemos milhares de clientes em todo o Brasil,
                    mantendo sempre nossos valores de qualidade, inclusividade e
                    atendimento excepcional. Cada peça em nossa coleção é
                    escolhida pensando em você e no seu estilo único.
                  </p>
                </div>
              </div>
              <div>
                <img
                  src="/placeholder.svg"
                  alt="História da Annyla Store"
                  className="rounded-lg w-full h-96 object-cover bg-neutral-200"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-neutral-50 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-black mb-4">
                Nossos Valores
              </h2>
              <p className="text-neutral-600 max-w-2xl mx-auto">
                Os valores que nos guiam em cada decisão e que fazem da Annyla
                Store um lugar especial para descobrir seu estilo.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white rounded-full mb-4">
                    <value.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-semibold text-black mb-3">
                    {value.title}
                  </h3>
                  <p className="text-neutral-600 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-black mb-4">
                Nossa Equipe
              </h2>
              <p className="text-neutral-600 max-w-2xl mx-auto">
                Conheça as pessoas que trabalham todos os dias para trazer a
                você a melhor experiência em moda unissex.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <div key={index} className="text-center">
                  <div className="w-32 h-32 bg-neutral-200 rounded-full mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold text-black mb-1">
                    {member.name}
                  </h3>
                  <p className="text-black font-medium mb-3">{member.role}</p>
                  <p className="text-neutral-600 text-sm leading-relaxed">
                    {member.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 bg-black text-white px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Nossa Missão</h2>
            <p className="text-lg leading-relaxed text-neutral-200 mb-8">
              "Democratizar a moda unissex, oferecendo roupas de qualidade que
              permitam a cada pessoa expressar sua personalidade única,
              independentemente de gênero, idade ou estilo de vida. Acreditamos
              que a moda deve ser inclusiva, acessível e sustentável."
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-beige-400 mb-2">
                  50k+
                </div>
                <div className="text-neutral-300">Clientes Satisfeitos</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-beige-400 mb-2">
                  2k+
                </div>
                <div className="text-neutral-300">Produtos Vendidos</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-beige-400 mb-2">
                  98%
                </div>
                <div className="text-neutral-300">Avaliações Positivas</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
