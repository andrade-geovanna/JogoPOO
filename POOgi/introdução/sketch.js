// http://10.12.130.53:5501/plataforma-aula/assets.zip

let fases = {};
let faseAtual;

let personagem;
let plataformas = [];
let itens = [];
let obstaculos = [];

let imgTelaInicial;
let imgTelaInstrucoes;

let telaInicial = true;
let telaInstrucoes = false;

let escalaInstrucoes = 0;
let fechandoInstrucoes = false;

let imgPortal;
let imgCenario;
let imgPlataforma;
let imgAkuma;
let imgLadybug;

let executando = true;
let pontos = 0;

let velocidadeCenario = 5;

// Variáveis do portal
let larguraPortal = 200;
let alturaPortal = 370;

let xPortal = 9500;
let yPortal = 250;

let carregandoFase = false;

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
  }
};


async function setup() {
  createCanvas(800, 600);

  imgTelaInicial = await loadImage("assets/tela-inicial.png");
  imgTelaInstrucoes = await loadImage("assets/tela-instrucoes.png");

  // Guarda os dados das fases
  fases = {
    fase1: await loadJSON("assets/fase1.json"),
    fase2: await loadJSON("assets/fase2.json"),
    fase3: await loadJSON("assets/fase3.json")
  };

  // Carrega imagens compartilhadas
  imgPortal = await loadImage("assets/portal.png");
  imgAkuma = await loadImage("assets/akuma.png");
  imgLadybug = await loadImage("assets/ladyParada.png");

  // Cria o personagem (fase 1)
  let configPersonagem = fases.fase1.personagem;

  personagem = new Personagem(
    configPersonagem.xInicial,
    configPersonagem.yInicial,
    configPersonagem.largura,
    configPersonagem.altura,
    imgLadybug
  );

  // Carrega a primeira fase
  await carregarFase(fases.fase1);
}

// Carrega os elementos da fase recebida
async function carregarFase(fase) {
  faseAtual = fase;

  // Limpa as listas da fase anterior
  plataformas = [];
  itens = [];
  obstaculos = [];

  // Carrega o cenário
  imgCenario = await loadImage(fase.cenario.imagem);

  imgCenario.resize(
    fase.cenario.largura,
    fase.cenario.altura
  );

  // Carrega a imagem das plataformas
  if (fase.chao) {
    imgPlataforma = await loadImage(fase.chao.imagem);

  } else if (fase.teto) {
    imgPlataforma = await loadImage(fase.teto.imagem);
  }

  // Carrega as plataformas
  for (let p of fase.plataformas) {
    plataformas.push(
      new Plataforma(
        p.x,
        p.y,
        p.largura,
        p.altura,
        p.n || 1,
        imgPlataforma
      )
    );
  }

  // Posiciona o portal no final da última plataforma
  let ultimaPlataforma = plataformas[plataformas.length - 1];

  xPortal = ultimaPlataforma.x +
            ultimaPlataforma.largura - larguraPortal;

  yPortal = ultimaPlataforma.y - alturaPortal + 40;

  console.log("Portal X:", xPortal);
  console.log("Portal Y:", yPortal);

  // Carrega os itens a partir do arquivo JSON
  for (let i of fase.itens) {
    itens.push(
      new Item(
        i.x,
        i.y,
        i.largura,
        i.altura,
        imgAkuma
      )
    );
  }

  // Carrega os obstáculos
  for (let o of fase.obstaculos) {
    let imagem = await loadImage(o.imagem);

    obstaculos.push(
      new Obstaculos(
        o.x,
        o.y,
        o.largura,
        o.altura,
        imagem
      )
    );
  }

  // Configura a velocidade e a gravidade da fase
  velocidadeCenario = fase.personagem.velocidadeCenario;

  personagem.aplicarGravidade = function() {
    this.y += this.vy;
    this.vy += faseAtual.personagem.gravidade;
  };
}

function desenharTelaInicial() {
  image(imgTelaInicial, 0, 0, 800, 600);

  if (
    mouseX > 263 &&
    mouseX < 537 &&
    mouseY > 378 &&
    mouseY < 456
  ) {
    noStroke();
    fill(255, 255, 255, 40);
    rect(268, 382, 264, 69, 35);

    cursor(HAND);
  } else {
    cursor(ARROW);
  }
}

