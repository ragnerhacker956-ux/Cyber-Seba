import React, { useState } from 'react';
import { Lock, Phone, X, Check, Copy, Clock, LogOut, ShieldAlert } from 'lucide-react';
import type { UserProfile } from '../types/cyber';

export const SUPPORT_PHONE = '956506511';

interface PaidFeatureModalProps {
  featureName: string;
  customMessage?: string;
  onClose: () => void;
}

export const PaidFeatureModal: React.FC<PaidFeatureModalProps> = ({
  featureName,
  customMessage,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(SUPPORT_PHONE).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="paid-modal-title"
    >
      <div className="w-full max-w-md bg-[#0c120f] border border-amber-500/40 rounded-2xl p-6 shadow-2xl relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors"
          aria-label="Fechar aviso"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-semibold">
              Serviço Pago · Modo Teste Grátis
            </div>
            <h2 id="paid-modal-title" className="font-display text-lg font-bold text-white">
              {featureName}
            </h2>
          </div>
        </div>

        <p className="text-sm text-zinc-300 leading-relaxed">
          {customMessage ||
            'Esta funcionalidade faz parte do serviço pago e encontra-se inativa no Teste Grátis.'}
        </p>

        <div className="mt-4 p-3.5 rounded-xl bg-[#080d0a] border border-emerald-950/70 text-xs text-zinc-400 space-y-1">
          <div className="font-semibold text-zinc-200">Incluído no Teste Grátis (10 dias):</div>
          <div>
            Dashboard, OSINT Intelligence, Network Scanner, Web Scanner, Auditoria OWASP, Cyber Terminal e Port Scanner.
          </div>
        </div>

        <div className="mt-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="min-w-0">
              <div className="text-xs text-emerald-300 font-medium">
                Contacte o suporte para ativar
              </div>
              <div className="font-mono text-base font-bold text-white tabular-nums">
                {SUPPORT_PHONE}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="px-3 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copiado' : 'Copiar'}</span>
          </button>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[#080d0a] border border-emerald-950/70 hover:border-emerald-700/70 text-xs font-medium text-zinc-200 transition-colors"
          >
            Voltar ao Teste Grátis
          </button>
        </div>
      </div>
    </div>
  );
};

interface TrialExpiredScreenProps {
  user: UserProfile;
  onLogout: () => void;
}

export const TrialExpiredScreen: React.FC<TrialExpiredScreenProps> = ({ user, onLogout }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(SUPPORT_PHONE).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#060908] text-zinc-100 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-lg bg-[#0c120f] border border-red-500/40 rounded-2xl p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center gap-3.5 mb-5">
          <div className="w-12 h-12 rounded-xl bg-red-500/15 border border-red-500/30 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-6 h-6 text-red-400" />
          </div>
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-red-400 font-semibold">
              Teste Grátis Expirado · Acesso Bloqueado
            </div>
            <h1 className="font-display text-xl font-bold text-white mt-0.5">
              O seu período de 10 dias terminou
            </h1>
          </div>
        </div>

        <p className="text-sm text-zinc-300 leading-relaxed">
          A conta <span className="font-mono text-emerald-300">{user.email}</span> concluiu o período de Teste Grátis de 10 dias. Todas as ferramentas do painel encontram-se agora desativadas até à ativação do serviço pago.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 bg-[#080d0a] border border-emerald-950/70 rounded-xl p-4 text-xs">
          <div>
            <div className="text-zinc-500 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>Conta criada em</span>
            </div>
            <div className="font-mono text-zinc-200 mt-1 tabular-nums">
              {new Date(user.createdAt).toLocaleDateString('pt-PT')}
            </div>
          </div>
          <div>
            <div className="text-zinc-500 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-red-400" />
              <span>Expirou em</span>
            </div>
            <div className="font-mono text-red-300 mt-1 tabular-nums">
              {new Date(user.trialExpiresAt).toLocaleDateString('pt-PT')}
            </div>
          </div>
        </div>

        <div className="mt-5 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-xs text-emerald-300 font-medium">
                Serviço Pago · Contacte o suporte
              </div>
              <div className="font-mono text-lg font-bold text-white tabular-nums">
                {SUPPORT_PHONE}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="px-3.5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copiado' : 'Copiar'}</span>
          </button>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <span className="text-xs text-zinc-500">Operador: {user.name}</span>
          <button
            type="button"
            onClick={onLogout}
            className="px-4 py-2.5 rounded-xl bg-[#080d0a] border border-emerald-950/80 hover:border-emerald-600/60 text-xs font-semibold text-zinc-200 flex items-center gap-2 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Terminar Sessão</span>
          </button>
        </div>
      </div>
    </div>
  );
};
