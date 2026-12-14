let fases = {};
let faseAtual;

let personagem;
let plataformas = [];
let itens = [];
let obstaculos = [];
let monstros = [];
let espinhos = [];

// POMBOS
let imgPombo;
let pombos = [];
let ultimoPombo = 0;

// POÇAS AKUMATIZADAS (deixam o cenário mais lento)
let imgPocao;
let pocoesAkumatizadas = [];
let velocidadeCenarioNormal = 5;
let personagemNaPocao = false;

let imgTelaInicial;
let imgTelaInstrucoes;
let imgTelaGameOver;
let imgNotificacao;
let imgMensagens;
let somNotificacao;

// MÚSICA DE FUNDO (toca no jogo todo, menos na batalha final)
let musicaFundo;
let musicaBatalha;
let volumeMusica = 0.4;
let volumeMusicaBatalha = 0.4;

// Troca suave: a música de fundo vai baixando e a da batalha vai subindo
let trocandoMusica = false;
let inicioTrocaMusica = 0;
let duracaoTrocaMusica = 2000;

// Fim da batalha: a música da batalha vai baixando até parar
let sumindoMusicaBatalha = false;
let inicioSumirMusica = 0;
let volumeInicialSumir = 0;
let duracaoSumirMusica = 3000;

let telaNotificacao = false;
let telaMensagens = false;

let escalaMensagens = 0;
let fechandoMensagens = false;
let mensagensExibidas = false;

let fundoMensagens = null;
let metadeFase2 = 0;

let telaInicial = true;
let telaInstrucoes = false;

let escalaInstrucoes = 0;
let fechandoInstrucoes = false;
let escalaGameOver = 0;
let fundoGameOver = null;
let fechandoGameOver = false;

// METEOROS E VIDAS
let imgMeteoro;
let imgVida;

let meteoros = [];
let vidas = 5;
let toques = 0;

// Controle de colisão com espinhos
let tempoUltimaColisaoEspinho = 0;
let intervaloInvulnerabilidade = 1000;

// Controle de colisão com Sentimonstros
let tempoUltimaColisaoMonstro = 0;
let intervaloInvulnerabilidadeMonstro = 1000;

let ultimoMeteoro = 0;
let intervaloMeteoro;
let larguraMeteoro;
let alturaMeteoro;
let posicoesMeteoros;
let velocidadesMeteoros;
let colisoesParaPerderVida;

let imgPortal;
let imgPortalFechando;
let imgCenario;
let imgPlataforma;
let imgAkuma;
let imgLadybug;

// SPRITES DA LADY BELLA
let imgRun;
let imgJump;
let imgIdle;
let animacoesPersonagem;

let imgAtaque; 

// Sprites da Lady Bella só para a batalha final (cara mais brava).
// Os caminhos ficam em "batalha.ladybella" no JSON da fase.
// Ficam null se as imagens ainda não existirem.
let animacoesBatalha = null;

let imgSentimonstro;
let imgEspinhos;

let executando = true;
let pontos = 0;

let velocidadeCenario = 5;

// Controle de carregamento
let jogoPronto = false;
let carregandoFase = false;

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

// Abertura da fase
let aberturaAtiva = false;
let imgAbertura = null;
let duracaoAbertura = 0;
let inicioAbertura = 0;

// BATALHA FINAL
// Vira true quando a Ladybella pisa no asteroide, no fim da fase 3
let batalhaFinal = false;

// true enquanto a imagem de transição aparece
let emTransicao = false;

let imgTransicao = null;
let duracaoTransicao = 0;
let tempoCrescimentoTransicao = 1000;
let inicioTransicao = 0;

// Lógica da luta e vilão (classe BatalhaFinal)
let batalha = null;

// TRANSIÇÃO ENTRE FASES (escurece ao entrar no portal e clareia ao sair)
// estados: "nenhuma", "escurecendo", "carregando" ou "clareando"
let transicaoFase = "nenhuma";
let quadroTransicaoFase = 0;
let framesEscurecer = 30;
let framesClarear = 40;
let proximaFaseTransicao = null;
// Resultado final do jogo ("vitoria" quando o vilão é derrotado)
let resultadoFinal = null;
let finalVitoria;
let imgPurificacao;
let imgVitoria;
let imgBorboleta;

let tempoInicio = 0;
let tempoLimite = 180;
let cronometroIniciado = false;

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