function desenharTelaInstrucoes() {
  image(imgTelaInicial, 0, 0, 800, 600);
  noStroke();
  fill(0, 0, 0, 130);
  rect(0, 0, 800, 600);

  // Animação de abertura
  if (!fechandoInstrucoes) {
    escalaInstrucoes += 0.035;

    if (escalaInstrucoes > 1) {
      escalaInstrucoes = 1;
    }
  }

  // Animação de fechamento
  if (fechandoInstrucoes) {
    escalaInstrucoes -= 0.035;

    if (escalaInstrucoes <= 0) {
      escalaInstrucoes = 0;
      telaInstrucoes = false;
      cursor(ARROW);
      return;
    }
  }

  // Desenha a imagem crescendo pelo centro
  push();

  translate(width / 2, height / 2);
  scale(escalaInstrucoes);

  imageMode(CENTER);
  image(imgTelaInstrucoes, 0, 0, 800, 600);

  pop();

  // Efeito ao passar o mouse sobre Jogar
  if (
    escalaInstrucoes === 1 &&
    !fechandoInstrucoes &&
    mouseX > 265 &&
    mouseX < 535 &&
    mouseY > 467 &&
    mouseY < 542
  ) {
    noStroke();
    fill(255, 255, 255, 40);
    rect(270, 473, 260, 64, 30);

    cursor(HAND);
  } else {
    cursor(ARROW);
  }
}

function draw() {
  if (telaInicial) {
    desenharTelaInicial();

  } else if (telaInstrucoes) {
    desenharTelaInstrucoes();

  } else if (executando) {
    desenharJogo();
  } else {
    desenharGameOver();
  }
}

// Desenha o portal animado
function desenharPortal() {
  let portal = mapeamento.portal;

  // Escolhe o quadro da animação
  let indice = Math.floor(frameCount / 8) % portal.frames.length;

  let quadro = portal.frames[indice];

  // Desenha somente o quadro selecionado
  image(
    imgPortal,
    xPortal,
    yPortal,
    larguraPortal,
    alturaPortal,
    quadro.x,
    quadro.y,
    portal.frameWidth,
    portal.frameHeight
  );
}


function desenharGameOver() {
  image(imgCenario, 0, 0);

  fill("red");
  textSize(90);
  textAlign(CENTER, CENTER);
  text("Game Over", width / 2, height / 2);
}


function desenharPontuacao() {
  fill("#ffffff83");
  noStroke();
  rect(40, 40, 150, 60);

  image(imgAkuma, 45, 45, 50, 50);

  fill("black");
  textSize(30);
  text("x " + pontos, 95, 80);
}


// Movimenta plataformas e itens
function moverEsquerda(lista) {
  for (let elemento of lista) {
    elemento.x -= velocidadeCenario;
  }
}


function moverDireita(lista) {
  for (let elemento of lista) {
    elemento.x += velocidadeCenario;
  }
}


// Movimenta obstáculos
function moverObstaculosEsquerda() {
  for (let obstaculo of obstaculos) {
    obstaculo.x -= velocidadeCenario;
  }
}


function moverObstaculosDireita() {
  for (let obstaculo of obstaculos) {
    obstaculo.x += velocidadeCenario;
  }
}


