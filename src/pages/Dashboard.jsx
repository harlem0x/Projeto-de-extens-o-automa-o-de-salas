import React, { useState } from 'react';
import {
  Activity, ArrowUpRight, CheckCircle2, DoorClosed, DoorOpen, History,
  Layers, Lightbulb, Snowflake, Wifi, WifiOff
} from 'lucide-react';
import { useAutomation } from '../context/automationState';
import HelpButton from '../components/ui/HelpButton';
import { FLOORS } from '../services/iotApiService';
import MyReservations from '../components/devices/MyReservations';

const percent = (value, total) => total ? Math.round(value / total * 100) : 0;
const panel = 'bg-white rounded-2xl border border-gray-200/80 shadow-sm p-5 sm:p-6';

function Indicator({ icon: Icon, label, value, detail, count, total, color }) {
  return (
    <article className={panel}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-gray-500">{label}</p>
        <span className="rounded-xl p-2.5" style={{ backgroundColor: `${color}12`, color }}>
          <Icon className="w-4 h-4" aria-hidden="true" />
        </span>
      </div>
      <p className="text-4xl font-bold tracking-tight text-[#26352E] mt-3">{value}</p>
      <p className="text-sm text-gray-500 mt-1.5">{detail}</p>
      <div className="h-1.5 rounded-full bg-gray-100 mt-5 overflow-hidden" aria-hidden="true">
        <div className="h-full rounded-full transition-all" style={{ width: `${percent(count, total)}%`, backgroundColor: color }} />
      </div>
    </article>
  );
}

