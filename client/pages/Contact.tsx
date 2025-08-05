import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { Helmet } from "react-helmet-async";

const contactInfo = [
  {
    icon: Mail,
    title: "E-mail",
    value: "contato@annylastore.com",
    description: "Resposta em até 24 horas",
  },
  {
    icon: Phone,
    title: "Telefone",
    value: "(11) 9999-9999",
    description: "Seg a Sex, 9h às 18h",
  },
  {
    icon: MapPin,
    title: "Endereço",
    value: "São Paulo, SP",
    description: "Loja online",
  },
  {
    icon: Clock,
    title: "Horário de Atendimento",
    value: "Segunda a Sexta",
    description: "9:00 às 18:00",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contato - Annyla Store | Fale Conosco</title>
        <meta
          name="description"
          content="Entre em contato com a Annyla Store. Tire dúvidas, faça sugestões ou solicite atendimento personalizado. Estamos aqui para ajudar!"
        />
        <meta
          name="keywords"
          content="contato annyla store, atendimento, suporte, fale conosco"
        />
        <meta property="og:title" content="Contato - Annyla Store" />
        <meta
          property="og:description"
          content="Entre em contato conosco para tirar dúvidas e receber atendimento personalizado."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="bg-neutral-50 py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-black mb-6">
              Entre em Contato
            </h1>
            <p className="text-lg md:text-xl text-neutral-600 leading-relaxed">
              Estamos aqui para ajudar! Entre em contato conosco para tirar
              dúvidas, fazer sugestões ou solicitar atendimento personalizado.
            </p>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {contactInfo.map((info, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white rounded-full mb-4">
                    <info.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-semibold text-black mb-2">
                    {info.title}
                  </h3>
                  <p className="text-black font-medium mb-1">{info.value}</p>
                  <p className="text-neutral-600 text-sm">{info.description}</p>
                </div>
              ))}
            </div>

            {/* Contact Form */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-black mb-6">
                  Envie sua Mensagem
                </h2>
                <p className="text-neutral-600 mb-8 leading-relaxed">
                  Preencha o formulário ao lado e entraremos em contato o mais
                  rápido possível. Sua opinião e suas dúvidas são muito
                  importantes para nós.
                </p>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-3">
                      Atendimento Especializado
                    </h3>
                    <ul className="space-y-2 text-neutral-600">
                      <li>• Dúvidas sobre produtos e tamanhos</li>
                      <li>• Orientações de moda e estilo</li>
                      <li>• Suporte pós-venda</li>
                      <li>• Trocas e devoluções</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-black mb-3">
                      Redes Sociais
                    </h3>
                    <p className="text-neutral-600 mb-3">
                      Siga-nos para ficar por dentro das novidades e tendências:
                    </p>
                    <div className="flex space-x-4">
                      <a
                        href="#"
                        className="text-neutral-600 hover:text-black transition-colors"
                      >
                        @annylastore
                      </a>
                      <a
                        href="#"
                        className="text-neutral-600 hover:text-black transition-colors"
                      >
                        Facebook
                      </a>
                      <a
                        href="#"
                        className="text-neutral-600 hover:text-black transition-colors"
                      >
                        Instagram
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-neutral-50 p-8 rounded-lg">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-black mb-2"
                    >
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-neutral-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200"
                      placeholder="Seu nome completo"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-black mb-2"
                    >
                      E-mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-neutral-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200"
                      placeholder="seu@email.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-black mb-2"
                    >
                      Assunto *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-neutral-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200"
                    >
                      <option value="">Selecione um assunto</option>
                      <option value="duvida-produto">
                        Dúvida sobre produto
                      </option>
                      <option value="pedido">Pedido</option>
                      <option value="troca-devolucao">Troca/Devolução</option>
                      <option value="sugestao">Sugestão</option>
                      <option value="reclamacao">Reclamação</option>
                      <option value="elogio">Elogio</option>
                      <option value="outro">Outro</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-black mb-2"
                    >
                      Mensagem *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-md focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200 resize-vertical"
                      placeholder="Escreva sua mensagem aqui..."
                    />
                  </div>

                  {submitStatus === "success" && (
                    <div className="p-4 bg-green-50 border border-green-200 rounded-md">
                      <p className="text-green-800 text-sm">
                        Mensagem enviada com sucesso! Entraremos em contato em
                        breve.
                      </p>
                    </div>
                  )}

                  {submitStatus === "error" && (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-md">
                      <p className="text-red-800 text-sm">
                        Erro ao enviar mensagem. Tente novamente em alguns
                        minutos.
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-black text-white py-3 px-6 rounded-md hover:bg-neutral-800 transition-colors duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Enviando...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Enviar Mensagem</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Preview */}
        <section className="py-16 bg-neutral-50 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-black mb-6">
              Perguntas Frequentes
            </h2>
            <p className="text-neutral-600 mb-8">
              Antes de entrar em contato, confira se sua dúvida já foi
              respondida em nossa FAQ.
            </p>
            <a
              href="/faq"
              className="inline-block border border-black text-black px-6 py-3 rounded-md hover:bg-black hover:text-white transition-colors duration-200 font-medium"
            >
              Ver FAQ Completo
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
