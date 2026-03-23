import { useState, useEffect } from 'react';
import { Plus, Clock, Trash2, X, Sun, Sunset, Moon } from 'lucide-react';

// Tipos
interface Agendamento {
  id: string;
  tutor: string;
  pet: string;
  telefone: string;
  servico: string;
  data: string;
  hora: string;
}

interface Secao {
  id: string;
  nome: string;
  horario: string;
  icone: React.ReactNode;
}

// Seções do dia
const SECOES: Secao[] = [
  { id: 'manha', nome: 'Manhã', horario: '08:00 - 12:00', icone: <Sun className="w-6 h-6" /> },
  { id: 'tarde', nome: 'Tarde', horario: '12:00 - 18:00', icone: <Sunset className="w-6 h-6" /> },
  { id: 'noite', nome: 'Noite', horario: '18:00 - 22:00', icone: <Moon className="w-6 h-6" /> }
];

function App() {
  const [dataSelecionada, setDataSelecionada] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [modalAberto, setModalAberto] = useState(false);
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
  const [erros, setErros] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState({
    tutor: '',
    pet: '',
    telefone: '',
    servico: '',
    data: '',
    hora: ''
  });

  // Carregar agendamentos do localStorage
  useEffect(() => {
    const salvos = localStorage.getItem('agendamentos');
    if (salvos) {
      setAgendamentos(JSON.parse(salvos));
    }
  }, []);

  // Salvar agendamentos no localStorage
  useEffect(() => {
    localStorage.setItem('agendamentos', JSON.stringify(agendamentos));
  }, [agendamentos]);

  // Determinar seção do horário
  const determinarSecao = (hora: string): string => {
    const [h] = hora.split(':').map(Number);
    if (h >= 8 && h < 12) return 'manha';
    if (h >= 12 && h < 18) return 'tarde';
    if (h >= 18 && h < 22) return 'noite';
    return '';
  };

  // Validar horário
  const validarHorario = (hora: string): boolean => {
    const [h] = hora.split(':').map(Number);
    if (h < 8 || h >= 22) return false;
    return true;
  };

  // Verificar conflito de horário
  const verificarConflito = (data: string, hora: string): boolean => {
    return agendamentos.some(ag => ag.data === data && ag.hora === hora);
  };

  // Validar formulário
  const validarFormulario = (): boolean => {
    const novosErros: Record<string, string> = {};

    if (!formData.tutor.trim()) {
      novosErros.tutor = 'Nome do tutor é obrigatório';
    }

    if (!formData.pet.trim()) {
      novosErros.pet = 'Nome do pet é obrigatório';
    }

    if (!formData.telefone.trim()) {
      novosErros.telefone = 'Telefone é obrigatório';
    } else if (!/^\(\d{2}\)\s?\d{4,5}-?\d{4}$/.test(formData.telefone)) {
      novosErros.telefone = 'Telefone inválido. Use o formato (99) 99999-9999';
    }

    if (!formData.servico.trim()) {
      novosErros.servico = 'Descrição do serviço é obrigatória';
    }

    if (!formData.data) {
      novosErros.data = 'Data é obrigatória';
    }

    if (!formData.hora) {
      novosErros.hora = 'Hora é obrigatória';
    } else if (!validarHorario(formData.hora)) {
      novosErros.hora = 'Horário deve estar entre 08:00 e 22:00';
    } else if (verificarConflito(formData.data, formData.hora)) {
      novosErros.hora = 'Já existe um agendamento neste horário';
    }

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  // Abrir modal
  const abrirModal = () => {
    setModalAberto(true);
    setFormData({
      tutor: '',
      pet: '',
      telefone: '',
      servico: '',
      data: dataSelecionada,
      hora: ''
    });
    setErros({});
  };

  // Fechar modal
  const fecharModal = () => {
    setModalAberto(false);
    setErros({});
  };

  // Criar agendamento
  const criarAgendamento = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validarFormulario()) {
      return;
    }

    const novoAgendamento: Agendamento = {
      id: Date.now().toString(),
      ...formData
    };

    setAgendamentos([...agendamentos, novoAgendamento]);
    fecharModal();
  };

  // Remover agendamento
  const removerAgendamento = (id: string) => {
    setAgendamentos(agendamentos.filter(ag => ag.id !== id));
  };

  // Filtrar agendamentos por data e seção
  const filtrarAgendamentos = (secaoId: string) => {
    return agendamentos
      .filter(ag => ag.data === dataSelecionada && determinarSecao(ag.hora) === secaoId)
      .sort((a, b) => a.hora.localeCompare(b.hora));
  };

  // Formatar telefone
  const formatarTelefone = (valor: string) => {
    const numeros = valor.replace(/\D/g, '');
    if (numeros.length <= 11) {
      return numeros
        .replace(/^(\d{2})(\d)/g, '($1) $2')
        .replace(/(\d{5})(\d)/, '$1-$2');
    }
    return valor;
  };

  // Formatar data para exibição
  const formatarData = (data: string) => {
    const [ano, mes, dia] = data.split('-');
    return `${dia}/${mes}/${ano}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-indigo-900">
                🐾 Agenda Veterinária
              </h1>
              <p className="text-gray-600 mt-1">Gerencie seus atendimentos</p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">Data:</label>
                <input
                  type="date"
                  value={dataSelecionada}
                  onChange={(e) => setDataSelecionada(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              
              <button
                onClick={abrirModal}
                className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg"
              >
                <Plus className="w-5 h-5" />
                Novo Agendamento
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 bg-white rounded-lg shadow p-4">
          <h2 className="text-xl font-semibold text-gray-800">
            Agendamentos de {formatarData(dataSelecionada)}
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {SECOES.map((secao) => {
            const agendamentosSecao = filtrarAgendamentos(secao.id);
            
            return (
              <div key={secao.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                {/* Cabeçalho da Seção */}
                <div className={`p-4 ${
                  secao.id === 'manha' ? 'bg-yellow-500' :
                  secao.id === 'tarde' ? 'bg-orange-500' :
                  'bg-indigo-900'
                } text-white`}>
                  <div className="flex items-center gap-3">
                    {secao.icone}
                    <div>
                      <h3 className="font-bold text-lg">{secao.nome}</h3>
                      <p className="text-sm opacity-90">{secao.horario}</p>
                    </div>
                  </div>
                  <div className="mt-2 text-sm font-medium">
                    {agendamentosSecao.length} {agendamentosSecao.length === 1 ? 'agendamento' : 'agendamentos'}
                  </div>
                </div>

                {/* Lista de Agendamentos */}
                <div className="p-4 space-y-3 min-h-[200px]">
                  {agendamentosSecao.length === 0 ? (
                    <div className="text-center py-8 text-gray-400">
                      <Clock className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p>Nenhum agendamento</p>
                    </div>
                  ) : (
                    agendamentosSecao.map((agendamento) => (
                      <div
                        key={agendamento.id}
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow bg-gray-50"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-indigo-600" />
                            <span className="font-bold text-indigo-900">{agendamento.hora}</span>
                          </div>
                          <button
                            onClick={() => removerAgendamento(agendamento.id)}
                            className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1 rounded transition-colors"
                            title="Remover agendamento"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        
                        <div className="space-y-1 text-sm">
                          <p className="font-semibold text-gray-900">🐕 {agendamento.pet}</p>
                          <p className="text-gray-700">👤 {agendamento.tutor}</p>
                          <p className="text-gray-600">📞 {agendamento.telefone}</p>
                          <p className="text-gray-800 mt-2 pt-2 border-t border-gray-200">
                            <span className="font-medium">Serviço:</span> {agendamento.servico}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Modal */}
      {modalAberto && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={fecharModal}
        >
          <div 
            className="bg-white rounded-lg shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cabeçalho do Modal */}
            <div className="flex justify-between items-center p-6 border-b border-gray-200 bg-indigo-600 text-white rounded-t-lg">
              <h2 className="text-2xl font-bold">Agende um Atendimento</h2>
              <button
                onClick={fecharModal}
                className="hover:bg-indigo-700 p-1 rounded transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Formulário */}
            <form onSubmit={criarAgendamento} className="p-6 space-y-4">
              {/* Nome do Tutor */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nome do Tutor <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.tutor}
                  onChange={(e) => setFormData({ ...formData, tutor: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                    erros.tutor ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Digite o nome do tutor"
                  autoFocus
                />
                {erros.tutor && <p className="text-red-500 text-xs mt-1">{erros.tutor}</p>}
              </div>

              {/* Nome do Pet */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nome do Pet <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.pet}
                  onChange={(e) => setFormData({ ...formData, pet: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                    erros.pet ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Digite o nome do pet"
                />
                {erros.pet && <p className="text-red-500 text-xs mt-1">{erros.pet}</p>}
              </div>

              {/* Telefone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Telefone <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={formData.telefone}
                  onChange={(e) => setFormData({ ...formData, telefone: formatarTelefone(e.target.value) })}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                    erros.telefone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="(99) 99999-9999"
                  maxLength={15}
                />
                {erros.telefone && <p className="text-red-500 text-xs mt-1">{erros.telefone}</p>}
              </div>

              {/* Descrição do Serviço */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descrição do Serviço <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.servico}
                  onChange={(e) => setFormData({ ...formData, servico: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                    erros.servico ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Ex: Consulta, Vacina, Banho e Tosa..."
                  rows={3}
                />
                {erros.servico && <p className="text-red-500 text-xs mt-1">{erros.servico}</p>}
              </div>

              {/* Data e Hora */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Data <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={formData.data}
                    onChange={(e) => setFormData({ ...formData, data: e.target.value })}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                      erros.data ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {erros.data && <p className="text-red-500 text-xs mt-1">{erros.data}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Hora <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="time"
                    value={formData.hora}
                    onChange={(e) => setFormData({ ...formData, hora: e.target.value })}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                      erros.hora ? 'border-red-500' : 'border-gray-300'
                    }`}
                    min="08:00"
                    max="21:59"
                  />
                  {erros.hora && <p className="text-red-500 text-xs mt-1">{erros.hora}</p>}
                </div>
              </div>

              {/* Informação de Horário */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-800">
                  <span className="font-medium">Horários disponíveis:</span>
                  <br />
                  🌅 Manhã: 08:00 - 12:00
                  <br />
                  ☀️ Tarde: 12:00 - 18:00
                  <br />
                  🌙 Noite: 18:00 - 22:00
                </p>
              </div>

              {/* Botões */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={fecharModal}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg"
                >
                  Agendar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
