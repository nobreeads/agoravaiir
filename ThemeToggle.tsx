import { Lightbulb } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="lg:hidden fixed bottom-24 left-6 w-14 h-14 bg-gradient-to-br from-[#D4AF37] to-[#b78f2b] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 z-40 group"
      aria-label="Alternar tema"
    >
      <Lightbulb
        className={`w-7 h-7 transition-all duration-300 ${
          theme === 'light' ? 'text-[#070707] fill-[#070707]' : 'text-[#070707]'
        }`}
      />
      <div className="absolute right-full mr-3 px-4 py-2 bg-white dark:bg-[#1f1f23] text-[#070707] dark:text-white text-sm font-medium rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg border border-gray-200 dark:border-[#262628]">
        {theme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}
      </div>
    </button>
  );
}