// Verifica a colisão com o portal
function verificarColisaoPortal() {
  if (carregandoFase) {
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

  // Verifica se a personagem encostou no portal
  let colidiu =
    personagem.x < xPortal + larguraPortal &&
    personagem.x + personagem.largura > xPortal &&
    personagem.y < yPortal + alturaPortal &&
    personagem.y + personagem.altura > yPortal;

  if (colidiu) {
    carregandoFase = true;

    carregarFase(proximaFase).then(() => {
      personagem.x = proximaFase.personagem.xInicial;
      personagem.y = proximaFase.personagem.yInicial;

      personagem.largura = proximaFase.personagem.largura;
      personagem.altura = proximaFase.personagem.altura;

      personagem.vy = 0;

      carregandoFase = false;
    });
  }
}


function desenharJogo() {
  background(220);

  // Desenha o cenário da fase carregada
  image(imgCenario, 0, 0);

  desenharPontuacao();

  // Movimentação para a esquerda
  if (keyIsDown(LEFT_ARROW)) {
    personagem.olharParaEsquerda();
    personagem.correr();

    moverDireita(plataformas);
    moverDireita(itens);
    moverObstaculosDireita();

    if (faseAtual === fases.fase1 || faseAtual === fases.fase2) {
      xPortal += velocidadeCenario;
    }

  // Movimentação para a direita
  } else if (keyIsDown(RIGHT_ARROW)) {
    personagem.olharParaDireita();
    personagem.correr();

    moverEsquerda(plataformas);
    moverEsquerda(itens);
    moverObstaculosEsquerda();

    if (faseAtual === fases.fase1 || faseAtual === fases.fase2) {
      xPortal -= velocidadeCenario;
    }

  } else {
    personagem.parar();
  }

  // Atualiza a gravidade
  personagem.aplicarGravidade();

  // Verifica se a personagem caiu
  if (personagem.y > height) {
    executando = false;
  }

  // Verifica colisão com os itens
  for (let i = 0; i < itens.length; i++) {
    if (personagem.checarColisao(itens[i])) {
      itens.splice(i, 1);
      pontos++;
      i--;
    }
  }

  // Verifica colisão com as plataformas
  for (let plataforma of plataformas) {
    let colisao = personagem.checarColisao(plataforma);

    if (colisao == 1) {
      personagem.pisarNoChao(plataforma);

    } else if (colisao == 2) {
      personagem.baterCabeca(plataforma);
    }
  }

  // Verifica colisão com os obstáculos
  for (let obstaculo of obstaculos) {
    let colisao = personagem.checarColisao(obstaculo, 15);

    if (colisao == 1) {
      // Permite ficar em cima do obstáculo
      personagem.pisarNoChao(obstaculo);

    } else if (colisao == 2) {
      // Impede atravessar por baixo
      personagem.baterCabeca(obstaculo);

    } else if (colisao == 5) {

      // Se bateu pela lateral, desfaz o movimento do cenário
      if (keyIsDown(RIGHT_ARROW)) {
        moverDireita(plataformas);
        moverDireita(itens);
        moverObstaculosDireita();

        if (faseAtual === fases.fase1 || faseAtual === fases.fase2) {
          xPortal += velocidadeCenario;
        }

      } else if (keyIsDown(LEFT_ARROW)) {
        moverEsquerda(plataformas);
        moverEsquerda(itens);
        moverObstaculosEsquerda();

        if (faseAtual === fases.fase1 || faseAtual === fases.fase2) {
          xPortal -= velocidadeCenario;
        }
      }
    }
  }

  // Desenha as plataformas
  for (let plataforma of plataformas) {
    plataforma.desenhar();
  }

  // Desenha os itens
  for (let item of itens) {
    item.desenhar();
  }

  // Desenha os obstáculos
  for (let obstaculo of obstaculos) {
    obstaculo.desenhar();
  }

  // Desenha e verifica o portal nas fases 1 e 2
  if (faseAtual === fases.fase1 || faseAtual === fases.fase2) {
    desenharPortal();
    verificarColisaoPortal();
  }

  // Desenha a personagem
  personagem.desenhar();
}

function keyPressed() {
  if (!telaInicial && !telaInstrucoes && executando) {
    if (keyCode == 38) {
      personagem.pular();
    }
  }
}

function mousePressed() {
  // Botão Começar Aventura
  if (telaInicial) {
    if (
      mouseX > 263 &&
      mouseX < 537 &&
      mouseY > 378 &&
      mouseY < 456
    ) {
      telaInicial = false;
      telaInstrucoes = true;
      escalaInstrucoes = 0;
      fechandoInstrucoes = false;
    }

  // Botão Jogar
  } else if (telaInstrucoes) {
    if (
      escalaInstrucoes === 1 &&
      !fechandoInstrucoes &&
      mouseX > 265 &&
      mouseX < 535 &&
      mouseY > 467 &&
      mouseY < 542
    ) {
      fechandoInstrucoes = true;
    }
  }
}