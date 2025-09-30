'use client';

import { useRouter } from 'next/navigation';

const ErrorComponent = ({ error = 'Erro desconhecido' }) => {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center">
        <div className="text-red-500 text-6xl mb-4">📚</div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Ops! Algo deu errado</h2>
        <p className="text-red-500 mb-6">Erro ao carregar livro: {error}</p>
        <button
          onClick={() => router.push('/livros')}
          className="bg-[var(--primary-purple)] text-white px-6 py-3 rounded-lg hover:bg-[var(--primary-purple)]/90 transition-colors mr-4"
        >
          Ver todos os livros
        </button>
        <button
          onClick={() => router.push('/')}
          className="text-[var(--primary-purple)] border border-[var(--primary-purple)] px-6 py-3 rounded-lg hover:bg-[var(--primary-purple)] hover:text-white transition-colors"
        >
          Voltar ao início
        </button>
      </div>
    </div>
  );
};

export default ErrorComponent;