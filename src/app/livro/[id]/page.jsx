'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeftOutlined, StarFilled, HeartOutlined, ShareAltOutlined, DownOutlined, CheckOutlined, BookOutlined, ClockCircleOutlined, ReloadOutlined, CloseCircleOutlined } from '@ant-design/icons';
import Header from '../../components/header';
import ErrorPage from '../../components/errorpage';

// Hook customizado para buscar um livro específico
function useBook(bookId) {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001';
        const response = await fetch(`${apiUrl}/livros/${bookId}`);
        
        if (!response.ok) {
          throw new Error(`Erro ao buscar livro: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('📦 Dados do livro:', data);
        console.log('📝 Campos disponíveis:', Object.keys(data));
        console.log('📚 Title:', data.title);
        console.log('✍️ Author:', data.author);
        console.log('📖 Synposee:', data.synposee);
        console.log('🏷️ Genres:', data.genres);
        console.log('📄 Pages:', data.pages);
        console.log('📅 ReleaseYear:', data.releaseYear);
        console.log('🖼️ ImageUrl:', data.imageUrl);
        
        setBook(data);
      } catch (err) {
        console.error('❌ Erro ao carregar livro:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (bookId) {
      fetchBook();
    }
  }, [bookId]);

  return { book, loading, error };
}
// const allBooks = [
//   {
//     id: 1,
//     title: "Aliada Do Vilão",
//     volume: "(Vol 3)",
//     rating: "4.3",
//     cover: "https://m.media-amazon.com/images/I/81SKr7i3EHL._SY522_.jpg",
//     author: "Hannah Nicole Maehrer",
//     publicationDate: "2025",
//     genre: ["Fantasia", "Romance"],
//     synopsis: "Em Aliada do Vilão, Evie Sage se vê inesperadamente como a assistente do temido vilão do reino após se candidatar a uma vaga que prometia pouca papelada e decapitações ocasionais. Envolvida em uma trama de caos mágico, planos de assassinato e uma atração imprópria por seu chefe, Evie enfrenta desafios, como uma profecia prestes a desmoronar e assassinos à espreita. Enquanto tenta sobreviver a esse emprego sem destruir o reino ou sua dignidade, ela descobre que ser cúmplice do mal pode levar a revelações sobre lealdade e amor. A trilogia Assistente do Vilão, escrita por Hannah Nicole Maehrer, mistura contos de fadas, humor e romance, mostrando que vilões podem ser ainda mais fascinantes que príncipes.",
//     pages: 608,
//     language: "Português"
//   },
//   {
//     id: 2,
//     title: "Keeping",
//     volume: "(Vol 2)",
//     rating: "5.0",
//     cover: "https://m.media-amazon.com/images/I/81CXJbkiOhL._SY522_.jpg",
//     author: "Chloe Walsh",
//     publicationDate: "2025",
//     genre: ["Romance", "Drama", ],
//     synopsis: "Johnny Kavanagh tem levado uma vida diferente desde que uma lesão o deixou de fora do jogo. Ele nunca tinha imaginado a vida sem sua amada camisa 13 e, agora que foi obrigado a sair de licença, está perdido. Mas também jamais imaginou que pudesse dividir esse momento com alguém, ou melhor, uma garota.Shannon Lynch sempre foi boa em guardar segredos. Ela percebeu que homens ruins não existem só nos livros, pelo contrário: são bem reais. Após uma viagem traumatizante para Dublin, ela está fazendo de tudo para proteger seus irmãos mais novos. No processo, Shannon acaba retomando antigos hábitos, se escondendo na tentativa de agarrar o pouco de futuro que lhe resta.",
//     pages: 1105,
//     language: "Português"
//   },
//   {
//     id: 3,
//     title: "A Hipótese do Amor",
//     volume: "Volume único",
//     rating: "4.0",
//     cover: "https://m.media-amazon.com/images/I/81LTEfXYgcL._SY522_.jpg",
//     author: "Ali Hazelwood",
//     publicationDate: "2022",
//     genre: ["Romance", "Ficção Científica"],
//     synopsis: "Uma cientista brilhante se vê forçada a fingir um relacionamento com seu pior inimigo acadêmico. O que começa como uma farsa logo se transforma em algo muito mais real e complicado, questionando tudo o que ela pensava saber sobre amor e ciência.",
//     pages: 332,
//     language: "Português"
//   },
//   {
//     id: 4,
//     title: "Melhor que nos Filmes",
//     volume: "(Vol 1) - Romance, Comédia",
//     rating: "4.8",
//     cover: "https://m.media-amazon.com/images/I/41pWbbQWPeL._SY445_SX342_.jpg",
//     author: "Lynn Painter",
//     publicationDate: "2022",
//     genre: ["Romance", "Comédia"],
//     synopsis: "Elizabeth Buxbaum sempre soube que seu vizinho não seria um bom namorado. Apesar de todos acharem Wesley Bennett simpático e muito bonito, Liz tinha certeza de que, na verdade, ele era um chato de galochas.Mas Michael Young era diferente. O amor de infância de Liz estava à altura dos protagonistas das comédias românticas que ela tanto gostava, só que havia se mudado para longe quando os dois ainda eram crianças. Dez anos depois, ele estava de volta, mais lindo e charmoso do que nunca.Esbarrar com o garoto na escola foi como um sinal do universo. O último ano do ensino médio clamava por acontecimentos grandiosos, um baile inesquecível e momentos apaixonantes. Por isso, como uma boa romântica incurável, Liz estava determinada a fazer qualquer coisa para conquistar o verdadeiro amor. Até mesmo pedir ajuda ao vizinho irritante.",
//     pages: 352,
//     language: "Português",
//     publisher: "Editora Suma"
//   },
  
// ];

export default function BookDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const bookId = parseInt(params.id);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  
  // Hook para buscar livro específico do backend
  const { book, loading, error } = useBook(bookId);
  
  const readingStatuses = [
    { id: 'want-to-read', label: 'Quero ler', icon: BookOutlined, color: '#8902f7' },
    { id: 'reading', label: 'Lendo', icon: ClockCircleOutlined, color: '#8902f7' },
    { id: 'read', label: 'Lido', icon: CheckOutlined, color: '#8902f7' },
    { id: 'paused', label: 'Relendo', icon: ReloadOutlined, color: '#8902f7' },
    { id: 'dropped', label: 'Abandonei', icon: CloseCircleOutlined, color: '#8902f7' }
  ];

  const LoadingComponent = () => (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primary-purple)] mb-4"></div>
        <p className="text-gray-600">Carregando livro...</p>
      </div>
    </div>
  );

  const ErrorComponent = () => (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Erro ao carregar livro</h1>
        <p className="text-gray-600 mb-4">{error}</p>
        <button 
          onClick={() => router.push('/')}
          className="text-[var(--primary-purple)] hover:underline"
        >
          Voltar para início
        </button>
      </div>
    </div>
  );


  if (loading) return <LoadingComponent />;
  if (error) return <ErrorComponent />;
  if (!book) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Livro não encontrado</h1>
          <button 
            onClick={() => router.push('/')}
            className="text-[var(--primary-purple)] hover:underline"
          >
            Voltar para início
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4 py-6">
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-[var(--primary-purple)] hover:underline mb-6"
        >
          <ArrowLeftOutlined />
          <span>Voltar</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src={book.imageUrl || '/placeholder-book.png'} 
                  alt={book.title || 'Sem título'}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="flex gap-3 mt-6">
                {/* Status de Leitura */}
                <div className="flex-1 relative">
                  <button 
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="w-full bg-[var(--primary-purple)] text-white py-3 px-4 rounded-xl font-medium hover:bg-[var(--primary-purple)]/90 transition-colors flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      {selectedStatus ? (
                        <>
                          {React.createElement(selectedStatus.icon, { style: { color: 'white' } })}
                          <span>{selectedStatus.label}</span>
                        </>
                      ) : (
                        <>
                          <BookOutlined />
                          <span>Adicionar à lista</span>
                        </>
                      )}
                    </div>
                    <DownOutlined className={`transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Menu */}
                  {showDropdown && (
                    <div className="absolute bottom-full left-0 right-0 mb-2 bg-white border border-gray-200 rounded-xl shadow-lg z-10 overflow-hidden">
                      {readingStatuses.map((status) => (
                        <button
                          key={status.id}
                          onClick={() => {
                            setSelectedStatus(status);
                            setShowDropdown(false);
                          }}
                          className="w-full px-4 py-3 text-left hover:bg-purple-50 hover:text-[var(--primary-purple)] transition-colors flex items-center gap-3 text-gray-700 border-b border-gray-100 last:border-b-0 group"
                        >
                          {React.createElement(status.icon, { 
                            className: "group-hover:text-[var(--primary-purple)] transition-colors",
                            style: { color: status.color, fontSize: '16px' } 
                          })}
                          <span className="font-medium group-hover:text-[var(--primary-purple)] transition-colors">{status.label}</span>
                          {selectedStatus?.id === status.id && (
                            <CheckOutlined className="ml-auto text-[var(--primary-purple)]" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button className="w-12 h-12 border border-gray-300 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-colors">
                  <HeartOutlined className="text-lg text-gray-600" />
                </button>
                <button className="w-12 h-12 border border-gray-300 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-colors">
                  <ShareAltOutlined className="text-lg text-gray-600" />
                </button>
              </div>
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{book.title || 'Sem título'}</h1>
              {book.volume && <p className="text-lg text-gray-600 mb-3">{book.volume}</p>}
              <p className="text-gray-700 mb-4">por <span className="font-medium text-[var(--primary-purple)]">{book.author || 'Autor desconhecido'}</span></p>

              {/* Gêneros */}
              <div className="flex flex-wrap gap-2 mb-6">
                {book.genres && typeof book.genres === 'string' && book.genres.trim() !== '' ? (
                  book.genres.split(',').map((g, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-purple-100 text-[var(--primary-purple)] rounded-full text-sm font-medium"
                    >
                      {g.trim()}
                    </span>
                  ))
                ) : (
                  <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-sm">
                    Sem categoria
                  </span>
                )}
              </div>
            </div>

            {/* Sinopse */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Sinopse</h2>
              <p className="text-gray-700 leading-relaxed">
                {book.synposee || book.synopsis || book.sinopse || 'Sinopse não disponível.'}
              </p>
            </div>

            {/* Detalhes do livro */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Detalhes</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <span className="text-gray-500 text-sm">Páginas</span>
                  <p className="font-medium">{book.pages || 'N/A'}</p>
                </div>
                <div>
                  <span className="text-gray-500 text-sm">Ano de Lançamento</span>
                  <p className="font-medium">{book.releaseYear || 'N/A'}</p>
                </div>
                {book.status && (
                  <div>
                    <span className="text-gray-500 text-sm">Status de Leitura</span>
                    <p className="font-medium capitalize">{book.status}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
