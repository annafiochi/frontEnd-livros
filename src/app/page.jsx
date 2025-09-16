'use client';

import Header from './components/Header';
import BookSection from './components/BookSection';
import { useRouter } from 'next/navigation';
const suggestedBooks = [
  {
    id: 1,
    title: "Aliada Do Vilão",
    volume: "(Vol 3) - Fantasia, Romance",
    rating: "4.3",
    cover: "https://m.media-amazon.com/images/I/81SKr7i3EHL._SY522_.jpg",
  },
  {
    id: 2,
    title: "Keeping",
    volume: "(Vol 2) - Romance, Drama",
    rating: "5.0",
    cover: "https://m.media-amazon.com/images/I/81CXJbkiOhL._SY522_.jpg",
  },
  {
    id: 3,
    title: "A Hipótese do Amor",
    volume: "Volume único - Romance, Ficção Científica",
    rating: "4.0",
    cover: "https://m.media-amazon.com/images/I/81LTEfXYgcL._SY522_.jpg",
  },
  {
    id: 4,
    title: "Melhor que nos Filmes",
    volume: "(Vol 1) - Romance, Comédia",
    rating: "4.8",
    cover: "https://m.media-amazon.com/images/I/41pWbbQWPeL._SY445_SX342_.jpg",
  },
  {
    id: 5,
    title: "Divinos Rivais",
    volume: "(Vol 1) - Fantasia, Romance",
    rating: "3.0",
    cover: "https://m.media-amazon.com/images/I/810NKENMWoL._SY522_.jpg",
  },
  {
    id: 6,
    title: "Os Crimes ABC",
    volume: "Volume único - Mistério, Crime",
    rating: "4.5",
    cover: "https://m.media-amazon.com/images/I/41wOMwY6NRL._SY445_SX342_.jpg",
  },
  {
    id: 7,
    title: "É Assim que Acaba",
    volume: "(Vol 1) - Romance, Drama",
    rating: "5.0",
    cover: "https://m.media-amazon.com/images/I/91r5G8RxqfL._SY522_.jpg",
  },
  {
    id: 8,
    title: "Mentirosos",
    volume: "(Vol 1) - Mistério, Thriller",
    rating: "4.7",
    cover: "https://m.media-amazon.com/images/I/71bJYZfcrKL._SY522_.jpg",
  },
];

const moreBooks = [
  {
    id: 9,
    title: "A empregada",
    volume: "Volume único - Thriller, Suspense",
    rating: "4.7",
    cover: "https://m.media-amazon.com/images/I/41ziC4vXKBL._SY445_SX342_.jpg",
  },
  {
    id: 10,
    title: "Táticas do Amor",
    volume: "Volume único - Romance, Contemporâneo",
    rating: "4.9",
    cover: "https://m.media-amazon.com/images/I/51DCDy0meIL._SY522_.jpg",
  },
  {
    id: 11,
    title: "Powerless",
    volume: "(Vol 1) - Fantasia, Romance",
    rating: "5.0",
    cover: "https://m.media-amazon.com/images/I/91Zc11LYzcL._SY522_.jpg",
  },
  {
    id: 12,
    title: "Verity",
    volume: "Volume único - Thriller, Suspense",
    rating: "4.4",
    cover: "https://m.media-amazon.com/images/I/91SDZ2eUj+L._SY522_.jpg",
  },
  {
    id: 13,
    title: "A Biblioteca Da Meia Noite",
    volume: "Volume único - Ficção, Filosofia",
    rating: "2.7",
    cover: "https://m.media-amazon.com/images/I/81iqH8dpjuL._SL1500_.jpg",
  },
  {
    id: 14,
    title: "Caçador Sem Coração",
    volume: "(Vol 1) - Fantasia, Dark Romance",
    rating: "4.6",
    cover: "https://m.media-amazon.com/images/I/819kt0LhQmL._SY522_.jpg",
  },
  {
    id: 15,
    title: "Percy Jackson",
    volume: "(Vol 1) - Fantasia, Aventura",
    rating: "4.9",
    cover: "https://m.media-amazon.com/images/I/51LdV0opNvL._SY445_SX342_.jpg",
  },
  {
    id: 16,
    title: "Tempestade de Ônix",
    volume: "(Vol 3) - Fantasia, Aventura, Romance",
    rating: "4.7",
    cover: "https://m.media-amazon.com/images/I/91915km0UdL._SY522_.jpg",
  },
  {
    id: 17,
    title: "Príncipe Cruel",
    volume: "(Vol 1) - Fantasia, Aventura, Romance",
    rating: "5.0",
    cover: "https://m.media-amazon.com/images/I/81FH6q0EqYS._SY522_.jpg",
  },
];

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[var(--off-white)]">
      <Header />

      <main className="pt-4">
        <BookSection
          title="Para você"
          books={suggestedBooks}
          showMore={true}
        />

        <BookSection
          title="Sugeridos"
          books={moreBooks}
          showMore={true}
        />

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
