import React, { useState } from 'react';
import {
  Lock,
  Mail,
  User,
  ShieldCheck,
  ArrowRight,
  Clock,
  Phone,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { AuthResponse } from '../types/cyber';
import { apiFetch, setAuthToken } from '../utils/apiClient';

interface AuthViewProps {
  onAuthenticated: (auth: AuthResponse) => void;
}

const FREE_TRIAL_INCLUDED = [
  'Dashboard',
  'OSINT Intelligence',
  'Network Scanner',
  'Web Scanner',
  'Auditoria OWASP (18)',
  'Cyber Terminal',
  'Port Scanner',
];

export const AuthView: React.FC<AuthViewProps> = ({ onAuthenticated }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      setError('Preencha o e-mail e a palavra-passe.');
      return;
    }

    if (mode === 'register') {
      if (name.trim().length < 2) {
        setError('Indique o seu nome (mínimo 2 caracteres).');
        return;
      }
      if (password.length < 6) {
        setError('A palavra-passe deve ter pelo menos 6 caracteres.');
        return;
      }
      if (password !== confirmPassword) {
        setError('As palavras-passe não coincidem.');
        return;
      }
    }

    setLoading(true);
    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const payload =
        mode === 'login'
          ? { email: cleanEmail, password }
          : { name: name.trim(), email: cleanEmail, password };

      const res = await apiFetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => ({}))) as Partial<AuthResponse> & { error?: string };
      if (!res.ok || !data.token || !data.user) {
        throw new Error(data.error || 'Não foi possível concluir a autenticação.');
      }

      setAuthToken(data.token);
      onAuthenticated({ token: data.token, user: data.user });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro de comunicação com o servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#060908] text-zinc-100 flex flex-col justify-between p-4 sm:p-6">
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Panel: Brand & 10-Day Free Trial Summary */}
          <div className="lg:col-span-5 bg-[#080d0a] border border-emerald-950/70 rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <BrandLogo className="w-11 h-11 shrink-0" />
                <div>
                  <div className="font-display text-base font-bold tracking-wide text-white leading-tight">
                    SEBASTIAN
                  </div>
                  <div className="font-display text-xs font-bold tracking-wider text-emerald-400 leading-tight">
                    CYBER TOOLS
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium mb-4">
                <Clock className="w-3.5 h-3.5" />
                <span>Teste Grátis · 10 Dias na Criação da Conta</span>
              </div>

              <h1 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                Laboratório de Segurança e Auditoria Web
              </h1>
              <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                Crie a sua conta para ativar imediatamente 10 dias de Teste Grátis com acesso às ferramentas essenciais de reconhecimento e auditoria.
              </p>

              <div className="mt-5 bg-[#0c120f] border border-emerald-950/70 rounded-xl p-4">
                <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2.5">
                  Incluído no Teste Grátis (10 Dias)
                </div>
                <ul className="space-y-1.5">
                  {FREE_TRIAL_INCLUDED.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-zinc-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 pt-3 border-t border-emerald-950/60 text-[11px] text-zinc-400 leading-relaxed">
                  Módulos avançados (SSL/TLS, Forense, Malware, Password Auditor, WiFi, Consultor IA e Relatórios) são <span className="text-amber-300 font-medium">serviços pagos</span>. Após 10 dias, o teste expira automaticamente.
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-emerald-950/60 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Suporte Comercial:</span>
              </div>
              <span className="font-mono text-sm font-bold text-emerald-400 tabular-nums">
                956506511
              </span>
            </div>
          </div>

          {/* Right Panel: Login / Create Account Form */}
          <div className="lg:col-span-7 bg-[#0c120f] border border-emerald-950/70 rounded-2xl p-6 sm:p-8 flex flex-col justify-center">
            {/* Mode Switcher */}
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#080d0a] border border-emerald-950/70 mb-6">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError(null);
                }}
                className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                  mode === 'login'
                    ? 'bg-emerald-500 text-black'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Entrar na Conta
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError(null);
                }}
                className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                  mode === 'register'
                    ? 'bg-emerald-500 text-black'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Criar Conta (10 Dias Grátis)
              </button>
            </div>

            <div className="mb-5">
              <h2 className="font-display text-lg font-bold text-white">
                {mode === 'login' ? 'Aceder ao Laboratório' : 'Criar Nova Conta — Teste Grátis'}
              </h2>
              <p className="text-xs text-zinc-400 mt-1">
                {mode === 'login'
                  ? 'Introduza o seu e-mail e palavra-passe registados.'
                  : 'Ao criar conta recebe automaticamente 10 dias de acesso gratuito às ferramentas selecionadas.'}
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-950/40 border border-red-800/60 flex items-start gap-2.5 text-xs text-red-200">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Nome Completo / Operador
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Sebastian Silva"
                      autoComplete="name"
                      required
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#080d0a] border border-emerald-950/80 focus:border-emerald-500 focus:outline-none text-sm text-zinc-100 placeholder:text-zinc-600"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Endereço de E-mail
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="utilizador@dominio.com"
                    autoComplete="email"
                    required
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#080d0a] border border-emerald-950/80 focus:border-emerald-500 focus:outline-none text-sm text-zinc-100 placeholder:text-zinc-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Palavra-passe
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={mode === 'register' ? 'Mínimo 6 caracteres' : '••••••••'}
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    required
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#080d0a] border border-emerald-950/80 focus:border-emerald-500 focus:outline-none text-sm text-zinc-100 placeholder:text-zinc-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
                    aria-label={showPassword ? 'Ocultar palavra-passe' : 'Mostrar palavra-passe'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Confirmar Palavra-passe
                  </label>
                  <div className="relative">
                    <ShieldCheck className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repita a palavra-passe"
                      autoComplete="new-password"
                      required
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#080d0a] border border-emerald-950/80 focus:border-emerald-500 focus:outline-none text-sm text-zinc-100 placeholder:text-zinc-600"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 disabled:opacity-60 text-black font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <span>
                  {loading
                    ? 'A processar...'
                    : mode === 'login'
                      ? 'Entrar no Painel'
                      : 'Criar Conta e Ativar 10 Dias Grátis'}
                </span>
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-emerald-950/60 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
              <span>
                {mode === 'login' ? 'Ainda não tem conta?' : 'Já possui uma conta?'}
              </span>
              <button
                type="button"
                onClick={() => {
                  setMode(mode === 'login' ? 'register' : 'login');
                  setError(null);
                }}
                className="text-emerald-400 hover:text-emerald-300 font-semibold"
              >
                {mode === 'login' ? 'Criar conta grátis (10 dias)' : 'Iniciar sessão'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-6 text-center text-xs text-zinc-500">
        <span className="text-emerald-400 font-semibold">SEBASTIAN CYBER TOOLS</span>
        <span className="mx-2">·</span>
        <span>Suporte e Ativação de Plano Pago: </span>
        <span className="font-mono text-zinc-300">956506511</span>
      </footer>
    </div>
  );
};
