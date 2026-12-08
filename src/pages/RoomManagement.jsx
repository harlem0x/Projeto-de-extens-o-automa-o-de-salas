import React, { useMemo, useState } from 'react';
import { Building2, Plus, Search, AlertTriangle, List, LayoutGrid } from 'lucide-react';
import { useAutomation } from '../context/automationState';
import HelpButton from '../components/ui/HelpButton';
import { FLOORS } from '../services/iotApiService';
import { ROOM_TYPES } from '../services/roomRegistry';

const field = 'w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-[#086B43]';
const collator = new Intl.Collator('pt-BR', { numeric: true, sensitivity: 'base' });
const emptyForm = () => ({ name: '', floor: FLOORS[0], type: 'classroom', active: true });

export default function RoomManagement() {
  const { allRooms, registerRoom, setRoomActive, loadingAction } = useAutomation();
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [listError, setListError] = useState('');
  const [query, setQuery] = useState('');
  const [floor, setFloor] = useState('all');
  const [status, setStatus] = useState('all');
  const [viewMode, setViewMode] = useState('list');
  const [sortBy, setSortBy] = useState('name-asc');
  const [success, setSuccess] = useState('');
  const activeCount = allRooms.filter((room) => room.active !== false).length;
  const filtered = useMemo(() => allRooms.filter((room) => (
    (floor === 'all' || room.floor === floor) &&
    room.name.toLocaleLowerCase('pt-BR').includes(query.trim().toLocaleLowerCase('pt-BR')) &&
    (status === 'all' || (status === 'active' ? room.active !== false : room.active === false))
  )).sort((a, b) => {
    const [key, direction] = sortBy.split('-');
    const nameOrder = collator.compare(a.name, b.name);
    const floorOrder = FLOORS.indexOf(a.floor) - FLOORS.indexOf(b.floor);
    let order = nameOrder;
    if (key === 'floor') order = floorOrder;
    if (key === 'type') order = collator.compare(
      ROOM_TYPES.find((type) => type.value === a.type)?.label || '',
      ROOM_TYPES.find((type) => type.value === b.type)?.label || ''
    );
    if (key === 'status') order = Number(b.active !== false) - Number(a.active !== false);
    return order * (direction === 'desc' ? -1 : 1) || nameOrder || floorOrder || collator.compare(a.id, b.id);
  }), [allRooms, query, floor, status, sortBy]);
  const updateForm = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    setError('');
    setSuccess('');
  };

  return (
    <div className="space-y-7">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#26352E]">Gerenciar salas</h2>
        <p className="text-base text-gray-600 mt-2">Cadastre novos ambientes e escolha quais ficam disponíveis para a automação.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" aria-label="Resumo do cadastro">
        {[['Salas cadastradas', allRooms.length], ['Ativas', activeCount], ['Desativadas', allRooms.length - activeCount]].map(([label, count]) => (
          <div key={label} className="bg-white rounded-2xl border border-gray-200 p-5">
            <p className="text-sm text-gray-600">{label}</p><p className="text-3xl font-bold text-[#086B43] mt-2">{count}</p>
          </div>
        ))}
      </div>

      <section className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-7" aria-labelledby="new-room-title">
        <div className="flex items-center gap-3 mb-5"><Building2 aria-hidden="true" className="w-6 h-6 text-[#086B43]" /><h3 id="new-room-title" className="text-xl font-bold">Cadastrar sala</h3><HelpButton title="Cadastro de salas"><p>Informe nome, andar e tipo. Não é permitido repetir o nome de uma sala no mesmo andar, inclusive se ela estiver desativada.</p><p>Novas salas começam com porta fechada, iluminação e ar desligados. O cadastro fica salvo neste navegador.</p><p>Marque Disponibilizar sala após o cadastro para incluí-la imediatamente nos controles.</p></HelpButton></div>
        {error && <p role="alert" className="mb-5 rounded-xl bg-red-50 border border-red-200 text-red-800 p-4">{error}</p>}
        {success && <p role="status" className="mb-5 rounded-xl bg-[#E9F5EC] text-[#086B43] p-4">{success}</p>}
        <form noValidate onSubmit={(event) => {
          event.preventDefault();
          const result = registerRoom(form);
          if (!result.ok) { setError(result.error); setSuccess(''); return; }
          setForm((prev) => ({ ...prev, name: '' }));
          setError('');
          setSuccess(`${result.room.name} cadastrada no ${result.room.floor}${result.room.active ? ' e disponível nos controles' : ' como desativada'}.`);
        }} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            <label className="flex flex-col gap-2 text-base font-semibold">Nome da sala <span className="sr-only">(obrigatório)</span>
              <input name="name" value={form.name} onChange={updateForm} required maxLength={80} placeholder="Ex.: Sala 104" autoComplete="off" className={field} />
            </label>
            <label className="flex flex-col gap-2 text-base font-semibold">Andar
              <select name="floor" value={form.floor} onChange={updateForm} className={field}>{FLOORS.map((name) => <option key={name} value={name}>{name}</option>)}</select>
            </label>
            <label className="flex flex-col gap-2 text-base font-semibold">Tipo de ambiente
              <select name="type" value={form.type} onChange={updateForm} className={field}>{ROOM_TYPES.map((type) => <option key={type.value} value={type.value}>{type.label}</option>)}</select>
            </label>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <label className="inline-flex items-center gap-3 min-h-12 cursor-pointer text-base"><input type="checkbox" name="active" checked={form.active} onChange={updateForm} className="w-6 h-6 accent-[#086B43]" />Disponibilizar sala após o cadastro</label>
            <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#086B43] text-white font-semibold px-5 py-3 hover:bg-[#16834F]"><Plus className="w-5 h-5" aria-hidden="true" />Cadastrar sala</button>
          </div>
        </form>
      </section>

      <section aria-labelledby="registered-rooms-title" className="space-y-4">
        <div className="flex items-center gap-2">
          <h3 id="registered-rooms-title" className="text-xl font-bold">Salas cadastradas</h3>
          <HelpButton title="Ativar e desativar salas">
            <p>Desativar uma sala retira o ambiente dos controles, dos indicadores de equipamentos e dos alertas de conexão. O cadastro e os registros anteriores são mantidos.</p>
            <p>Essa ação não abre ou fecha portas nem liga ou desliga equipamentos. Online/offline é um estado separado, que indica a conexão do controlador.</p>
            <p>Use o switch de cada sala para alterar a situação. A configuração fica salva neste navegador.</p>
          </HelpButton>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-4 bg-white rounded-2xl border border-gray-200 p-5">
          <label className="flex flex-col gap-2 text-sm font-semibold">Buscar sala
            <span className="relative"><Search aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Nome da sala" className={`${field} pl-11`} /></span>
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold">Andar
            <select value={floor} onChange={(event) => setFloor(event.target.value)} className={field}><option value="all">Todos os andares</option>{FLOORS.map((name) => <option key={name} value={name}>{name}</option>)}</select>
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold">Situação do cadastro
            <select value={status} onChange={(event) => setStatus(event.target.value)} className={field}><option value="all">Todas</option><option value="active">Ativas</option><option value="inactive">Desativadas</option></select>
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold">Ordenar por
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} className={field}>
              <option value="name-asc">Nome: A–Z</option>
              <option value="name-desc">Nome: Z–A</option>
              <option value="floor-asc">Andar: menor para maior</option>
              <option value="floor-desc">Andar: maior para menor</option>
              <option value="type-asc">Tipo: A–Z</option>
              <option value="type-desc">Tipo: Z–A</option>
              <option value="status-asc">Ativas primeiro</option>
              <option value="status-desc">Desativadas primeiro</option>
            </select>
          </label>
        </div>
        {listError && <p role="alert" className="flex items-center gap-2 bg-red-50 text-red-800 rounded-xl p-4"><AlertTriangle className="w-5 h-5 shrink-0" />{listError}</p>}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-gray-600" role="status">{filtered.length} sala(s) encontrada(s)</p>
          <div role="group" aria-label="Modo de visualização das salas" className="inline-flex flex-wrap gap-1 rounded-xl border border-gray-200 bg-white p-1">
            {[{ value: 'list', label: 'Lista', icon: List }, { value: 'matrix', label: 'Matriz', icon: LayoutGrid }].map(({ value, label, icon: Icon }) => (
              <button key={value} type="button" onClick={() => setViewMode(value)} aria-pressed={viewMode === value} aria-controls="registered-rooms" className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-base font-semibold transition-colors ${viewMode === value ? 'bg-[#086B43] text-white' : 'text-gray-600 hover:bg-[#E9F5EC]'}`}>
                <Icon className="w-5 h-5" aria-hidden="true" />{label}
              </button>
            ))}
          </div>
        </div>
        <ul id="registered-rooms" aria-label={`Salas cadastradas em modo ${viewMode === 'list' ? 'lista' : 'matriz'}`} className={viewMode === 'matrix' ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4' : 'bg-white border border-gray-200 rounded-2xl divide-y divide-gray-200'}>
          {filtered.map((room) => {
            const active = room.active !== false;
            return (
              <li key={room.id} className={viewMode === 'matrix' ? `p-5 sm:p-6 xl:p-4 2xl:p-5 flex flex-col items-stretch justify-between gap-5 rounded-2xl border shadow-sm ${active ? 'bg-white border-gray-200' : 'bg-gray-50 border-gray-300'}` : 'p-5 sm:px-7 flex flex-wrap items-center justify-between gap-5'}>
                <div className="min-w-0 flex-1">
                  {viewMode === 'matrix' && <span className={`inline-flex p-3 rounded-xl mb-4 ${active ? 'bg-[#E9F5EC] text-[#086B43]' : 'bg-gray-200 text-gray-600'}`}><Building2 className="w-6 h-6" aria-hidden="true" /></span>}<p className="text-base font-semibold break-words">{room.name}</p><p className="text-sm text-gray-600 mt-1">{room.floor} · {ROOM_TYPES.find((type) => type.value === room.type)?.label}</p></div>
                <label className={`inline-flex items-center gap-3 cursor-pointer min-h-12 ${viewMode === 'matrix' ? 'flex-wrap border-t border-gray-200 pt-4' : ''}`}>
                  <input type="checkbox" role="switch" aria-label={`Sala ativa: ${room.name} — ${room.floor}`} checked={active} disabled={Boolean(loadingAction)} onChange={(event) => {
                    const result = setRoomActive(room.id, event.target.checked);
                    setListError(result.ok ? '' : result.error);
                  }} className="sr-only peer" />
                  <span aria-hidden="true" className={`w-14 h-8 rounded-full relative shrink-0 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#086B43] peer-focus-visible:ring-offset-4 peer-disabled:opacity-50 ${active ? 'bg-[#16834F]' : 'bg-gray-500'}`}><span className={`absolute left-1 top-1 w-6 h-6 rounded-full bg-white shadow transition-transform ${active ? 'translate-x-6' : ''}`} /></span>
                  <span className={`text-sm font-semibold ${active ? 'text-[#086B43]' : 'text-gray-600'}`}>{active ? 'Ativa' : 'Desativada'}</span>
                </label>
              </li>
            );
          })}
          {!filtered.length && <li className={`p-8 text-center text-gray-600 ${viewMode === 'matrix' ? 'col-span-full rounded-2xl bg-white border border-gray-200' : ''}`}>Nenhuma sala encontrada. Cadastre uma sala ou ajuste os filtros.</li>}
        </ul>
      </section>
    </div>
  );
}
