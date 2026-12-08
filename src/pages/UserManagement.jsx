import React, { useMemo, useRef, useState } from 'react';
import { Users, Plus, Pencil, Search, Eye, EyeOff } from 'lucide-react';
import { useAutomation } from '../context/automationState';
import HelpButton from '../components/ui/HelpButton';

const field = 'w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-[#086B43]';
const emptyForm = () => ({ name: '', email: '', role: '', password: '', active: true });
const collator = new Intl.Collator('pt-BR', { numeric: true, sensitivity: 'base' });

export default function UserManagement() {
  const { registeredUsers, userProfile, registerTiMember, editManagedUser, setUserActive, showToast } = useAutomation();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [listError, setListError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [sortBy, setSortBy] = useState('name-asc');
  const nameRef = useRef(null);
  const formRef = useRef(null);
  const activeCount = registeredUsers.filter((user) => user.active !== false).length;
  const filtered = useMemo(() => registeredUsers.filter((user) => (
    `${user.name} ${user.email} ${user.role}`.toLocaleLowerCase('pt-BR').includes(query.trim().toLocaleLowerCase('pt-BR')) &&
    (status === 'all' || (status === 'active' ? user.active !== false : user.active === false))
  )).sort((a, b) => {
    const name = collator.compare(a.name, b.name);
    if (sortBy === 'name-desc') return -name;
    if (sortBy === 'role') return collator.compare(a.role, b.role) || name;
    if (sortBy === 'active') return Number(b.active !== false) - Number(a.active !== false) || name;
    if (sortBy === 'inactive') return Number(a.active !== false) - Number(b.active !== false) || name;
    return name;
  }), [registeredUsers, query, status, sortBy]);

  const resetForm = () => {
    setForm(emptyForm()); setEditingId(null); setError(''); setShowPassword(false);
  };
  const updateForm = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    setError(''); setFeedback('');
  };

  return (
    <div className="space-y-7">
      <div className="flex items-center gap-3">
        <div><h2 className="text-2xl sm:text-3xl font-bold">Gerenciar usuários</h2><p className="text-base text-gray-600 mt-2">Cadastre a equipe e gerencie os acessos ao AUTOCET.</p></div>
        <HelpButton title="Gestão de usuários"><p>Cadastre nome, e-mail, cargo e senha inicial. O e-mail precisa ser único, inclusive entre as contas desativadas. A senha inicial deve ter pelo menos seis caracteres.</p><p>Usuários desativados permanecem cadastrados, mas não podem entrar no sistema nem redefinir a senha. Reative a conta para liberar o acesso novamente.</p><p>Você pode editar seus dados, mas não desativar a própria conta durante a sessão. A senha da conta atual pode ser alterada em Meu perfil.</p><p>Os usuários ficam salvos neste navegador, no ambiente de demonstração.</p></HelpButton>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" aria-label="Resumo de usuários">
        {[['Usuários cadastrados', registeredUsers.length], ['Ativos', activeCount], ['Desativados', registeredUsers.length - activeCount]].map(([label, count]) => (
          <div key={label} className="bg-white rounded-2xl border border-gray-200 p-5"><p className="text-sm text-gray-600">{label}</p><p className="text-3xl font-bold text-[#086B43] mt-2">{count}</p></div>
        ))}
      </div>

      <section ref={formRef} aria-labelledby="user-form-title" className="scroll-mt-28 bg-white rounded-2xl border border-gray-200 p-5 sm:p-7">
        <div className="flex items-center gap-3 mb-5"><Users className="w-6 h-6 text-[#086B43]" aria-hidden="true" /><h3 id="user-form-title" className="text-xl font-bold">{editingId ? 'Editar usuário' : 'Cadastrar usuário'}</h3></div>
        {error && <p role="alert" className="bg-red-50 border border-red-200 text-red-800 rounded-xl p-4 mb-5">{error}</p>}
        {feedback && <p role="status" className="bg-[#E9F5EC] text-[#086B43] rounded-xl p-4 mb-5">{feedback}</p>}
        <form noValidate onSubmit={(event) => {
          event.preventDefault();
          const result = editingId ? editManagedUser(editingId, form) : registerTiMember(form);
          if (!result.ok) { setError(result.error); setFeedback(''); return; }
          const message = `${result.user.name}: ${editingId ? 'dados atualizados' : 'usuário cadastrado'} com sucesso.`;
          resetForm(); setFeedback(message); showToast(message, 'success');
        }} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label className="flex flex-col gap-2 text-base font-semibold">Nome
              <input ref={nameRef} name="name" value={form.name} onChange={updateForm} maxLength={100} required autoComplete="name" className={field} />
            </label>
            <label className="flex flex-col gap-2 text-base font-semibold">E-mail
              <input type="email" name="email" value={form.email} onChange={updateForm} maxLength={254} required autoComplete="email" className={field} />
            </label>
            <label className="flex flex-col gap-2 text-base font-semibold">Cargo
              <input name="role" value={form.role} onChange={updateForm} maxLength={100} required autoComplete="organization-title" className={field} />
            </label>
            {!editingId && <div className="flex flex-col gap-2">
              <label htmlFor="new-user-password" className="text-base font-semibold">Senha inicial</label>
              <div className="relative"><input id="new-user-password" type={showPassword ? 'text' : 'password'} name="password" value={form.password} onChange={updateForm} minLength={6} required autoComplete="new-password" className={`${field} pr-16`} /><button type="button" aria-label={showPassword ? 'Ocultar senha inicial' : 'Mostrar senha inicial'} aria-pressed={showPassword} onClick={() => setShowPassword((value) => !value)} className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center rounded-xl p-2 text-gray-600">{showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}</button></div>
            </div>}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            {!editingId && <label className="inline-flex items-center gap-3 min-h-12 cursor-pointer"><input type="checkbox" name="active" checked={form.active} onChange={updateForm} className="w-6 h-6 accent-[#086B43]" />Ativar acesso após o cadastro</label>}
            <div className="flex flex-wrap gap-3 ml-auto">
              {editingId && <button type="button" onClick={() => { resetForm(); setFeedback(''); }} className="px-5 py-3 rounded-xl border border-gray-300 text-gray-700 font-semibold">Cancelar edição</button>}
              <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-[#086B43] hover:bg-[#16834F] px-5 py-3 text-white font-semibold">{editingId ? <Pencil className="w-5 h-5" aria-hidden="true" /> : <Plus className="w-5 h-5" aria-hidden="true" />}{editingId ? 'Salvar alterações' : 'Cadastrar usuário'}</button>
            </div>
          </div>
        </form>
      </section>

      <section aria-labelledby="users-list-title" className="space-y-4">
        <h3 id="users-list-title" className="text-xl font-bold">Usuários cadastrados</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4 bg-white border border-gray-200 rounded-2xl p-5">
          <label className="flex flex-col gap-2 text-sm font-semibold">Buscar usuário<span className="relative"><Search className="w-5 h-5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Nome, e-mail ou cargo" className={`${field} pl-11`} /></span></label>
          <label className="flex flex-col gap-2 text-sm font-semibold">Situação<select value={status} onChange={(event) => setStatus(event.target.value)} className={field}><option value="all">Todos</option><option value="active">Ativos</option><option value="inactive">Desativados</option></select></label>
          <label className="flex flex-col gap-2 text-sm font-semibold">Ordenar por<select value={sortBy} onChange={(event) => setSortBy(event.target.value)} className={field}><option value="name-asc">Nome: A–Z</option><option value="name-desc">Nome: Z–A</option><option value="role">Cargo: A–Z</option><option value="active">Ativos primeiro</option><option value="inactive">Desativados primeiro</option></select></label>
        </div>
        {listError && <p role="alert" className="bg-red-50 text-red-800 rounded-xl p-4">{listError}</p>}
        <p role="status" className="text-sm text-gray-600">{filtered.length} usuário(s) encontrado(s)</p>
        <ul className="bg-white border border-gray-200 rounded-2xl divide-y divide-gray-200">
          {filtered.map((user) => {
            const active = user.active !== false;
            const self = user.id === userProfile.id;
            return (
              <li key={user.id} className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-5">
                <div className="flex items-center gap-3 min-w-0 flex-1 basis-64">
                  <span className="w-12 h-12 shrink-0 rounded-full inline-flex items-center justify-center text-white font-bold overflow-hidden" style={{ backgroundColor: user.avatarColor || '#086B43' }}>{user.avatarUrl ? <img src={user.avatarUrl} alt="" className="w-full h-full object-cover" /> : user.avatarInitials || user.name.slice(0, 2).toUpperCase()}</span>
                  <div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><p className="font-semibold break-words">{user.name}</p>{self && <span className="text-sm text-[#086B43] bg-[#E9F5EC] rounded-full px-2 py-1">Sua conta</span>}</div><p className="text-sm text-gray-600 break-all">{user.email}</p><p className="text-sm text-gray-600 break-words">{user.role}</p></div>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <label className={`inline-flex items-center gap-3 min-h-12 ${self ? 'cursor-not-allowed' : 'cursor-pointer'}`} title={self ? 'Você não pode desativar a própria conta' : undefined}>
                    <input type="checkbox" role="switch" checked={active} disabled={self} aria-label={`Acesso ativo: ${user.name}`} onChange={(event) => {
                      const result = setUserActive(user.id, event.target.checked);
                      setListError(result.ok ? '' : result.error);
                      if (result.ok) showToast(`${user.name}: acesso ${result.user.active ? 'ativado' : 'desativado'}.`, 'success');
                    }} className="peer sr-only" />
                    <span aria-hidden="true" className={`relative w-14 h-8 shrink-0 rounded-full transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#086B43] peer-focus-visible:ring-offset-4 peer-disabled:opacity-60 ${active ? 'bg-[#16834F]' : 'bg-gray-500'}`}><span className={`absolute left-1 top-1 w-6 h-6 rounded-full bg-white shadow transition-transform ${active ? 'translate-x-6' : ''}`} /></span><span className={`text-sm font-semibold ${active ? 'text-[#086B43]' : 'text-gray-600'}`}>{active ? 'Ativo' : 'Desativado'}</span>
                  </label>
                  <button type="button" aria-label={`Editar usuário ${user.name}`} onClick={() => {
                    setEditingId(user.id); setForm({ name: user.name, email: user.email, role: user.role, password: '', active });
                    setError(''); setFeedback(''); setShowPassword(false);
                    formRef.current?.scrollIntoView({ block: 'start' }); nameRef.current?.focus({ preventScroll: true });
                  }} className="inline-flex items-center gap-2 border border-gray-300 rounded-xl px-4 py-2 font-semibold text-[#086B43] hover:bg-[#E9F5EC]"><Pencil className="w-5 h-5" aria-hidden="true" />Editar</button>
                </div>
              </li>
            );
          })}
          {!filtered.length && <li className="p-8 text-center text-gray-600">Nenhum usuário encontrado. Cadastre um usuário ou ajuste os filtros.</li>}
        </ul>
      </section>
    </div>
  );
}
