let fases = {};
let faseAtual;

let personagem;
let plataformas = [];
let itens = [];
let obstaculos = [];

let imgPortal;
let imgCenario;
let imgPlataforma;
let imgAkuma;
let imgLadybug;

let executando = true;
let pontos = 0;

let velocidadeCenario = 5;

let xPortal = 9500;
let yPortal = 250;

let carregandoFase = false;

async function setup() {
  createCanvas(800, 600);

  // guarda os dados das fases
  fases = {
    fase1: await loadJSON("assets/fase1.json"),
    fase2: await loadJSON("assets/fase2.json"),
    fase3: await loadJSON("assets/fase3.json")
  };

  // carrega imagens compartilhadas
  imgPortal = await loadImage("assets/portal.png");
  imgAkuma = await loadImage("assets/akuma.png");
  imgLadybug = await loadImage("assets/ladyParada.png");

  // cria o personagem (fase 1)
  let configPersonagem = fases.fase1.personagem;

  personagem = new Personagem(
    configPersonagem.xInicial,
    configPersonagem.yInicial,
    configPersonagem.largura,
    configPersonagem.altura,
    imgLadybug
  );

  // carrega a primeira fase
  await carregarFase(fases.fase1);
}

// carrega os elementos da fase recebida
async function carregarFase(fase) {
  faseAtual = fase;

  // limpa as listas da fase anterior
  plataformas = [];
  itens = [];
  obstaculos = [];

  // carrega o cenário
  imgCenario = await loadImage(fase.cenario.imagem);

  imgCenario.resize(
    fase.cenario.largura,
    fase.cenario.altura
  );

  // carrega a imagem das plataformas
  if (fase.chao) {
    imgPlataforma = await loadImage(fase.chao.imagem);
  } else if (fase.teto) {
    imgPlataforma = await loadImage(fase.teto.imagem);
  }

  // carrega as plataformas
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

  // carrega os itens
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

  // carrega os obstáculos
  for (let o of fase.obstaculos) {
    let imagem = await loadImage(o.imagem);

    obstaculos.push({
      tipo: o.tipo,
      x: o.x,
      y: o.y,
      largura: o.largura,
      altura: o.altura,
      imagem: imagem
    });
  }

  // configura a velocidade e a gravidade da fase
  velocidadeCenario = fase.personagem.velocidadeCenario;

  personagem.aplicarGravidade = function() {
    this.y += this.vy;
    this.vy += faseAtual.personagem.gravidade;
  };
}

function draw() {
  if (executando) {
    desenharJogo();
  } else {
    desenharGameOver();
  }
}

function desenharPortal() {
  image(imgPortal, xPortal, yPortal, 100, 270);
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

// movimenta plataformas e itens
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

// movimenta obstáculos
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

// verifica a colisão com o portal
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

  let colidiu =
    personagem.x < xPortal + 100 &&
    personagem.x + personagem.largura > xPortal &&
    personagem.y < yPortal + 270 &&
    personagem.y + personagem.altura > yPortal;

  if (colidiu) {
    carregandoFase = true;

    carregarFase(proximaFase).then(() => {
      personagem.x = proximaFase.personagem.xInicial;
      personagem.y = proximaFase.personagem.yInicial;
      personagem.largura = proximaFase.personagem.largura;
      personagem.altura = proximaFase.personagem.altura;
      personagem.vy = 0;

      xPortal = 9500;
      carregandoFase = false;
    });
  }
}

function desenharJogo() {
  background(220);

  // desenha o cenário da fase carregada
  image(imgCenario, 0, 0);

  desenharPontuacao();

  // movimentação para a esquerda
  if (keyIsDown(LEFT_ARROW)) {
    personagem.olharParaEsquerda();
    personagem.correr();

    moverDireita(plataformas);
    moverDireita(itens);
    moverObstaculosDireita();

    if (faseAtual === fases.fase1 || faseAtual === fases.fase2) {
      xPortal += velocidadeCenario;
    }

  // movimentação para a direita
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

  // atualiza a gravidade
  personagem.aplicarGravidade();

  // verifica se a personagem caiu
  if (personagem.y > height) {
    executando = false;
  }

  // verifica colisão com os itens
  for (let i = 0; i < itens.length; i++) {
    if (personagem.checarColisao(itens[i])) {
      itens.splice(i, 1);
      pontos++;
      i--;
    }
  }

  // verifica colisão com as plataformas
  for (let plataforma of plataformas) {
    let colisao = personagem.checarColisao(plataforma);

    if (colisao == 1) {
      personagem.pisarNoChao(plataforma);
    } else if (colisao == 2) {
      personagem.baterCabeca(plataforma);
    }
  }

  // desenha as plataformas
  for (let plataforma of plataformas) {
    plataforma.desenhar();
  }

  // desenha os itens
  for (let item of itens) {
    item.desenhar();
  }

  // desenha os obstáculos
  for (let obstaculo of obstaculos) {
    image(
      obstaculo.imagem,
      obstaculo.x,
      obstaculo.y,
      obstaculo.largura,
      obstaculo.altura
    );
  }

  // desenha e verifica o portal somente na fase 1
  if (faseAtual === fases.fase1 || faseAtual === fases.fase2) {
    desenharPortal();
    verificarColisaoPortal();
  }

  // desenha a personagem
  personagem.desenhar();
}

function keyPressed() {
  if (keyCode == 38) {
    personagem.pular();
  }
}