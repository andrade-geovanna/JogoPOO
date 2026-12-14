class FinalVitoria {
  constructor(imgPurificacao, imgVitoria, imgBorboleta) {
    this.imgPurificacao = imgPurificacao;
    this.imgVitoria = imgVitoria;
    this.imgBorboleta = imgBorboleta;

    this.reiniciar();
  }

  reiniciar() {
    this.etapa = "purificacao";
    this.escala = 0;
    this.fundo = null;
    this.borboletas = [];
    this.inicioAnimacao = 0;
  }

  iniciar(quantidade) {
    this.reiniciar();
    this.fundo = get();
    this.quantidade = quantidade;
  }

  criarBorboletas() {
  this.borboletas = [];

  let quantidade = Math.max(40, Number(this.quantidade) || 0);

  for (let i = 0; i < quantidade; i++) {
    this.borboletas.push({
      x: random(40, width - 40),
      y: random(-150, 100),
      tamanho: random(35, 75),
      velocidade: random(2, 4),
      fase: random(0, TWO_PI)
    });
  }
  this.inicioAnimacao = millis();
  }

  desenharBorboletas() {
  push();

  noTint();
  imageMode(CENTER);

  for (let borboleta of this.borboletas) {
    borboleta.y += borboleta.velocidade;

    let x = borboleta.x +
      sin(frameCount * 0.04 + borboleta.fase) * 30;

    let asas = 0.35 + 0.65 *
      abs(sin(frameCount * 0.18 + borboleta.fase));

    let altura = borboleta.tamanho *
      this.imgBorboleta.height /
      this.imgBorboleta.width;

    image(
      this.imgBorboleta,
      x,
      borboleta.y,
      borboleta.tamanho * asas,
      altura
    );
  }

  pop();

  this.borboletas = this.borboletas.filter(
    borboleta => borboleta.y < height + 80
  );

  if (
    this.borboletas.length === 0 &&
    millis() - this.inicioAnimacao > 1500
  ) {
    this.etapa = "vitoria";
    this.escala = 0;
  }
}

  desenharJanela(img) {
    let largura = 800;
    let altura = largura * img.height / img.width;

    push();

    translate(width / 2, height / 2);
    scale(this.escala);
    imageMode(CENTER);

    image(img, 0, 0, largura, altura);

    pop();
  }

  areaBotao() {
    let purificacao = this.etapa === "purificacao";

    let img = purificacao
      ? this.imgPurificacao
      : this.imgVitoria;

    let largura = 800;
    let altura = largura * img.height / img.width;

    let x = (width - largura) / 2;
    let y = (height - altura) / 2;

    return {
      x: x + largura * (purificacao ? 0.295 : 0.26),
      y: y + altura * (purificacao ? 0.74 : 0.71),
      largura: largura * (purificacao ? 0.41 : 0.48),
      altura: altura * (purificacao ? 0.12 : 0.16)
    };
  }

  mouseSobreBotao() {
    let botao = this.areaBotao();

    return (
      mouseX > botao.x &&
      mouseX < botao.x + botao.largura &&
      mouseY > botao.y &&
      mouseY < botao.y + botao.altura
    );
  }

  desenhar() {
    if (this.fundo === null) {
      return;
    }

    image(this.fundo, 0, 0, width, height);

    noStroke();
    fill(0, 0, 0, 150);
    rect(0, 0, width, height);

    cursor(ARROW);

    // Janela de purificação
    if (this.etapa === "purificacao") {
      this.escala = min(1, this.escala + 0.035);

      this.desenharJanela(this.imgPurificacao);
    }

    // Fecha a janela de purificação
    else if (this.etapa === "fechandoPurificacao") {
      this.escala = max(0, this.escala - 0.035);

      this.desenharJanela(this.imgPurificacao);

      if (this.escala === 0) {
        this.criarBorboletas();
        this.etapa = "borboletas";
      }
    }

    // Animação das borboletas
    else if (this.etapa === "borboletas") {
      push();
      noTint();
      imageMode(CORNER);
      image(this.imgFundoBorboletas, 0, 0, width, height);
      pop();

      this.desenharBorboletas();
    }
    // Janela de vitória
    else if (this.etapa === "vitoria") {
      this.escala = min(1, this.escala + 0.035);

      this.desenharJanela(this.imgVitoria);
    }

    // Fecha a janela de vitória
    else if (this.etapa === "fechandoVitoria") {
      this.escala = max(0, this.escala - 0.035);

      this.desenharJanela(this.imgVitoria);

      if (this.escala === 0 && !carregandoFase) {
        carregandoFase = true;

        reiniciarJogo().catch(erro => {
          console.error(erro);
          carregandoFase = false;
          this.etapa = "vitoria";
        });
      }
    }

    // Efeito ao passar o mouse sobre o botão
    if (
      this.escala === 1 &&
      (this.etapa === "purificacao" ||
       this.etapa === "vitoria") &&
      this.mouseSobreBotao()
    ) {
      let botao = this.areaBotao();

      noStroke();
      fill(255, 255, 255, 40);

      rect(
        botao.x,
        botao.y,
        botao.largura,
        botao.altura,
        40
      );

      cursor(HAND);
    }
  }

  clicar() {
    if (this.escala !== 1 || !this.mouseSobreBotao()) {
      return;
    }

    if (this.etapa === "purificacao") {
      this.etapa = "fechandoPurificacao";
    }

    else if (this.etapa === "vitoria") {
      this.etapa = "fechandoVitoria";
    }
  }
}