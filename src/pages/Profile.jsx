import React, { useState, useRef } from 'react';
import {
  User,
  Camera,
  Lock,
  ChevronRight,
  LogOut,
  UserPlus,
  Trash2,
  Save,
  ShieldCheck,
  Mail,
  Briefcase,
  Eye,
  EyeOff,
  AlertTriangle,
  X
} from 'lucide-react';
import { useAutomation } from '../context/automationState';
import HelpButton from '../components/ui/HelpButton';

const ALLOWED_IMAGE_TYPES = [
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp'
];
const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB

export default function Profile() {
  const {
    registeredUsers,
    userProfile,
    setPasswordModalOpen,
    setConfirmModal,
    registerTiMember,
    revokeTiMember,
    updateCurrentUserProfile,
    updateCurrentUserPhoto,
    requestLogout,
    showToast
  } = useAutomation();

  // Formulário editável do perfil atual (reinicializado automaticamente via key por usuário)
  const [profileForm, setProfileForm] = useState({
    name: userProfile.name,
    email: userProfile.email,
    role: userProfile.role
  });
  const [profileError, setProfileError] = useState('');

  // Upload real de foto (BUG-04)
  const fileInputRef = useRef(null);

  const handlePhotoUploadChange = (e) => {
    const file = e.target.files?.[0];
    // Reseta o input para permitir reenviar o mesmo arquivo se necessário
    e.target.value = '';
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      showToast(
        'Formato inválido. Selecione uma imagem PNG, JPG, JPEG ou WEBP.',
        'error'
      );
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      showToast('A imagem selecionada excede o limite de 2 MB.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateCurrentUserPhoto(reader.result);
        showToast('Foto do perfil atualizada com sucesso!', 'success');
      }
    };
    reader.onerror = () => {
      showToast('Não foi possível ler o arquivo de imagem selecionado.', 'error');
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    updateCurrentUserPhoto('');
    showToast('Foto personalizada removida.', 'info');
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfileError('');

    const result = updateCurrentUserProfile(profileForm);
    if (!result.ok) {
      setProfileError(result.error);
      return;
    }

    showToast('Alterações do perfil salvas com sucesso!', 'success');
  };

  // Modal de Cadastro de Novo Membro da Equipe de TI (BUG-03)
  const [memberModalOpen, setMemberModalOpen] = useState(false);
  const [memberForm, setMemberForm] = useState({
    name: '',
    email: '',
    role: '',
    password: ''
  });
  const [showMemberPassword, setShowMemberPassword] = useState(false);
  const [memberError, setMemberError] = useState('');
  const memberPasswordRef = useRef(null);

  const toggleMemberPwdVisibility = () => {
    const input = memberPasswordRef.current;
    const start = input?.selectionStart ?? null;
    const end = input?.selectionEnd ?? null;

    setShowMemberPassword((prev) => !prev);

    if (input && document.activeElement === input) {
      requestAnimationFrame(() => {
        if (memberPasswordRef.current && start !== null && end !== null) {
          memberPasswordRef.current.focus();
          memberPasswordRef.current.setSelectionRange(start, end);
        }
      });
    }
  };

  const openMemberModal = () => {
    setMemberForm({ name: '', email: '', role: '', password: '' });
    setMemberError('');
    setShowMemberPassword(false);
    setMemberModalOpen(true);
  };

  const handleCreateMember = (e) => {
    e.preventDefault();
    setMemberError('');

    const result = registerTiMember(memberForm);
    if (!result.ok) {
      setMemberError(result.error);
      return;
    }

    setMemberModalOpen(false);
    showToast(
      `Membro ${result.user.name} (${result.user.email}) cadastrado com sucesso! Acesso já liberado no Login.`,
      'success'
    );
  };

  const requestRevokeMember = (member) => {
    setConfirmModal({
      title: `Revogar acesso de ${member.name}?`,
      description: `O e-mail ${member.email} perderá imediatamente a autorização para acessar o sistema AUTOCET.`,
      confirmLabel: 'Revogar acesso',
      danger: true,
      onConfirm: () => {
        setConfirmModal(null);
        const res = revokeTiMember(member.id);
        if (!res.ok) {
          showToast(res.error, 'error');
          return;
        }
        showToast(
          `Acesso de ${member.name} revogado com sucesso.`,
          'warning'
        );
      }
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#26352E]">Meu perfil</h2>
          <p className="text-base text-gray-500 mt-0.5">
            Informações da sua conta e gestão de acessos da Equipe de TI
          </p>
        </div>

        <button
          type="button"
          onClick={openMemberModal}
          className="px-4 py-2.5 rounded-xl bg-[#086B43] hover:bg-[#16834F] text-white text-sm font-semibold shadow-sm hover:shadow transition-all flex items-center gap-2"
        >
          <UserPlus className="w-4 h-4" />
          Cadastrar Novo Membro da Equipe de TI
        </button>
      </div>

      {/* Card 1: Dados do Usuário Autenticado */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-sm p-6 sm:p-8 space-y-6">
        {/* Avatar Real + Upload de Foto (BUG-04) */}
        <div className="flex flex-wrap items-center gap-5">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-inner relative overflow-hidden border-4 border-[#E9F5EC] shrink-0"
            style={{ backgroundColor: userProfile.avatarColor }}
          >
            {userProfile.avatarUrl ? (
              <img
                src={userProfile.avatarUrl}
                alt={userProfile.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-10 h-10 text-white" />
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/jpg,image/webp"
            className="hidden"
            onChange={handlePhotoUploadChange}
          />

          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 rounded-xl border border-gray-200 bg-[#F5F7F6] hover:bg-[#E9F5EC] hover:border-[#086B43] text-sm font-semibold text-[#26352E] transition-colors flex items-center gap-2"
              >
                <Camera className="w-4 h-4 text-[#086B43]" />
                Alterar foto
              </button>

              {userProfile.avatarUrl && (
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  className="px-3.5 py-2 rounded-xl border border-red-200 bg-red-50/70 hover:bg-red-100 text-sm font-semibold text-red-700 transition-colors flex items-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Remover foto
                </button>
              )}
              <HelpButton title="Foto de perfil"><p>Selecione uma imagem PNG, JPG, JPEG ou WEBP de até 2 MB. A foto fica salva neste navegador e aparece no perfil e no cabeçalho.</p></HelpButton>
            </div>
          </div>
        </div>

        {/* Formulário: Nome, Email, Cargo + Salvar Alterações */}
        <form onSubmit={handleSaveProfile} noValidate className="space-y-4">
          {profileError && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2 text-red-700 text-sm font-medium"
            >
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{profileError}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="profile-name"
              className="block text-sm font-semibold text-gray-600 mb-1.5"
            >
              Nome
            </label>
            <input
              id="profile-name"
              type="text"
              value={profileForm.name}
              onChange={(e) => {
                setProfileForm((prev) => ({ ...prev, name: e.target.value }));
                if (profileError) setProfileError('');
              }}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[#F5F7F6]/70 text-base font-medium text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="profile-email"
              className="block text-sm font-semibold text-gray-600 mb-1.5"
            >
              Email
            </label>
            <input
              id="profile-email"
              type="email"
              value={profileForm.email}
              onChange={(e) => {
                setProfileForm((prev) => ({ ...prev, email: e.target.value }));
                if (profileError) setProfileError('');
              }}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[#F5F7F6]/70 text-base font-medium text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="profile-role"
              className="block text-sm font-semibold text-gray-600 mb-1.5"
            >
              Cargo
            </label>
            <input
              id="profile-role"
              type="text"
              value={profileForm.role}
              onChange={(e) => {
                setProfileForm((prev) => ({ ...prev, role: e.target.value }));
                if (profileError) setProfileError('');
              }}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[#F5F7F6]/70 text-base font-medium text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
            />
          </div>

          <div className="pt-1 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#086B43] hover:bg-[#16834F] text-white text-sm font-semibold shadow-sm transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              Salvar alterações
            </button>
          </div>
        </form>

        {/* Ações de Conta: Alterar Senha e Sair do Sistema */}
        <div className="pt-2 border-t border-gray-100 space-y-3">
          <button
            type="button"
            onClick={() => setPasswordModalOpen(true)}
            className="w-full px-4 py-3.5 rounded-xl border border-gray-200 hover:border-[#086B43] bg-white hover:bg-[#F5F7F6]/60 flex items-center justify-between text-base font-semibold text-[#26352E] transition-all group"
          >
            <span className="flex items-center gap-3">
              <Lock className="w-4 h-4 text-[#086B43]" />
              Alterar senha
            </span>
            <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-[#086B43] group-hover:translate-x-0.5 transition-all" />
          </button>

          <button
            type="button"
            onClick={requestLogout}
            className="w-full px-4 py-3.5 rounded-xl border border-gray-200 hover:border-red-300 bg-white hover:bg-red-50/40 flex items-center justify-between text-base font-semibold text-[#26352E] hover:text-red-700 transition-all group"
          >
            <span className="flex items-center gap-3">
              <LogOut className="w-4 h-4 text-[#086B43] group-hover:text-red-600" />
              Sair do sistema
            </span>
            <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-red-600 group-hover:translate-x-0.5 transition-all" />
          </button>
        </div>
      </div>

      {/* Card 2: Membros Autorizados da Equipe de TI (BUG-03) */}
      <section className="bg-white rounded-2xl border border-gray-200/90 shadow-sm p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#E9F5EC] text-[#086B43] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-[#26352E]">
                Membros Autorizados da Equipe de TI
              </h3>
              <HelpButton title="Membros da equipe de TI"><p>Somente os e-mails cadastrados nesta lista têm permissão de login. Cadastre novos membros pelo botão no topo da página ou revogue o acesso pela lista.</p></HelpButton>

            </div>
          </div>

          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#E9F5EC] text-[#086B43] text-sm font-bold">
            {registeredUsers.length}{' '}
            {registeredUsers.length === 1 ? 'autorizado' : 'autorizados'}
          </span>
        </div>

        <div className="divide-y divide-gray-100">
          {registeredUsers.map((member) => {
            const isCurrent = member.id === userProfile.id;
            return (
              <div
                key={member.id}
                className="py-3.5 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold overflow-hidden shrink-0 border-2 border-[#E9F5EC]"
                    style={{ backgroundColor: member.avatarColor || '#086B43' }}
                  >
                    {member.avatarUrl ? (
                      <img
                        src={member.avatarUrl}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-5 h-5 text-white" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-base font-bold text-[#26352E] truncate">
                        {member.name}
                      </p>
                      {isCurrent && (
                        <span className="px-2 py-0.5 rounded-full bg-[#E9F5EC] text-[#086B43] text-sm font-bold">
                          Sessão atual
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 truncate">
                      {member.email} • {member.role}
                    </p>
                  </div>
                </div>

                {!isCurrent && (
                  <button
                    type="button"
                    onClick={() => requestRevokeMember(member)}
                    className="px-3 py-1.5 rounded-xl border border-gray-200 hover:border-red-300 bg-white hover:bg-red-50 text-sm font-semibold text-gray-600 hover:text-red-700 transition-colors flex items-center gap-1.5 shrink-0"
                    title={`Revogar acesso de ${member.name}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Revogar
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* MODAL DE CADASTRO DE NOVO MEMBRO DA EQUIPE DE TI (BUG-03) */}
      {memberModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[calc(100dvh-2rem)] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-gray-100">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#E9F5EC] text-[#086B43] flex items-center justify-center shrink-0">
                  <UserPlus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#26352E]">
                    Cadastrar Novo Membro da Equipe de TI
                  </h3>
                  <p className="text-sm text-gray-500">
                    O novo técnico poderá autenticar imediatamente na tela de Login.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMemberModalOpen(false)}
                className="text-gray-500 hover:text-gray-600 p-1"
                aria-label="Fechar modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {memberError && (
              <div
                role="alert"
                className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2 text-red-700 text-sm font-medium"
              >
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{memberError}</span>
              </div>
            )}

            <form
              onSubmit={handleCreateMember}
              noValidate
              className="space-y-3.5 text-sm"
            >
              <div>
                <label
                  htmlFor="member-name"
                  className="block font-semibold text-[#26352E] mb-1"
                >
                  Nome completo
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#086B43] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="member-name"
                    type="text"
                    value={memberForm.name}
                    onChange={(e) => {
                      setMemberForm((p) => ({ ...p, name: e.target.value }));
                      if (memberError) setMemberError('');
                    }}
                    placeholder="Ex.: Lucas Ferreira (TI)"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#F5F7F6]/70 text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="member-email"
                  className="block font-semibold text-[#26352E] mb-1"
                >
                  E-mail autorizado para Login
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#086B43] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="member-email"
                    type="email"
                    value={memberForm.email}
                    onChange={(e) => {
                      setMemberForm((p) => ({ ...p, email: e.target.value }));
                      if (memberError) setMemberError('');
                    }}
                    placeholder="lucas.ti@unicet.edu.br"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#F5F7F6]/70 text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="member-role"
                  className="block font-semibold text-[#26352E] mb-1"
                >
                  Cargo na TI
                </label>
                <div className="relative">
                  <Briefcase className="w-4 h-4 text-[#086B43] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="member-role"
                    type="text"
                    value={memberForm.role}
                    onChange={(e) => {
                      setMemberForm((p) => ({ ...p, role: e.target.value }));
                      if (memberError) setMemberError('');
                    }}
                    placeholder="Ex.: Analista de Suporte / Automação"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#F5F7F6]/70 text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="member-password"
                  className="block font-semibold text-[#26352E] mb-1"
                >
                  Senha inicial de acesso
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#086B43] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    ref={memberPasswordRef}
                    id="member-password"
                    type={showMemberPassword ? 'text' : 'password'}
                    value={memberForm.password}
                    onChange={(e) => {
                      setMemberForm((p) => ({ ...p, password: e.target.value }));
                      if (memberError) setMemberError('');
                    }}
                    placeholder="Mínimo de 6 caracteres"
                    className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-gray-200 bg-[#F5F7F6]/70 text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
                  />
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={toggleMemberPwdVisibility}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#086B43] p-1"
                    title={showMemberPassword ? 'Ocultar senha' : 'Visualizar senha'}
                  >
                    {showMemberPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setMemberModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-gray-200 font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#086B43] hover:bg-[#16834F] text-white font-semibold shadow-sm"
                >
                  Cadastrar membro
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
