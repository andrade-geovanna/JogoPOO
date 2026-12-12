class Personagem {
  constructor(x, y, largura, altura, animacoes) {
    this.x = x;
    this.y = y;

    this.vx = 0;
    this.vy = 0;

    this.largura = largura;
    this.altura = altura;

    this.noChao = false;
    this.ultimoChao = 0;

    this.olhandoDireita = true;

    this.forcaPulo = -20;

    this.maxPulos = 2;
    this.pulosFeitos = 0;

    this.animacoes = animacoes;
    this.animacaoAtual = null;

    this.atacando = false;
    this.inicioAtaque = 0;

    this.correndo = false;
    this.inicioMovimento = 0;
  }

  olharParaDireita() {
    this.olhandoDireita = true;
  }

  olharParaEsquerda() {
    this.olhandoDireita = false;
  }

  correr() {
    if (!this.correndo) {
      this.inicioMovimento = millis();
    }

    this.correndo = true;
  }

  parar() {
    this.correndo = false;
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

    this.ultimoChao = millis();
  }

  baterCabeca(plataforma) {
    this.y = plataforma.y + plataforma.altura;
    this.vy = 0;
  }

  pular() {
    let noChaoRecente =
      this.noChao || millis() - this.ultimoChao <= 100;

    if (noChaoRecente) {
      // Está no chão: zera a contagem
      this.pulosFeitos = 0;

    } else if (this.pulosFeitos === 0) {
      // Caiu de uma plataforma sem pular: já conta como 1 pulo usado
      this.pulosFeitos = 1;
    }

    if (this.pulosFeitos >= this.maxPulos) {
      return;
    }

    this.vy = this.forcaPulo;
    this.noChao = false;

    this.ultimoChao = -1000;

    this.pulosFeitos++;
  }

  configurarAnimacoes(animacoes) {
    this.animacoes = animacoes;
    this.animacaoAtual = null;
  }

  atacar() {
    // Mantido para não interferir no funcionamento
    // do comando de ataque já existente no jogo.
  }

  escolherAnimacao() {
    if (!this.animacoes) {
      return null;
    }

    // Só considera "no ar" se ficou mais de 100 ms sem tocar o chão
    let noAr = !this.noChao && millis() - this.ultimoChao > 100;

    if (noAr) {
      return this.animacoes.pulando;
    }

    if (this.correndo) {
      return this.animacoes.correndo;
    }

    return this.animacoes.parada;
  }

  desenhar() {
    let animacao = this.escolherAnimacao();

    if (!animacao) {
      return;
    }

    // Reinicia a animação quando muda de movimento.
    if (this.animacaoAtual !== animacao) {
      this.animacaoAtual = animacao;
      this.animacaoAtual.reiniciar();
    }

    this.animacaoAtual.avancarFrame();

    this.animacaoAtual.desenhar(
      this.x,
      this.y,
      this.largura,
      this.altura,
      this.olhandoDireita
    );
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