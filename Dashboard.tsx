import { TrendingUp, BookOpen, ArrowRight } from 'lucide-react';
import { storage } from '../utils/storage';
import { MODULES } from '../config';

interface DashboardProps {
  username: string;
  onNavigate: (page: string) => void;
}

export function Dashboard({ username, onNavigate }: DashboardProps) {
  const progress = storage.getProgress(username);
  const totalModules = MODULES.length;
  const completedModules = progress.modulesCompleted.length;
  const progressPercentage = (completedModules / totalModules) * 100;

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-12 text-center space-y-4">
        <h1 className="text-4xl lg:text-6xl font-bold text-[#1A1A1A] dark:text-white leading-tight">
          Bem-vindo à sua jornada no<br />
          <span className="bg-gradient-to-r from-[#D4AF37] to-[#b78f2b] bg-clip-text text-transparent">
            Método Norueguês!
          </span>
        </h1>
        <p className="text-lg lg:text-xl text-gray-600 dark:text-[#bdbdbd] max-w-3xl mx-auto leading-relaxed">
          Este é o método que transforma iniciantes em estrategistas respeitados.<br />
          Avance no seu ritmo e domine o tabuleiro como os mestres da Noruega.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gray-50 dark:bg-gradient-to-br dark:from-[#1f1f23] dark:to-[#262628] rounded-2xl p-6 border border-[#D4AF37]/20 shadow-lg transition-colors duration-300">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-[#1A1A1A] dark:text-white font-semibold text-lg mb-1">Progresso Geral</h3>
              <p className="text-gray-600 dark:text-[#bdbdbd] text-sm">Avance pelos módulos</p>
            </div>
            <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-[#D4AF37]" />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-[#bdbdbd]">Módulos</span>
              <span className="text-[#1A1A1A] dark:text-white font-semibold">{completedModules}/{totalModules}</span>
            </div>

            <div className="relative h-3 bg-gray-200 dark:bg-[#0b0c0f] rounded-full overflow-hidden">
              <div className="flex h-full">
                {MODULES.map((module) => {
                  const isCompleted = progress.modulesCompleted.includes(module.id);
                  return (
                    <div
                      key={module.id}
                      className={`flex-1 transition-all duration-500 ${
                        isCompleted
                          ? 'bg-gradient-to-r from-[#D4AF37] to-[#b78f2b]'
                          : 'bg-gray-300 dark:bg-[#262628]'
                      }`}
                      style={{
                        marginLeft: module.id === 1 ? '0' : '2px'
                      }}
                    />
                  );
                })}
              </div>
            </div>

            <div className="flex justify-between text-xs text-gray-500 dark:text-[#666]">
              <span>Iniciante</span>
              <span>Mestre</span>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gradient-to-br dark:from-[#1f1f23] dark:to-[#262628] rounded-2xl p-6 border border-[#D4AF37]/20 shadow-lg transition-colors duration-300">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-[#1A1A1A] dark:text-white font-semibold text-lg mb-1">Módulos Concluídos</h3>
              <p className="text-gray-600 dark:text-[#bdbdbd] text-sm">Continue sua evolução</p>
            </div>
            <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-[#D4AF37]" />
            </div>
          </div>

          <div className="flex items-end gap-3">
            <div className="text-5xl font-bold text-[#1A1A1A] dark:text-white">{completedModules}</div>
            <div className="text-2xl text-gray-600 dark:text-[#bdbdbd] mb-1.5">/ {totalModules}</div>
          </div>

          {completedModules === totalModules && (
            <div className="mt-4 p-3 bg-[#D4AF37]/10 rounded-lg border border-[#D4AF37]/30">
              <p className="text-[#D4AF37] text-sm font-medium">
                Parabéns! Você completou todos os módulos!
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-gradient-to-r from-[#D4AF37] to-[#b78f2b] rounded-2xl p-8 text-center shadow-2xl shadow-[#D4AF37]/20">
        <h2 className="text-2xl font-bold text-[#070707] mb-2">
          Pronto para avançar?
        </h2>
        <p className="text-[#070707]/80 mb-6">
          Acesse as aulas e continue sua jornada rumo à maestria
        </p>
        <button
          onClick={() => onNavigate('aulas')}
          className="inline-flex items-center gap-2 bg-[#070707] dark:bg-[#070707] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#1f1f23] dark:hover:bg-[#1f1f23] transition-all duration-200 hover:shadow-lg"
        >
          Ir para Aulas
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
