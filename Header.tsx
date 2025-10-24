import { LogOut } from 'lucide-react';
import { storage } from '../utils/storage';

interface HeaderProps {
  username: string;
  onLogout: () => void;
}

export function Header({ username, onLogout }: HeaderProps) {
  const handleLogout = () => {
    storage.logout();
    onLogout();
  };

  return (
    <header className="bg-white dark:bg-[#1f1f23] border-b border-gray-200 dark:border-[#262628] sticky top-0 z-30 transition-colors duration-300">
      <div className="px-6 py-4 flex items-center justify-between lg:justify-between">
        <div className="flex items-center gap-2 lg:flex">
          <span className="text-gray-600 dark:text-[#bdbdbd] text-sm hidden lg:inline">Olá,</span>
          <span className="text-[#1A1A1A] dark:text-white font-semibold hidden lg:inline">{username}</span>
        </div>

        <div className="flex items-center gap-2 lg:hidden absolute left-1/2 -translate-x-1/2">
          <span className="text-gray-600 dark:text-[#bdbdbd] text-sm">Olá,</span>
          <span className="text-[#1A1A1A] dark:text-white font-semibold">{username}</span>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 dark:text-[#bdbdbd] hover:text-[#1A1A1A] dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#262628] rounded-lg transition-all duration-200"
          aria-label="Sair"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">Sair</span>
        </button>
      </div>
    </header>
  );
}
