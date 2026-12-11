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

// METEOROS E VIDAS DA FASE 3
let imgMeteoro;
let imgVida;

let meteoros = [];
let vidas = 5;
let toques = 0;

let ultimoMeteoro = 0;
let intervaloMeteoro;
let larguraMeteoro;
let alturaMeteoro;
let posicoesMeteoros;
let velocidadesMeteoros;
let colisoesParaPerderVida;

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

// Abertura da fase (aparece só nas fases que têm "abertura" no JSON)
let aberturaAtiva = false;
let imgAbertura = null;
let duracaoAbertura = 0;
let inicioAbertura = 0;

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

  imgMeteoro = await loadImage("assets/obstaculo.png");
  imgVida = await loadImage("assets/jo.png");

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

  // Cria o personagem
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

  // Configura meteoros e vidas somente na fase 3
  if (fase === fases.fase3) {
    if (fase.vidas.ativo && fase.rajadas.ativo) {
      vidas = fase.vidas.quantidade;
      toques = 0;
      meteoros = [];

      intervaloMeteoro = fase.rajadas.intervalo;
      larguraMeteoro = fase.rajadas.largura;
      alturaMeteoro = fase.rajadas.altura;
      posicoesMeteoros = fase.rajadas.posicoesY;
      velocidadesMeteoros = fase.rajadas.velocidades;
      colisoesParaPerderVida = fase.vidas.colisoesParaPerderVida;

      ultimoMeteoro = millis();
    }
  }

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

  // Carrega os itens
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

  // Configura velocidade e gravidade
  velocidadeCenario = fase.personagem.velocidadeCenario;

  personagem.aplicarGravidade = function() {
    this.y += this.vy;
    this.vy += faseAtual.personagem.gravidade;
  };

  // Animações da personagem (só nas fases que têm "animacoes" no JSON)
  let cfgPersonagem = fase.personagem;

  if (cfgPersonagem.animacoes) {
    let imgSprite = await loadImage(cfgPersonagem.sprite);
    personagem.configurarAnimacoes(cfgPersonagem, imgSprite);
  } else {
    personagem.configurarAnimacoes(null, null);
  }

  // Abertura da fase (só nas fases que têm "abertura" no JSON)
  if (fase.abertura) {
    imgAbertura = await loadImage(fase.abertura.imagem);
    duracaoAbertura = fase.abertura.duracao || 4000;
    inicioAbertura = millis();
    aberturaAtiva = true;
  } else {
    aberturaAtiva = false;
  }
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
  background(0);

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
  background(10, 5, 25);

  fill("white");
  textAlign(CENTER, CENTER);

  textSize(65);
  text("VOCÊ PERDEU", width / 2, height / 2);

  textSize(22);
  text(
    "Pressione ENTER para voltar ao início",
    width / 2,
    height / 2 + 65
  );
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


// Tela mostrada enquanto a próxima fase carrega
function desenharCarregando() {
  background(10, 5, 25);

  push();
  fill("white");
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(30);
  text("Carregando...", width / 2, height / 2);
  pop();
}


// Abertura da fase: a imagem cresce a partir do centro
function desenharAbertura() {
  background(0);

  let tempo = millis() - inicioAbertura;
  let duracaoEntrada = 600; // tempo que a imagem leva para crescer

  // cresce do centro, desacelerando no final
  let progresso = constrain(tempo / duracaoEntrada, 0, 1);
  let escala = 1 - pow(1 - progresso, 3);

  if (escala > 0) {
    push();
    translate(width / 2, height / 2);
    scale(escala);
    imageMode(CENTER);
    image(imgAbertura, 0, 0, width, height);
    pop();
  }

  // dica para continuar, depois que deu tempo de ler
  if (tempo > 2000) {
    push();
    fill(255);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(18);
    text("Pressione qualquer tecla para continuar", width / 2, height - 25);
    pop();
  }

  if (tempo >= duracaoAbertura) {
    fecharAbertura();
  }
}


function fecharAbertura() {
  aberturaAtiva = false;
  ultimoMeteoro = millis(); // o primeiro meteoro não vem de uma vez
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


// Verifica colisão com o portal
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
      personagem.noChao = false;

      carregandoFase = false;

    }).catch(erro => {
      console.error("Erro ao carregar fase:", erro);
      carregandoFase = false;
    });
  }
}


