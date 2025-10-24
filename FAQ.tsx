import { useState } from 'react';
import { HelpCircle, ChevronDown, MessageCircle } from 'lucide-react';
import { FAQ_DATA, SUPPORT_WHATSAPP } from '../config';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${SUPPORT_WHATSAPP.replace(/\D/g, '')}`, '_blank');
  };

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] dark:text-white mb-2 flex items-center gap-3">
          <HelpCircle className="w-8 h-8 text-[#D4AF37]" />
          Perguntas Frequentes
        </h1>
        <p className="text-gray-600 dark:text-[#bdbdbd]">Encontre respostas para as dúvidas mais comuns</p>
      </div>

      <div className="space-y-4 mb-8">
        {FAQ_DATA.map((item, index) => (
          <div
            key={index}
            className="bg-white dark:bg-[#1f1f23] rounded-2xl border border-gray-200 dark:border-[#262628] overflow-hidden hover:border-[#D4AF37]/50 transition-all"
          >
            <button
              onClick={() => toggleQuestion(index)}
              className="w-full p-6 flex items-center justify-between text-left transition-colors"
            >
              <span className="font-semibold text-[#1A1A1A] dark:text-white pr-4">{item.question}</span>
              <ChevronDown
                className={`w-5 h-5 text-[#D4AF37] flex-shrink-0 transition-transform duration-200 ${
                  openIndex === index ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-200 ${
                openIndex === index ? 'max-h-96' : 'max-h-0'
              }`}
            >
              <div className="px-6 pb-6 text-gray-600 dark:text-[#bdbdbd] leading-relaxed">
                {item.answer}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-[#18A65B] to-[#15844a] rounded-2xl p-8 text-center shadow-2xl">
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <MessageCircle className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">
          Ainda tem dúvidas?
        </h2>
        <p className="text-white/90 mb-6">
          Nossa equipe está pronta para ajudar você no WhatsApp
        </p>
        <button
          onClick={handleWhatsApp}
          className="inline-flex items-center gap-2 bg-white text-[#18A65B] px-8 py-3 rounded-xl font-bold hover:bg-white/90 transition-all duration-200 hover:shadow-lg"
        >
          <MessageCircle className="w-5 h-5" />
          Falar com Suporte
        </button>
      </div>
    </div>
  );
}
