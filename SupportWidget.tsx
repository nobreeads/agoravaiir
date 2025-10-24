import { MessageCircle } from 'lucide-react';
import { SUPPORT_WHATSAPP } from '../config';

export function SupportWidget() {
  const handleWhatsApp = () => {
    window.open(`https://wa.me/${SUPPORT_WHATSAPP.replace(/\D/g, '')}`, '_blank');
  };

  return (
    <button
      onClick={handleWhatsApp}
      className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-[#18A65B] to-[#15844a] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-200 z-40 group"
      aria-label="Suporte WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-white" />
      <div className="absolute right-full mr-3 px-4 py-2 bg-[#1f1f23] text-white text-sm font-medium rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg border border-[#262628]">
        Falar com Suporte
      </div>
    </button>
  );
}
