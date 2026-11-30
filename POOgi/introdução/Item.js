
class Item {
  constructor(x, y, largura, altura, img) {
    this.x = x;
    this.y = y;
    this.largura = largura;
    this.altura = altura;
    this.img = img;

  }

  desenhar() {
    image(this.img, this.x, this.y, this.largura, this.altura);
  }

  moverDireita() {
    this.x += 5;
  }

  moverEsquerda() {
    this.x -= 5;
  }
}