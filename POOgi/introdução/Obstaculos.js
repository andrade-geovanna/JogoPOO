class Obstaculos {
  constructor(x, y, largura, altura, imagem) {
    this.x = x;
    this.y = y;
    this.largura = largura;
    this.altura = altura;
    this.imagem = imagem;

    this.colisaoX = x + largura * 0.40;
    this.colisaoLargura = largura * 0.45;
  }

  desenhar() {
  image(
    this.imagem,
    this.x,
    this.y,
    this.largura,
    this.altura
  );

  // Mostrar a área de colisão
  noFill();
  stroke(255, 0, 0);
  rect(
    this.colisaoX,
    this.colisaoY,
    this.colisaoLargura,
    this.colisaoAltura
  );
  noStroke();
}
}