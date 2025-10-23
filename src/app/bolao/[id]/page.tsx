"use client"

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Calendar, Users, Trophy, CreditCard, CheckCircle, Clock, Star, Share2 } from 'lucide-react'

export default function BolaoDetalhes() {
  const params = useParams()
  const router = useRouter()
  const [userCredits, setUserCredits] = useState(150.00)
  const [quantidadeCotas, setQuantidadeCotas] = useState(1)
  const [showConfirmacao, setShowConfirmacao] = useState(false)

  // Dados dos bolões (em uma aplicação real, viria de uma API)
  const boloesDisponiveis = [
    {
      id: 1,
      tipo: "Mega-Sena",
      concurso: "2650",
      premio: "R$ 35.000.000",
      cotas: 50,
      cotasVendidas: 32,
      valorCota: 25.00,
      datasorteio: "2024-01-20",
      descricao: "Participe do maior bolão da Mega-Sena! Com 50 cotas disponíveis, suas chances de ganhar são multiplicadas. O sorteio acontece no sábado e você pode acompanhar tudo em tempo real.",
      numeros: ["05", "12", "23", "34", "41", "58", "07", "15", "28", "33", "42", "49", "11", "19", "25"],
      participantes: [
        { nome: "João S.", cotas: 3, cidade: "São Paulo - SP" },
        { nome: "Maria L.", cotas: 2, cidade: "Rio de Janeiro - RJ" },
        { nome: "Pedro M.", cotas: 1, cidade: "Belo Horizonte - MG" },
        { nome: "Ana C.", cotas: 4, cidade: "Salvador - BA" },
        { nome: "Carlos R.", cotas: 2, cidade: "Brasília - DF" }
      ],
      regras: [
        "Cada cota custa R$ 25,00",
        "Máximo de 5 cotas por pessoa",
        "Pagamento via créditos da plataforma",
        "Distribuição proporcional dos prêmios",
        "Comprovante enviado por email"
      ]
    },
    {
      id: 2,
      tipo: "Lotofácil",
      concurso: "2950",
      premio: "R$ 8.500.000",
      cotas: 100,
      cotasVendidas: 78,
      valorCota: 15.00,
      datasorteio: "2024-01-18",
      descricao: "Lotofácil com 100 cotas! Maior chance de acertar com 25 números jogados. Sorteio na segunda-feira com transmissão ao vivo.",
      numeros: ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25"],
      participantes: [
        { nome: "Roberto F.", cotas: 5, cidade: "Fortaleza - CE" },
        { nome: "Lucia M.", cotas: 3, cidade: "Recife - PE" },
        { nome: "Fernando S.", cotas: 2, cidade: "Porto Alegre - RS" },
        { nome: "Carla P.", cotas: 4, cidade: "Curitiba - PR" }
      ],
      regras: [
        "Cada cota custa R$ 15,00",
        "Máximo de 10 cotas por pessoa",
        "25 números selecionados",
        "Premiação para 11, 12, 13, 14 e 15 acertos",
        "Sorteio às segundas, quartas e sextas"
      ]
    },
    {
      id: 3,
      tipo: "Quina",
      concurso: "6350",
      premio: "R$ 15.200.000",
      cotas: 75,
      cotasVendidas: 45,
      valorCota: 20.00,
      datasorteio: "2024-01-19",
      descricao: "Quina acumulada! 15 números jogados com 75 cotas disponíveis. Sorteio diário com grandes chances de premiação.",
      numeros: ["08", "15", "23", "31", "42", "07", "19", "28", "35", "44", "12", "25", "33", "41", "49"],
      participantes: [
        { nome: "Marcos T.", cotas: 3, cidade: "Manaus - AM" },
        { nome: "Sandra K.", cotas: 2, cidade: "Goiânia - GO" },
        { nome: "Paulo H.", cotas: 1, cidade: "Natal - RN" }
      ],
      regras: [
        "Cada cota custa R$ 20,00",
        "Máximo de 8 cotas por pessoa",
        "15 números selecionados",
        "Premiação para 2, 3, 4 e 5 acertos",
        "Sorteio de segunda a sábado"
      ]
    }
  ]

  const bolao = boloesDisponiveis.find(b => b.id === parseInt(params.id as string))

  if (!bolao) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Bolão não encontrado</h1>
          <button
            onClick={() => router.push('/')}
            className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:from-green-600 hover:to-emerald-700 transition-all duration-300"
          >
            Voltar para Home
          </button>
        </div>
      </div>
    )
  }

  const valorTotal = quantidadeCotas * bolao.valorCota
  const cotasDisponiveis = bolao.cotas - bolao.cotasVendidas
  const maxCotas = Math.min(cotasDisponiveis, 10) // Máximo de 10 cotas por compra

  const finalizarCompra = () => {
    if (userCredits >= valorTotal) {
      setUserCredits(prev => prev - valorTotal)
      setShowConfirmacao(true)
      setTimeout(() => {
        setShowConfirmacao(false)
        router.push('/')
      }, 3000)
    } else {
      alert('Créditos insuficientes! Adicione mais créditos para continuar.')
    }
  }

  const adicionarCreditos = () => {
    const valor = prompt('Digite o valor a ser adicionado (R$):')
    if (valor && !isNaN(Number(valor))) {
      setUserCredits(prev => prev + Number(valor))
      alert(`R$ ${valor} adicionados com sucesso!`)
    }
  }

  const compartilhar = () => {
    if (navigator.share) {
      navigator.share({
        title: `Bolão ${bolao.tipo} - Concurso ${bolao.concurso}`,
        text: `Participe do bolão ${bolao.tipo} com prêmio de ${bolao.premio}!`,
        url: window.location.href
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link copiado para a área de transferência!')
    }
  }

  if (showConfirmacao) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4 text-center">
          <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Compra Realizada!</h2>
          <p className="text-gray-600 mb-6">
            Parabéns! Você adquiriu {quantidadeCotas} cota(s) do bolão {bolao.tipo} - Concurso {bolao.concurso}
          </p>
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600">Valor pago:</p>
            <p className="text-2xl font-bold text-green-600">R$ {valorTotal.toFixed(2)}</p>
          </div>
          <p className="text-sm text-gray-500">
            Redirecionando para a página inicial...
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push('/')}
                className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Voltar</span>
              </button>
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-2 rounded-lg">
                  <Trophy className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-green-600 to-emerald-700 bg-clip-text text-transparent">
                  BolãoMax
                </h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 px-4 py-2 rounded-lg text-white font-bold shadow-lg">
                R$ {userCredits.toFixed(2)}
              </div>
              <button
                onClick={adicionarCreditos}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-2 sm:px-4 py-2 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl flex items-center space-x-1 sm:space-x-2 text-sm sm:text-base"
              >
                <CreditCard className="h-4 w-4" />
                <span className="hidden sm:inline">Adicionar Créditos</span>
                <span className="inline sm:hidden">+</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Coluna Principal */}
          <div className="lg:col-span-2 space-y-8">
            {/* Informações Principais */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6 text-white">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{bolao.tipo}</h1>
                    <p className="text-green-100">Concurso {bolao.concurso}</p>
                  </div>
                  <button
                    onClick={compartilhar}
                    className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-colors"
                  >
                    <Share2 className="h-5 w-5" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-green-100 text-sm">Prêmio Estimado</p>
                    <p className="text-3xl font-bold text-yellow-300">{bolao.premio}</p>
                  </div>
                  <div>
                    <p className="text-green-100 text-sm">Sorteio</p>
                    <p className="text-xl font-bold flex items-center space-x-2">
                      <Calendar className="h-5 w-5" />
                      <span>{new Date(bolao.datasorteio).toLocaleDateString('pt-BR')}</span>
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  {bolao.descricao}
                </p>
                
                {/* Status das Cotas */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-semibold text-gray-900">Status das Cotas</span>
                    <span className="text-green-600 font-bold">
                      {cotasDisponiveis} de {bolao.cotas} disponíveis
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                    <div
                      className="bg-gradient-to-r from-green-400 to-emerald-500 h-4 rounded-full transition-all duration-300"
                      style={{ width: `${(bolao.cotasVendidas / bolao.cotas) * 100}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600">
                    {((bolao.cotasVendidas / bolao.cotas) * 100).toFixed(1)}% vendido
                  </p>
                </div>
              </div>
            </div>

            {/* Números Jogados */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Números Selecionados</h2>
              <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-3">
                {bolao.numeros.map((numero, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-r from-green-500 to-emerald-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    {numero}
                  </div>
                ))}
              </div>
            </div>

            {/* Participantes */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                <Users className="h-6 w-6" />
                <span>Participantes ({bolao.participantes.length})</span>
              </h2>
              <div className="space-y-4">
                {bolao.participantes.map((participante, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-2 rounded-full">
                        <Users className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{participante.nome}</p>
                        <p className="text-sm text-gray-600">{participante.cidade}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">{participante.cotas} cota(s)</p>
                      <p className="text-sm text-gray-600">
                        R$ {(participante.cotas * bolao.valorCota).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Regras */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Regras do Bolão</h2>
              <ul className="space-y-3">
                {bolao.regras.map((regra, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{regra}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar de Compra */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Finalizar Compra</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantidade de Cotas
                  </label>
                  <select
                    value={quantidadeCotas}
                    onChange={(e) => setQuantidadeCotas(parseInt(e.target.value))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    {Array.from({ length: maxCotas }, (_, i) => i + 1).map(num => (
                      <option key={num} value={num}>
                        {num} cota{num > 1 ? 's' : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">Valor por cota:</span>
                    <span className="font-semibold">R$ {bolao.valorCota.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">Quantidade:</span>
                    <span className="font-semibold">{quantidadeCotas}</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-900">Total:</span>
                      <span className="text-2xl font-bold text-green-600">
                        R$ {valorTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Clock className="h-5 w-5 text-blue-600" />
                    <span className="font-semibold text-blue-900">Seus Créditos</span>
                  </div>
                  <p className="text-2xl font-bold text-blue-600">R$ {userCredits.toFixed(2)}</p>
                  {userCredits < valorTotal && (
                    <p className="text-sm text-red-600 mt-2">
                      Créditos insuficientes. Adicione R$ {(valorTotal - userCredits).toFixed(2)}
                    </p>
                  )}
                </div>

                <button
                  onClick={finalizarCompra}
                  disabled={cotasDisponiveis === 0 || userCredits < valorTotal}
                  className={`w-full py-4 px-6 rounded-lg font-bold text-lg transition-all duration-300 ${
                    cotasDisponiveis === 0 || userCredits < valorTotal
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black shadow-lg hover:shadow-xl transform hover:scale-105'
                  }`}
                >
                  {cotasDisponiveis === 0 
                    ? 'Esgotado' 
                    : userCredits < valorTotal 
                    ? 'Créditos Insuficientes'
                    : 'Comprar Agora'
                  }
                </button>

                {userCredits < valorTotal && (
                  <button
                    onClick={adicionarCreditos}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-3 px-6 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Adicionar Créditos
                  </button>
                )}

                <div className="text-center">
                  <div className="flex items-center justify-center space-x-2 text-green-600 mb-2">
                    <CheckCircle className="h-5 w-5" />
                    <span className="font-semibold">Compra Segura</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Seus dados estão protegidos e a transação é 100% segura
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}