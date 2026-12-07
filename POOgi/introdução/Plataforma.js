class Plataforma {
  constructor(x, y, largura, altura, n, img) {
    this.x = x;
    this.y = y;
    this.largura = largura;
    this.larguraImg = largura;
    this.altura = altura;
    this.n = n;
    this.img = img;

    this.img.resize(largura, altura);

    this.cor = "#FFFFFF";
  }

  moverDireita() {
    this.x += 5;
  }

  moverEsquerda() {
    this.x -= 5;
  }

  setCor(novaCor) {
    this.cor = novaCor;
  }

  desenhar() {
    fill(this.cor);

    // for (let i = 0; i < this.n; i++) {
    //   image(this.img, this.x + i * this.larguraImg, this.y);
    // }
    image(this.img, this.x, this.y, this.largura, this.altura);
  }
}