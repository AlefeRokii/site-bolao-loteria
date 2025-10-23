"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronLeft, ChevronRight, Star, Trophy, Users, CreditCard, Eye, Calendar, Award, CheckCircle, User, Phone, Mail, MapPin } from 'lucide-react'

export default function BolaoSite() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('boloes')
  const [currentBanner, setCurrentBanner] = useState(0)
  const [userCredits, setUserCredits] = useState(150.00)

  // Dados dos banners rotativos
  const banners = [
    {
      title: "Mega da Virada 2024",
      subtitle: "Prêmio de R$ 500 MILHÕES!",
      description: "Participe do maior bolão do ano",
      image: "https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=800&h=400&fit=crop"
    },
    {
      title: "Lotofácil Especial",
      subtitle: "Suas chances multiplicadas",
      description: "Bolões com até 100 participantes",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop"
    },
    {
      title: "Quina Acumulada",
      subtitle: "R$ 15 MILHÕES em jogo",
      description: "Entre no bolão agora mesmo",
      image: "https://images.unsplash.com/photo-1607863680198-23d4b2565df0?w=800&h=400&fit=crop"
    }
  ]

  // Dados dos bolões disponíveis
  const boloesDisponiveis = [
    {
      id: 1,
      tipo: "Mega-Sena",
      concurso: "2650",
      premio: "R$ 35.000.000",
      cotas: 50,
      cotasVendidas: 32,
      valorCota: 25.00,
      datasorteio: "2024-01-20"
    },
    {
      id: 2,
      tipo: "Lotofácil",
      concurso: "2950",
      premio: "R$ 8.500.000",
      cotas: 100,
      cotasVendidas: 78,
      valorCota: 15.00,
      datasorteio: "2024-01-18"
    },
    {
      id: 3,
      tipo: "Quina",
      concurso: "6350",
      premio: "R$ 15.200.000",
      cotas: 75,
      cotasVendidas: 45,
      valorCota: 20.00,
      datasorteio: "2024-01-19"
    }
  ]

  // Dados dos resultados
  const resultados = [
    {
      tipo: "Mega-Sena",
      concurso: "2649",
      data: "2024-01-17",
      numeros: ["05", "12", "23", "34", "41", "58"],
      ganhadores: 2,
      premio: "R$ 28.500.000"
    },
    {
      tipo: "Lotofácil",
      concurso: "2949",
      data: "2024-01-16",
      numeros: ["02", "05", "07", "09", "11", "13", "15", "17", "19", "21", "23", "24", "25", "26", "28"],
      ganhadores: 5,
      premio: "R$ 1.200.000"
    }
  ]

  // Dados dos depoimentos
  const depoimentos = [
    {
      nome: "Maria Silva",
      cidade: "São Paulo - SP",
      valor: "R$ 125.000",
      texto: "Nunca imaginei que ganharia! O bolão mudou minha vida completamente. Recomendo para todos!",
      rating: 5
    },
    {
      nome: "João Santos",
      cidade: "Rio de Janeiro - RJ", 
      valor: "R$ 85.000",
      texto: "Participei de vários bolões e finalmente a sorte chegou. Plataforma confiável e pagamento rápido!",
      rating: 5
    },
    {
      nome: "Ana Costa",
      cidade: "Belo Horizonte - MG",
      valor: "R$ 45.000",
      texto: "Excelente experiência! Interface fácil de usar e suporte sempre disponível. Já ganhei 3 vezes!",
      rating: 5
    }
  ]

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length)
  }

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length)
  }

  const comprarCota = (bolao: any) => {
    if (userCredits >= bolao.valorCota) {
      setUserCredits(prev => prev - bolao.valorCota)
      alert(`Cota comprada com sucesso! Bolão: ${bolao.tipo} - Concurso ${bolao.concurso}`)
    } else {
      alert('Créditos insuficientes! Adicione mais créditos para continuar.')
    }
  }

  const verDetalhes = (bolaoId: number) => {
    router.push(`/bolao/${bolaoId}`)
  }

  const adicionarCreditos = () => {
    const valor = prompt('Digite o valor a ser adicionado (R$):')
    if (valor && !isNaN(Number(valor))) {
      setUserCredits(prev => prev + Number(valor))
      alert(`R$ ${valor} adicionados com sucesso!`)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-2 rounded-lg">
                <Trophy className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-700 bg-clip-text text-transparent">
                BolãoMax
              </h1>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              {[
                { id: 'boloes', label: 'Bolões', icon: Trophy },
                { id: 'resultados', label: 'Resultados', icon: Award },
                { id: 'depoimentos', label: 'Depoimentos', icon: Star },
                { id: 'sobre', label: 'Sobre Nós', icon: Users }
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                    activeTab === id
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg'
                      : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="font-medium">{label}</span>
                </button>
              ))}
            </nav>

            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 px-4 py-2 rounded-lg text-white font-bold shadow-lg">
                R$ {userCredits.toFixed(2)}
              </div>
              <button
                onClick={adicionarCreditos}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-2 sm:px-4 py-2 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl flex items-center space-x-1 sm:space-x-2 text-sm sm:text-base"
              >
                <CreditCard className="h-4 w-4" />
                <span className="hidden xs:inline sm:inline">Adicionar</span>
                <span className="hidden sm:inline">Créditos</span>
                <span className="inline xs:hidden sm:hidden">+</span>
              </button>

            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden bg-white border-t">
          <div className="flex justify-around py-2">
            {[
              { id: 'boloes', label: 'Bolões', icon: Trophy },
              { id: 'resultados', label: 'Resultados', icon: Award },
              { id: 'depoimentos', label: 'Depoimentos', icon: Star },
              { id: 'sobre', label: 'Sobre', icon: Users }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-all duration-300 ${
                  activeTab === id
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                    : 'text-gray-600'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="text-xs font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Banner Rotativo */}
      {activeTab === 'boloes' && (
        <section className="relative h-96 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent z-10"></div>
          <img
            src={banners[currentBanner].image}
            alt={banners[currentBanner].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 z-20 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
                  {banners[currentBanner].title}
                </h2>
                <p className="text-xl md:text-2xl text-yellow-400 font-bold mb-4">
                  {banners[currentBanner].subtitle}
                </p>
                <p className="text-lg text-white mb-8">
                  {banners[currentBanner].description}
                </p>
                <button className="bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black font-bold px-8 py-4 rounded-lg text-lg transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105">
                  Participar Agora
                </button>
              </div>
            </div>
          </div>
          
          {/* Controles do Banner */}
          <button
            onClick={prevBanner}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-30 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-all duration-300"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextBanner}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-30 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-all duration-300"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Indicadores */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentBanner(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentBanner ? 'bg-yellow-400' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </section>
      )}

      {/* Conteúdo Principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Aba Bolões */}
        {activeTab === 'boloes' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Bolões Disponíveis</h2>
              <p className="text-lg text-gray-600">Escolha seu bolão e multiplique suas chances de ganhar!</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {boloesDisponiveis.map((bolao) => (
                <div key={bolao.id} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6 text-white">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-bold">{bolao.tipo}</h3>
                      <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                        Concurso {bolao.concurso}
                      </span>
                    </div>
                    <p className="text-3xl font-bold text-yellow-300">{bolao.premio}</p>
                  </div>
                  
                  <div className="p-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Cotas disponíveis:</span>
                        <span className="font-bold text-green-600">
                          {bolao.cotas - bolao.cotasVendidas} de {bolao.cotas}
                        </span>
                      </div>
                      
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-green-400 to-emerald-500 h-3 rounded-full transition-all duration-300"
                          style={{ width: `${(bolao.cotasVendidas / bolao.cotas) * 100}%` }}
                        ></div>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Valor da cota:</span>
                        <span className="text-2xl font-bold text-green-600">
                          R$ {bolao.valorCota.toFixed(2)}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Sorteio:</span>
                        <span className="font-medium flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(bolao.datasorteio).toLocaleDateString('pt-BR')}</span>
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex space-x-3 mt-6">
                      <button
                        onClick={() => verDetalhes(bolao.id)}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                      >
                        <Eye className="h-4 w-4" />
                        <span>Ver Detalhes</span>
                      </button>
                      <button
                        onClick={() => comprarCota(bolao)}
                        disabled={bolao.cotasVendidas >= bolao.cotas}
                        className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
                          bolao.cotasVendidas >= bolao.cotas
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black shadow-lg hover:shadow-xl transform hover:scale-105'
                        }`}
                      >
                        {bolao.cotasVendidas >= bolao.cotas ? 'Esgotado' : 'Comprar'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Aba Resultados */}
        {activeTab === 'resultados' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Últimos Resultados</h2>
              <p className="text-lg text-gray-600">Confira os números sorteados e os ganhadores</p>
            </div>

            <div className="space-y-6">
              {resultados.map((resultado, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{resultado.tipo}</h3>
                      <p className="text-gray-600">Concurso {resultado.concurso} - {new Date(resultado.data).toLocaleDateString('pt-BR')}</p>
                    </div>
                    <div className="text-right mt-4 md:mt-0">
                      <p className="text-sm text-gray-600">Prêmio Total</p>
                      <p className="text-2xl font-bold text-green-600">{resultado.premio}</p>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <p className="text-lg font-semibold text-gray-700 mb-3">Números Sorteados:</p>
                    <div className="flex flex-wrap gap-3">
                      {resultado.numeros.map((numero, idx) => (
                        <div key={idx} className="bg-gradient-to-r from-green-500 to-emerald-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                          {numero}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Users className="h-5 w-5" />
                      <span>{resultado.ganhadores} ganhador(es)</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span>Resultado oficial</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Aba Depoimentos */}
        {activeTab === 'depoimentos' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Depoimentos dos Ganhadores</h2>
              <p className="text-lg text-gray-600">Veja o que nossos ganhadores têm a dizer</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {depoimentos.map((depoimento, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-3 rounded-full">
                      <User className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{depoimento.nome}</h3>
                      <p className="text-sm text-gray-600">{depoimento.cidade}</p>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-2xl font-bold text-green-600 mb-2">Ganhou {depoimento.valor}</p>
                    <div className="flex space-x-1">
                      {[...Array(depoimento.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-gray-700 italic">"{depoimento.texto}"</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Aba Sobre Nós */}
        {activeTab === 'sobre' && (
          <div className="space-y-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Sobre o BolãoMax</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Somos a plataforma líder em bolões da loteria federal, conectando milhares de pessoas 
                em busca do sonho de ganhar na loteria.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Trophy className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Confiabilidade</h3>
                <p className="text-gray-600">
                  Mais de 5 anos no mercado com milhares de ganhadores satisfeitos
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Comunidade</h3>
                <p className="text-gray-600">
                  Mais de 100.000 usuários ativos participando dos nossos bolões
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Prêmios</h3>
                <p className="text-gray-600">
                  Mais de R$ 50 milhões já distribuídos em prêmios para nossos usuários
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Entre em Contato</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-center space-x-3">
                  <Phone className="h-6 w-6 text-green-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Telefone</p>
                    <p className="text-gray-600">(11) 9999-9999</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Mail className="h-6 w-6 text-green-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <p className="text-gray-600">contato@bolaomax.com</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <MapPin className="h-6 w-6 text-green-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Endereço</p>
                    <p className="text-gray-600">São Paulo - SP</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-2 rounded-lg">
                  <Trophy className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold">BolãoMax</h3>
              </div>
              <p className="text-gray-400">
                A melhor plataforma de bolões da loteria federal do Brasil.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Como Funciona</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Regulamento</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Suporte</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Fale Conosco</a></li>
                <li><a href="#" className="hover:text-white transition-colors">WhatsApp</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Segurança</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Jogo Responsável</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Certificações</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Transparência</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Auditoria</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 BolãoMax. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}