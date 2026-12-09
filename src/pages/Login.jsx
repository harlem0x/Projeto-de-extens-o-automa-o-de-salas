import React, { useState, useRef } from 'react';
import {
  AlertTriangle,
  User,
  Lock,
  Eye,
  EyeOff,
  RefreshCw,
  ArrowRight,
  ShieldCheck,
  KeyRound,
  Mail,
  X
} from 'lucide-react';
import { useAutomation } from '../context/automationState';
import unicetLogo from '../assets/unicet_color.png';
import Footer from '../components/layout/Footer';
import HelpButton from '../components/ui/HelpButton';

export default function Login() {
  const {
    setCurrentScreen,
    authenticateUser,
    resetUserPassword,
    showToast
  } = useAutomation();

  // Estado local do Login (Tela 1)
  const [loginEmail, setLoginEmail] = useState('ti@unicet.edu.br');
  const [loginPassword, setLoginPassword] = useState('unicet2026');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  // Estado do Modal "Esqueci a senha?" (BUG-02)
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetNewPassword, setResetNewPassword] = useState('');
  const [resetConfirmPassword, setResetConfirmPassword] = useState('');
  const [showResetNewPwd, setShowResetNewPwd] = useState(false);
  const [showResetConfirmPwd, setShowResetConfirmPwd] = useState(false);
  const [resetError, setResetError] = useState('');

  // Refs para preservar o cursor ao alternar Eye/EyeOff
  const loginPasswordRef = useRef(null);
  const resetNewPwdRef = useRef(null);
  const resetConfirmPwdRef = useRef(null);

  const togglePasswordVisibility = (setter, inputRef) => {
    const input = inputRef.current;
    const selectionStart = input?.selectionStart ?? null;
    const selectionEnd = input?.selectionEnd ?? null;

    setter((prev) => !prev);

    if (input && document.activeElement === input) {
      requestAnimationFrame(() => {
        if (inputRef.current && selectionStart !== null && selectionEnd !== null) {
          inputRef.current.focus();
          inputRef.current.setSelectionRange(selectionStart, selectionEnd);
        }
      });
    }
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError('');

    const validation = authenticateUser(loginEmail, loginPassword);
    if (!validation.ok) {
      setLoginError(validation.error);
      return;
    }

    setIsAuthenticating(true);
    setTimeout(() => {
      setIsAuthenticating(false);
      setCurrentScreen(validation.screen);
      showToast(
        `Autenticação realizada com sucesso. Bem-vindo(a), ${validation.user.name}!`,
        'success'
      );
    }, 450);
  };

  const openForgotModal = () => {
    setResetEmail(loginEmail.trim());
    setResetNewPassword('');
    setResetConfirmPassword('');
    setResetError('');
    setShowResetNewPwd(false);
    setShowResetConfirmPwd(false);
    setForgotModalOpen(true);
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setResetError('');

    const result = resetUserPassword(
      resetEmail,
      resetNewPassword,
      resetConfirmPassword
    );
    if (!result.ok) {
      setResetError(result.error);
      return;
    }

    setForgotModalOpen(false);
    setLoginEmail(result.email);
    setLoginPassword('');
    setLoginError('');
    showToast(
      'Senha redefinida com sucesso! Utilize sua nova senha para entrar.',
      'success'
    );
  };

  return (
    <div className="min-h-screen w-full bg-[#F5F7F6] flex flex-col justify-between relative overflow-hidden">
      {/* Decoração Superior Esquerda fiel à Tela 1 da imagem */}
      <div className="pointer-events-none select-none absolute top-0 left-0 w-72 h-40">
        <svg viewBox="0 0 300 170" className="w-full h-full">
          <path
            d="M0,0 L240,0 C160,45 90,95 0,165 Z"
            fill="#A6D9A1"
            fillOpacity="0.55"
          />
          <path
            d="M0,0 L165,0 C110,35 55,65 0,115 Z"
            fill="#16834F"
            fillOpacity="0.85"
          />
        </svg>
      </div>

      {/* Área Central dividida em 2 colunas: Identidade Institucional à Esquerda | Formulário à Direita */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-8 py-8 relative z-10">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Coluna Esquerda: Identidade Institucional UNI-CET */}
          <div className="lg:col-span-6 flex flex-col items-center text-center">
            <img
              src={unicetLogo}
              alt="UNI-CET Centro Universitário"
              className="max-w-full h-28 sm:h-36 w-auto object-contain mb-6"
            />
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#086B43] tracking-tight">
              AUTOCET
            </h1>
            <p className="text-base sm:text-lg font-bold text-[#26352E] mt-1">
              Sistema de Automação UNI-CET
            </p>
          </div>

          {/* Coluna Direita: Card de Autenticação */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 p-7 sm:p-10">
              <div className="text-center mb-7">
                <div className="flex items-center justify-center gap-2">
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#26352E]">Acesse o sistema</h2>
                  <HelpButton title="Onde minha conta fica salva?">
                    <p>Administradores e professores usam este mesmo login. A conta precisa estar ativa e cadastrada no armazenamento disponível nesta janela.</p>
                    <p>Nesta demonstração, as contas são salvas no navegador. Uma guia anônima não enxerga os cadastros da janela normal. Outros navegadores, dispositivos ou endereços de acesso também têm cadastros separados.</p>
                    <p>Para testar o professor cadastrado pelo administrador, saia da conta atual e entre como professor na mesma janela normal e no mesmo endereço.</p>
                  </HelpButton>
                </div>
                <p className="text-base text-gray-500 mt-1">
                  Faça login para continuar
                </p>
              </div>

              {loginError && (
                <div
                  role="alert"
                  className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-red-700 text-sm font-medium"
                >
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{loginError}</span>
                </div>
              )}

              <form onSubmit={handleLoginSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="login-email"
                    className="block text-sm font-semibold text-[#26352E] mb-1.5"
                  >
                    E-mail institucional
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#086B43] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="login-email"
                      type="email"
                      autoComplete="username"
                      value={loginEmail}
                      onChange={(e) => {
                        setLoginEmail(e.target.value);
                        if (loginError) setLoginError('');
                      }}
                      placeholder="seu.email@unicet.edu.br"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-[#F5F7F6]/60 text-base text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="login-password"
                      className="block text-sm font-semibold text-[#26352E]"
                    >
                      Senha
                    </label>
                    <button
                      type="button"
                      onClick={openForgotModal}
                      className="text-sm font-semibold text-[#086B43] hover:text-[#16834F] hover:underline transition-colors"
                    >
                      Esqueci a senha?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#086B43] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      ref={loginPasswordRef}
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={loginPassword}
                      onChange={(e) => {
                        setLoginPassword(e.target.value);
                        if (loginError) setLoginError('');
                      }}
                      placeholder="Senha"
                      className="w-full pl-10 pr-11 py-3 rounded-xl border border-gray-200 bg-[#F5F7F6]/60 text-base text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white transition-all"
                    />
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() =>
                        togglePasswordVisibility(setShowPassword, loginPasswordRef)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#086B43] p-1"
                      title={showPassword ? 'Ocultar senha' : 'Visualizar senha'}
                      aria-label={showPassword ? 'Ocultar senha' : 'Visualizar senha'}
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isAuthenticating}
                  className="w-full mt-2 py-3.5 px-6 rounded-xl bg-[#086B43] hover:bg-[#16834F] active:scale-[0.99] text-white font-semibold text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {isAuthenticating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Autenticando...
                    </>
                  ) : (
                    <>
                      <ArrowRight className="w-4 h-4" />
                      Entrar
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-gray-100 text-center">
                <p className="text-sm text-gray-500 font-medium flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#086B43]" />
                  Acesso exclusivo para a equipe de TI.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      {/* MODAL DE RECUPERAÇÃO DE SENHA — TI (BUG-02) */}
      {forgotModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[calc(100dvh-2rem)] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-gray-100">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#E9F5EC] text-[#086B43] flex items-center justify-center shrink-0">
                  <KeyRound className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#26352E]">
                    Recuperação de Senha — TI
                  </h3>
                  <p className="text-sm text-gray-500">
                    Informe seu e-mail cadastrado pela TI para definir uma nova senha.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setForgotModalOpen(false)}
                className="text-gray-500 hover:text-gray-600 p-1"
                aria-label="Fechar modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {resetError && (
              <div
                role="alert"
                className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2 text-red-700 text-sm font-medium"
              >
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{resetError}</span>
              </div>
            )}

            <form onSubmit={handleForgotSubmit} noValidate className="space-y-3.5 text-sm">
              <div>
                <label
                  htmlFor="reset-email"
                  className="block font-semibold text-[#26352E] mb-1"
                >
                  E-mail cadastrado na TI
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#086B43] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="reset-email"
                    type="email"
                    value={resetEmail}
                    onChange={(e) => {
                      setResetEmail(e.target.value);
                      if (resetError) setResetError('');
                    }}
                    placeholder="ti@unicet.edu.br"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#F5F7F6]/70 text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="reset-new-password"
                  className="block font-semibold text-[#26352E] mb-1"
                >
                  Nova senha
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#086B43] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    ref={resetNewPwdRef}
                    id="reset-new-password"
                    type={showResetNewPwd ? 'text' : 'password'}
                    value={resetNewPassword}
                    onChange={(e) => {
                      setResetNewPassword(e.target.value);
                      if (resetError) setResetError('');
                    }}
                    placeholder="Mínimo de 6 caracteres"
                    className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-gray-200 bg-[#F5F7F6]/70 text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
                  />
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() =>
                      togglePasswordVisibility(setShowResetNewPwd, resetNewPwdRef)
                    }
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#086B43] p-1"
                    title={showResetNewPwd ? 'Ocultar senha' : 'Visualizar senha'}
                  >
                    {showResetNewPwd ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="reset-confirm-password"
                  className="block font-semibold text-[#26352E] mb-1"
                >
                  Confirmar nova senha
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#086B43] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    ref={resetConfirmPwdRef}
                    id="reset-confirm-password"
                    type={showResetConfirmPwd ? 'text' : 'password'}
                    value={resetConfirmPassword}
                    onChange={(e) => {
                      setResetConfirmPassword(e.target.value);
                      if (resetError) setResetError('');
                    }}
                    placeholder="Repita a nova senha"
                    className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-gray-200 bg-[#F5F7F6]/70 text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
                  />
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() =>
                      togglePasswordVisibility(
                        setShowResetConfirmPwd,
                        resetConfirmPwdRef
                      )
                    }
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#086B43] p-1"
                    title={showResetConfirmPwd ? 'Ocultar senha' : 'Visualizar senha'}
                  >
                    {showResetConfirmPwd ? (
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
                  onClick={() => setForgotModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-gray-200 font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#086B43] hover:bg-[#16834F] text-white font-semibold shadow-sm"
                >
                  Redefinir senha
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
