class Animacao {
  constructor(mapeamento, sprites) {
    this.mapeamento = mapeamento;
    this.sprites = sprites;

    this.frameAtual = 0;
    this.ultimoTempo = 0;
    this.intervalo = 100;
  }

  avancarFrame() {
    let atual = millis();

    if (atual - this.ultimoTempo >= this.intervalo) {
      this.frameAtual++;

      if (this.frameAtual >= this.mapeamento.frames.length) {
        this.frameAtual = 0;
      }

      this.ultimoTempo = atual;
    }
  }

  reiniciar() {
    this.frameAtual = 0;
    this.ultimoTempo = millis();
  }

  desenhar(x, y, largura, altura, olhandoDireita = true) {
    let quadro = this.mapeamento.frames[this.frameAtual];

    if (!quadro || !this.sprites) {
      return;
    }

    if (olhandoDireita) {
      image(
        this.sprites,
        x,
        y,
        largura,
        altura,
        quadro.x,
        quadro.y,
        this.mapeamento.frameWidth,
        this.mapeamento.frameHeight
      );
    } else {
      push();

      translate(x + largura, y);
      scale(-1, 1);

      image(
        this.sprites,
        0,
        0,
        largura,
        altura,
        quadro.x,
        quadro.y,
        this.mapeamento.frameWidth,
        this.mapeamento.frameHeight
      );

      pop();
    }
  }
}