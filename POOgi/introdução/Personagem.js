class Personagem {
  constructor(x, y, largura, altura, imagem) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.largura = largura;
    this.altura = altura;

    this.noChao = false;
    this.olhandoDireita = true;

    this.imagem = imagem;
  }

  olharParaDireita() {
    this.olhandoDireita = true;
  }

  olharParaEsquerda() {
    this.olhandoDireita = false;
  }

  correr() {
    // Sem animação por enquanto.
  }

  parar() {
    // A imagem única da Ladybug permanece na tela.
  }

  aplicarGravidade() {
    const GRAVIDADE = 0.8;

    this.y = this.y + this.vy;
    this.vy = this.vy + GRAVIDADE;
  }

  pisarNoChao(plataforma) {
    this.y = plataforma.y - this.altura;
    this.vy = 0;
    this.noChao = true;
  }

  baterCabeca(plataforma) {
    this.y = plataforma.y + plataforma.altura;
    this.vy = 0;
  }

  pular() {
    if (this.noChao) {
      this.vy = -20;
      this.noChao = false;
    }
  }

  desenhar() {
    push();

    if (this.olhandoDireita) {
      image(
        this.imagem,
        this.x,
        this.y,
        this.largura,
        this.altura
      );
    } else {
      translate(this.x + this.largura, this.y);
      scale(-1, 1);

      image(
        this.imagem,
        0,
        0,
        this.largura,
        this.altura
      );
    }

    pop();
  }

  checarColisao(outro) {
    let resultado = 0;

    let colide =
      this.y + this.altura > outro.y &&
      this.y < outro.y + outro.altura &&
      this.x < outro.x + outro.largura &&
      this.x + this.largura > outro.x;

    if (colide) {
      let overlapLeft = this.x + this.largura - outro.x;
      let overlapRight = outro.x + outro.largura - this.x;
      let overlapTop = this.y + this.altura - outro.y;
      let overlapBottom = outro.y + outro.altura - this.y;

      let minOverlap = Math.min(
        overlapBottom,
        overlapLeft,
        overlapRight,
        overlapTop
      );

      if (minOverlap === overlapTop && this.vy > 0) {
        resultado = 1;
      } else if (minOverlap === overlapBottom && this.vy < 0) {
        resultado = 2;
      } else {
        resultado = 5;
      }
    }

    return resultado;
  }
}