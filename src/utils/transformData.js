// Utilitário para transformar dados do backend para o formato do frontend
export const transformBookFromAPI = (apiBook) => {
  return {
    id: apiBook.id,
    title: apiBook.title,
    author: apiBook.author,
    cover: apiBook.imageUrl,
    rating: "4.0", // Como não tem rating no backend, usar um valor padrão
    volume: apiBook.releaseYear ? `(${apiBook.releaseYear})` : "Volume único",
    genres: apiBook.genres ? apiBook.genres.split(', ').map(g => g.trim()) : [],
    synopsis: apiBook.synposee, // Note: tem erro de digitação no backend (synposee)
    pages: 300, // Valor padrão já que não tem no backend
    language: "Português", // Valor padrão
    publicationDate: apiBook.releaseYear?.toString() || "2023",
    status: apiBook.status,
    shelf: apiBook.shelf,
    // Campos extras do backend
    releaseYear: apiBook.releaseYear,
    shelfId: apiBook.shelfId,
    createdAt: apiBook.createdAt,
    updatedAt: apiBook.updatedAt
  };
};

export const transformBooksFromAPI = (apiBooks) => {
  if (!Array.isArray(apiBooks)) return [];
  return apiBooks.map(transformBookFromAPI);
};
