# 📚 LOOB - Sistema de Gestão de Biblioteca Pessoal

<div align="center">
  
  ![Next.js](https://img.shields.io/badge/Next.js-15.5.2-black?style=for-the-badge&logo=next.js)
  ![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=for-the-badge&logo=react)
  ![TailwindCSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)
  ![Ant Design](https://img.shields.io/badge/Ant_Design-5.27.3-0170FE?style=for-the-badge&logo=ant-design)

</div>

## 📖 Sobre o Projeto

**LOOB** é uma aplicação web moderna e intuitiva para gerenciar sua biblioteca pessoal de livros. Organize sua coleção, acompanhe seu progresso de leitura, descubra novos títulos e mantenha todas as suas histórias favoritas em um só lugar.

### ✨ Principais Funcionalidades

- 📚 **Catálogo Completo**: Visualize todos os livros da sua biblioteca
- 🏷️ **Categorização Inteligente**: Organize livros por status (Quero Ler, Lendo, Lidos, Relendo, Abandonei)
- 🔍 **Busca e Filtros**: Encontre livros por título, autor ou gênero
- 📊 **Estatísticas**: Acompanhe suas metas de leitura e progresso
- 💜 **Interface Moderna**: Design responsivo e intuitivo com tema roxo
- 🎯 **Sugestões Personalizadas**: Descubra novos livros baseados na sua biblioteca
- 📱 **100% Responsivo**: Funciona perfeitamente em desktop, tablet e mobile

---

## 🎨 Preview

### Página Inicial
Visualize todos os seus livros com uma coluna lateral de sugestões personalizadas.

### Minha Estante
Organize seus livros por categorias de leitura com cards interativos e estatísticas em tempo real.

### Detalhes do Livro
Veja informações completas, sinopse, gêneros e adicione livros às suas listas de leitura.

---

## 🚀 Tecnologias Utilizadas

### Frontend
- **[Next.js 15.5.2](https://nextjs.org/)** - Framework React com SSR e App Router
- **[React 19.1.0](https://react.dev/)** - Biblioteca JavaScript para construção de interfaces
- **[Tailwind CSS 4](https://tailwindcss.com/)** - Framework CSS utilitário para estilização
- **[Ant Design 5.27.3](https://ant.design/)** - Biblioteca de componentes UI
- **[Ant Design Icons](https://ant.design/components/icon)** - Ícones vetoriais

### Ferramentas de Desenvolvimento
- **[ESLint](https://eslint.org/)** - Linter para JavaScript/React
- **[PostCSS](https://postcss.org/)** - Processador CSS
- **[Axios](https://axios-http.com/)** - Cliente HTTP para requisições
- **[React Toastify](https://fkhadra.github.io/react-toastify/)** - Notificações toast

---

## 📁 Estrutura do Projeto

```
frontEnd-livros/
├── public/
│   └── images/
│       ├── annaPerfil.jpg      # Foto de perfil
│       └── logo.png            # Logo LOOB
├── src/
│   └── app/
│       ├── components/
│       │   ├── bookCard/       # Card de exibição de livro
│       │   ├── bookSection/    # Seção de livros
│       │   ├── errorpage/      # Página de erro
│       │   └── header/         # Cabeçalho da aplicação
│       ├── estante/
│       │   └── page.jsx        # Página "Minha Estante"
│       ├── livro/
│       │   └── [id]/
│       │       └── page.jsx    # Página de detalhes do livro
│       ├── livros/
│       │   └── page.jsx        # Página "Todos os Livros"
│       ├── perfil/
│       │   └── page.jsx        # Página de perfil do usuário
│       ├── sobre-mim/
│       │   ├── page.jsx        # Página "Sobre Mim"
│       │   └── sobreMim.module.css
│       ├── favicon.ico         # Ícone do site
│       ├── globals.css         # Estilos globais
│       ├── layout.jsx          # Layout principal
│       └── page.jsx            # Página inicial
├── .env.local                  # Variáveis de ambiente
├── eslint.config.mjs          # Configuração ESLint
├── jsconfig.json              # Configuração JavaScript
├── next.config.mjs            # Configuração Next.js
├── package.json               # Dependências do projeto
├── postcss.config.mjs         # Configuração PostCSS
└── README.md                  # Este arquivo
```

---

## 🛠️ Instalação e Configuração

### Pré-requisitos

- **Node.js** (versão 18 ou superior)
- **npm**, **yarn**, **pnpm** ou **bun**
- **Git**

### Passo a Passo

1. **Clone o repositório**
```bash
git clone https://github.com/annafiochi/frontEnd-livros.git
cd frontEnd-livros
```

2. **Instale as dependências**
```bash
npm install
# ou
yarn install
# ou
pnpm install
```

3. **Configure as variáveis de ambiente**

Crie um arquivo `.env.local` na raiz do projeto:
```env
NEXT_PUBLIC_API_URL=http://localhost:4001
```

4. **Execute o servidor de desenvolvimento**
```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

5. **Abra no navegador**
```
http://localhost:3000
```

---

## 🎯 Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera build de produção |
| `npm start` | Inicia servidor de produção |
| `npm run lint` | Executa o linter ESLint |

---

## 🎨 Paleta de Cores

| Cor | Hex | Uso |
|-----|-----|-----|
| **Roxo Principal** | `#8902f7` | Botões, ícones, destaques |
| **Roxo Escuro** | `#6b02c4` | Hover states |
| **Roxo Claro** | `#a855f7` | Gradientes, fundos suaves |
| **Rosa** | `#f368e0` | Gradientes, destaques secundários |
| **Branco** | `#ffffff` | Fundo principal |
| **Cinza Claro** | `#f9fafb` | Fundos alternativos |
| **Cinza Médio** | `#6b7280` | Textos secundários |
| **Cinza Escuro** | `#2d2d2d` | Textos principais |

---

## 📄 Páginas e Funcionalidades

### 🏠 Página Inicial (`/`)
- Exibição em grid de todos os livros
- Coluna lateral com livros sugeridos (desktop)
- Botões de navegação rápida para "Minha Estante" e "Todos os Livros"
- Layout responsivo (3-8 colunas dependendo do tamanho da tela)

### 📚 Minha Estante (`/estante`)
- **5 Categorias de Status:**
  - 📖 Quero Ler
  - ⏰ Lendo
  - ✅ Lidos
  - 🔄 Relendo
  - ❌ Abandonei
- Cards interativos com contadores
- Filtro dinâmico por categoria
- Estatísticas em tempo real
- Design com gradientes e animações

### 📖 Todos os Livros (`/livros`)
- **Busca Inteligente:** Por título, autor ou gênero
- **Filtros:**
  - Por gênero literário
  - Ordenação por título, autor ou avaliação
- Grid responsivo
- Botão "Limpar Filtros"

### 📕 Detalhes do Livro (`/livro/[id]`)
- Informações completas do livro
- Sinopse detalhada
- Tags de gêneros
- **Adicionar à Lista:** Dropdown com as 5 categorias
- Indicador visual da categoria selecionada
- Botões de favoritar e compartilhar
- Layout em duas colunas (mobile: empilhado)

### 👤 Perfil (`/perfil`)
- Estatísticas pessoais de leitura
- Metas anuais
- Histórico de leitura

### ℹ️ Sobre Mim (`/sobre-mim`)
- Informações sobre o desenvolvedor
- História do projeto

---

## 🎨 Componentes Principais

### `<Header />`
**Localização:** `src/app/components/header/index.jsx`

Cabeçalho fixo com:
- Logo clicável (retorna à home)
- Mensagem de boas-vindas
- Ícone "Sobre Mim"
- Responsivo (logo menor em mobile)

### `<BookCard />`
**Localização:** `src/app/components/bookCard/index.jsx`

Card de livro com:
- Imagem de capa
- Título (truncado em 2 linhas)
- Autor
- Efeito hover com elevação
- Link para página de detalhes

---

## 🔌 Integração com API

### URL Base
```javascript
const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001';
```

### Endpoints Utilizados

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/livros` | Lista todos os livros |
| `GET` | `/livros/:id` | Detalhes de um livro específico |
| `PUT` | `/livros/:id` | Atualiza informações do livro (incluindo status) |

### Estrutura de Dados

```javascript
{
  id: 1,
  title: "Nome do Livro",
  author: "Nome do Autor",
  synposee: "Sinopse do livro...",
  genres: "Fantasia, Romance",
  imageUrl: "https://...",
  pages: 350,
  releaseYear: 2024,
  rating: "4.5",
  status: "lidos" // quero-ler | lendo | lidos | relendo | abandonei
}
```

---

## 📱 Responsividade

### Breakpoints Tailwind

| Breakpoint | Largura | Uso |
|------------|---------|-----|
| `sm` | 640px | Tablets pequenos |
| `md` | 768px | Tablets |
| `lg` | 1024px | Laptops |
| `xl` | 1280px | Desktops |
| `2xl` | 1536px | Telas grandes |

### Grid de Livros por Tamanho de Tela

- **Mobile (<640px):** 3 colunas
- **Tablet (640-1024px):** 4-6 colunas
- **Desktop (1024-1280px):** 5-7 colunas
- **Large (>1280px):** 7-8 colunas

---

## 🎨 Customização de Estilos

### Cores CSS Variáveis
Edite em `src/app/globals.css`:

```css
:root {
  --primary-purple: #8902f7;
  --off-white: #ffffff;
  --light-gray: #e8e6e3;
  --text-dark: #2d2d2d;
}
```

### Tailwind Config
Configure em `tailwind.config.js` (se necessário adicionar cores customizadas)

---

## 🐛 Tratamento de Erros

- **Livro não encontrado:** Página de erro amigável
- **Falha na API:** Mensagens de erro no console
- **Loading States:** Spinners durante carregamento
- **Validação:** Verificação de dados antes de renderizar

---

## 🚀 Deploy

### Vercel (Recomendado)

1. Conecte seu repositório GitHub à Vercel
2. Configure a variável de ambiente `NEXT_PUBLIC_API_URL`
3. Deploy automático a cada push na branch `main`

### Outras Plataformas

- **Netlify**
- **Railway**
- **AWS Amplify**
- **Docker**

---

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

---

## 👩‍💻 Autora

**Anna Fiochi**

- GitHub: [@annafiochi](https://github.com/annafiochi)
- Projeto: [frontEnd-livros](https://github.com/annafiochi/frontEnd-livros)

---

## 🙏 Agradecimentos

- Next.js Team pela excelente framework
- Ant Design pela biblioteca de componentes
- Tailwind CSS pelo framework CSS
- Comunidade open-source

---

<div align="center">
  
  **Feito com 💜 por Anna Fiochi**
  
  ⭐ Se este projeto te ajudou, considere dar uma estrela!

</div>
