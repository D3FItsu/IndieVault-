
Disciplina: Programação Web I — ADS
Professor: George Mendes Marra
Aluno: Márcio Gabriel Da Silva Avila
Tema escolhido: Catálogo de jogos independentes

# Descrição
O IndieVault é um site de catálogo de Jogos Indies. Na N2 o site ganhou Bootstrap, JavaScript, jQuery, um plug-in e novas páginas

# Páginas
- `index.html`: página inicial (destaque, jogos, gêneros e avaliações)
- `pages/jogos.html`: todos os jogos, com filtro por gênero e busca
- `pages/sobre.html`: sobre o projeto
- `pages/contato.html`: formulário de contato

# Tecnologias, bibliotecas e plug-ins
- HTML5 semântico e CSS3 próprio (variáveis, Flexbox, Grid, media queries)
- **Bootstrap 5.3.3**: navbar, grid, cards, modal, alertas e formulários
- **JavaScript puro**: renderização dos cards, modal de detalhes, validação do formulário
- **jQuery 3.7.1**: filtros por gênero e por nome (com efeito `fadeIn`), contador de caracteres
- **jQuery Mask 1.14.16** (plug-in): máscara do telefone

# Funcionalidades interativas
1. Filtrar jogos clicando nos gêneros
2. Janela com os detalhes do jogo ao clicar no card
3. Validação do formulário de contato
4. Busca pelo nome, que filtra a lista enquanto se digita

# Estrutura de pastas
```
IndieVault/
├── index.html
├── pages/ (jogos.html, sobre.html, contato.html)
├── css/style.css
├── js/script.js
├── img/
└── README.md
```
# Teste
- Resoluções testadas: desktop, tablet (até 900px) e mobile (até 600px)