// As barras usam contagens do estado compartilhado e do histórico da sessão.
export default function Dashboard() {
  const { rooms, logs, lastSync, can, setCurrentScreen, openFloorEnvironments, openRoomControl } = useAutomation();
  const [floor, setFloor] = useState('all');
  const visibleRooms = rooms.filter((room) => floor === 'all' || room.floor === floor);
  const visibleLogs = logs.filter((log) => floor === 'all' || log.floor === floor);
  const onlineRooms = visibleRooms.filter((room) => room.online);
  const offlineRooms = visibleRooms.filter((room) => !room.online);
  const active = onlineRooms.filter((room) => room.light || room.acOn).length;
  const lights = onlineRooms.filter((room) => room.light).length;
  const ac = onlineRooms.filter((room) => room.acOn).length;
  const doors = onlineRooms.filter((room) => room.doorOpen).length;
  const closedDoors = onlineRooms.length - doors;
  const success = visibleLogs.filter((log) => log.status === 'Sucesso').length;
  const dailyCounts = new Map();
  visibleLogs.forEach((log) => {
    const date = log.timestamp.split(' - ')[0];
    const [day, month, year] = date.split('/');
    const key = `${year}-${month}-${day}`;
    const entry = dailyCounts.get(key) || { date, success: 0, failure: 0 };
    if (log.status === 'Sucesso') entry.success += 1;
    else entry.failure += 1;
    dailyCounts.set(key, entry);
  });
  const days = [...dailyCounts.entries()].sort(([a], [b]) => a.localeCompare(b)).slice(-7).map(([, entry]) => entry);
  const maxActions = Math.max(1, ...days.map((day) => day.success + day.failure));
  const equipment = [
    { label: 'Iluminação ligada', icon: Lightbulb, count: lights, color: '#16834F' },
    { label: 'Ar-condicionado ligado', icon: Snowflake, count: ac, color: '#0284C7' },
    { label: 'Portas abertas', icon: DoorOpen, count: doors, color: '#D97706' }
  ];

  return (
    <div className="space-y-6">
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold tracking-[0.18em] text-[#16834F] uppercase mb-2">Visão geral do campus</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#26352E]">Dashboard de uso</h2>
          <p className="text-base text-gray-500 mt-2">Acompanhe a utilização dos ambientes e a atividade da automação.</p>
        </div>
        <label className="text-sm font-semibold text-gray-600 flex flex-col gap-1.5">
          Filtrar por andar
          <select value={floor} onChange={(event) => setFloor(event.target.value)} className="bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-base text-[#26352E] min-w-44 focus:outline-none focus:ring-2 focus:ring-[#16834F]">
            <option value="all">Todos os andares</option>
            {FLOORS.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </label>
      </section>

      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500">
        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#16834F]" />Simulação IoT · atualização pelos controles</span>
        <span>Última atualização: {lastSync}</span>
      </div>

      {can('reservations') && <MyReservations />}

      <section aria-label="Indicadores de uso atual" className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-5 gap-4">
        <Indicator icon={Activity} label="Ambientes ativos" value={`${active} / ${visibleRooms.length}`} detail="Online com luz ou ar ligado" count={active} total={visibleRooms.length} color="#086B43" />
        <Indicator icon={Lightbulb} label="Iluminação em uso" value={`${percent(lights, onlineRooms.length)}%`} detail={`${lights} de ${onlineRooms.length} ambientes online com luz ligada`} count={lights} total={onlineRooms.length} color="#16834F" />
        <Indicator icon={Snowflake} label="Climatização em uso" value={`${percent(ac, onlineRooms.length)}%`} detail={`${ac} de ${onlineRooms.length} ambientes online com ar ligado`} count={ac} total={onlineRooms.length} color="#0284C7" />
        <Indicator icon={DoorOpen} label="Salas abertas" value={`${doors} / ${onlineRooms.length}`} detail={`${doors} abertas · ${closedDoors} fechadas nos ambientes online`} count={doors} total={onlineRooms.length} color="#D97706" />
        <Indicator icon={Wifi} label="Ambientes online" value={`${percent(onlineRooms.length, visibleRooms.length)}%`} detail={`${onlineRooms.length} online · ${offlineRooms.length} offline`} count={onlineRooms.length} total={visibleRooms.length} color={offlineRooms.length ? '#D97706' : '#086B43'} />
      </section>

      <section className={panel} aria-labelledby="doors-title">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2"><h3 id="doors-title" className="text-xl font-bold text-[#26352E]">Salas abertas e fechadas</h3><HelpButton title="Estado das portas"><p>Aberta ou fechada corresponde ao estado da porta, sem indicar ocupação da sala.</p><p>Ambientes offline não entram na contagem porque o estado atual não pode ser confirmado.</p></HelpButton></div>
            <p className="text-sm text-gray-500 mt-1">Estado das portas nos {onlineRooms.length} ambientes online do filtro selecionado</p>
          </div>
          <span className="text-sm bg-[#E9F5EC] text-[#086B43] px-3 py-1 rounded-full font-semibold">Agora</span>
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 sm:p-5">
            <dt className="flex items-center gap-2 text-base font-semibold text-amber-800"><DoorOpen className="w-5 h-5" aria-hidden="true" />Salas abertas</dt>
            <dd className="text-3xl font-bold text-[#26352E] mt-2">{doors}<span className="text-base font-medium text-amber-800 ml-3">{percent(doors, onlineRooms.length)}%</span></dd>
          </div>
          <div className="rounded-xl bg-[#E9F5EC] border border-[#A6D9A1] p-4 sm:p-5">
            <dt className="flex items-center gap-2 text-base font-semibold text-[#086B43]"><DoorClosed className="w-5 h-5" aria-hidden="true" />Salas fechadas</dt>
            <dd className="text-3xl font-bold text-[#26352E] mt-2">{closedDoors}<span className="text-base font-medium text-[#086B43] ml-3">{percent(closedDoors, onlineRooms.length)}%</span></dd>
          </div>
        </dl>
        {onlineRooms.length ? (
          <div role="img" aria-label={`Portas dos ambientes online: ${doors} salas abertas (${percent(doors, onlineRooms.length)}%) e ${closedDoors} salas fechadas (${percent(closedDoors, onlineRooms.length)}%)`} className="flex h-8 rounded-full bg-gray-100 overflow-hidden mt-5">
            <div className="bg-amber-500 h-full transition-all duration-300" style={{ width: `${doors / onlineRooms.length * 100}%` }} />
            <div className="bg-[#16834F] h-full transition-all duration-300" style={{ width: `${closedDoors / onlineRooms.length * 100}%` }} />
          </div>
        ) : <p className="text-base text-gray-600 mt-5">Nenhum ambiente online para exibir o estado das portas.</p>}
      </section>

      <div className="grid grid-cols-1 2xl:grid-cols-2 gap-6">
        <section className={panel} aria-labelledby="equipment-title">
          <div className="flex items-start justify-between gap-3">
            <div><div className="flex items-center gap-2"><h3 id="equipment-title" className="text-xl font-bold text-[#26352E]">Uso dos equipamentos</h3><HelpButton title="Indicadores de uso"><p>Ambientes offline são excluídos deste gráfico. Uso indica estado dos dispositivos, sem medição de ocupação ou energia.</p></HelpButton></div><p className="text-sm text-gray-500 mt-1">Estado atual nos {onlineRooms.length} ambientes online</p></div>
            <span className="text-sm bg-[#E9F5EC] text-[#086B43] px-2 py-1 rounded-full font-semibold whitespace-nowrap">Agora</span>
          </div>
          <div className="space-y-7 mt-8">
            {equipment.map(({ label, icon: Icon, count, color }) => (
              <div key={label}>
                <div className="flex flex-wrap justify-between gap-2 text-sm mb-2.5">
                  <span className="flex items-center gap-2 text-gray-600"><Icon className="w-4 h-4" style={{ color }} />{label}</span>
                  <span className="text-xl font-bold text-[#26352E]">{count} <span className="font-normal text-gray-500">/ {onlineRooms.length} · {percent(count, onlineRooms.length)}%</span></span>
                </div>
                <div role="img" aria-label={`${label}: ${count} de ${onlineRooms.length} ambientes online`} className="h-4 rounded-full bg-gray-100 overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-300" style={{ width: `${percent(count, onlineRooms.length)}%`, backgroundColor: color }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={panel} aria-labelledby="activity-title">
          <h3 id="activity-title" className="text-xl font-bold text-[#26352E]">Atividade da automação</h3>
          <p className="text-sm text-gray-500 mt-1">Comandos nas últimas 7 datas com registros</p>
          <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-600">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#16834F]" />Sucesso</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-500" />Falha</span>
          </div>
          {days.length ? (
            <div className="overflow-x-auto mt-5" role="region" aria-label="Gráfico de comandos por dia" tabIndex={0}>
            <div className="flex gap-2 sm:gap-4 items-end h-52 min-w-[400px] border-b border-gray-100">
              {days.map((day) => (
                <div key={day.date} className="flex-1 min-w-0 flex flex-col items-center justify-end h-full">
                  <span className="text-base font-semibold text-[#26352E] mb-2">{day.success + day.failure}</span>
                  <div role="img" aria-label={`${day.date}: ${day.success} comandos com sucesso e ${day.failure} com falha`} className="w-full max-w-12 flex flex-col justify-end rounded-t-md overflow-hidden" style={{ height: `${(day.success + day.failure) / maxActions * 140}px` }} title={`${day.date}: ${day.success} sucesso, ${day.failure} falha`}>
                    <div className="bg-amber-500" style={{ height: `${percent(day.failure, day.success + day.failure)}%` }} />
                    <div className="bg-[#16834F]" style={{ height: `${percent(day.success, day.success + day.failure)}%` }} />
                  </div>
                  <span className="text-sm text-gray-500 py-2 whitespace-nowrap">{day.date.slice(0, 5)}</span>
                </div>
              ))}
            </div>
            </div>
          ) : <div className="h-52 mt-5 flex items-center justify-center text-base text-gray-500">Nenhum comando registrado neste andar.</div>}
          <p className="text-sm text-gray-500 mt-4">{visibleLogs.length} comandos no histórico · {visibleLogs.length ? `${percent(success, visibleLogs.length)}% de sucesso` : 'Sem dados de sucesso'}</p>
        </section>
      </div>

      <section className={panel} aria-labelledby="floor-title">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div><h3 id="floor-title" className="text-xl font-bold text-[#26352E]">Utilização por andar</h3><p className="text-sm text-gray-500 mt-1">Ambientes online com iluminação ou climatização ligada</p></div>
          <button disabled={!can('controls')} onClick={() => setCurrentScreen('floors')} className="text-sm font-semibold text-[#086B43] inline-flex items-center gap-1">Abrir controles<ArrowUpRight className="w-4 h-4" /></button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-4 gap-3">
          {FLOORS.filter((name) => floor === 'all' || floor === name).map((name) => {
            const floorRooms = rooms.filter((room) => room.floor === name);
            const inUse = floorRooms.filter((room) => room.online && (room.light || room.acOn)).length;
            const offline = floorRooms.filter((room) => !room.online).length;
            return (
              <button key={name} disabled={!can('controls')} onClick={() => openFloorEnvironments(name)} className="text-left rounded-xl border border-gray-200 p-4 hover:border-[#16834F] hover:bg-[#E9F5EC]/40 transition-colors group">
                <div className="flex items-center justify-between"><span className="inline-flex items-center gap-2 text-base font-semibold text-[#26352E]"><Layers className="w-4 h-4 text-[#16834F]" />{name}</span><ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-[#086B43]" /></div>
                <p className="text-2xl font-bold text-[#26352E] mt-4">{percent(inUse, floorRooms.length)}<span className="text-base">%</span></p>
                <div className="bg-gray-100 h-2 rounded-full overflow-hidden my-2" aria-hidden="true"><div className="bg-[#16834F] h-full rounded-full" style={{ width: `${percent(inUse, floorRooms.length)}%` }} /></div>
                <p className="text-sm text-gray-500">{inUse} de {floorRooms.length} ativos{offline > 0 && <span className="text-red-600"> · {offline} offline</span>}</p>
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 2xl:grid-cols-2 gap-6">
        <section className={panel}>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4"><h3 className="text-xl font-bold text-[#26352E]">Últimas ações</h3><button disabled={!can('history')} onClick={() => setCurrentScreen('history')} className="text-sm text-[#086B43] font-semibold flex items-center gap-1"><History className="w-3.5 h-3.5" />Ver histórico</button></div>
          {visibleLogs.length ? <ul className="divide-y divide-gray-100">{visibleLogs.slice(0, 4).map((log) => (
            <li key={log.id} className="py-3 flex items-start gap-3">
              <span className={`p-2 rounded-lg ${log.status === 'Sucesso' ? 'bg-[#E9F5EC] text-[#16834F]' : 'bg-amber-50 text-amber-700'}`}><Activity className="w-4 h-4" /></span>
              <div className="flex-1 min-w-0"><p className="text-sm font-semibold text-[#26352E]">{log.room} · {log.floor}</p><p className="text-sm text-gray-500 mt-1">{log.equipment} · {log.action}</p><p className="text-sm text-gray-500 mt-1">{log.timestamp} · {log.user}</p></div>
              <span className={`text-sm font-semibold ${log.status === 'Sucesso' ? 'text-[#086B43]' : 'text-amber-700'}`}>{log.status}</span>
            </li>
          ))}</ul> : <p className="text-base text-gray-500 py-5">Nenhuma ação registrada neste andar.</p>}
        </section>
        <section className={panel}>
          <div className="flex items-center gap-2 mb-4"><h3 className="text-xl font-bold text-[#26352E]">Conectividade dos ambientes</h3><HelpButton title="Conectividade e simulação"><p>Os indicadores consideram somente salas ativas e refletem a simulação atual.</p><p>O histórico e os estados dos equipamentos são reiniciados ao recarregar a aplicação. Os cadastros e a situação ativa/desativada das salas ficam salvos no navegador.</p></HelpButton></div>
          {offlineRooms.length ? <div className="space-y-2">{offlineRooms.map((room) => (
            <button key={room.id} disabled={!can('controls')} onClick={() => openRoomControl(room)} className="w-full text-left flex items-center gap-3 border border-red-100 bg-red-50 rounded-xl p-3 text-red-700 hover:bg-red-100 transition-colors">
              <WifiOff className="w-4 h-4 shrink-0" /><span className="flex-1 text-sm"><span className="font-semibold block">{room.name} · {room.floor}</span>Offline · abrir controle</span><ArrowUpRight className="w-4 h-4" />
            </button>
          ))}</div> : <div className="rounded-xl bg-[#E9F5EC]/60 p-5 flex items-center gap-3"><CheckCircle2 className="w-6 h-6 text-[#16834F] shrink-0" /><div><p className="text-base font-semibold text-[#086B43]">{visibleRooms.length ? 'Todos os ambientes estão online' : 'Nenhum ambiente ativo'}</p><p className="text-sm text-gray-500 mt-1">{onlineRooms.length} ambientes conectados no filtro selecionado.</p></div></div>}
        </section>
      </div>
    </div>
  );
}
