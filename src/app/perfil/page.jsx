'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeftOutlined, BookOutlined, ClockCircleOutlined, CheckOutlined, ReloadOutlined, CloseCircleOutlined, UserOutlined } from '@ant-design/icons';
import Header from '../components/header/index';
import BookCard from '../components/bookCard/index';

export default function ProfilePage() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState('all');

  
  const userData = {
    name: "Anna Fiochi",
    totalBooks: 13,
    readingGoal: 20, 
    currentYear: 2025
  };
  const categories = [
    { 
      id: 'all', 
      label: 'Todos os livros', 
      icon: BookOutlined, 
      color: '#8902f7', 
      count: 13 
    },
    { 
      id: 'want-to-read', 
      label: 'Quero ler', 
      icon: BookOutlined, 
      color: '#8902f7', 
      count: 3 
    },
    { 
      id: 'reading', 
      label: 'Lendo', 
      icon: ClockCircleOutlined, 
      color: '#8902f7', 
      count: 2 
    },
    { 
      id: 'read', 
      label: 'Lidos', 
      icon: CheckOutlined, 
      color: '#8902f7', 
      count: 4 
    },
    { 
      id: 'paused', 
      label: 'Relendo', 
      icon: ReloadOutlined, 
      color: '#8902f7', 
      count: 2 
    },
    { 
      id: 'dropped', 
      label: 'Abandonados', 
      icon: CloseCircleOutlined, 
      color: '#8902f7', 
      count: 1 
    }
  ];

  
  const booksByCategory = {
    'want-to-read': [],
    'reading': [],
    'read': [],
    'paused': [],
    'dropped': []
  };

  // Função para obter livros da categoria que eu escolhi
  const getActiveBooks = () => {
    if (activeCategory === 'all') {
      return Object.values(booksByCategory).flat();
    }
    return booksByCategory[activeCategory] || [];
  };

  const activeBooks = getActiveBooks();
  const activeCategoryData = categories.find(cat => cat.id === activeCategory);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <button 
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-gray-600 hover:text-[var(--primary-purple)] mb-6 transition-colors"
        >
          <ArrowLeftOutlined />
          <span>Voltar</span>
        </button>
        <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-2xl p-8 mb-8">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-[var(--primary-purple)] rounded-full flex items-center justify-center">
              <UserOutlined className="text-3xl text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{userData.name}</h1>
              <div className="flex items-center gap-6 text-gray-600">
                <div>
                  <span className="text-2xl font-semibold text-[var(--primary-purple)]">{userData.totalBooks}</span>
                  <span className="ml-1">livros na biblioteca</span>
                </div>
                <div>
                  <span className="text-lg font-medium text-gray-700">Meta {userData.currentYear}: </span>
                  <span className="text-lg font-semibold text-[var(--primary-purple)]">{userData.readingGoal} livros</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Minhas estantes</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  activeCategory === category.id
                    ? 'border-[var(--primary-purple)] bg-purple-50'
                    : 'border-gray-200 hover:border-[var(--primary-purple)] hover:bg-purple-50'
                }`}
              >
                <div className="flex flex-col items-center gap-2">
                  {React.createElement(category.icon, {
                    className: `text-2xl ${
                      activeCategory === category.id ? 'text-[var(--primary-purple)]' : 'text-gray-500'
                    }`,
                  })}
                  <span className={`text-sm font-medium ${
                    activeCategory === category.id ? 'text-[var(--primary-purple)]' : 'text-gray-700'
                  }`}>
                    {category.label}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    activeCategory === category.id 
                      ? 'bg-[var(--primary-purple)] text-white' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {category.count}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-6">
            {activeCategoryData && React.createElement(activeCategoryData.icon, {
              className: 'text-xl text-[var(--primary-purple)]'
            })}
            <h3 className="text-xl font-semibold text-gray-900">
              {activeCategoryData?.label} ({activeBooks.length})
            </h3>
          </div>

          {activeBooks.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {activeBooks.map((book) => (
                <BookCard key={book.id} {...book} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                {activeCategoryData && React.createElement(activeCategoryData.icon, {
                  className: 'text-6xl mx-auto mb-4'
                })}
              </div>
              <h4 className="text-lg font-medium text-gray-600 mb-2">
                Nenhum livro nesta categoria
              </h4>
              <p className="text-gray-500">
                Adicione livros à sua estante "{activeCategoryData?.label.toLowerCase()}"
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
