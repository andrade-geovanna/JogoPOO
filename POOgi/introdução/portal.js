// PORTAL.JS
// Tudo que é do portal fica neste arquivo:
//   - portal de saída (o que leva para a próxima fase)
//   - portal de chegada (onde a personagem aparece na fase nova)
//   - animação da personagem saindo do portal
//   - transição entre fases (escurecer ao entrar e clarear ao sair)
//
// As imagens imgPortal e imgPortalFechando continuam sendo carregadas
// no setup() do Sketch.js. Aqui só ficam as variáveis e as funções.

// IMAGENS DO PORTAL
let imgPortal;
let imgPortalFechando;

// Variáveis do portal
let larguraPortal = 200;
let alturaPortal = 370;

let xPortal = 9500;
let yPortal = 250;

let xPortalSaida = 9500;
let yPortalSaida = 250;

// Portal de chegada
let portalChegadaAtivo = false;
let portalChegadaFrame = 0;
let portalChegadaTempo = 0;

let xPortalChegada = 0;
let yPortalChegada = 0;

let larguraPortalChegada = 160;
let alturaPortalChegada = 280;

let velocidadeAnimacaoPortalChegada = 7;

// Animação da personagem saindo do portal
let animacaoSaidaAtiva = false;
let xFinalChegada = 0;
let velocidadeSaidaPersonagem = 3.5;

// TRANSIÇÃO ENTRE FASES (escurece ao entrar no portal e clareia ao sair)
// estados: "nenhuma", "escurecendo", "carregando" ou "clareando"
let transicaoFase = "nenhuma";
let quadroTransicaoFase = 0;
let framesEscurecer = 30;
let framesClarear = 40;
let proximaFaseTransicao = null;

// Mapeamento dos quadros do portal
let mapeamento = {
  portal: {
    frames: [
      { x: 0, y: 0 },
      { x: 384, y: 0 },
      { x: 768, y: 0 },
      { x: 1152, y: 0 },
      { x: 0, y: 512 },
      { x: 384, y: 512 },
      { x: 768, y: 512 },
      { x: 1152, y: 512 }
    ],
    frameWidth: 384,
    frameHeight: 512
  },

  portalFechando: {
    frames: [
      { x: 0, y: 0 },
      { x: 256, y: 0 },
      { x: 512, y: 0 },
      { x: 768, y: 0 },

      { x: 0, y: 384 },
      { x: 256, y: 384 },
      { x: 512, y: 384 },
      { x: 768, y: 384 },

      { x: 0, y: 768 },
      { x: 256, y: 768 },
      { x: 512, y: 768 },
      { x: 768, y: 768 },

      { x: 0, y: 1152 },
      { x: 256, y: 1152 },
      { x: 512, y: 1152 },
      { x: 768, y: 1152 }
    ],

    frameWidth: 256,
    frameHeight: 384
  }
};

// Portal de chegada
function iniciarPortalChegada() {
  if (faseAtual === fases.fase1) {
    portalChegadaAtivo = false;
    return;
  }

  portalChegadaAtivo = true;

  portalChegadaFrame = 0;
  portalChegadaTempo = 0;

  let primeiraPlataforma = plataformas[0];

  if (primeiraPlataforma) {
    xPortalChegada = primeiraPlataforma.x + 12.5;

    yPortalChegada =
      primeiraPlataforma.y - alturaPortalChegada + 30;

  } else {
    xPortalChegada = 0;

    yPortalChegada =
      personagem.y +
      personagem.altura -
      alturaPortalChegada;
  }

  personagem.x =
    xPortalChegada +
    (larguraPortalChegada - personagem.largura) / 2;

  personagem.y =
    yPortalChegada +
    (alturaPortalChegada - personagem.altura) / 2;

  xFinalChegada =
    xPortalChegada + larguraPortalChegada;
}


