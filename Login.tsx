import { useState, useEffect } from 'react';
import { Crown } from 'lucide-react';
import { FIXED_PASSWORD } from '../config';
import { storage } from '../utils/storage';

interface LoginProps {
  onLogin: (username: string) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const savedUsername = storage.getUsername();
    if (savedUsername) {
      setUsername(savedUsername);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim()) {
      setError('Por favor, escolha um nome de usuário');
      return;
    }

    if (password !== FIXED_PASSWORD) {
      setError('Senha inválida');
      return;
    }

    storage.setUsername(username.trim());
    onLogin(username.trim());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#070707] via-[#0b0c0f] to-[#070707] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#D4AF37] to-[#b78f2b] rounded-2xl mb-6 shadow-lg shadow-[#D4AF37]/20">
            <Crown className="w-10 h-10 text-[#070707]" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Método Norueguês</h1>
          <p className="text-[#bdbdbd]">Área de Membros Exclusiva</p>
        </div>

        <div className="bg-[#1f1f23] rounded-2xl p-8 shadow-2xl border border-[#262628]">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-[#bdbdbd] mb-2">
                Nome de Usuário
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 bg-[#0b0c0f] border border-[#262628] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all"
                placeholder="Escolha seu apelido"
                autoComplete="username"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-[#bdbdbd] mb-2">
                Senha
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-[#0b0c0f] border border-[#262628] rounded-xl text-white placeholder-[#666] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all"
                placeholder="Digite sua senha"
                autoComplete="current-password"
              />
              <p className="mt-2 text-sm text-[#D4AF37] font-medium">
                Sua senha pessoal é: {FIXED_PASSWORD}
              </p>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#D4AF37] to-[#b78f2b] text-[#070707] font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-[#D4AF37]/30 transition-all duration-200 hover:-translate-y-0.5"
            >
              Entrar
            </button>
          </form>

          <div className="mt-6 p-4 bg-[#0b0c0f] rounded-xl border border-[#262628]">
            <p className="text-xs text-[#bdbdbd] text-center">
              Escolha um usuário para salvar seu progresso e insira a senha.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
