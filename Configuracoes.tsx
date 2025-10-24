import { useState } from 'react';
import { Settings as SettingsIcon, LogOut, RotateCcw, FileText, ChevronDown, Shield, RefreshCw } from 'lucide-react';
import { storage } from '../utils/storage';
import { POLICIES } from '../config';

interface ConfiguracoesProps {
  username: string;
  onLogout: () => void;
}

export function Configuracoes({ username, onLogout }: ConfiguracoesProps) {
  const [openPolicy, setOpenPolicy] = useState<string | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleLogout = () => {
    storage.logout();
    onLogout();
  };

  const handleReset = () => {
    storage.clearAllUserData(username);
    setShowResetConfirm(false);
    window.location.reload();
  };

  const togglePolicy = (policyKey: string) => {
    setOpenPolicy(openPolicy === policyKey ? null : policyKey);
  };

  const policies = [
    {
      key: 'termsOfUse',
      icon: FileText,
      data: POLICIES.termsOfUse
    },
    {
      key: 'privacyPolicy',
      icon: Shield,
      data: POLICIES.privacyPolicy
    },
    {
      key: 'refundPolicy',
      icon: RefreshCw,
      data: POLICIES.refundPolicy
    }
  ];

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] dark:text-white mb-2 flex items-center gap-3">
          <SettingsIcon className="w-8 h-8 text-[#D4AF37]" />
          Configurações
        </h1>
        <p className="text-gray-600 dark:text-[#bdbdbd]">Gerencie sua conta e preferências</p>
      </div>

      <div className="space-y-6">
        <div className="bg-white dark:bg-[#1f1f23] rounded-2xl p-6 border border-gray-200 dark:border-[#262628] transition-colors duration-300">
          <h2 className="text-xl font-bold text-[#1A1A1A] dark:text-white mb-4">Informações da Conta</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-[#262628]">
              <div>
                <div className="text-sm text-gray-600 dark:text-[#bdbdbd] mb-1">Usuário</div>
                <div className="text-[#1A1A1A] dark:text-white font-semibold">{username}</div>
              </div>
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <div className="text-sm text-gray-600 dark:text-[#bdbdbd] mb-1">Status</div>
                <div className="inline-flex items-center gap-2 text-[#18A65B] font-semibold">
                  <span className="w-2 h-2 bg-[#18A65B] rounded-full"></span>
                  Ativo
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1f1f23] rounded-2xl p-6 border border-gray-200 dark:border-[#262628] transition-colors duration-300">
          <h2 className="text-xl font-bold text-[#1A1A1A] dark:text-white mb-4">Ações da Conta</h2>
          <div className="space-y-3">
            <button
              onClick={() => setShowResetConfirm(true)}
              className="w-full flex items-center gap-3 p-4 bg-gray-100 dark:bg-[#0b0c0f] hover:bg-gray-200 dark:hover:bg-[#262628] rounded-xl transition-all border border-gray-200 dark:border-[#262628] hover:border-yellow-500/50"
            >
              <RotateCcw className="w-5 h-5 text-yellow-500" />
              <div className="text-left flex-1">
                <div className="text-[#1A1A1A] dark:text-white font-semibold text-sm">Redefinir Progresso</div>
                <div className="text-gray-600 dark:text-[#bdbdbd] text-xs">Apagar todos os dados de progresso</div>
              </div>
            </button>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 p-4 bg-gray-100 dark:bg-[#0b0c0f] hover:bg-gray-200 dark:hover:bg-[#262628] rounded-xl transition-all border border-gray-200 dark:border-[#262628] hover:border-red-500/50"
            >
              <LogOut className="w-5 h-5 text-red-500" />
              <div className="text-left flex-1">
                <div className="text-[#1A1A1A] dark:text-white font-semibold text-sm">Sair da Conta</div>
                <div className="text-gray-600 dark:text-[#bdbdbd] text-xs">Fazer logout do sistema</div>
              </div>
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1f1f23] rounded-2xl p-6 border border-gray-200 dark:border-[#262628] transition-colors duration-300">
          <h2 className="text-xl font-bold text-[#1A1A1A] dark:text-white mb-4">Políticas e Termos</h2>
          <div className="space-y-3">
            {policies.map(({ key, icon: Icon, data }) => (
              <div key={key} className="border border-gray-200 dark:border-[#262628] rounded-xl overflow-hidden">
                <button
                  onClick={() => togglePolicy(key)}
                  className="w-full flex items-center gap-3 p-4 bg-gray-100 dark:bg-[#0b0c0f] hover:bg-gray-200 dark:hover:bg-[#262628] transition-all"
                >
                  <Icon className="w-5 h-5 text-[#D4AF37]" />
                  <span className="text-[#1A1A1A] dark:text-white font-semibold text-sm flex-1 text-left">
                    {data.title}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#D4AF37] transition-transform duration-200 ${
                      openPolicy === key ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-200 ${
                    openPolicy === key ? 'max-h-[600px] overflow-y-auto' : 'max-h-0'
                  }`}
                >
                  <div className="p-6 bg-gray-50 dark:bg-[#070707] text-gray-700 dark:text-[#bdbdbd] text-sm leading-relaxed whitespace-pre-line">
                    {data.content}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-white dark:bg-[#1f1f23] rounded-2xl max-w-md w-full p-6 border border-gray-200 dark:border-[#262628] shadow-2xl">
            <h3 className="text-xl font-bold text-[#1A1A1A] dark:text-white mb-2">Confirmar Redefinição</h3>
            <p className="text-gray-600 dark:text-[#bdbdbd] mb-6">
              Tem certeza que deseja redefinir todo o seu progresso? Esta ação não pode ser desfeita.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 px-4 py-3 bg-gray-200 dark:bg-[#262628] text-[#1A1A1A] dark:text-white rounded-xl hover:bg-gray-300 dark:hover:bg-[#333] transition-all font-semibold"
              >
                Cancelar
              </button>
              <button
                onClick={handleReset}
                className="flex-1 px-4 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all font-semibold"
              >
                Redefinir
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
