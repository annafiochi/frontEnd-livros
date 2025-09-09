import Header from './components/Header';
import BookSection from './components/BookSection';
const suggestedBooks = [
  {
    title: "Aliada Do Vilão",
    volume: "(Vol 3) - Fantasia, Romance",
    rating: "4.3",
    cover: "https://m.media-amazon.com/images/I/81SKr7i3EHL._SY522_.jpg", // Coloque a imagem aqui
  },
  {
    title: "Keeping",
    volume: "(Vol 2) - Romance, Drama",
    rating: "5.0",
    cover: "https://m.media-amazon.com/images/I/81CXJbkiOhL._SY522_.jpg",
  },
  {
    title: "A Hipótese do Amor",
    volume: "Ficção científica, Romance",
    rating: "4.0",
    cover: "https://m.media-amazon.com/images/I/81LTEfXYgcL._SY522_.jpg",
  },
  {
    title: "Melhor que nos Filmes",
    volume: "(Vol 1) - Romance, Comédia",
    rating: "4.8",
    cover: "https://m.media-amazon.com/images/I/41pWbbQWPeL._SY445_SX342_.jpg",
  },
  {
    title: "Divinos Rivais",
    volume: "(Vol 1) - Fantasia, Romance",
    rating: "3.0",
    cover: "https://m.media-amazon.com/images/I/810NKENMWoL._SY522_.jpg",
  },
  {
    title: "Os Crimes ABC",
    volume: "Fantasia, Romance",
    rating: "4.5",
    cover: "https://m.media-amazon.com/images/I/41wOMwY6NRL._SY445_SX342_.jpg",
  },
  {
    title: "É Assim que Acaba",
    volume: "(Vol 1) - Romance, Drama",
    rating: "5.0",
    cover: "https://m.media-amazon.com/images/I/91r5G8RxqfL._SY522_.jpg",
  },
  {
    title: "Mentirosos",
    volume: "(Vol 1) - Suspense",
    rating: "4.7",
    cover: "https://m.media-amazon.com/images/I/71bJYZfcrKL._SY522_.jpg",
  },
];

const moreBooks = [
  {
    title: "A empregada",
    volume: "Suspense, Mistério",
    rating: "4.7",
    cover: "https://m.media-amazon.com/images/I/41ziC4vXKBL._SY445_SX342_.jpg",
  },
  {
    title: "Táticas do Amor",
    volume: "Romance",
    rating: "4.9",
    cover: "https://m.media-amazon.com/images/I/51DCDy0meIL._SY522_.jpg",
  },
  {
    title: "Powerless",
    volume: "(Vol 1) - Romance, Fantasia",
    rating: "5.0",
    cover: "https://m.media-amazon.com/images/I/91Zc11LYzcL._SY522_.jpg",
  },
  {
    title: "Verity",
    volume: "Romance, Ficção, Thriller",
    rating: "4.4",
    cover: "https://m.media-amazon.com/images/I/91SDZ2eUj+L._SY522_.jpg",
  },
  {
    title: "A Biblioteca Da Meia Noite",
    volume: "Ficção científica, Fantasia",
    rating: "2.7",
    cover: "https://m.media-amazon.com/images/I/81iqH8dpjuL._SL1500_.jpg",
  },
  {
    title: "Caçador Sem Coração",
    volume: "(Vol 1) - Romance, Fantasia",
    rating: "4.6",
    cover: "https://m.media-amazon.com/images/I/819kt0LhQmL._SY522_.jpg",
  },
  {
    title: "Percy Jackson",
    volume: "(Vol 1) - Fantasia, Aventura",
    rating: "4.9",
    cover: "https://m.media-amazon.com/images/I/51LdV0opNvL._SY445_SX342_.jpg",
  },
  {
    title: "Salve-nos",
    volume: "(Vol 3) -  Romance, Drama",
    rating: "5.0",
    cover: "https://m.media-amazon.com/images/I/81eOW8rdGwL._SY522_.jpg",
  },
];

export default function Home() {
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
      </main>
    </div>
  );
}
