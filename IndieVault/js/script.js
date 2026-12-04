
/* -- Dados dos jogos -- */
const JOGOS = [
  { titulo: "Hollow Knight", genero: "Aventura", nota: "5,0", capa: "capahollowknight.jpeg",
    descricao: "Aventura de ação em 2D com exploração livre. Você desce a um vasto reino subterrâneo em ruínas, enfrenta chefes difíceis e junta habilidades que abrem novos caminhos." },
  
    { titulo: "Stardew Valley", genero: "Simulação", nota: "5,0", capa: "capastardew.jpeg",
    descricao: "Simulação de vida no campo. Você herda uma fazenda abandonada, planta, cria animais, pesca e constrói amizades com os moradores da vila." },
  
    { titulo: "Cuphead", genero: "Plataforma", nota: "4,9", capa: "capacuphead.jpeg",
    descricao: "Jogo de plataforma e tiro com visual de desenho animado antigo. O foco são as batalhas contra chefes, que exigem reflexo e paciência." },
  
    { titulo: "Stay Out of the House", genero: "Terror", nota: "4,7", capa: "capastayout.jpeg",
    descricao: "Jogo de terror indie com atmosfera tensa, para quem gosta de sustos e suspense." },
  
    { titulo: "Inscryption", genero: "Estratégia", nota: "4,7", capa: "capainscryption.jpeg",
    descricao: "Jogo de cartas com elementos de roguelike e muito mistério. A partida começa numa cabana sombria, e a história vai mudando de rumo." },
  
    { titulo: "Gris", genero: "Puzzle", nota: "4,8", capa: "capagris.jpeg",
    descricao: "Aventura de plataforma sem combate, contada por imagens e música. A protagonista atravessa mundos em aquarela enquanto lida com uma perda." },
  
    { titulo: "Tunic", genero: "Aventura", nota: "4,7", capa: "capatunic.jpeg",
    descricao: "Tunic se passa em um mundo de fantasia em ruínas, onde o jogador controla uma raposa antropomórfica em uma expedição para libertar um espírito de raposa em um cristal." },
  
    { titulo: "Outer Wilds", genero: "Aventura", nota: "4,6", capa: "capaouterwilds.jpeg",
    descricao: "Em Outer Wilds o protagonista se encontra em um sistema solar com apenas 22 minutos para explorá-lo antes que o sol local se torne uma supernova e o mate." },
 
    { titulo: "Celeste", genero: "Plataforma", nota: "4,7", capa: "capaceleste.jpeg",
    descricao: "Em Celeste o jogador controla a protagonista Madeline, uma jovem que lida com ansiedade e depressão e decide escalar a Montanha Celeste, uma versão fictícia do Monte Celeste."},
  
    { titulo: "Super Meat Boy", genero: "Plataforma", nota: "4,3", capa: "capasupermeatboy.jpeg",
    descricao: "Plataforma indie de altíssima dificuldade, criado pela Team Meat, em que você controla um cubo de carne viva para resgatar sua namorada, Bandage Girl, das garras do vilão Dr. Fetus." },
 
    { titulo: "Baba Is You", genero: "Puzzle", nota: "4,4", capa: "capababaisyou.jpeg",
    descricao: "é um jogo de quebra-cabeças no qual as regras que você precisa seguir estão presentes como blocos com os quais você pode interagir. Manipulando elas você pode mudar como o jogo funciona." },
 
    { titulo: "Unpacking", genero: "Puzzle", nota: "4,3", capa: "capaunpacking.jpeg",
    descricao: "Unpacking é um jogo relaxante sobre a experiência familiar de tirar pertences das caixas para arrumá-los em um novo lar. Meio quebra-cabeças de blocos, meio decoração de interiores." },
  
    { titulo: "Darkest Dungeon", genero: "Estratégia", nota: "4,4", capa: "capadarkestdungeon.jpeg",
    descricao: "Darkest Dungeon é um jogo gótico desafiante em turnos de RPG sobre os estresses psicológicos vivenciados em aventuras. Recrute, treine e lidere uma equipe de heróis imperfeitos através de florestas corrompidas." },
  
    { titulo: "Frostpunk", genero: "Estratégia", nota: "4,5", capa: "capafrostpunk.jpeg",
    descricao: "O jogador se torna líder de uma cidade em uma história alternativa que ocorre por volta do fim do século XIX, na qual precisa construir e gerenciar uma cidade durante um inverno vulcânico mundial." },
  
    { titulo: "Fran Bow", genero: "Terror", nota: "4,5", capa: "capafranbow.jpeg",
    descricao: "Fran Bow é um jogo de aventura assustador que conta a história de Fran, uma jovem que luta contra um transtorno mental e um destino injusto." },
  
    { titulo: "Fears To Fathom", genero: "Terror", nota: "4,5", capa: "capafearstofathom.jpeg",
    descricao: "Fears to Fathom é um jogo de terror psicológico episódico onde cada episódio revela uma história curta narrada por aqueles que sobreviveram." },
 
    { titulo: "Papers, Please", genero: "Simulação", nota: "4,6", capa: "capapapersplease.jpeg",
    descricao: "A loteria de outubro foi concluída. Seu nome foi selecionado.Compareça ao Ministério da Admissão no Posto da Fronteira de Grestin para relocação imediata.Um apartamento será providenciado para você e sua família em Grestin Leste.Glória à Arstotzka." },
  
    { titulo: "RimWorld", genero: "Simulação", nota: "4,5", capa: "caparimworld.jpeg",
    descricao: "Um simulador de colônia de ficção científica dirigido por um inteligente narrador IA. Crie histórias com simulação de psicologia, ecologia, combates de longa distância e corpo a corpo, clima, biomas, diplomacia, relações interpessoais, arte medicina, comércio e muito mais." }
];
const GENEROS = ["Aventura", "Plataforma", "Puzzle", "Estratégia", "Terror", "Simulação"];

