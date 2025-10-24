import { useState } from 'react';
import { Lock, ExternalLink, KeyRound, CheckCircle, ShoppingBag } from 'lucide-react';
import { EXTRAS } from '../config';
import { storage } from '../utils/storage';

interface ExtrasProps {
  username: string;
}

export function Extras({ username }: ExtrasProps) {
  const [unlockCodes, setUnlockCodes] = useState<{ [key: string]: string }>({});
  const [error, setError] = useState<{ [key: string]: string }>({});

  const handleUnlock = (productId: string) => {
    const code = unlockCodes[productId]?.trim().toLowerCase();
    const product = EXTRAS.find(p => p.productId === productId);

    if (!code) {
      setError({ ...error, [productId]: 'Digite o código de liberação' });
      return;
    }

    if (code !== product?.unlockCode.toLowerCase()) {
      setError({ ...error, [productId]: 'Código inválido' });
      return;
    }

    storage.unlockProduct(username, productId);
    setError({ ...error, [productId]: '' });
    setUnlockCodes({ ...unlockCodes, [productId]: '' });

    // Recarregar a página para atualizar o estado do produto
    window.location.reload();
  };

  const handleCodeChange = (productId: string, value: string) => {
    setUnlockCodes({ ...unlockCodes, [productId]: value });
    if (error[productId]) {
      setError({ ...error, [productId]: '' });
    }
  };

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] dark:text-white mb-2 flex items-center gap-3">
          <ShoppingBag className="w-8 h-8 text-[#D4AF37]" />
          Extras Premium
        </h1>
        <p className="text-gray-600 dark:text-[#bdbdbd]">
          Materiais complementares para acelerar sua evolução no xadrez
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {EXTRAS.map((product) => {
          const isUnlocked = storage.isProductUnlocked(username, product.productId);

          return (
            <div
              key={product.productId}
              className="bg-white dark:bg-[#1f1f23] rounded-2xl overflow-hidden border border-gray-200 dark:border-[#262628] hover:border-[#D4AF37]/50 transition-all duration-300 shadow-lg"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#070707] via-gray-100/40 dark:via-[#070707]/40 to-transparent" />

                {isUnlocked ? (
                  <div className="absolute top-4 right-4 w-10 h-10 bg-[#18A65B] rounded-full flex items-center justify-center shadow-lg">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                ) : (
                  <div className="absolute top-4 right-4 w-10 h-10 bg-[#070707]/80 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <Lock className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                )}

                <div className="absolute bottom-4 left-4 bg-[#D4AF37] text-[#070707] font-bold px-3 py-1 rounded-full text-sm">
                  {product.price}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-[#1A1A1A] dark:text-white mb-2">{product.title}</h3>
                  <p className="text-gray-600 dark:text-[#bdbdbd] text-sm">{product.description}</p>
                </div>

                {isUnlocked ? (
                  <button
                    onClick={() => window.open(product.contentUrl, '_blank')}
                    className="w-full bg-gradient-to-r from-[#18A65B] to-[#15844a] text-white font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-[#18A65B]/30 transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="w-5 h-5" />
                    Acessar Conteúdo
                  </button>
                ) : (
                  <div className="space-y-3">
                    <button
                      onClick={() => window.open(product.checkoutUrl, '_blank')}
                      className="w-full bg-gradient-to-r from-[#D4AF37] to-[#b78f2b] text-[#070707] font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-[#D4AF37]/30 transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-5 h-5" />
                      Comprar Agora
                    </button>

                    <div className="p-4 bg-gray-100 dark:bg-[#0b0c0f] rounded-xl border border-gray-200 dark:border-[#262628]">
                      <label className="block text-xs font-medium text-gray-600 dark:text-[#bdbdbd] mb-2 flex items-center gap-2">
                        <KeyRound className="w-3.5 h-3.5" />
                        Já comprou? Insira o código:
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={unlockCodes[product.productId] || ''}
                          onChange={(e) => handleCodeChange(product.productId, e.target.value)}
                          placeholder="CÓDIGO-DESBLOQUEIO"
                          className="flex-1 px-3 py-2 bg-white dark:bg-[#1f1f23] border border-gray-200 dark:border-[#262628] rounded-lg text-[#1A1A1A] dark:text-white text-sm placeholder-gray-400 dark:placeholder-[#666] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all uppercase"
                        />
                        <button
                          onClick={() => handleUnlock(product.productId)}
                          className="w-full sm:w-auto px-4 py-2 bg-gray-200 dark:bg-[#262628] text-[#1A1A1A] dark:text-white rounded-lg hover:bg-[#D4AF37] hover:text-[#070707] transition-all duration-200 text-sm font-medium"
                        >
                          Liberar
                        </button>
                      </div>
                      {error[product.productId] && (
                        <p className="text-red-400 text-xs mt-2">{error[product.productId]}</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 p-6 bg-gray-50 dark:bg-gradient-to-br dark:from-[#1f1f23] dark:to-[#262628] rounded-2xl border border-[#D4AF37]/20">
        <h3 className="text-[#1A1A1A] dark:text-white font-semibold mb-2 flex items-center gap-2">
          <KeyRound className="w-5 h-5 text-[#D4AF37]" />
          Como funciona o desbloqueio?
        </h3>
        <ol className="text-gray-600 dark:text-[#bdbdbd] text-sm space-y-2 list-decimal list-inside">
          <li>Clique em "Comprar Agora" no produto desejado</li>
          <li>Complete o pagamento no checkout</li>
          <li>Você receberá um código de liberação por e-mail</li>
          <li>Insira o código no campo acima para desbloquear o acesso</li>
        </ol>
      </div>
    </div>
  );
}
