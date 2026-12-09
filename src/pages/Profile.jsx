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
  AlertTriangle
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
    userProfile,
    can,
    setCurrentScreen,
    setPasswordModalOpen,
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


  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#26352E]">Meu perfil</h2>
          <p className="text-base text-gray-500 mt-0.5">
            Informações da sua conta na Equipe de TI
          </p>
        </div>

        {can('users') && <button
          type="button"
          onClick={() => setCurrentScreen('users')}
          className="px-4 py-2.5 rounded-xl bg-[#086B43] hover:bg-[#16834F] text-white text-sm font-semibold shadow-sm hover:shadow transition-all flex items-center gap-2"
        >
          <UserPlus className="w-4 h-4" />
          Gerenciar usuários
        </button>}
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

    </div>
  );
}