/* Caminho base: "" na página inicial e "../" dentro de /pages */
const BASE = document.body.dataset.base || "";

/* Estado dos filtros */
let generoAtivo = "";
let termo = "";

/* -- Renderizar os cards -- */
function renderizarJogos() {
  const grade = document.getElementById("grade-jogos");
  if (!grade) return;
  grade.innerHTML = JOGOS.map((j, i) => `
    <article class="jogo" data-indice="${i}" data-genero="${j.genero}" data-titulo="${j.titulo.toLowerCase()}"
             tabindex="0" role="button" aria-label="Ver detalhes de ${j.titulo}">
      <img class="capa" src="${BASE}img/${j.capa}" alt="Capa ${j.titulo}" loading="lazy">
      <h3>${j.titulo}</h3>
      <p class="tag">${j.genero}</p>
      <p class="nota">★ ${j.nota}</p>
    </article>`).join("");
}

/* -- Modal com detalhes do jogo -- */
function abrirModal(indice) {
  const j = JOGOS[indice];
  document.getElementById("modalTitulo").textContent = j.titulo;
  document.getElementById("modalCapa").src = BASE + "img/" + j.capa;
  document.getElementById("modalCapa").alt = "Capa " + j.titulo;
  document.getElementById("modalGenero").textContent = j.genero;
  document.getElementById("modalNota").textContent = "★ " + j.nota;
  document.getElementById("modalDescricao").textContent = j.descricao;
  bootstrap.Modal.getOrCreateInstance(document.getElementById("modalJogo")).show();
}

function ligarModal() {
  const grade = document.getElementById("grade-jogos");
  if (!grade || !document.getElementById("modalJogo")) return;
  /* Delegação de eventos */
  grade.addEventListener("click", (e) => {
    const card = e.target.closest(".jogo");
    if (card) abrirModal(card.dataset.indice);
  });
  grade.addEventListener("keydown", (e) => {
    const card = e.target.closest(".jogo");
    if (card && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      abrirModal(card.dataset.indice);
    }
  });
}

