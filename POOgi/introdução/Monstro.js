
class Monstro {
  constructor(x, y, largura, altura, imagem) {
    this.x = x;
    this.y = y;
    this.largura = largura;
    this.altura = altura;
    this.imagem = imagem;

    this.frame = 0;
    this.totalFrames = 8;
    this.tempoAnimacao = 0;
    this.velocidadeAnimacao = 100;

    this.frameLargura = 313;
    this.frameAltura = 600;
  }

  animar() {
    if (millis() - this.tempoAnimacao > this.velocidadeAnimacao) {
      this.frame = (this.frame + 1) % this.totalFrames;
      this.tempoAnimacao = millis();
    }
  }

  desenhar() {
    this.animar();

    let coluna = this.frame % 4;
    let linha = Math.floor(this.frame / 4);

    image(
      this.imagem,
      this.x,
      this.y,
      this.largura,
      this.altura,
      coluna * this.frameLargura,
      linha * this.frameAltura,
      this.frameLargura,
      this.frameAltura
    );
  }

  verificarColisao(personagem) {
    let colidiu =
      personagem.x + personagem.largura > this.x &&
      personagem.x < this.x + this.largura &&
      personagem.y + personagem.altura > this.y &&
      personagem.y < this.y + this.altura;

    if (colidiu) {
      // Se a Ladybug estiver vindo pela esquerda
      if (personagem.x < this.x) {
        personagem.x = this.x - personagem.largura;
      } 
      // Se estiver vindo pela direita
      else {
        personagem.x = this.x + this.largura;
      }

      // Impede que ela continue avançando
      personagem.vx = 0;
    }

    return colidiu;
  }
}
