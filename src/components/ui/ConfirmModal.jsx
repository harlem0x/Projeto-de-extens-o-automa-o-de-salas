import React, { useState, useRef } from 'react';
import { X, AlertTriangle, Eye, EyeOff } from 'lucide-react';
import { useAutomation } from '../../context/AutomationContext';

export default function ConfirmModal() {
  const {
    confirmModal,
    setConfirmModal,
    passwordModalOpen,
    setPasswordModalOpen,
    architectureModalOpen,
    setArchitectureModalOpen,
    changeCurrentUserPassword,
    showToast
  } = useAutomation();

  // Formulário de Alteração de Senha (Tela 3 - Meu Perfil)
  const [pwdForm, setPwdForm] = useState({ current: '', next: '', confirm: '' });
  const [pwdError, setPwdError] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const currentPwdRef = useRef(null);
  const nextPwdRef = useRef(null);
  const confirmPwdRef = useRef(null);

  const toggleVisibility = (setter, ref) => {
    const input = ref.current;
    const start = input?.selectionStart ?? null;
    const end = input?.selectionEnd ?? null;
    setter((prev) => !prev);
    if (input && document.activeElement === input) {
      requestAnimationFrame(() => {
        if (ref.current && start !== null && end !== null) {
          ref.current.focus();
          ref.current.setSelectionRange(start, end);
        }
      });
    }
  };

  const closePasswordModal = () => {
    setPasswordModalOpen(false);
    setPwdForm({ current: '', next: '', confirm: '' });
    setPwdError('');
    setShowCurrent(false);
    setShowNext(false);
    setShowConfirm(false);
  };

  return (
    <>
      {/* MODAL DE CONFIRMAÇÃO (Logout, Revogação de Membro ou Abertura Remota de Porta) */}
      {confirmModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[calc(100dvh-2rem)] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-gray-100">
            <h3 className="text-xl font-bold text-[#26352E]">
              {confirmModal.title}
            </h3>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              {confirmModal.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
              <button
                onClick={() => setConfirmModal(null)}
                className="px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                onClick={confirmModal.onConfirm}
                className={`px-4 py-2 rounded-xl text-sm font-semibold text-white shadow-sm ${
                  confirmModal.danger
                    ? 'bg-red-600 hover:bg-red-700'
                    : 'bg-[#086B43] hover:bg-[#16834F]'
                }`}
              >
                {confirmModal.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE ALTERAÇÃO DE SENHA (Tela 3 - Meu Perfil) */}
      {passwordModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[calc(100dvh-2rem)] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-[#26352E]">
                Alterar senha de acesso
              </h3>
              <button
                type="button"
                onClick={closePasswordModal}
                className="text-gray-500 hover:text-gray-600"
                aria-label="Fechar modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {pwdError && (
              <div
                role="alert"
                className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2 text-red-700 text-sm font-medium"
              >
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{pwdError}</span>
              </div>
            )}

            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                setPwdError('');
                const result = changeCurrentUserPassword(
                  pwdForm.current,
                  pwdForm.next,
                  pwdForm.confirm
                );
                if (!result.ok) {
                  setPwdError(result.error);
                  return;
                }
                closePasswordModal();
                showToast('Senha institucional atualizada com sucesso!', 'success');
              }}
              className="space-y-3.5 text-sm"
            >
              <div>
                <label className="block font-semibold text-[#26352E] mb-1">
                  Senha atual
                </label>
                <div className="relative">
                  <input
                    ref={currentPwdRef}
                    type={showCurrent ? 'text' : 'password'}
                    value={pwdForm.current}
                    onChange={(e) => {
                      setPwdForm((p) => ({ ...p, current: e.target.value }));
                      if (pwdError) setPwdError('');
                    }}
                    placeholder="Digite sua senha atual"
                    className="w-full px-3.5 pr-10 py-2.5 rounded-xl border border-gray-200 bg-[#F5F7F6] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
                  />
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => toggleVisibility(setShowCurrent, currentPwdRef)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#086B43] p-1"
                  >
                    {showCurrent ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#26352E] mb-1">
                  Nova senha
                </label>
                <div className="relative">
                  <input
                    ref={nextPwdRef}
                    type={showNext ? 'text' : 'password'}
                    value={pwdForm.next}
                    onChange={(e) => {
                      setPwdForm((p) => ({ ...p, next: e.target.value }));
                      if (pwdError) setPwdError('');
                    }}
                    placeholder="Mínimo de 6 caracteres"
                    className="w-full px-3.5 pr-10 py-2.5 rounded-xl border border-gray-200 bg-[#F5F7F6] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
                  />
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => toggleVisibility(setShowNext, nextPwdRef)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#086B43] p-1"
                  >
                    {showNext ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#26352E] mb-1">
                  Confirmar nova senha
                </label>
                <div className="relative">
                  <input
                    ref={confirmPwdRef}
                    type={showConfirm ? 'text' : 'password'}
                    value={pwdForm.confirm}
                    onChange={(e) => {
                      setPwdForm((p) => ({ ...p, confirm: e.target.value }));
                      if (pwdError) setPwdError('');
                    }}
                    placeholder="Repita a nova senha"
                    className="w-full px-3.5 pr-10 py-2.5 rounded-xl border border-gray-200 bg-[#F5F7F6] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
                  />
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => toggleVisibility(setShowConfirm, confirmPwdRef)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#086B43] p-1"
                  >
                    {showConfirm ? (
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
                  onClick={closePasswordModal}
                  className="px-4 py-2 rounded-xl border border-gray-200 font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#086B43] hover:bg-[#16834F] text-white font-semibold"
                >
                  Salvar nova senha
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL DE ARQUITETURA DO PROJETO & MELHORIAS UI/UX */}
      {architectureModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-gray-100 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div>
                <h3 className="text-xl font-bold text-[#086B43]">
                  Arquitetura AUTOCET & Diretrizes UI/UX
                </h3>
                <p className="text-sm text-gray-500">
                  Documentação técnica para integração com controladores IoT e API REST/MQTT
                </p>
              </div>
              <button
                onClick={() => setArchitectureModalOpen(false)}
                className="text-gray-500 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm text-[#26352E]">
              <div className="p-3.5 rounded-xl bg-[#F5F7F6] border border-gray-200">
                <p className="font-bold text-[#086B43] mb-1.5">
                  1. Estrutura Modular para Produção (React + Tailwind + Lucide)
                </p>
                <pre className="text-sm text-gray-700 font-mono overflow-x-auto leading-relaxed">
{`src/
 ├── assets/          # Logotipos institucionais UNI-CET e foto do campus
 ├── components/      # ui/, layout/ e devices/ (LightCard, DoorCard, AcCard)
 ├── context/         # AutomationContext (Estado global IoT + Auth TI + Auditoria)
 ├── services/        # iotApiService.js (Adapter REST / WebSocket / MQTT)
 └── pages/           # Login, Dashboard, Profile, FloorsAndRooms, RoomControl, History`}
                </pre>
              </div>

              <div className="p-3.5 rounded-xl bg-[#E9F5EC]/60 border border-[#A6D9A1]">
                <p className="font-bold text-[#086B43] mb-1.5">
                  2. Melhorias de UI/UX e Segurança Implementadas
                </p>
                <ul className="list-disc pl-4 space-y-1 text-gray-700">
                  <li>
                    <strong>Autenticação Restrita à Equipe de TI:</strong> Login validado contra a base persistida de membros autorizados (<code>localStorage</code>), com recuperação de senha e gestão de acessos em Meu Perfil.
                  </li>
                  <li>
                    <strong>Sincronização em Tempo Real entre as 6 Telas:</strong> Qualquer ação executada na Tela 5 recalcula imediatamente os indicadores do Dashboard (Tela 2) e insere um registro auditável com o nome real do técnico na Tela 6 (Histórico).
                  </li>
                  <li>
                    <strong>Confirmação de Segurança em Comandos Críticos:</strong> Destravar uma porta remotamente, revogar acesso de um membro ou encerrar a sessão solicita confirmação explícita.
                  </li>
                  <li>
                    <strong>Simulador de Falha/Offline:</strong> Na Tela 5 é possível simular a perda de conexão de um ambiente para validar os alertas vermelhos, bloqueio real de comandos e registro de <code>Falha</code> no Histórico.
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                onClick={() => setArchitectureModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#086B43] text-white text-sm font-semibold"
              >
                Fechar documentação
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