function desenharJogo() {
  // Enquanto a próxima fase carrega, o jogo fica parado
  if (carregandoFase) {
    desenharCarregando();
    return;
  }

  // Abertura da fase: jogo parado enquanto ela aparece
  if (aberturaAtiva) {
    desenharAbertura();
    return;
  }

  background(220);

  // Desenha o cenário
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

  // CORREÇÃO DO PULO:
  // Antes de verificar as colisões, considera que não está no chão.
  // Se encontrar uma plataforma embaixo, a colisão ativa noChao novamente.
  personagem.noChao = false;

  // Verifica se a personagem caiu
  if (personagem.y > height) {
    executando = false;
    return;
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
      personagem.pisarNoChao(obstaculo);

    } else if (colisao == 2) {
      personagem.baterCabeca(obstaculo);

    } else if (colisao == 5) {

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

  // Atualiza os meteoros somente na fase 3
  if (faseAtual === fases.fase3 && faseAtual.rajadas.ativo) {
    atualizarMeteoros();

    if (!executando) {
      return;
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

  // Desenha meteoros e vidas na fase 3
  if (faseAtual === fases.fase3 && faseAtual.rajadas.ativo) {
    desenharMeteoros();
    desenharVidas();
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
  // Se perdeu, ENTER volta para a tela inicial
  if (!executando && key === "Enter") {
    reiniciarJogo();
    return;
  }

  // Durante a abertura, a tecla só serve para fechá-la
  if (aberturaAtiva) {
    if (millis() - inicioAbertura > 800) {
      fecharAbertura();
    }
    return;
  }

  if (!telaInicial && !telaInstrucoes && executando) {
    if (key === "ArrowUp") {
      personagem.pular();
    }

    if (key === " ") {
      personagem.atacar();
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


// Cria um meteoro
function criarMeteoro() {
  meteoros.push({
    x: width,
    y: random(posicoesMeteoros),
    largura: larguraMeteoro,
    altura: alturaMeteoro,
    velocidade: random(velocidadesMeteoros)
  });
}


// Atualiza os meteoros
function atualizarMeteoros() {
  if (millis() - ultimoMeteoro >= intervaloMeteoro) {
    criarMeteoro();
    ultimoMeteoro = millis();
  }

  for (let i = meteoros.length - 1; i >= 0; i--) {
    let meteoro = meteoros[i];

    meteoro.x -= meteoro.velocidade;

    let colidiu =
      personagem.x < meteoro.x + meteoro.largura &&
      personagem.x + personagem.largura > meteoro.x &&
      personagem.y < meteoro.y + meteoro.altura &&
      personagem.y + personagem.altura > meteoro.y;

    if (colidiu) {
      toques++;
      meteoros.splice(i, 1);

      if (toques >= colisoesParaPerderVida) {
        vidas--;
        toques = 0;
      }

      if (vidas <= 0) {
        vidas = 0;
        meteoros = [];
        executando = false;
        return;
      }

    } else if (meteoro.x + meteoro.largura < 0) {
      meteoros.splice(i, 1);
    }
  }
}


// Desenha os meteoros
function desenharMeteoros() {
  for (let meteoro of meteoros) {
    image(
      imgMeteoro,
      meteoro.x,
      meteoro.y,
      meteoro.largura,
      meteoro.altura
    );
  }
}


// Desenha as vidas
function desenharVidas() {
  for (let i = 0; i < vidas; i++) {
    image(
      imgVida,
      width - 45 - i * 40,
      15,
      35,
      35
    );
  }
}


// Reinicia o jogo
async function reiniciarJogo() {
  await carregarFase(fases.fase1);

  personagem.x = fases.fase1.personagem.xInicial;
  personagem.y = fases.fase1.personagem.yInicial;

  personagem.largura = fases.fase1.personagem.largura;
  personagem.altura = fases.fase1.personagem.altura;

  personagem.vx = 0;
  personagem.vy = 0;
  personagem.noChao = false;
  personagem.olharParaDireita();

  pontos = 0;
  vidas = 5;
  toques = 0;
  meteoros = [];

  executando = true;
  carregandoFase = false;
  aberturaAtiva = false;

  telaInicial = true;
  telaInstrucoes = false;
  escalaInstrucoes = 0;
  fechandoInstrucoes = false;
}