function desenharPortalChegada() {
  if (!portalChegadaAtivo) {
    return;
  }

  let portal = mapeamento.portalFechando;

  portalChegadaTempo++;

  if (
    portalChegadaTempo >=
    velocidadeAnimacaoPortalChegada
  ) {
    portalChegadaTempo = 0;
    portalChegadaFrame++;
  }

  if (
    portalChegadaFrame >=
    portal.frames.length
  ) {
    portalChegadaAtivo = false;
    return;
  }

  let quadro =
    portal.frames[portalChegadaFrame];

  image(
    imgPortalFechando,
    xPortalChegada,
    yPortalChegada,
    larguraPortalChegada,
    alturaPortalChegada,
    quadro.x,
    quadro.y,
    portal.frameWidth,
    portal.frameHeight
  );
}

// Portal animado
function desenharPortal() {
  let portal = mapeamento.portal;

  let indice =
    Math.floor(frameCount / 8) %
    portal.frames.length;

  let quadro = portal.frames[indice];

  image(
    imgPortal,
    xPortalSaida,
    yPortalSaida,
    larguraPortal,
    alturaPortal,
    quadro.x,
    quadro.y,
    portal.frameWidth,
    portal.frameHeight
  );
}

// COLISÃO COM O PORTAL

function verificarColisaoPortal() {
  if (
    carregandoFase ||
    animacaoSaidaAtiva ||
    transicaoFase !== "nenhuma"
  ) {
    return;
  }

  let proximaFase;

  if (faseAtual === fases.fase1) {
    proximaFase = fases.fase2;

  } else if (faseAtual === fases.fase2) {
    proximaFase = fases.fase3;

  } else {
    return;
  }

  let colidiu =
    personagem.x < xPortalSaida + larguraPortal &&
    personagem.x + personagem.largura > xPortalSaida &&
    personagem.y < yPortalSaida + alturaPortal &&
    personagem.y + personagem.altura > yPortalSaida;

  if (colidiu) {
    // Começa a escurecer a tela.
    // A troca de fase acontece quando a tela ficar toda preta.
    proximaFaseTransicao = proximaFase;
    transicaoFase = "escurecendo";
    quadroTransicaoFase = 0;
  }
}


// Carrega a próxima fase (chamada quando a tela já está preta)
function trocarDeFase() {
  let proximaFase = proximaFaseTransicao;

  carregandoFase = true;

  carregarFase(proximaFase)
    .then(() => {
      personagem.largura =
        proximaFase.personagem.largura;

      personagem.altura =
        proximaFase.personagem.altura;

      personagem.x =
        proximaFase.personagem.xInicial;

      personagem.y =
        proximaFase.personagem.yInicial;

      personagem.vx = 0;
      personagem.vy = 0;
      personagem.noChao = false;

      iniciarPortalChegada();

      personagem.olharParaDireita();
      personagem.correr();

      xFinalChegada =
        xPortalChegada + larguraPortalChegada;

      animacaoSaidaAtiva = true;

      carregandoFase = false;

      // Começa a clarear a tela.
      // Se a fase tem uma abertura própria, ela já aparece do preto.
      if (aberturaAtiva) {
        transicaoFase = "nenhuma";

      } else {
        transicaoFase = "clareando";
        quadroTransicaoFase = 0;
      }
    })
    .catch(erro => {
      console.error(
        "Erro ao carregar próxima fase:",
        erro
      );

      carregandoFase = false;
      transicaoFase = "nenhuma";
    });
}


// Tela escurecendo (antes de trocar de fase)
function desenharEscurecerFase() {
  if (transicaoFase === "escurecendo") {
    // Não limpa a tela: cada quadro escurece um pouco a imagem anterior
    push();
    noStroke();
    fill(0, 30);
    rect(0, 0, width, height);
    pop();

    quadroTransicaoFase++;

    if (quadroTransicaoFase >= framesEscurecer) {
      transicaoFase = "carregando";
      background(0);
      trocarDeFase();
    }

  } else if (transicaoFase === "carregando") {
    background(0);
  }
}


// Tela clareando (depois de entrar na nova fase)
function desenharClarearFase() {
  if (transicaoFase !== "clareando") {
    return;
  }

  quadroTransicaoFase++;

  let alfa = 255 * (1 - quadroTransicaoFase / framesClarear);

  if (alfa <= 0) {
    transicaoFase = "nenhuma";
    return;
  }

  push();
  noStroke();
  fill(0, alfa);
  rect(0, 0, width, height);
  pop();
}