import { Crown, LayoutDashboard, BookOpen, ShoppingBag, TrendingUp, HelpCircle, Settings, Mail, MessageCircle, X, Menu, Instagram, Lightbulb } from 'lucide-react';
import { SUPPORT_WHATSAPP, SUPPORT_EMAIL } from '../config';
import { useState } from 'react';
import { useTheme } from '../hooks/useTheme';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  username: string;
}

export function Sidebar({ currentPage, onNavigate, username }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'aulas', label: 'Aulas', icon: BookOpen },
    { id: 'extras', label: 'Extras', icon: ShoppingBag },
    { id: 'progresso', label: 'Progresso', icon: TrendingUp },
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
    { id: 'configuracoes', label: 'Configurações', icon: Settings }
  ];

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${SUPPORT_WHATSAPP.replace(/\D/g, '')}`, '_blank');
  };

  const handleInstagram = () => {
    window.open('https://www.instagram.com/metodonoruegues.ofc/', '_blank');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-gray-200 dark:border-[#262628]">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-[#D4AF37] to-[#b78f2b] rounded-xl flex items-center justify-center shadow-lg shadow-[#D4AF37]/20">
            <Crown className="w-6 h-6 text-[#070707]" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#1A1A1A] dark:text-white">Método Norueguês</h1>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#b78f2b] text-[#070707] font-semibold shadow-lg shadow-[#D4AF37]/20'
                  : 'text-gray-600 dark:text-[#bdbdbd] hover:bg-gray-100 dark:hover:bg-[#262628] hover:text-[#1A1A1A] dark:hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-[#262628]">
        <div className="bg-gray-100 dark:bg-gradient-to-br dark:from-[#1f1f23] dark:to-[#262628] rounded-xl p-4 border border-[#D4AF37]/20">
          <h3 className="text-sm font-semibold text-[#1A1A1A] dark:text-white mb-3 flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
            Suporte
          </h3>
          <div className="space-y-2">
            <button
              onClick={handleWhatsApp}
              className="w-full flex items-center gap-2 text-xs text-gray-600 dark:text-[#bdbdbd] hover:text-[#D4AF37] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{SUPPORT_WHATSAPP}</span>
            </button>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="w-full flex items-center gap-2 text-xs text-gray-600 dark:text-[#bdbdbd] hover:text-[#D4AF37] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span className="truncate">{SUPPORT_EMAIL}</span>
            </a>
            <button
              onClick={handleInstagram}
              className="w-full flex items-center gap-2 text-xs text-gray-600 dark:text-[#bdbdbd] hover:text-[#D4AF37] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>@metodonoruegues.ofc</span>
            </button>
            <div className="hidden lg:block pt-2 mt-2 border-t border-gray-200 dark:border-[#262628]">
              <button
                onClick={toggleTheme}
                className="w-full flex items-center gap-2 text-xs text-gray-600 dark:text-[#bdbdbd] hover:text-[#D4AF37] transition-colors"
              >
                <Lightbulb className={`w-3.5 h-3.5 ${theme === 'light' ? 'fill-current' : ''}`} />
                <span>{theme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-40 w-12 h-12 bg-white dark:bg-[#1f1f23] rounded-xl flex items-center justify-center text-[#1A1A1A] dark:text-white border border-gray-200 dark:border-[#262628] shadow-lg"
        aria-label="Abrir menu"
      >
        <Menu className="w-6 h-6" />
      </button>

      <aside className="hidden lg:flex lg:flex-col w-72 bg-white dark:bg-[#1f1f23] border-r border-gray-200 dark:border-[#262628] h-screen sticky top-0 transition-colors duration-300">
        <SidebarContent />
      </aside>

      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <aside className="relative w-72 bg-white dark:bg-[#1f1f23] h-screen flex flex-col">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center text-gray-600 dark:text-[#bdbdbd] hover:text-[#1A1A1A] dark:hover:text-white transition-colors"
              aria-label="Fechar menu"
            >
              <X className="w-6 h-6" />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}
    </>
  );
}
