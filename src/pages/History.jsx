import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  User,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useAutomation } from '../context/AutomationContext';

const ITEMS_PER_PAGE = 6;

export default function History() {
  const { logs } = useAutomation();

  // Filtros e Paginação da Tela 6 (Histórico)
  const [historyPeriod, setHistoryPeriod] = useState('7d'); // '7d' | '30d' | 'all'
  const [historySearchRoom, setHistorySearchRoom] = useState('');
  const [historyEquipmentFilter, setHistoryEquipmentFilter] = useState('Todos');
  const [historyUserFilter, setHistoryUserFilter] = useState('Todos');
  const [historyPage, setHistoryPage] = useState(1);

  const uniqueUsers = ['Todos', ...Array.from(new Set(logs.map((l) => l.user)))];
  const equipmentOptions = ['Todos', 'Luz', 'Porta', 'Ar-condicionado', 'Ambiente'];

  // Histórico filtrado e paginado para a Tela 6
  const filteredLogs = useMemo(() => {
    return logs.filter((item) => {
      const matchesPeriod =
        historyPeriod === 'all' ||
        (historyPeriod === '7d' && item.period === '7d') ||
        (historyPeriod === '30d' &&
          (item.period === '7d' || item.period === '30d'));
      const matchesRoom = item.room
        .toLowerCase()
        .includes(historySearchRoom.trim().toLowerCase());
      const matchesEquip =
        historyEquipmentFilter === 'Todos' ||
        item.equipment === historyEquipmentFilter;
      const matchesUser =
        historyUserFilter === 'Todos' || item.user === historyUserFilter;
      return matchesPeriod && matchesRoom && matchesEquip && matchesUser;
    });
  }, [
    logs,
    historyPeriod,
    historySearchRoom,
    historyEquipmentFilter,
    historyUserFilter
  ]);

  const totalHistoryPages = Math.max(
    1,
    Math.ceil(filteredLogs.length / ITEMS_PER_PAGE)
  );

  const safePage = Math.min(historyPage, totalHistoryPages);

  const paginatedLogs = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredLogs.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredLogs, safePage]);

  return (
    <div className="space-y-6">
      {/* Cabeçalho + Seletor de Período (Últimos 7 dias) como na Tela 6 da referência */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#26352E]">Histórico</h2>
          <p className="text-base text-gray-500 mt-0.5">
            Registro das ações realizadas no sistema
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            aria-label="Périodo do histórico"
            value={historyPeriod}
            onChange={(e) => {
              setHistoryPeriod(e.target.value);
              setHistoryPage(1);
            }}
            className="px-3.5 py-2 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-[#26352E] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#086B43]"
          >
            <option value="7d">Últimos 7 dias</option>
            <option value="30d">Últimos 30 dias</option>
            <option value="all">Todo o período</option>
          </select>
        </div>
      </div>

      {/* Barra de Filtros: Pesquisa por ambiente, Filtro por equipamento, Filtro por usuário */}
      <div className="bg-white rounded-2xl p-4 border border-gray-200/90 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            aria-label="Pesquisar por ambiente"
            value={historySearchRoom}
            onChange={(e) => {
              setHistorySearchRoom(e.target.value);
              setHistoryPage(1);
            }}
            placeholder="Pesquisar por ambiente..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-200 bg-[#F5F7F6]/60 text-sm text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-500 shrink-0" />
          <select
            aria-label="Filtrar por equipamento"
            value={historyEquipmentFilter}
            onChange={(e) => {
              setHistoryEquipmentFilter(e.target.value);
              setHistoryPage(1);
            }}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-[#F5F7F6]/60 text-sm text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
          >
            {equipmentOptions.map((eq) => (
              <option key={eq} value={eq}>
                Equipamento: {eq}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-gray-500 shrink-0" />
          <select
            aria-label="Filtrar por usuário"
            value={historyUserFilter}
            onChange={(e) => {
              setHistoryUserFilter(e.target.value);
              setHistoryPage(1);
            }}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-[#F5F7F6]/60 text-sm text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
          >
            {uniqueUsers.map((u) => (
              <option key={u} value={u}>
                Usuário: {u}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tabela de Histórico (Desktop/Tablet) + Cards Responsivos (Mobile) */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-sm overflow-hidden">
        {paginatedLogs.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-base font-bold text-[#26352E]">
              Nenhum registro encontrado para os filtros selecionados.
            </p>
            <button
              onClick={() => {
                setHistoryPeriod('all');
                setHistorySearchRoom('');
                setHistoryEquipmentFilter('Todos');
                setHistoryUserFilter('Todos');
                setHistoryPage(1);
              }}
              className="mt-3 px-4 py-2 rounded-xl bg-[#E9F5EC] text-[#086B43] text-sm font-semibold"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <>
            {/* Tabela Desktop */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F5F7F6] border-b border-gray-200 text-sm font-bold text-[#26352E] tracking-wide">
                    <th className="py-5 px-5">Data e Hora</th>
                    <th className="py-5 px-4">Usuário</th>
                    <th className="py-5 px-4">Ambiente</th>
                    <th className="py-5 px-4">Equipamento</th>
                    <th className="py-5 px-4">Ação</th>
                    <th className="py-5 px-5 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm text-[#26352E]">
                  {paginatedLogs.map((log) => (
                    <tr
                      key={log.id}
                      className="hover:bg-[#F5F7F6]/60 transition-colors"
                    >
                      <td className="py-5 px-5 font-medium text-gray-600 whitespace-nowrap">
                        {log.timestamp}
                      </td>
                      <td className="py-5 px-4 font-medium">{log.user}</td>
                      <td className="py-5 px-4 font-semibold text-[#086B43]">
                        {log.room}
                      </td>
                      <td className="py-5 px-4">{log.equipment}</td>
                      <td className="py-5 px-4 font-medium">{log.action}</td>
                      <td className="py-5 px-5 text-right">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-sm font-semibold ${
                            log.status === 'Sucesso'
                              ? 'bg-[#E9F5EC] text-[#086B43]'
                              : 'bg-red-50 text-red-700'
                          }`}
                        >
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Lista de Cards Adaptada para Mobile */}
            <div className="md:hidden divide-y divide-gray-100">
              {paginatedLogs.map((log) => (
                <div key={log.id} className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#086B43]">
                      {log.room}
                    </span>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-semibold ${
                        log.status === 'Sucesso'
                          ? 'bg-[#E9F5EC] text-[#086B43]'
                          : 'bg-red-50 text-red-700'
                      }`}
                    >
                      {log.status}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#26352E]">
                    {log.equipment} — {log.action}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-gray-500">
                    <span>{log.user}</span>
                    <span>{log.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Paginação Inferior idêntica à Tela 6 da referência (< 1 2 3 >) */}
        <div className="px-5 py-3.5 bg-[#F5F7F6]/50 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm text-gray-500">
            Exibindo {paginatedLogs.length} de {filteredLogs.length} registros
          </span>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setHistoryPage(Math.max(1, safePage - 1))}
              disabled={safePage === 1}
              className="w-11 h-11 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-gray-600 disabled:opacity-40"
              aria-label="Página anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from(
              { length: totalHistoryPages },
              (_, idx) => idx + 1
            ).map((pageNum) => (
              <button
                key={pageNum}
                onClick={() => setHistoryPage(pageNum)}
                className={`w-11 h-11 rounded-lg text-sm font-bold transition-colors ${
                  safePage === pageNum
                    ? 'bg-[#086B43] text-white shadow-sm'
                    : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {pageNum}
              </button>
            ))}

            <button
              onClick={() =>
                setHistoryPage(Math.min(totalHistoryPages, safePage + 1))
              }
              disabled={safePage === totalHistoryPages}
              className="w-11 h-11 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-gray-600 disabled:opacity-40"
              aria-label="Próxima página"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
