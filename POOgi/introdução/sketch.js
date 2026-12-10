
let fases = {};
let faseAtual;

let personagem;
let plataformas = [];
let itens = [];
let obstaculos = [];
let monstros = [];

let imgPortal;
let imgCenario;
let imgPlataforma;
let imgAkuma;
let imgLadybug;
let imgSentimonstro;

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

  fases = {
    fase1: await loadJSON("assets/fase1.json"),
    fase2: await loadJSON("assets/fase2.json"),
    fase3: await loadJSON("assets/fase3.json")
  };

  imgPortal = await loadImage("assets/portal.png");
  imgAkuma = await loadImage("assets/akuma.png");
  imgLadybug = await loadImage("assets/ladyParada.png");

  // Carrega a imagem dos Sentimonstros
  imgSentimonstro = await loadImage("assets/sentimonstro_asa.png");

  let configPersonagem = fases.fase1.personagem;

  personagem = new Personagem(
    configPersonagem.xInicial,
    configPersonagem.yInicial,
    configPersonagem.largura,
    configPersonagem.altura,
    imgLadybug
  );

  await carregarFase(fases.fase1);
}


// Carrega os elementos da fase recebida
async function carregarFase(fase) {
  faseAtual = fase;

  plataformas = [];
  itens = [];
  obstaculos = [];
  monstros = [];

  imgCenario = await loadImage(fase.cenario.imagem);

  imgCenario.resize(
    fase.cenario.largura,
    fase.cenario.altura
  );

  if (fase.chao) {
    imgPlataforma = await loadImage(fase.chao.imagem);
  } else if (fase.teto) {
    imgPlataforma = await loadImage(fase.teto.imagem);
  }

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

  let ultimaPlataforma = plataformas[plataformas.length - 1];

  xPortal = ultimaPlataforma.x +
            ultimaPlataforma.largura - larguraPortal;

  yPortal = ultimaPlataforma.y - alturaPortal + 40;

  console.log("Portal X:", xPortal);
  console.log("Portal Y:", yPortal);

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

  // Cria os Sentimonstros usando a classe Monstro
  if (fase.monstros && faseAtual === fases.fase2) {
    for (let m of fase.monstros) {
      let monstro = new Monstro(
        m.x,
        m.y,
        m.largura,
        m.altura,
        imgSentimonstro
      );

      monstros.push(monstro);
    }
  }

  velocidadeCenario = fase.personagem.velocidadeCenario;

  personagem.aplicarGravidade = function() {
    this.y += this.vy;
    this.vy += faseAtual.personagem.gravidade;
  };
}


// Desenha os monstros da fase 2
function desenharMonstros() {
  if (faseAtual !== fases.fase2) {
    return;
  }

  for (let monstro of monstros) {
    monstro.desenhar();
  }
}


// Verifica colisão com os Sentimonstros
function verificarColisaoMonstros() {
  if (faseAtual !== fases.fase2) {
    return;
  }

  for (let monstro of monstros) {
    if (monstro.verificarColisao(personagem)) {
      // Reinicia a personagem na fase 2
      personagem.x = fases.fase2.personagem.xInicial;
      personagem.y = fases.fase2.personagem.yInicial;
      personagem.vy = 0;

      break;
    }
  }
}


function draw() {
  if (executando) {
    desenharJogo();
  } else {
    desenharGameOver();
  }
}


// Desenha o portal animado
function desenharPortal() {
  let portal = mapeamento.portal;

  let indice = Math.floor(frameCount / 8) % portal.frames.length;
  let quadro = portal.frames[indice];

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


// Movimenta os Sentimonstros
function moverMonstrosEsquerda() {
  for (let monstro of monstros) {
    monstro.x -= velocidadeCenario;
  }
}


function moverMonstrosDireita() {
  for (let monstro of monstros) {
    monstro.x += velocidadeCenario;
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

  image(imgCenario, 0, 0);

  desenharPontuacao();

  if (keyIsDown(LEFT_ARROW)) {
    personagem.olharParaEsquerda();
    personagem.correr();

    moverDireita(plataformas);
    moverDireita(itens);
    moverObstaculosDireita();
    moverMonstrosDireita();

    if (faseAtual === fases.fase1 || faseAtual === fases.fase2) {
      xPortal += velocidadeCenario;
    }

  } else if (keyIsDown(RIGHT_ARROW)) {
    personagem.olharParaDireita();
    personagem.correr();

    moverEsquerda(plataformas);
    moverEsquerda(itens);
    moverObstaculosEsquerda();
    moverMonstrosEsquerda();

    if (faseAtual === fases.fase1 || faseAtual === fases.fase2) {
      xPortal -= velocidadeCenario;
    }

  } else {
    personagem.parar();
  }

  personagem.aplicarGravidade();

  if (personagem.y > height) {
    executando = false;
  }

  // Colisão com os itens
  for (let i = 0; i < itens.length; i++) {
    if (personagem.checarColisao(itens[i])) {
      itens.splice(i, 1);
      pontos++;
      i--;
    }
  }

  // Colisão com as plataformas
  for (let plataforma of plataformas) {
    let colisao = personagem.checarColisao(plataforma);

    if (colisao == 1) {
      personagem.pisarNoChao(plataforma);
    } else if (colisao == 2) {
      personagem.baterCabeca(plataforma);
    }
  }

  // Colisão com obstáculos
  for (let obstaculo of obstaculos) {
    let colisao = personagem.checarColisao(obstaculo, 15);

    if (colisao == 1) {
      personagem.pisarNoChao(obstaculo);
    } else if (colisao == 2) {
      personagem.baterCabeca(obstaculo);
    } else if (colisao == 5) {

      if (keyIsDown(RIGHT_ARROW)) {
        moverDireita(plataformas);
        moverDireita(itens);
        moverObstaculosDireita();
        moverMonstrosDireita();

        if (faseAtual === fases.fase1 || faseAtual === fases.fase2) {
          xPortal += velocidadeCenario;
        }

      } else if (keyIsDown(LEFT_ARROW)) {
        moverEsquerda(plataformas);
        moverEsquerda(itens);
        moverObstaculosEsquerda();
        moverMonstrosEsquerda();

        if (faseAtual === fases.fase1 || faseAtual === fases.fase2) {
          xPortal -= velocidadeCenario;
        }
      }
    }
  }

  // Desenha plataformas
  for (let plataforma of plataformas) {
    plataforma.desenhar();
  }

  // Desenha itens
  for (let item of itens) {
    item.desenhar();
  }

  // Desenha obstáculos
  for (let obstaculo of obstaculos) {
    obstaculo.desenhar();
  }

  // Desenha Sentimonstros
  desenharMonstros();

  // Verifica colisão com Sentimonstros
  verificarColisaoMonstros();

  // Portal
  if (faseAtual === fases.fase1 || faseAtual === fases.fase2) {
    desenharPortal();
    verificarColisaoPortal();
  }

  personagem.desenhar();
}


function keyPressed() {
  if (keyCode == 38) {
    personagem.pular();
  }
}
