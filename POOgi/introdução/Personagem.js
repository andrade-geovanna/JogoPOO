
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

    // Animação de ataque
    this.animacaoAtaque = null;
    this.atacando = false;
    this.inicioAtaque = 0;
    this.duracaoAtaque = 1000;

    // AJUSTES DO SPRITE DE ATAQUE
      this.escalaAtaqueX = 1.25;
      this.escalaAtaqueY = 1.25;
      this.ajusteY = -15;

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
      this.pulosFeitos = 0;
    } else if (this.pulosFeitos === 0) {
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

  configurarAtaque(animacao) {
    this.animacaoAtaque = animacao;
    this.animacaoAtaque.intervalo = 125;
    this.duracaoAtaque = 8 * 125;
  }

  atacar() {
    if (!this.animacaoAtaque || this.atacando) {
      return;
    }

    this.atacando = true;
    this.inicioAtaque = millis();

    this.animacaoAtaque.reiniciar();
  }

  escolherAnimacao() {
    if (!this.animacoes) {
      return null;
    }

    let noAr =
      !this.noChao && millis() - this.ultimoChao > 100;

    if (noAr) {
      return this.animacoes.pulando;
    }

    if (this.correndo) {
      return this.animacoes.correndo;
    }

    return this.animacoes.parada;
  }

  
desenhar() {
  // Enquanto estiver atacando, desenha o sprite exclusivo
  if (this.atacando && this.animacaoAtaque) {
    this.animacaoAtaque.avancarFrame();

    const larguraAtaque =
      this.largura * this.escalaAtaqueX;

    const alturaAtaque =
      this.altura * this.escalaAtaqueY;

    // Mantém os pés no mesmo nível das animações normais
    const xAtaque =
      this.x - (larguraAtaque - this.largura) / 2;

    const yAtaque =
      this.y + this.altura - alturaAtaque - this.ajusteY;

    this.animacaoAtaque.desenhar(
      xAtaque,
      yAtaque,
      larguraAtaque,
      alturaAtaque,
      this.olhandoDireita
    );

    if (millis() - this.inicioAtaque >= this.duracaoAtaque) {
      this.atacando = false;
      this.animacaoAtual = null;
    }

    return;
  }

  let animacao = this.escolherAnimacao();

  if (!animacao) {
    return;
  }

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