// MAPEAMENTO DOS SPRITES DA LADY BELLA
// Cada imagem possui 8 frames: 4 colunas e 2 linhas.
// Cada frame mede 384 x 512 pixels.
let mapeamentoPersonagem = {
  correndo: {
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

  pulando: {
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

  parada: {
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

// CARREGAMENTO DE IMAGENS E JSON

// Carregamento de imagens de json
function carregarImagem(caminho) {
  return new Promise((resolve, reject) => {
    loadImage(
      caminho,
      imagem => resolve(imagem),
      erro => reject(erro)
    );
  });
}

// Igual ao carregarImagem, mas se o arquivo não existir devolve null
// em vez de travar o jogo
function carregarImagemOpcional(caminho) {
  return new Promise(resolve => {
    loadImage(
      caminho,
      imagem => resolve(imagem),
      () => resolve(null)
    );
  });
}

function carregarJSON(caminho) {
  return new Promise((resolve, reject) => {
    loadJSON(
      caminho,
      dados => resolve(dados),
      erro => reject(erro)
    );
  });
}

// Setup
async function setup() {
  createCanvas(800, 600);
  background(0);

  try {
    imgTelaInicial = await carregarImagem("assets/tela-inicial.png");
    imgTelaInstrucoes = await carregarImagem("assets/tela-instrucoes.png");
    imgTelaGameOver = await carregarImagem("assets/tela-gameOver.png");
    imgNotificacao = await carregarImagem("assets/notificacao-herois.png");
    imgMensagens = await carregarImagem("assets/mensagem-herois.png");
    imgPurificacao = await carregarImagem("assets/tela-purificacao.png");
    imgVitoria = await carregarImagem("assets/tela-vitoria.png");
    imgBorboleta = await carregarImagem("assets/borboleta-branca.png");

    finalVitoria = new FinalVitoria(
      imgPurificacao,
      imgVitoria,
      imgBorboleta
    );

    somNotificacao = new Audio("assets/som-notificacao.wav");
    somNotificacao.volume = 0.7;

    // Música de fundo: quando termina, recomeça sozinha (loop)
    musicaFundo = new Audio("assets/audio_whatsapp.mp3");
    musicaFundo.loop = true;
    musicaFundo.volume = volumeMusica;

    // Música da batalha final: começa baixinho e sobe quando a luta começa
    musicaBatalha = new Audio("assets/audio_whatsapp_2.mp3");
    musicaBatalha.loop = true;
    musicaBatalha.volume = 0;

    imgAtaque = await carregarImagem("assets/causar_dano.png");

    imgMeteoro = await carregarImagem("assets/obstaculo.png");

    imgVida = await carregarImagem("assets/jo.png");

    fases = {
      fase1: await carregarJSON("assets/fase1.json"),
      fase2: await carregarJSON("assets/fase2.json"),
      fase3: await carregarJSON("assets/fase3.json")
    };

    imgPortal = await carregarImagem("assets/portal.png");
    imgPortalFechando = await carregarImagem("assets/portalfechando.png");

    imgAkuma = await carregarImagem("assets/akuma.png");
    imgSentimonstro = await carregarImagem("assets/sentimonstro_asa.png");

    imgLadybug = await carregarImagem("assets/ladyParada.png");

    // CARREGA OS TRÊS SPRITES DA LADY BELLA
    imgRun = await carregarImagem("assets/Run.png");
    imgJump = await carregarImagem("assets/Jump.png");
    imgIdle = await carregarImagem("assets/Idle.png");

    console.log("RUN:", imgRun.width, imgRun.height);
    console.log("JUMP:", imgJump.width, imgJump.height);
    console.log("IDLE:", imgIdle.width, imgIdle.height);

    // CRIA AS ANIMAÇÕES DA PERSONAGEM
    animacoesPersonagem = {
      correndo: new Animacao(
        mapeamentoPersonagem.correndo,
        imgRun
      ),
      pulando: new Animacao(
        mapeamentoPersonagem.pulando,
        imgJump
      ),
      parada: new Animacao(
        mapeamentoPersonagem.parada,
        imgIdle
      )
    };

    imgSentimonstro = await carregarImagem(
      "assets/sentimonstro_asa.png"
    );

    imgEspinhos = await carregarImagem(
      "assets/espinhos2.png"
    );
    imgEspinhos = await carregarImagem("assets/espinhos2.png");

    let configPersonagem = fases.fase1.personagem;

   personagem = new Personagem(
  configPersonagem.xInicial,
  configPersonagem.yInicial,
  configPersonagem.largura,
  configPersonagem.altura,
  animacoesPersonagem
);

// Configura a animação de ataque depois de criar o personagem
personagem.configurarAtaque(
  new Animacao(mapeamentoPersonagem.parada, imgAtaque)
);

    await carregarFase(fases.fase1);

    jogoPronto = true;

  } catch (erro) {
    console.error("Erro ao carregar o jogo:", erro);
  }
}

  // Carregamento das fases
  async function carregarFase(fase) {
    faseAtual = fase;

  // Zera o estado da batalha final
    batalhaFinal = false;
    emTransicao = false;
    batalha = null;
    animacoesBatalha = null;

  if (fase === fases.fase1 || fase === fases.fase2) {
    vidas = 5;

    tempoUltimaColisaoEspinho =
      millis() - intervaloInvulnerabilidade;

    tempoUltimaColisaoMonstro =
      millis() - intervaloInvulnerabilidadeMonstro;
  }

  if (fase === fases.fase3) {
    if (fase.vidas?.ativo && fase.rajadas?.ativo) {
      vidas = fase.vidas.quantidade;
      toques = 0;
      meteoros = [];

      intervaloMeteoro = fase.rajadas.intervalo;
      larguraMeteoro = fase.rajadas.largura;
      alturaMeteoro = fase.rajadas.altura;

      posicoesMeteoros = fase.rajadas.posicoesY;
      velocidadesMeteoros = fase.rajadas.velocidades;

      colisoesParaPerderVida =
        fase.vidas.colisoesParaPerderVida;

      ultimoMeteoro = millis();
    }
  }

  plataformas = [];
  itens = [];
  obstaculos = [];
  monstros = [];
  espinhos = [];

  // Pombos: só aparecem em fases que tenham "pombos" no JSON
  pombos = [];

  if (fase.pombos) {
    imgPombo = await carregarImagem(fase.pombos.imagem);

    // Faz o primeiro pombo aparecer logo no começo da fase
    ultimoPombo = millis() - fase.pombos.intervalo;
  }

  // Poças: só aparecem em fases que tenham "pocoes" no JSON
  pocoesAkumatizadas = [];
  personagemNaPocao = false;

  if (fase.pocoes) {
    imgPocao = await carregarImagem(fase.pocoes.imagem);

    // Copia os dados para não alterar o JSON quando o cenário se mover
    pocoesAkumatizadas = fase.pocoes.lista.map(pocao => ({
      x: pocao.x,
      y: pocao.y,
      largura: pocao.largura,
      altura: pocao.altura
    }));
  }

  imgCenario = await carregarImagem(
    fase.cenario.imagem
  );

  imgCenario.resize(
    fase.cenario.largura,
    fase.cenario.altura
  );

  if (fase.chao) {
    imgPlataforma = await carregarImagem(
      fase.chao.imagem
    );

  } else if (fase.teto) {
    imgPlataforma = await carregarImagem(
      fase.teto.imagem
    );
  }

  for (let p of fase.plataformas) {
    // Plataforma especial da batalha final (tem imagem própria no JSON)
    if (p.batalha) {
      let imgAsteroide = await carregarImagem(p.imagem);

      plataformas.push(
        criarPlataformaBatalha(p, imgAsteroide)
      );

      continue;
    }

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

  let ultimaPlataforma =
    plataformas[plataformas.length - 1];

  if (ultimaPlataforma) {
    xPortalSaida =
      ultimaPlataforma.x +
      ultimaPlataforma.largura -
      larguraPortal +
      30;

    yPortalSaida =
      ultimaPlataforma.y -
      alturaPortal +
      70;
  }

  if (fase === fases.fase2) {
    metadeFase2 = xPortalSaida / 2;
  }

  console.log("Portal de saída X:", xPortalSaida);
  console.log("Portal de saída Y:", yPortalSaida);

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

  for (let o of fase.obstaculos) {
  let imagem = await carregarImagem(o.imagem);
  
  let obstaculo = new Obstaculos(
    o.x,
    o.y,
    o.largura,
    o.altura,
    imagem
  );

  obstaculo.colisoes = o.colisoes || null;
  obstaculos.push(obstaculo);
}

  if (fase.espinhos) {
  for (let e of fase.espinhos) {
    let imagem = e.imagem
      ? await carregarImagem(e.imagem) : imgEspinhos;

    espinhos.push(
      new Obstaculos(
        e.x,
        e.y,
        e.largura,
        e.altura,
        imagem
      )
    );
  }
}

  if (fase.monstros) {
  for (let m of fase.monstros) {
    let imagem = m.imagem
      ? await carregarImagem(m.imagem) : imgSentimonstro;

    let monstro = new Monstro(
      m.x,
      m.y,
      m.largura,
      m.altura,
      imagem,
      m
    );
    monstros.push(monstro);
  }
}

  // Guarda a velocidade normal da fase (a poça diminui e depois volta a ela)
  velocidadeCenarioNormal =
    fase.personagem.velocidadeCenario;

  velocidadeCenario = velocidadeCenarioNormal;

  personagem.aplicarGravidade = function() {
    this.y += this.vy;

    this.vy += faseAtual.personagem.gravidade;
  };

  // Mantém os mesmos sprites da Lady Bella em todas as fases
  personagem.configurarAnimacoes(animacoesPersonagem);

  // Imagem da transição para a batalha (só nas fases que têm "transicao" no JSON)
  if (fase.transicao) {
    imgTransicao = await carregarImagem(fase.transicao.imagem);
    duracaoTransicao = fase.transicao.duracao || 3500;
    tempoCrescimentoTransicao = fase.transicao.tempoCrescimento || 1000;
  }

  // Batalha final: vilão e lógica da luta (só nas fases que têm "batalha" no JSON)
  if (fase.batalha) {
    let imgVilao = await carregarImagem(fase.batalha.vilao.sprite);
    batalha = new BatalhaFinal(fase.batalha, imgVilao);

    // Sprites da Ladybella só para a batalha (cara mais brava).
    // Usam a mesma grade dos sprites normais: 4 colunas e 2 linhas,
    // quadros de 384 x 512. Se algum arquivo não existir, ela usa os normais.
    if (fase.batalha.ladybella) {
      let cfg = fase.batalha.ladybella;

      let imgParadaB = await carregarImagemOpcional(cfg.parada);
      let imgCorrendoB = await carregarImagemOpcional(cfg.correndo);
      let imgPulandoB = await carregarImagemOpcional(cfg.pulando);

      if (imgParadaB && imgCorrendoB && imgPulandoB) {
        animacoesBatalha = {
          correndo: new Animacao(mapeamentoPersonagem.correndo, imgCorrendoB),
          pulando: new Animacao(mapeamentoPersonagem.pulando, imgPulandoB),
          parada: new Animacao(mapeamentoPersonagem.parada, imgParadaB)
        };

      } else {
        console.warn(
          "Sprites da Ladybella na batalha não encontrados: " +
          "ela usa os sprites normais."
        );
      }
    }
  }

  // Abertura da fase
  if (fase.abertura) {
    imgAbertura = await loadImage(fase.abertura.imagem);
    duracaoAbertura = fase.abertura.duracao || 4000;
    inicioAbertura = millis();
    aberturaAtiva = true;
  } else {
    aberturaAtiva = false;
  }
}

// POÇAS AKUMATIZADAS
// Verifica se a personagem está sobre uma poça e ajusta a velocidade
function atualizarLentidaoPocao() {
  personagemNaPocao = false;

  if (!faseAtual.pocoes || animacaoSaidaAtiva) {
    velocidadeCenario = velocidadeCenarioNormal;
    return;
  }

  for (let pocao of pocoesAkumatizadas) {
    let colidiu =
      personagem.x < pocao.x + pocao.largura &&
      personagem.x + personagem.largura > pocao.x &&
      personagem.y < pocao.y + pocao.altura &&
      personagem.y + personagem.altura > pocao.y;

    if (colidiu) {
      personagemNaPocao = true;
      break;
    }
  }

  if (personagemNaPocao) {
    velocidadeCenario =
      velocidadeCenarioNormal * faseAtual.pocoes.fatorLentidao;

  } else {
    velocidadeCenario = velocidadeCenarioNormal;
  }
}

// Desenha as poças
function desenharPocoesAkumatizadas() {
  if (!faseAtual.pocoes || !imgPocao) {
    return;
  }

  for (let pocao of pocoesAkumatizadas) {
    image(
      imgPocao,
      pocao.x,
      pocao.y,
      pocao.largura,
      pocao.altura
    );
  }
}


// POMBOS VOANDO
function criarPombo() {
  let config = faseAtual.pombos;

  pombos.push({
    x: width + random(20, 180),
    y: random(config.yMin, config.yMax),
    largura: random(config.larguraMin, config.larguraMax),
    altura: random(config.alturaMin, config.alturaMax),
    velocidade: random(config.velocidadeMin, config.velocidadeMax),
    frame: floor(random(0, config.sprite.frames.length)),
    tempoFrame: millis(),
    velocidadeAnimacao: random(config.animacaoMin, config.animacaoMax)
  });
}

function atualizarEDesenharPombos() {
  let config = faseAtual.pombos;

  if (!config || !imgPombo) {
    return;
  }

  if (millis() - ultimoPombo >= config.intervalo) {
    criarPombo();
    ultimoPombo = millis();
  }

  let sprite = config.sprite;

  for (let i = pombos.length - 1; i >= 0; i--) {
    let pombo = pombos[i];

    pombo.x -= pombo.velocidade;

    if (millis() - pombo.tempoFrame >= pombo.velocidadeAnimacao) {
      pombo.frame++;

      if (pombo.frame >= sprite.frames.length) {
        pombo.frame = 0;
      }

      pombo.tempoFrame = millis();
    }

    let quadro = sprite.frames[pombo.frame];

    image(
      imgPombo,
      pombo.x,
      pombo.y,
      pombo.largura,
      pombo.altura,
      quadro.x,
      quadro.y,
      sprite.frameWidth,
      sprite.frameHeight
    );

    if (pombo.x + pombo.largura < 0) {
      pombos.splice(i, 1);
    }
  }
}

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

// MÚSICA DE FUNDO

// Começa a tocar (se já estiver tocando, não faz nada).
// Quando a música termina, ela recomeça sozinha por causa do loop.
function tocarMusica() {
  if (!musicaFundo) {
    return;
  }

  musicaFundo.volume = volumeMusica;

  if (musicaFundo.paused) {
    musicaFundo.play().catch(erro =>
      console.log("O navegador bloqueou a música:", erro)
    );
  }
}

// Para a música e volta para o começo
function pararMusica() {
  if (musicaFundo) {
    musicaFundo.pause();
    musicaFundo.currentTime = 0;
  }
}

// Começa a troca: a música da batalha entra baixinho e vai subindo,
// enquanto a de fundo vai baixando (por isso não começa do nada)
function iniciarMusicaBatalha() {
  if (!musicaBatalha) {
    return;
  }

  musicaBatalha.currentTime = 0;
  musicaBatalha.volume = 0;

  musicaBatalha.play().catch(erro =>
    console.log("O navegador bloqueou a música da batalha:", erro)
  );

  trocandoMusica = true;
  inicioTrocaMusica = millis();
}

// Ajusta os volumes a cada quadro enquanto a troca acontece
function atualizarTrocaMusica() {
  if (!trocandoMusica) {
    return;
  }

  let progresso = constrain(
    (millis() - inicioTrocaMusica) / duracaoTrocaMusica,
    0,
    1
  );

  musicaFundo.volume = volumeMusica * (1 - progresso);
  musicaBatalha.volume = volumeMusicaBatalha * progresso;

  // Fim da troca: a música de fundo já está no silêncio, então para
  if (progresso >= 1) {
    pararMusica();
    trocandoMusica = false;
  }
}

// Para a música da batalha e volta para o começo
function pararMusicaBatalha() {
  trocandoMusica = false;
  sumindoMusicaBatalha = false;

  if (musicaBatalha) {
    musicaBatalha.pause();
    musicaBatalha.currentTime = 0;
  }
}

// Quando a batalha acaba (vitória ou derrota), a música vai baixando até parar
function atualizarFimMusicaBatalha() {
  if (!musicaBatalha) {
    return;
  }

  // Começa a baixar assim que a batalha termina
  if (
    !executando &&
    batalhaFinal &&
    !sumindoMusicaBatalha &&
    !musicaBatalha.paused
  ) {
    sumindoMusicaBatalha = true;
    inicioSumirMusica = millis();
    volumeInicialSumir = musicaBatalha.volume;
  }

  if (!sumindoMusicaBatalha) {
    return;
  }

  let progresso = constrain(
    (millis() - inicioSumirMusica) / duracaoSumirMusica,
    0,
    1
  );

  musicaBatalha.volume = volumeInicialSumir * (1 - progresso);

  // Chegou no silêncio: para de vez
  if (progresso >= 1) {
    musicaBatalha.pause();
    musicaBatalha.currentTime = 0;
    sumindoMusicaBatalha = false;
  }
}

// Tela inicial
function desenharTelaInicial() {
  image(
    imgTelaInicial,
    0,
    0,
    800,
    600
  );

  if (
    mouseX > 263 &&
    mouseX < 537 &&
    mouseY > 378 &&
    mouseY < 456
  ) {
    noStroke();
    fill(255, 255, 255, 40);

    rect(
      268,
      382,
      264,
      69,
      35
    );

    cursor(HAND);

  } else {
    cursor(ARROW);
  }
}

// Tela de instruções
function desenharTelaInstrucoes() {
  background(0);

  image(imgTelaInicial, 0, 0, 800, 600);

  noStroke();
  fill(0, 0, 0, 130);
  rect(0, 0, 800, 600);

  if (fechandoInstrucoes) {
    escalaInstrucoes = max(0, escalaInstrucoes - 0.035);

    if (escalaInstrucoes <= 0) {
      escalaInstrucoes = 0;
      telaInstrucoes = false;

      tempoInicio = millis();
      cronometroIniciado = true;

      cursor(ARROW);
      return;
    }
  } else {
    escalaInstrucoes = min(1, escalaInstrucoes + 0.035);
  }

  push();
  translate(width / 2, height / 2);
  scale(escalaInstrucoes);
  imageMode(CENTER);
  image(imgTelaInstrucoes, 0, 0, 800, 600);
  pop();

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

// Draw
function draw() {
  if (!jogoPronto) {
    background(20, 10, 35);
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(24);
    text("Carregando aventura...", width / 2, height / 2);
    return;
  }

  // Troca suave entre a música de fundo e a da batalha
  atualizarTrocaMusica();

  // Fim da batalha: a música da batalha vai baixando até parar
  atualizarFimMusicaBatalha();
  if (cronometroIniciado && executando) {
    let tempoPassado = floor((millis() - tempoInicio) / 1000);
    let restante = tempoLimite - tempoPassado;

    if (restante <= 0) {
      cronometroIniciado = false;
      executando = false;
      resultadoFinal = null;
      restante = 0;
    }

    if (cronometroIniciado) {
      let minutos = floor(restante / 60);
      let segundos = restante % 60;

      push();
      fill(0, 0, 0, 170);
      noStroke();
      rect(15, height - 50, 100, 35, 8);

      fill(255);
      textAlign(CENTER, CENTER);
      textSize(22);
      text(nf(minutos, 2) + ":" + nf(segundos, 2), 65, height - 32);
      pop();
    }
  }

  if (telaInicial) {
    desenharTelaInicial();
  } else if (telaInstrucoes) {
    desenharTelaInstrucoes();
  } else if (telaNotificacao) {
    desenharNotificacao();
  } else if (telaMensagens) {
    desenharMensagens();
  } else if (executando) {
    desenharJogo();
  } else if (resultadoFinal === "vitoria") {
    desenharVitoria();
  } else {
    desenharGameOver();
  }

  // Desenha o cronômetro por cima do jogo
  if (cronometroIniciado && executando) {
    let restante = max(
      0,
      tempoLimite - floor((millis() - tempoInicio) / 1000)
    );

    push();
    fill(0, 0, 0, 170);
    noStroke();
    rect(15, height - 50, 100, 35, 8);

    fill(255);
    textAlign(CENTER, CENTER);
    textSize(22);
    text(
      nf(floor(restante / 60), 2) + ":" + nf(restante % 60, 2),
      65,
      height - 32
    );
    pop();
  }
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

// Game over
function desenharGameOver() {
  if (fundoGameOver === null) {
    fundoGameOver = get();
  }

  image(fundoGameOver, 0, 0, width, height);

  noStroke();
  fill(0, 0, 0, 130);
  rect(0, 0, width, height);

  // Animação de abertura
  if (!fechandoGameOver) {
    escalaGameOver += 0.035;

    if (escalaGameOver > 1) {
      escalaGameOver = 1;
    }
  }

  // Animação de fechamento
  if (fechandoGameOver) {
    escalaGameOver = max(0, escalaGameOver - 0.035);

    if (escalaGameOver === 0) {
      cursor(ARROW);

      if (!carregandoFase) {
        carregandoFase = true;

        reiniciarJogo().then(() => {
          fechandoGameOver = false;
        }).catch(erro => {
          console.error(erro);
          carregandoFase = false;
          fechandoGameOver = false;
        });
      }

      return;
    }
  }

  push();

  translate(width / 2, height / 2);
  scale(escalaGameOver);

  imageMode(CENTER);
  image(imgTelaGameOver, 0, 0, 800, 600);

  pop();

  // Efeito do botão
  if (
    escalaGameOver === 1 &&
    !fechandoGameOver &&
    mouseX > 220 &&
    mouseX < 575 &&
    mouseY > 398 &&
    mouseY < 487
  ) {
    noStroke();
    fill(255, 255, 255, 40);
    rect(226, 405, 342, 73, 40);

    cursor(HAND);
  } else {
    cursor(ARROW);
  }
}

// MENSAGEM DOS HÉROIS

// Ativa a notificação
function verificarMensagens() {
  if (
    faseAtual === fases.fase2 &&
    !mensagensExibidas &&
    !animacaoSaidaAtiva &&
    !carregandoFase &&
    executando &&
    xPortalSaida <= metadeFase2
  ) {
    mensagensExibidas = true;
    telaNotificacao = true;
    fundoMensagens = get();

    somNotificacao.currentTime = 0;
    somNotificacao.play().catch(erro => console.log(erro));
  }
}

// Desenha a notificação
function desenharNotificacao() {
  image(fundoMensagens, 0, 0, width, height);

  let largura = 420;
  let altura = largura * imgNotificacao.height / imgNotificacao.width;
  let x = (width - largura) / 2;
  let y = 20;

  image(imgNotificacao, x, y, largura, altura);

  push();
  textAlign(CENTER, CENTER);
  textSize(16);
  fill(255);
  stroke(0);
  strokeWeight(3);
  text("Clique para ler as mensagens", width / 2, y + altura + 15);
  pop();

  if (mouseSobreNotificacao()) {
    cursor(HAND);
  } else {
    cursor(ARROW);
  }
}

function mouseSobreNotificacao() {
  let largura = 420;
  let altura = largura * imgNotificacao.height / imgNotificacao.width;
  let x = (width - largura) / 2;
  let y = 20;

  return (
    mouseX > x &&
    mouseX < x + largura &&
    mouseY > y &&
    mouseY < y + altura + 30
  );
}

// Desenha as mensagens dos heróis
function desenharMensagens() {
  image(fundoMensagens, 0, 0, width, height);

  noStroke();
  fill(0, 0, 0, 130);
  rect(0, 0, width, height);

  if (!fechandoMensagens) {
    escalaMensagens += 0.035;

    if (escalaMensagens > 1) {
      escalaMensagens = 1;
    }
  }

  if (fechandoMensagens) {
    escalaMensagens = max(0, escalaMensagens - 0.035);

    if (escalaMensagens === 0) {
      telaMensagens = false;
      fechandoMensagens = false;
      fundoMensagens = null;
      cursor(ARROW);
      return;
    }
  }

  let altura = 580;
  let largura = altura * imgMensagens.width / imgMensagens.height;

  push();
  translate(width / 2, height / 2);
  scale(escalaMensagens);
  imageMode(CENTER);
  image(imgMensagens, 0, 0, largura, altura);
  pop();

  if (
    escalaMensagens === 1 &&
    !fechandoMensagens &&
    mouseSobreMensagens()
  ) {
    cursor(HAND);
  } else {
    cursor(ARROW);
  }
}

// Identifica o botão "Continuar aventura"
function mouseSobreMensagens() {
  return (
    mouseX > 326 &&
    mouseX < 535 &&
    mouseY > 459 &&
    mouseY < 495
  );
}

// Encerramento do jogo
function desenharVitoria() {
  finalVitoria.desenhar();
}

// Pontuação
function desenharPontuacao() {
  fill("#ffffff83");
  noStroke();

  rect(
    40,
    40,
    150,
    60
  );

  image(
    imgAkuma,
    45,
    45,
    50,
    50
  );

  fill("black");
  textSize(30);

  text(
    "x " + pontos,
    95,
    80
  );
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

// Abertura da fase
function desenharAbertura() {
  background(0);

  let tempo = millis() - inicioAbertura;
  let duracaoEntrada = 600;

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
  ultimoMeteoro = millis();
}


// BATALHA FINAL: PLATAFORMA, TRANSIÇÃO E ARENA

// Cria o asteroide da batalha.
// A colisão usa a superfície (superficieY do JSON) e a imagem é
// desenhada a partir do topo dela (y do JSON).
function criarPlataformaBatalha(p, imagem) {
  let superficie = p.superficieY ?? p.y;

  return {
    x: p.x,
    y: superficie,
    largura: p.largura,
    altura: p.y + p.altura - superficie,
    batalha: true,

    desenhar() {
      image(imagem, this.x, p.y, this.largura, p.altura);
    }
  };
}

// Chamada quando a personagem pisa no asteroide
function iniciarTransicaoBatalha() {
  if (batalhaFinal) {
    return;
  }

  batalhaFinal = true;
  emTransicao = true;
  inicioTransicao = millis();

  // Começa a trocar a música: a de fundo vai baixando e a da batalha vai subindo
  iniciarMusicaBatalha();

  // Fica só o asteroide no jogo
  let asteroide = plataformas.find(p => p.batalha);
  plataformas = [asteroide];

  // Os meteoros param de aparecer e os que estavam na tela somem
  meteoros = [];
  toques = 0;

  personagem.parar();
}

// Durante a transição, a tela mostra só a imagem
function desenharTransicao() {
  background(10, 5, 25);

  let tempo = millis() - inicioTransicao;

  let progresso = constrain(tempo / tempoCrescimentoTransicao, 0, 1);
  let escala = 1 - pow(1 - progresso, 3);

  if (escala > 0) {
    push();
    translate(width / 2, height / 2);
    scale(escala);
    imageMode(CENTER);
    image(imgTransicao, 0, 0, width, height);
    pop();
  }

  if (tempo >= duracaoTransicao) {
    iniciarArenaBatalha();
  }
}


// Fim da transição: prepara a arena e o vilão aparece
function iniciarArenaBatalha() {
  emTransicao = false;

  // O asteroide fica fixo e cobre a tela inteira
  let asteroide = plataformas[0];
  asteroide.x = 0;

  // Ladybella no lado esquerdo, em cima do asteroide
  personagem.x = 100;
  personagem.y = asteroide.y - personagem.altura;
  personagem.vy = 0;
  personagem.noChao = true;
  personagem.ultimoChao = millis();
  personagem.parar();

  // Na batalha a Ladybella usa os sprites com a cara mais brava.
  // (Quando uma fase nova é carregada, o carregarFase volta aos normais.)
  if (animacoesBatalha) {
    personagem.configurarAnimacoes(animacoesBatalha);
  }

  // O vilão aparece na arena
  if (batalha) {
    batalha.iniciar();
  }
}

// Na arena o cenário fica parado e as setas movem a personagem pela tela
function moverNaArena() {
  if (keyIsDown(LEFT_ARROW)) {
    personagem.olharParaEsquerda();
    personagem.correr();
    personagem.x -= velocidadeCenario;

  } else if (keyIsDown(RIGHT_ARROW)) {
    personagem.olharParaDireita();
    personagem.correr();
    personagem.x += velocidadeCenario;

  } else {
    personagem.parar();
  }

  personagem.x = constrain(
    personagem.x,
    0,
    width - personagem.largura
  );
}


// Movimentação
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

function moverEspinhosEsquerda() {
  for (let espinho of espinhos) {
    espinho.x -= velocidadeCenario;
  }
}

function moverEspinhosDireita() {
  for (let espinho of espinhos) {
    espinho.x += velocidadeCenario;
  }
}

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

// Sentimonstros
function desenharMonstros() {
  for (let monstro of monstros) {
    monstro.desenhar();
  }
}

function verificarColisaoMonstros() {
  if (
    (faseAtual !== fases.fase1 &&
     faseAtual !== fases.fase2) ||
    animacaoSaidaAtiva
  ) {
    return;
  }

  for (let monstro of monstros) {
    let colidiu = monstro.verificarColisao(personagem);

    if (colidiu && monstro.solido) {
      let deslocamento = monstro.calcularBloqueio(personagem);
      
      for (let lista of [
        plataformas,
        itens,
        obstaculos,
        espinhos,
        monstros,
        pocoesAkumatizadas
      ]) {
        for (let elemento of lista) {
          elemento.x += deslocamento;
        }
      }
      
      xPortalSaida += deslocamento;
    }

    if (
      colidiu &&
      millis() - tempoUltimaColisaoMonstro >=
      intervaloInvulnerabilidadeMonstro
    ) {
      vidas--;

      tempoUltimaColisaoMonstro = millis();

      console.log("Vidas restantes:", vidas);

      if (vidas <= 0) {
        vidas = 0;
        executando = false;
        return;
      }

      break;
    }
  }
}

// Colisão com espinhos
function verificarColisaoEspinhos() {
  if (
    (faseAtual !== fases.fase1 &&
     faseAtual !== fases.fase2) ||
    animacaoSaidaAtiva
  ) {
    return;
  }

  for (let espinho of espinhos) {
    let colisao = personagem.checarColisao(espinho, 35);

    if (colisao === 0) {
      continue;
    }

    // Colisão sólida
    if (colisao === 1) {
      personagem.pisarNoChao(espinho);

    } else if (colisao === 2) {
      personagem.baterCabeca(espinho);

    } else if (colisao === 5) {
      let centroPersonagem = personagem.x + personagem.largura / 2;
      let centroEspinho = espinho.x + espinho.largura / 2;

      let deslocamento;

      if (centroPersonagem < centroEspinho) {
        deslocamento = personagem.x + personagem.largura - 35 - espinho.x;
      } else {
        deslocamento = personagem.x + 35 - (espinho.x + espinho.largura);
      }

      for (let lista of [
        plataformas,
        itens,
        obstaculos,
        espinhos,
        monstros,
        pocoesAkumatizadas
      ]) {
        for (let elemento of lista) {
          elemento.x += deslocamento;
        }
      }

      xPortalSaida += deslocamento;
    }

    // Perda de vida
    if (
      millis() - tempoUltimaColisaoEspinho >= intervaloInvulnerabilidade
    ) {
      vidas--;
      tempoUltimaColisaoEspinho = millis();

      console.log("Vidas restantes:", vidas);

      if (vidas <= 0) {
        vidas = 0;
        executando = false;
        return;
      }
    }
  }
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

// DESENHO DO JOGO

function desenharJogo() {
  // Transição entre fases: tela escurecendo ou preta enquanto a fase carrega
  if (
    transicaoFase === "escurecendo" ||
    transicaoFase === "carregando"
  ) {
    desenharEscurecerFase();
    return;
  }

  if (carregandoFase) {
    desenharCarregando();
    return;
  }

  if (aberturaAtiva) {
    desenharAbertura();
    return;
  }

  // Transição para a batalha: só a imagem aparece, o jogo fica parado
  if (emTransicao) {
    desenharTransicao();
    return;
  }

  background(220);

  image(
    imgCenario,
    0,
    0
  );

  desenharPontuacao();

  // ATUALIZA A LENTIDÃO DAS POÇAS
  atualizarLentidaoPocao();

  // ANIMAÇÃO DA PERSONAGEM SAINDO DO PORTAL

  if (animacaoSaidaAtiva) {
    personagem.x += velocidadeSaidaPersonagem;

    if (personagem.x >= xFinalChegada) {
      personagem.x = xFinalChegada;

      animacaoSaidaAtiva = false;

      personagem.parar();
    }
  }

  // MOVIMENTAÇÃO NA ARENA DA BATALHA FINAL

  if (batalhaFinal) {
    moverNaArena();

  // MOVIMENTAÇÃO PARA ESQUERDA

  } else if (!animacaoSaidaAtiva && keyIsDown(LEFT_ARROW)) {
    personagem.olharParaEsquerda();
    personagem.correr();

    moverDireita(plataformas);
    moverDireita(itens);
    moverDireita(pocoesAkumatizadas);

    moverEspinhosDireita();

    moverObstaculosDireita();
    moverMonstrosDireita();

    if (
      faseAtual === fases.fase1 ||
      faseAtual === fases.fase2
    ) {
      xPortalSaida += velocidadeCenario;
    }

  // MOVIMENTAÇÃO PARA DIREITA

  } else if (!animacaoSaidaAtiva && keyIsDown(RIGHT_ARROW)) {
    personagem.olharParaDireita();
    personagem.correr();

    moverEsquerda(plataformas);
    moverEsquerda(itens);
    moverEsquerda(pocoesAkumatizadas);

    moverEspinhosEsquerda();

    moverObstaculosEsquerda();
    moverMonstrosEsquerda();

    if (
      faseAtual === fases.fase1 ||
      faseAtual === fases.fase2
    ) {
      xPortalSaida -= velocidadeCenario;
    }

  } else if (!animacaoSaidaAtiva) {
    personagem.parar();
  }

  // Aplica gravidade somente depois da animação.
  if (!animacaoSaidaAtiva) {
    personagem.aplicarGravidade();
  }

  personagem.noChao = false;

  if (personagem.y > height) {
    executando = false;
    return;
  }

  // COLISÃO COM ITENS
  if (!animacaoSaidaAtiva) {
    for (let i = 0; i < itens.length; i++) {
      if (personagem.checarColisao(itens[i])) {
        itens.splice(i, 1);
        pontos++;
        i--;
      }
    }
  }

  // COLISÃO COM PLATAFORMAS
  if (!animacaoSaidaAtiva) {
    for (let plataforma of plataformas) {
      let colisao = personagem.checarColisao(plataforma);

      if (colisao == 1) {
        personagem.pisarNoChao(plataforma);

        // Pisou no asteroide: começa a batalha final
        if (plataforma.batalha && !batalhaFinal) {
          iniciarTransicaoBatalha();
        }
      } else if (colisao == 2) {
        personagem.baterCabeca(plataforma);
      }
    }
  }

  // COLISÃO COM OBSTÁCULOS
  if (!animacaoSaidaAtiva) {
    for (let obstaculo of obstaculos) {
      
      // COLISÕES PERSONALIZADAS
      if (obstaculo.colisoes) {

        let bloqueouMovimento = false;

        for (let c of obstaculo.colisoes) {

          let area = {
            x: obstaculo.x + c.x,
            y: obstaculo.y + c.y,
            largura: c.largura,
            altura: c.altura
          };

          let colisao = personagem.checarColisao(area, 65);

          if (colisao == 1) {
            personagem.pisarNoChao(area);

          } else if (colisao == 2) {
            personagem.baterCabeca(area);

          } else if (colisao == 5 && !bloqueouMovimento) {

            if (keyIsDown(RIGHT_ARROW)) {
              moverDireita(plataformas);
              moverDireita(itens);
              moverEspinhosDireita();
              moverObstaculosDireita();
              moverMonstrosDireita();

              xPortalSaida += velocidadeCenario;
              bloqueouMovimento = true;

            } else if (keyIsDown(LEFT_ARROW)) {
              moverEsquerda(plataformas);
              moverEsquerda(itens);
              moverEspinhosEsquerda();
              moverObstaculosEsquerda();
              moverMonstrosEsquerda();

              xPortalSaida -= velocidadeCenario;
              bloqueouMovimento = true;
            }
          }
        }

        continue;
      }

      // COLISÃO NORMAL DOS OBSTÁCULOS
      let colisao = personagem.checarColisao(obstaculo, 35);

      if (colisao == 1) {
        personagem.pisarNoChao(obstaculo);

      } else if (colisao == 2) {
        personagem.baterCabeca(obstaculo);

      } else if (colisao == 5) {

        if (keyIsDown(RIGHT_ARROW)) {
          moverDireita(plataformas);
          moverDireita(itens);
          moverDireita(pocoesAkumatizadas);

          moverEspinhosDireita();

          moverObstaculosDireita();
          moverMonstrosDireita();

          if (
            faseAtual === fases.fase1 ||
            faseAtual === fases.fase2
          ) {
            xPortalSaida += velocidadeCenario;
          }

        } else if (keyIsDown(LEFT_ARROW)) {
          moverEsquerda(plataformas);
          moverEsquerda(itens);
          moverEsquerda(pocoesAkumatizadas);

          moverEspinhosEsquerda();

          moverObstaculosEsquerda();
          moverMonstrosEsquerda();

          if (
            faseAtual === fases.fase1 ||
            faseAtual === fases.fase2
          ) {
            xPortalSaida -= velocidadeCenario;
          }
        }
      }
    }
  }

  // METEOROS - FASE 3 (param quando a batalha final começa)

  if (
    !animacaoSaidaAtiva &&
    !batalhaFinal &&
    faseAtual === fases.fase3 &&
    faseAtual.rajadas?.ativo
  ) {
    atualizarMeteoros();

    if (!executando) {
      return;
    }
  }

  // COLISÃO COM ESPINHOS
  verificarColisaoEspinhos();

  if (!executando) {
    return;
  }

  // DESENHA OS POMBOS
  atualizarEDesenharPombos();

  // DESENHA PLATAFORMAS
  for (let plataforma of plataformas) {
    plataforma.desenhar();
  }

  // DESENHA AS POÇAS SOBRE AS PLATAFORMAS
  desenharPocoesAkumatizadas();

  // DESENHA ITENS
  for (let item of itens) {
    item.desenhar();
  }

  // DESENHA OBSTÁCULOS
  for (let obstaculo of obstaculos) {
    obstaculo.desenhar();
  }

  // DESENHA ESPINHOS
  for (let espinho of espinhos) {
    espinho.desenhar();
  }

  // SENTIMONSTROS
  desenharMonstros();

  verificarColisaoMonstros();

  if (!executando) {
    return;
  }

  // DESENHA OS METEOROS (fase 3)
  if (
    faseAtual === fases.fase3 &&
    faseAtual.rajadas?.ativo
  ) {
    desenharMeteoros();
  }

  // METEOROS E VIDAS
  if (
  faseAtual === fases.fase1 ||
  faseAtual === fases.fase2 ||
  faseAtual === fases.fase3
  ) {
  desenharVidas();
  }

  if (
    faseAtual === fases.fase2 ||
    faseAtual === fases.fase3
  ) {
    desenharVidas();
  }

  // PORTAL DE SAÍDA
  if (
    faseAtual === fases.fase1 ||
    faseAtual === fases.fase2
  ) {
    desenharPortal();
    verificarColisaoPortal();
  }

  // PORTAL DE CHEGADA
  desenharPortalChegada();

  // VILÃO DA BATALHA FINAL
  let batalhaAcabou = false;

  if (batalhaFinal && batalha) {
    // Devolve quantos projéteis do vilão acertaram a Ladybella (0 ou 1).
    // Funciona como nos meteoros: cada acerto é um "toque" e
    // "colisoesParaPerderVida" toques tiram uma vida.
   let acertos = batalha.atualizar(personagem);

if (acertos > 0) {
  vidas -= acertos;

  if (vidas <= 0) {
    vidas = 0;
    executando = false;
  }
}

    batalhaAcabou = batalha.terminou();

    batalha.desenhar(personagem);
  }

  // PERSONAGEM
  personagem.desenhar();

  // TRANSIÇÃO ENTRE FASES: tela clareando por cima de tudo
  desenharClarearFase();
  verificarMensagens();

  // O vilão foi derrotado: inicia a purificação
  if (batalhaAcabou) {
    finalVitoria.iniciar(pontos);
    resultadoFinal = "vitoria";
    executando = false;
  }
}

// TECLADO
function keyPressed() {
  if (!executando && resultadoFinal === "vitoria") {
    return;
  }

  if (telaNotificacao || telaMensagens) {
    return;
  }

  if (!executando && (key === "Enter" || keyCode === ENTER)) {
    reiniciarJogo();
    return;
  }

  if (aberturaAtiva) {
    if (millis() - inicioAbertura > 800) {
      fecharAbertura();
    }
    return;
  }

  if (
    !telaInicial &&
    !telaInstrucoes &&
    executando &&
    !animacaoSaidaAtiva &&
    !emTransicao
  ) {
    // Seta para cima: pular
    if (key === "ArrowUp" || keyCode === UP_ARROW) {
      personagem.pular();
    }

    // Espaço: atacar
    if (key === " " || keyCode === 32) {
      personagem.atacar();
    }

    // Teclas de teste da batalha
    if (batalhaFinal && batalha) {
      batalha.testarTecla(key);
    }
  }
}


// CLIQUES
function mousePressed() {
  if (telaNotificacao) {
    if (mouseSobreNotificacao()) {
      telaNotificacao = false;
      telaMensagens = true;
      escalaMensagens = 0;
      cursor(ARROW);
    }
    return;
  }

  if (telaMensagens) {
    if (
      escalaMensagens === 1 &&
      !fechandoMensagens &&
      mouseSobreMensagens()
    ) {
      fechandoMensagens = true;
    }
    return;
  }
  if (carregandoFase) {
    return;
  }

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

      // O navegador só deixa tocar som depois de um clique do jogador
      tocarMusica();
    }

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

} else if (!executando && resultadoFinal === "vitoria") {
    finalVitoria.clicar();

  } else if (!executando) {
    if (
      escalaGameOver === 1 &&
      !fechandoGameOver &&
      mouseX > 220 &&
      mouseX < 575 &&
      mouseY > 398 &&
      mouseY < 487
    ) {
      fechandoGameOver = true;
    }
  }
}

// METEOROS
function criarMeteoro() {
  meteoros.push({
    x: width,
    y: random(posicoesMeteoros),
    largura: larguraMeteoro,
    altura: alturaMeteoro,
    velocidade: random(velocidadesMeteoros)
  });
}


function atualizarMeteoros() {
  if (
    millis() - ultimoMeteoro >=
    intervaloMeteoro
  ) {
    criarMeteoro();
    ultimoMeteoro = millis();
  }

  for (
    let i = meteoros.length - 1;
    i >= 0;
    i--
  ) {
    let meteoro = meteoros[i];

    meteoro.x -= meteoro.velocidade;

    let colidiu =
      personagem.x <
        meteoro.x + meteoro.largura &&
      personagem.x + personagem.largura >
        meteoro.x &&
      personagem.y <
        meteoro.y + meteoro.altura &&
      personagem.y + personagem.altura >
        meteoro.y;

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

    } else if (
      meteoro.x + meteoro.largura < 0
    ) {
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


// REINICIAR JOGO
async function reiniciarJogo() {
  await carregarFase(fases.fase1);

  escalaGameOver = 0;
  fundoGameOver = null;

  cronometroIniciado = false;
  tempoInicio = 0;

  resultadoFinal = null;
  finalVitoria.reiniciar();

  personagem.x =
    fases.fase1.personagem.xInicial;

  personagem.y =
    fases.fase1.personagem.yInicial;

  personagem.largura =
    fases.fase1.personagem.largura;

  personagem.altura =
    fases.fase1.personagem.altura;

  personagem.vx = 0;
  personagem.vy = 0;

  personagem.noChao = false;

  personagem.olharParaDireita();

  pontos = 0;
  vidas = 5;
  toques = 0;
  meteoros = [];

  portalChegadaAtivo = false;
  portalChegadaFrame = 0;
  portalChegadaTempo = 0;

  animacaoSaidaAtiva = false;
  xFinalChegada = 0;

  batalhaFinal = false;
  emTransicao = false;

  transicaoFase = "nenhuma";
  quadroTransicaoFase = 0;
  proximaFaseTransicao = null;

  tempoUltimaColisaoEspinho =
    millis() - intervaloInvulnerabilidade;

  tempoUltimaColisaoMonstro =
    millis() - intervaloInvulnerabilidadeMonstro;

  executando = true;
  carregandoFase = false;
  aberturaAtiva = false;

  telaInicial = true;
  telaInstrucoes = false;

  escalaInstrucoes = 0;
  fechandoInstrucoes = false;

  telaNotificacao = false;
  telaMensagens = false;
  mensagensExibidas = false;
  escalaMensagens = 0;
  fechandoMensagens = false;
  fundoMensagens = null;

  // Para a música da batalha e volta a tocar a de fundo
  pararMusicaBatalha();
  tocarMusica();
}