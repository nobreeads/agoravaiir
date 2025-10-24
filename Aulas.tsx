import { useState } from 'react';
import { Play, CheckCircle, ExternalLink, X } from 'lucide-react';
import { MODULES } from '../config';
import { storage } from '../utils/storage';

interface AulasProps {
  username: string;
}

export function Aulas({ username }: AulasProps) {
  const [selectedModule, setSelectedModule] = useState<typeof MODULES[0] | null>(null);
  const progress = storage.getProgress(username);

  const handleMarkComplete = (moduleId: number) => {
    storage.markModuleComplete(username, moduleId);
    window.location.reload();
  };

  const handleAccessModule = (driveUrl: string) => {
    window.open(driveUrl, '_blank');
  };

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] dark:text-white mb-2">Aulas do Método Norueguês</h1>
        <p className="text-gray-600 dark:text-[#bdbdbd]">Clique em um módulo para acessar o conteúdo completo</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MODULES.map((module) => {
          const isCompleted = progress.modulesCompleted.includes(module.id);

          return (
            <div
              key={module.id}
              onClick={() => setSelectedModule(module)}
              className="group relative bg-white dark:bg-[#1f1f23] rounded-2xl overflow-hidden border border-gray-200 dark:border-[#262628] hover:border-[#D4AF37]/50 transition-all duration-300 cursor-pointer hover:shadow-2xl hover:shadow-[#D4AF37]/10 hover:-translate-y-1"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={module.image}
                  alt={module.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#070707] via-gray-100/60 dark:via-[#070707]/60 to-transparent" />

                {isCompleted && (
                  <div className="absolute top-4 right-4 w-10 h-10 bg-[#18A65B] rounded-full flex items-center justify-center shadow-lg">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                )}

                <div className="absolute top-4 left-4 bg-[#D4AF37] text-[#070707] text-xs font-bold px-3 py-1 rounded-full">
                  Módulo {module.id}
                </div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center shadow-2xl">
                    <Play className="w-8 h-8 text-[#070707] ml-1" />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-[#1A1A1A] dark:text-white mb-2 line-clamp-2">{module.title}</h3>
                <p className="text-gray-600 dark:text-[#bdbdbd] text-sm line-clamp-3">{module.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {selectedModule && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-white dark:bg-[#1f1f23] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-[#262628] shadow-2xl">
            <div className="relative">
              <img
                src={selectedModule.image}
                alt={selectedModule.title}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#1f1f23] to-transparent" />
              <button
                onClick={() => setSelectedModule(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-[#070707]/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-[#070707] transition-colors"
                aria-label="Fechar"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <div className="bg-[#D4AF37] text-[#070707] text-xs font-bold px-3 py-1 rounded-full inline-block mb-2">
                  Módulo {selectedModule.id}
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold text-[#1A1A1A] dark:text-white">{selectedModule.title}</h2>
              </div>
            </div>

            <div className="p-6 lg:p-8 space-y-6">
              <div>
                <h3 className="text-[#1A1A1A] dark:text-white font-semibold mb-2">Sobre este módulo</h3>
                <p className="text-gray-600 dark:text-[#bdbdbd] leading-relaxed">{selectedModule.description}</p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => handleAccessModule(selectedModule.driveUrl)}
                  className="w-full bg-gradient-to-r from-[#D4AF37] to-[#b78f2b] text-[#070707] font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-[#D4AF37]/30 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-5 h-5" />
                  Acessar Módulo
                </button>

                {!progress.modulesCompleted.includes(selectedModule.id) && (
                  <button
                    onClick={() => handleMarkComplete(selectedModule.id)}
                    className="w-full bg-gray-200 dark:bg-[#262628] text-[#1A1A1A] dark:text-white font-semibold py-4 rounded-xl hover:bg-[#18A65B] hover:text-white transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="w-5 h-5" />
                    Marcar como Concluído
                  </button>
                )}

                {progress.modulesCompleted.includes(selectedModule.id) && (
                  <div className="w-full bg-[#18A65B]/10 border border-[#18A65B]/30 text-[#18A65B] font-semibold py-4 rounded-xl flex items-center justify-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    Módulo Concluído
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-[#262628]">
                <p className="text-xs text-gray-500 dark:text-[#666] text-center">
                  O conteúdo será aberto em uma nova aba do seu navegador
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
