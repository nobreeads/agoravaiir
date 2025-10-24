import { TrendingUp, Award, Target, CheckCircle, Circle } from 'lucide-react';
import { storage } from '../utils/storage';
import { MODULES, PUZZLES } from '../config';

interface ProgressoProps {
  username: string;
}

export function Progresso({ username }: ProgressoProps) {
  const progress = storage.getProgress(username);
  const totalModules = MODULES.length;
  const completedModules = progress.modulesCompleted.length;
  const completedPuzzles = progress.puzzlesCompleted.length;
  const totalPuzzles = PUZZLES.length;
  const overallProgress = ((completedModules / totalModules) * 100);

  const handleTogglePuzzle = (puzzleId: string) => {
    if (progress.puzzlesCompleted.includes(puzzleId)) {
      return;
    }
    storage.markPuzzleComplete(username, puzzleId);
    window.location.reload();
  };

  const achievements = [
    {
      id: 'first-module',
      title: 'Primeira Vitória',
      description: 'Complete seu primeiro módulo',
      unlocked: completedModules >= 1,
      icon: '🎯'
    },
    {
      id: 'halfway',
      title: 'Meio Caminho',
      description: 'Complete 50% dos módulos',
      unlocked: completedModules >= Math.ceil(totalModules / 2),
      icon: '⚡'
    },
    {
      id: 'all-modules',
      title: 'Mestre Completo',
      description: 'Complete todos os módulos',
      unlocked: completedModules === totalModules,
      icon: '👑'
    },
    {
      id: 'puzzle-master',
      title: 'Mestre dos Puzzles',
      description: 'Resolva todos os puzzles',
      unlocked: completedPuzzles === totalPuzzles,
      icon: '🧩'
    }
  ];

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] dark:text-white mb-2 flex items-center gap-3">
          <TrendingUp className="w-8 h-8 text-[#D4AF37]" />
          Seu Progresso
        </h1>
        <p className="text-gray-600 dark:text-[#bdbdbd]">Acompanhe sua evolução no Método Norueguês</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-50 dark:bg-gradient-to-br dark:from-[#1f1f23] dark:to-[#262628] rounded-2xl p-6 border border-[#D4AF37]/20 transition-colors duration-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <div>
              <div className="text-3xl font-bold text-[#1A1A1A] dark:text-white">{Math.round(overallProgress)}%</div>
              <div className="text-gray-600 dark:text-[#bdbdbd] text-sm">Progresso Geral</div>
            </div>
          </div>
          <div className="h-2 bg-gray-200 dark:bg-[#0b0c0f] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#D4AF37] to-[#b78f2b] transition-all duration-500"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gradient-to-br dark:from-[#1f1f23] dark:to-[#262628] rounded-2xl p-6 border border-[#D4AF37]/20 transition-colors duration-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <div>
              <div className="text-3xl font-bold text-[#1A1A1A] dark:text-white">{completedModules}/{totalModules}</div>
              <div className="text-gray-600 dark:text-[#bdbdbd] text-sm">Módulos</div>
            </div>
          </div>
          <div className="text-xs text-gray-500 dark:text-[#666]">
            {completedModules === totalModules ? 'Todos concluídos!' : `${totalModules - completedModules} restantes`}
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gradient-to-br dark:from-[#1f1f23] dark:to-[#262628] rounded-2xl p-6 border border-[#D4AF37]/20 transition-colors duration-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center">
              <Award className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <div>
              <div className="text-3xl font-bold text-[#1A1A1A] dark:text-white">{completedPuzzles}/{totalPuzzles}</div>
              <div className="text-gray-600 dark:text-[#bdbdbd] text-sm">Puzzles</div>
            </div>
          </div>
          <div className="text-xs text-gray-500 dark:text-[#666]">
            {completedPuzzles === totalPuzzles ? 'Todos resolvidos!' : `${totalPuzzles - completedPuzzles} restantes`}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white dark:bg-[#1f1f23] rounded-2xl p-6 border border-gray-200 dark:border-[#262628] transition-colors duration-300">
          <h2 className="text-xl font-bold text-[#1A1A1A] dark:text-white mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-[#D4AF37]" />
            Módulos
          </h2>
          <div className="space-y-3">
            {MODULES.map((module) => {
              const isCompleted = progress.modulesCompleted.includes(module.id);
              return (
                <div
                  key={module.id}
                  className={`p-4 rounded-xl border transition-all ${
                    isCompleted
                      ? 'bg-[#18A65B]/10 border-[#18A65B]/30'
                      : 'bg-gray-100 dark:bg-[#0b0c0f] border-gray-200 dark:border-[#262628]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 ${isCompleted ? 'text-[#18A65B]' : 'text-gray-400 dark:text-[#666]'}`}>
                      {isCompleted ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <Circle className="w-5 h-5" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-[#1A1A1A] dark:text-white text-sm mb-1">{module.title}</div>
                      <div className="text-xs text-gray-600 dark:text-[#bdbdbd]">{module.description}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white dark:bg-[#1f1f23] rounded-2xl p-6 border border-gray-200 dark:border-[#262628] transition-colors duration-300">
          <h2 className="text-xl font-bold text-[#1A1A1A] dark:text-white mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-[#D4AF37]" />
            Puzzles de Xadrez
          </h2>
          <div className="space-y-3">
            {PUZZLES.map((puzzle) => {
              const isCompleted = progress.puzzlesCompleted.includes(puzzle.id);
              return (
                <div
                  key={puzzle.id}
                  className={`p-4 rounded-xl border transition-all ${
                    isCompleted
                      ? 'bg-[#18A65B]/10 border-[#18A65B]/30'
                      : 'bg-gray-100 dark:bg-[#0b0c0f] border-gray-200 dark:border-[#262628] cursor-pointer hover:border-[#D4AF37]/50'
                  }`}
                  onClick={() => !isCompleted && handleTogglePuzzle(puzzle.id)}
                >
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 ${isCompleted ? 'text-[#18A65B]' : 'text-gray-400 dark:text-[#666]'}`}>
                      {isCompleted ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <Circle className="w-5 h-5" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-[#1A1A1A] dark:text-white text-sm">{puzzle.title}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          puzzle.difficulty === 'Fácil' ? 'bg-green-500/20 text-green-400' :
                          puzzle.difficulty === 'Médio' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>
                          {puzzle.difficulty}
                        </span>
                      </div>
                      <div className="text-xs text-gray-600 dark:text-[#bdbdbd]">{puzzle.description}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-[#1f1f23] rounded-2xl p-6 border border-[#262628]">
        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <Award className="w-5 h-5 text-[#D4AF37]" />
          Conquistas
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`p-4 rounded-xl border transition-all ${
                achievement.unlocked
                  ? 'bg-gradient-to-br from-[#D4AF37]/10 to-[#b78f2b]/10 border-[#D4AF37]/30'
                  : 'bg-gray-100 dark:bg-[#0b0c0f] border-gray-200 dark:border-[#262628] opacity-50'
              }`}
            >
              <div className="text-4xl mb-3">{achievement.icon}</div>
              <div className="font-semibold text-[#1A1A1A] dark:text-white text-sm mb-1">{achievement.title}</div>
              <div className="text-xs text-gray-600 dark:text-[#bdbdbd]">{achievement.description}</div>
              {achievement.unlocked && (
                <div className="mt-3 flex items-center gap-1 text-[#D4AF37] text-xs font-medium">
                  <CheckCircle className="w-3.5 h-3.5" />
                  Desbloqueado
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