/* --Filtros por gênero e por nome-- */
function aplicarFiltros() {
  let visiveis = 0;
  $("#grade-jogos .jogo").each(function () {
    const $card = $(this);
    const okGenero = !generoAtivo || $card.attr("data-genero") === generoAtivo;
    const okTermo = !termo || $card.attr("data-titulo").includes(termo);
    if (okGenero && okTermo) { visiveis++; $card.fadeIn(200); }   // efeito do jQuery
    else { $card.hide(); }
  });
  $("#vazio").toggle(visiveis === 0);

  /* Destaca o gênero escolhido */
  $("[data-filtro]").each(function () {
    $(this).toggleClass("ativo", $(this).attr("data-filtro") === generoAtivo);
  });

  /* Mensagem de status com botão para limpar */
  if (generoAtivo) {
    $("#status-filtro").html(`Gênero: <strong>${generoAtivo}</strong> <button type="button" class="chip chip-sm" id="limpar-filtro">limpar filtro</button>`);
  } else {
    $("#status-filtro").empty();
  }
}

function ligarFiltros() {
  /* Clique num gênero */
  $(document).on("click", "[data-filtro]", function () {
    const g = $(this).attr("data-filtro");
    generoAtivo = (g === generoAtivo) ? "" : g;   // clicar de novo desmarca
    aplicarFiltros();
  });
  $(document).on("click", "#limpar-filtro", function () {
    generoAtivo = "";
    aplicarFiltros();
  });

  /* Busca pelo nome enquanto digita */
  $("#busca-lista").on("input", function () {
    termo = $(this).val().trim().toLowerCase();
    aplicarFiltros();
  });
  $("#form-busca-lista").on("submit", (e) => e.preventDefault());

  /* Busca vinda do cabeçalho: jogos.html?busca=texto */
  const param = new URLSearchParams(window.location.search).get("busca");
  if (param && $("#busca-lista").length) {
    $("#busca-lista").val(param);
    termo = param.trim().toLowerCase();
  }

  /* Botões de gênero da página "Todos os jogos" */
  const $filtros = $("#filtros-genero");
  if ($filtros.length) {
    $filtros.append('<button type="button" class="chip" data-filtro="">Todos</button>');
    GENEROS.forEach((g) => $filtros.append(`<button type="button" class="chip" data-filtro="${g}">${g}</button>`));
  }

  /* Quantidade de jogos por gênero */
  $("[data-contagem]").each(function () {
    const g = $(this).attr("data-contagem");
    const n = JOGOS.filter((j) => j.genero === g).length;
    $(this).text(n + (n === 1 ? " jogo" : " jogos"));
  });

  aplicarFiltros();
}

/* --Formulário de contato-- */
function ligarFormulario() {
  const form = document.getElementById("form-contato");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {         
      form.classList.add("was-validated");
      return;
    }
    form.reset();
    form.classList.remove("was-validated");
    $("#contador").text("0/500");
    $("#alerta-sucesso").removeClass("d-none").hide().fadeIn(300);   // jQuery
  });

  /* Contador de caracteres da mensagem */
  $("#mensagem").on("input", function () {
    $("#contador").text($(this).val().length + "/500");
  });

  /* Máscara do telefone */
  const mascara = (v) => v.replace(/\D/g, "").length === 11 ? "(00) 00000-0000" : "(00) 0000-00009";
  $("#telefone").mask(mascara, {
    onKeyPress: function (v, ev, campo, opcoes) { campo.mask(mascara.apply({}, arguments), opcoes); }
  });
}

/* -- Início -- */
document.addEventListener("DOMContentLoaded", () => {
  renderizarJogos();
  ligarModal();
  ligarFiltros();
  ligarFormulario();
});
