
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

    this.forcaPulo = -20;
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

    this.y += this.vy;
    this.vy += GRAVIDADE;

    if (this.vy !== 0) {
      this.noChao = false;
    }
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
    this.vy = this.forcaPulo;
    this.noChao = false;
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

  checarColisao(outro, margem = 0) {
    let resultado = 0;

    let xColisao = this.x + margem;
    let larguraColisao = this.largura - margem * 2;

    let colide =
      this.y + this.altura > outro.y &&
      this.y < outro.y + outro.altura &&
      xColisao < outro.x + outro.largura &&
      xColisao + larguraColisao > outro.x;

    if (colide) {
      let overlapLeft =
        xColisao + larguraColisao - outro.x;

      let overlapRight =
        outro.x + outro.largura - xColisao;

      let overlapTop =
        this.y + this.altura - outro.y;

      let overlapBottom =
        outro.y + outro.altura - this.y;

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
