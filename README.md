
# Dental Vexio - Website Institucional

Este é o site institucional do produto **Dental Vexio**, desenvolvido com **Next.js 16 (App Router)** e **Tailwind CSS v4**.

## 🚀 Como Executar

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Rode o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

3. Acesse `http://localhost:3000`.

## 📂 Estrutura do Projeto

- **/app**: Páginas e Layouts (App Router).
  - `/`: Home
  - `/funcionalidades`: Página de Features
  - `/planos`: Tabela de Preços
  - `/sobre`: Quem Somos
  - `/contato`: Formulário
- **/components**: Componentes React reutilizáveis.
  - `/ui`: Componentes base (Button, Card, Container...)
  - `/layout`: Navbar e Footer
  - `/home`: Seções exclusivas da Home
- **/lib**: Utilitários e Dados Mockados.
  - `data.ts`: Todo o conteúdo do site (Textos, Planos, FAQ) editável aqui.
- **/public**: Arquivos estáticos.

## 🎨 Design System

- **Fontes**: Inter (Sans) e Outfit (Headings).
- **Cores**: Definidas em `app/globals.css` via CSS Variables do Tailwind v4 (`--color-primary`, etc).
- **Ícones**: Lucide React.

## 🛠 Manutenção

Para alterar textos, preços ou dúvidas do FAQ, edite o arquivo `lib/data.ts`. O site consumirá as mudanças automaticamente.
