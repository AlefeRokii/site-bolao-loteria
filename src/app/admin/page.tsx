"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Plus, Edit, Trash2, Trophy, Calendar, Users, DollarSign, Eye, EyeOff, Save, X } from 'lucide-react'

export default function AdminPanel() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [activeTab, setActiveTab] = useState('boloes')
  const [showModal, setShowModal] = useState(false)
  const [modalType, setModalType] = useState<'bolao' | 'resultado'>('bolao')
  const [editingItem, setEditingItem] = useState<any>(null)

  // Estados para formulários
  const [bolaoForm, setBolaoForm] = useState({
    tipo: '',
    concurso: '',
    premio: '',
    cotas: '',
    valorCota: '',
    datasorteio: '',
    descricao: '',
    numeros: ''
  })

  const [resultadoForm, setResultadoForm] = useState({
    tipo: '',
    concurso: '',
    data: '',
    numeros: '',
    ganhadores: '',
    premio: ''
  })

  // Dados simulados (em uma aplicação real, viria de uma API)
  const [boloes, setBoloes] = useState([
    {
      id: 1,
      tipo: "Mega-Sena",
      concurso: "2650",
      premio: "R$ 35.000.000",
      cotas: 50,
      cotasVendidas: 32,
      valorCota: 25.00,
      datasorteio: "2024-01-20",
      status: "Ativo"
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
      status: "Ativo"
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
      status: "Ativo"
    }
  ])

  const [resultados, setResultados] = useState([
    {
      id: 1,
      tipo: "Mega-Sena",
      concurso: "2649",
      data: "2024-01-17",
      numeros: ["05", "12", "23", "34", "41", "58"],
      ganhadores: 2,
      premio: "R$ 28.500.000"
    },
    {
      id: 2,
      tipo: "Lotofácil",
      concurso: "2949",
      data: "2024-01-16",
      numeros: ["02", "05", "07", "09", "11", "13", "15", "17", "19", "21", "23", "24", "25", "26", "28"],
      ganhadores: 5,
      premio: "R$ 1.200.000"
    }
  ])

  const handleLogin = () => {
    if (password === '1234') {
      setIsAuthenticated(true)
      setPassword('')
    } else {
      alert('Senha incorreta!')
      setPassword('')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setPassword('')
  }

  const openModal = (type: 'bolao' | 'resultado', item?: any) => {
    setModalType(type)
    setEditingItem(item)
    
    if (type === 'bolao') {
      if (item) {
        setBolaoForm({
          tipo: item.tipo,
          concurso: item.concurso,
          premio: item.premio,
          cotas: item.cotas.toString(),
          valorCota: item.valorCota.toString(),
          datasorteio: item.datasorteio,
          descricao: item.descricao || '',
          numeros: item.numeros?.join(', ') || ''
        })
      } else {
        setBolaoForm({
          tipo: '',
          concurso: '',
          premio: '',
          cotas: '',
          valorCota: '',
          datasorteio: '',
          descricao: '',
          numeros: ''
        })
      }
    } else {
      if (item) {
        setResultadoForm({
          tipo: item.tipo,
          concurso: item.concurso,
          data: item.data,
          numeros: item.numeros.join(', '),
          ganhadores: item.ganhadores.toString(),
          premio: item.premio
        })
      } else {
        setResultadoForm({
          tipo: '',
          concurso: '',
          data: '',
          numeros: '',
          ganhadores: '',
          premio: ''
        })
      }
    }
    
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingItem(null)
  }

  const saveBolao = () => {
    const newBolao = {
      id: editingItem ? editingItem.id : Date.now(),
      tipo: bolaoForm.tipo,
      concurso: bolaoForm.concurso,
      premio: bolaoForm.premio,
      cotas: parseInt(bolaoForm.cotas),
      cotasVendidas: editingItem ? editingItem.cotasVendidas : 0,
      valorCota: parseFloat(bolaoForm.valorCota),
      datasorteio: bolaoForm.datasorteio,
      status: "Ativo",
      descricao: bolaoForm.descricao,
      numeros: bolaoForm.numeros.split(',').map(n => n.trim())
    }

    if (editingItem) {
      setBoloes(prev => prev.map(b => b.id === editingItem.id ? newBolao : b))
    } else {
      setBoloes(prev => [...prev, newBolao])
    }

    closeModal()
  }

  const saveResultado = () => {
    const newResultado = {
      id: editingItem ? editingItem.id : Date.now(),
      tipo: resultadoForm.tipo,
      concurso: resultadoForm.concurso,
      data: resultadoForm.data,
      numeros: resultadoForm.numeros.split(',').map(n => n.trim()),
      ganhadores: parseInt(resultadoForm.ganhadores),
      premio: resultadoForm.premio
    }

    if (editingItem) {
      setResultados(prev => prev.map(r => r.id === editingItem.id ? newResultado : r))
    } else {
      setResultados(prev => [...prev, newResultado])
    }

    closeModal()
  }

  const deleteBolao = (id: number) => {
    if (confirm('Tem certeza que deseja excluir este bolão?')) {
      setBoloes(prev => prev.filter(b => b.id !== id))
    }
  }

  const deleteResultado = (id: number) => {
    if (confirm('Tem certeza que deseja excluir este resultado?')) {
      setResultados(prev => prev.filter(r => r.id !== id))
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4">
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
              <Trophy className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Painel Administrativo</h1>
            <p className="text-gray-600">Digite a senha para acessar</p>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                placeholder="Digite a senha"
                className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>

            <button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-4 px-6 rounded-lg font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Entrar
            </button>

            <button
              onClick={() => router.push('/')}
              className="w-full text-gray-600 hover:text-gray-800 py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Voltar para o site</span>
            </button>
          </div>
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
                <span>Voltar ao Site</span>
              </button>
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-2 rounded-lg">
                  <Trophy className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-green-600 to-emerald-700 bg-clip-text text-transparent">
                  Painel Admin
                </h1>
              </div>
            </div>
            
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('boloes')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'boloes'
                  ? 'border-green-500 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Gerenciar Bolões
            </button>
            <button
              onClick={() => setActiveTab('resultados')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'resultados'
                  ? 'border-green-500 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Gerenciar Resultados
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Aba Bolões */}
        {activeTab === 'boloes' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Bolões</h2>
              <button
                onClick={() => openModal('bolao')}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl flex items-center space-x-2"
              >
                <Plus className="h-5 w-5" />
                <span>Novo Bolão</span>
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Tipo
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Concurso
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Prêmio
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Cotas
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Valor/Cota
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Sorteio
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Ações
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {boloes.map((bolao) => (
                      <tr key={bolao.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <Trophy className="h-5 w-5 text-green-500 mr-2" />
                            <span className="font-medium text-gray-900">{bolao.tipo}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {bolao.concurso}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                          {bolao.premio}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {bolao.cotasVendidas}/{bolao.cotas}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          R$ {bolao.valorCota.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(bolao.datasorteio).toLocaleDateString('pt-BR')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                            {bolao.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => openModal('bolao', bolao)}
                              className="text-blue-600 hover:text-blue-900 transition-colors"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => deleteBolao(bolao.id)}
                              className="text-red-600 hover:text-red-900 transition-colors"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Aba Resultados */}
        {activeTab === 'resultados' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Resultados</h2>
              <button
                onClick={() => openModal('resultado')}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl flex items-center space-x-2"
              >
                <Plus className="h-5 w-5" />
                <span>Novo Resultado</span>
              </button>
            </div>

            <div className="space-y-4">
              {resultados.map((resultado) => (
                <div key={resultado.id} className="bg-white rounded-2xl shadow-xl p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{resultado.tipo}</h3>
                      <p className="text-gray-600">Concurso {resultado.concurso} - {new Date(resultado.data).toLocaleDateString('pt-BR')}</p>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => openModal('resultado', resultado)}
                        className="text-blue-600 hover:text-blue-900 transition-colors p-2"
                      >
                        <Edit className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => deleteResultado(resultado.id)}
                        className="text-red-600 hover:text-red-900 transition-colors p-2"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Números Sorteados:</p>
                      <div className="flex flex-wrap gap-2">
                        {resultado.numeros.map((numero, idx) => (
                          <div key={idx} className="bg-gradient-to-r from-green-500 to-emerald-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                            {numero}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Ganhadores:</span>
                        <span className="font-semibold">{resultado.ganhadores}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Prêmio:</span>
                        <span className="font-semibold text-green-600">{resultado.premio}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold text-gray-900">
                  {editingItem ? 'Editar' : 'Novo'} {modalType === 'bolao' ? 'Bolão' : 'Resultado'}
                </h3>
                <button
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            <div className="p-6">
              {modalType === 'bolao' ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Tipo</label>
                      <select
                        value={bolaoForm.tipo}
                        onChange={(e) => setBolaoForm({...bolaoForm, tipo: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      >
                        <option value="">Selecione o tipo</option>
                        <option value="Mega-Sena">Mega-Sena</option>
                        <option value="Lotofácil">Lotofácil</option>
                        <option value="Quina">Quina</option>
                        <option value="Lotomania">Lotomania</option>
                        <option value="Dupla Sena">Dupla Sena</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Concurso</label>
                      <input
                        type="text"
                        value={bolaoForm.concurso}
                        onChange={(e) => setBolaoForm({...bolaoForm, concurso: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Ex: 2650"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Prêmio</label>
                      <input
                        type="text"
                        value={bolaoForm.premio}
                        onChange={(e) => setBolaoForm({...bolaoForm, premio: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Ex: R$ 35.000.000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Data do Sorteio</label>
                      <input
                        type="date"
                        value={bolaoForm.datasorteio}
                        onChange={(e) => setBolaoForm({...bolaoForm, datasorteio: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Total de Cotas</label>
                      <input
                        type="number"
                        value={bolaoForm.cotas}
                        onChange={(e) => setBolaoForm({...bolaoForm, cotas: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Ex: 50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Valor por Cota</label>
                      <input
                        type="number"
                        step="0.01"
                        value={bolaoForm.valorCota}
                        onChange={(e) => setBolaoForm({...bolaoForm, valorCota: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Ex: 25.00"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Descrição</label>
                    <textarea
                      value={bolaoForm.descricao}
                      onChange={(e) => setBolaoForm({...bolaoForm, descricao: e.target.value})}
                      rows={3}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Descrição do bolão..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Números Jogados (separados por vírgula)</label>
                    <input
                      type="text"
                      value={bolaoForm.numeros}
                      onChange={(e) => setBolaoForm({...bolaoForm, numeros: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Ex: 05, 12, 23, 34, 41, 58"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Tipo</label>
                      <select
                        value={resultadoForm.tipo}
                        onChange={(e) => setResultadoForm({...resultadoForm, tipo: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      >
                        <option value="">Selecione o tipo</option>
                        <option value="Mega-Sena">Mega-Sena</option>
                        <option value="Lotofácil">Lotofácil</option>
                        <option value="Quina">Quina</option>
                        <option value="Lotomania">Lotomania</option>
                        <option value="Dupla Sena">Dupla Sena</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Concurso</label>
                      <input
                        type="text"
                        value={resultadoForm.concurso}
                        onChange={(e) => setResultadoForm({...resultadoForm, concurso: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Ex: 2649"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Data do Sorteio</label>
                      <input
                        type="date"
                        value={resultadoForm.data}
                        onChange={(e) => setResultadoForm({...resultadoForm, data: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Número de Ganhadores</label>
                      <input
                        type="number"
                        value={resultadoForm.ganhadores}
                        onChange={(e) => setResultadoForm({...resultadoForm, ganhadores: e.target.value})}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Ex: 2"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Prêmio Total</label>
                    <input
                      type="text"
                      value={resultadoForm.premio}
                      onChange={(e) => setResultadoForm({...resultadoForm, premio: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Ex: R$ 28.500.000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Números Sorteados (separados por vírgula)</label>
                    <input
                      type="text"
                      value={resultadoForm.numeros}
                      onChange={(e) => setResultadoForm({...resultadoForm, numeros: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Ex: 05, 12, 23, 34, 41, 58"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 border-t bg-gray-50 flex justify-end space-x-4">
              <button
                onClick={closeModal}
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={modalType === 'bolao' ? saveBolao : saveResultado}
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl flex items-center space-x-2"
              >
                <Save className="h-4 w-4" />
                <span>Salvar</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}