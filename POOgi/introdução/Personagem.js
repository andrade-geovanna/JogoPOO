class Personagem {
  constructor(x, y, largura, altura, imagem) {
    this.x = x;
    this.y = y;

    this.vx = 0;
    this.vy = 0;

    this.largura = largura;
    this.altura = altura;

    this.noChao = false;
    this.ultimoChao = 0; // momento em que pisou no chão pela última vez
    this.olhandoDireita = true;

    this.imagem = imagem;

    this.forcaPulo = -20;

    // Animações (só existem nas fases com "animacoes" no JSON)
    this.sprite = null;
    this.animacoes = null;
    this.escalaSprite = 1;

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
    if (!this.correndo) this.inicioMovimento = millis();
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
    this.vy = this.forcaPulo;
    this.noChao = false;
    this.ultimoChao = -1000; // a pose de pulo aparece na hora
  }

  // ---------- ANIMAÇÕES ----------

  configurarAnimacoes(config, imagem) {
    this.animacoes = config ? config.animacoes : null;
    this.escalaSprite = config ? (config.escala || 1) : 1;
    this.sprite = imagem;
    this.atacando = false;
  }

  atacar() {
    if (!this.animacoes || !this.animacoes.ataque || this.atacando) return;
    this.atacando = true;
    this.inicioAtaque = millis();
  }

  escolherFrame() {
    const anim = this.animacoes;

    // 1) ataque tem prioridade
    if (this.atacando && anim.ataque) {
      const a = anim.ataque;
      const i = floor((millis() - this.inicioAtaque) / (1000 / a.fps));
      if (i < a.frames.length) return a.frames[i];
      this.atacando = false;
    }

    // 2) no ar: o quadro depende da velocidade vertical
    // (só conta como "no ar" depois de 100 ms sem tocar o chão,
    //  para a pose não ficar piscando quando ela está andando)
    const noAr = millis() - this.ultimoChao > 100;

    if (noAr && anim.pular) {
      const f = anim.pular.frames;
      const i = this.vy < -8 ? 0 : (this.vy < 6 ? 1 : 2);
      return f[min(i, f.length - 1)];
    }

    // 3) andando
    if (this.correndo && anim.andar) {
      const a = anim.andar;
      const tempo = millis() - this.inicioMovimento;
      return a.frames[floor(tempo / (1000 / a.fps)) % a.frames.length];
    }

    // 4) parada
    return anim.parada.frames[0];
  }

  desenharFrame(f) {
    const e = this.escalaSprite;
    const w = f.w * e;
    const h = f.h * e;

    const cx = this.x + this.largura / 2;
    const topo = this.y + this.altura - h; // pés na base da caixa

    push();
    translate(cx, topo);
    if (!this.olhandoDireita) scale(-1, 1);
    image(this.sprite, -f.ax * e, 0, w, h, f.x, f.y, f.w, f.h);
    pop();
  }

  // ---------- DESENHO ----------

  desenhar() {
    // Fases com animações (fase 3)
    if (this.animacoes) {
      this.desenharFrame(this.escolherFrame());
      return;
    }

    // Fases sem animações (fases 1 e 2): imagem parada
    push();

    if (this.olhandoDireita) {
      image(this.imagem, this.x, this.y, this.largura, this.altura);
    } else {
      translate(this.x + this.largura, this.y);
      scale(-1, 1);
      image(this.imagem, 0, 0, this.largura, this.altura);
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
      let overlapLeft = xColisao + larguraColisao - outro.x;
      let overlapRight = outro.x + outro.largura - xColisao;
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
