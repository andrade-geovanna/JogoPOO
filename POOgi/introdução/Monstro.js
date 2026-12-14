// MONSTRO.JS
// Tudo que é dos Sentimonstros fica neste arquivo:
//   - a lista de monstros e a imagem padrão do Sentimonstro
//   - o controle de colisão (tempo de invulnerabilidade)
//   - a classe Monstro
//   - as funções que movem, desenham e checam a colisão dos monstros
//
// O carregamento dos monstros a partir do JSON da fase continua no
// carregarFase() do Sketch.js, junto com o dos outros elementos da fase.

// LISTA E IMAGEM DOS SENTIMONSTROS
let monstros = [];
let imgSentimonstro;

// Controle de colisão com Sentimonstros
let tempoUltimaColisaoMonstro = 0;
let intervaloInvulnerabilidadeMonstro = 1000;

class Monstro {
  constructor(x, y, largura, altura, imagem, config = {}) {
    this.x = x;
    this.y = y;
    this.largura = largura;
    this.altura = altura;
    this.imagem = imagem;

    // Configurações da animação
    this.frame = 0;
    this.totalFrames = config.totalFrames ?? 8;
    this.tempoAnimacao = 0;
    this.velocidadeAnimacao = config.velocidadeAnimacao ?? 100;

    this.frameLargura = config.frameLargura ?? 313;
    this.frameAltura = config.frameAltura ?? 600;
    this.colunas = config.colunas ?? 4;

    // Configurações da movimentação
    this.velocidade = config.velocidade ?? 0;
    this.amplitude = config.amplitude ?? 0;
    this.distanciaPercorrida = 0;
    this.direcao = 1;

    // Margem da colisão
    this.margem = config.margem ?? 0;
    this.solido = config.solido ?? false;
  }

  mover() {
    if (this.velocidade === 0) {
      return;
    }

    let movimento = this.velocidade * this.direcao;

    this.x += movimento;
    this.distanciaPercorrida += movimento;

    if (this.distanciaPercorrida >= this.amplitude) {
      this.direcao = -1;
    }

    if (this.distanciaPercorrida <= 0) {
      this.direcao = 1;
    }
  }

  animar() {
    if (millis() - this.tempoAnimacao > this.velocidadeAnimacao) {
      this.frame = (this.frame + 1) % this.totalFrames;
      this.tempoAnimacao = millis();
    }
  }

  desenhar() {
    this.mover();
    this.animar();

    let coluna = this.frame % this.colunas;
    let linha = Math.floor(this.frame / this.colunas);

    push();

    translate(this.x + this.largura / 2, this.y);

    if (this.direcao === -1) {
      scale(-1, 1);
    }

    image(
      this.imagem,
      -this.largura / 2,
      0,
      this.largura,
      this.altura,
      coluna * this.frameLargura,
      linha * this.frameAltura,
      this.frameLargura,
      this.frameAltura
    );

    pop();
  }

  verificarColisao(personagem) {
  let esquerda = personagem.x + this.margem;
  let direita = personagem.x + personagem.largura - this.margem;

  let colidiu =
    direita > this.x &&
    esquerda < this.x + this.largura &&
    personagem.y + personagem.altura > this.y &&
    personagem.y < this.y + this.altura;

  return colidiu;
}

calcularBloqueio(personagem) {
  if (!this.solido || !this.verificarColisao(personagem)) {
    return 0;
  }

  let centroPersonagem = personagem.x + personagem.largura / 2;
  let centroMonstro = this.x + this.largura / 2;

  if (centroPersonagem < centroMonstro) {
    return personagem.x + personagem.largura
      - this.margem - this.x;
  }

  return personagem.x + this.margem
    - (this.x + this.largura);
}
}

// MOVIMENTAÇÃO DO CENÁRIO (os monstros acompanham o cenário)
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