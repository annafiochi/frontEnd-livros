'use client';

import { useState, useEffect } from 'react';
import Header from './components/Header';
import BookSection from './components/BookSection';
import { useRouter } from 'next/navigation';
import { useFeaturedBooks, usePopularBooks } from '../hooks/useBooks';

export default function Home() {
  const router = useRouter();
  const { featuredBooks, loading: loadingFeatured, error: errorFeatured } = useFeaturedBooks();
  const { popularBooks, loading: loadingPopular, error: errorPopular } = usePopularBooks();

  // Componente de loading
  const LoadingSection = () => (
    <div className="px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="h-6 bg-gray-200 rounded w-32 mb-4 animate-pulse"></div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-200 h-64 rounded-lg mb-2"></div>
              <div className="bg-gray-200 h-4 rounded w-3/4 mb-1"></div>
              <div className="bg-gray-200 h-3 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Componente de erro
  const ErrorSection = ({ title, error, onRetry }) => (
    <div className="px-4 py-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">{title}</h2>
        <p className="text-red-500 mb-4">Erro ao carregar livros: {error}</p>
        <button
          onClick={onRetry}
          className="bg-[var(--primary-purple)] text-white px-6 py-2 rounded-lg hover:bg-[var(--primary-purple)]/90 transition-colors"
        >
          Tentar novamente
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--off-white)]">
      <Header />

      <main className="pt-4">
        {/* Seção Para Você */}
        {loadingFeatured ? (
          <LoadingSection />
        ) : errorFeatured ? (
          <ErrorSection 
            title="Para você" 
            error={errorFeatured} 
            onRetry={() => window.location.reload()} 
          />
        ) : (
          <BookSection
            title="Para você"
            books={featuredBooks}
            showMore={true}
          />
        )}

        {/* Seção Sugeridos */}
        {loadingPopular ? (
          <LoadingSection />
        ) : errorPopular ? (
          <ErrorSection 
            title="Sugeridos" 
            error={errorPopular} 
            onRetry={() => window.location.reload()} 
          />
        ) : (
          <BookSection
            title="Sugeridos"
            books={popularBooks}
            showMore={true}
          />
        )}

        {/* Botão para ver todos os livros */}
        <div className="px-4 py-6">
          <div className="max-w-7xl mx-auto text-center">
            <button
              onClick={() => router.push('/livros')}
              className="bg-[var(--primary-purple)] text-white px-8 py-3 rounded-xl font-medium hover:bg-[var(--primary-purple)]/90 transition-colors"
            >
              Ver todos os livros
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
