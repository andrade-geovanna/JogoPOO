
// Batalha final contra o Hawk Tônio.

class BatalhaFinal {
  constructor(config, imagemVilao) {
    this.config = config.vilao;
    this.sprite = imagemVilao;
    this.escala = this.config.escala;

    this.ativa = false;

    // Fases da batalha
    this.estado = "luta";
    this.inicioEstado = 0;

    // Posição do vilão
    this.x = this.config.x;
    this.y = this.config.y;

    // Vida
    this.vida = this.config.vida;
    this.vidaMax = this.config.vida;
    this.ultimoDanoSofrido = -10000;
    this.ultimoGolpeAcertado = -1;

    // Contador de golpes recebidos
    this.golpesRecebidos = 0;
    this.ataqueAposDano = false;

    // Animação
    this.animacao = "levitar";
    this.inicioAnimacao = 0;

    // Movimento
    this.alvoX = this.x;
    this.alvoY = this.y;
    this.proximaTroca = 0;

    // Ataque
    this.proximoAtaque = 0;
    this.disparou = false;
    this.projeteis = [];
    this.ultimoAcerto = -10000;

    // Empurrão da Ladybella
    this.empurrao = { restante: 0, direcao: -1 };
  }

  iniciar() {
    this.ativa = true;
    this.estado = "luta";

    this.x = this.config.x;
    this.y = this.config.y;
    this.alvoX = this.x;
    this.alvoY = this.y;
    this.proximaTroca = millis();

    this.vida = this.vidaMax;
    this.ultimoDanoSofrido = -10000;
    this.ultimoGolpeAcertado = -1;

    this.golpesRecebidos = 0;
    this.ataqueAposDano = false;

    this.projeteis = [];
    this.ultimoAcerto = -10000;
    this.empurrao = { restante: 0, direcao: -1 };

    this.mudarAnimacao("levitar");
    this.agendarAtaque();
  }

  terminou() {
    return this.estado === "fim";
  }

  mudarAnimacao(nome) {
    this.animacao = nome;
    this.inicioAnimacao = millis();
  }

  mudarEstado(nome) {
    this.estado = nome;
    this.inicioEstado = millis();
  }

  progressoEstado(duracao) {
    return constrain((millis() - this.inicioEstado) / duracao, 0, 1);
  }

  indiceQuadro(anim) {
    return floor((millis() - this.inicioAnimacao) / (1000 / anim.fps));
  }

  // Agenda o próximo ataque automático
  agendarAtaque() {
    let a = this.config.ataque;
    this.proximoAtaque = millis() + random(a.intervaloMin, a.intervaloMax);
  }

  atacar() {
    this.mudarAnimacao("atacar");
    this.disparou = false;
  }

  // ---------- ATUALIZAÇÃO ----------

  atualizar(personagem) {
    if (!this.ativa) return 0;

    if (this.estado === "luta") {
      return this.atualizarLuta(personagem);
    }

    if (this.estado === "derrotado") {
      this.atualizarDerrotado();
    }

    return 0;
  }

  atualizarLuta(personagem) {
    this.atualizarAnimacao(personagem);

    // O vilão só se movimenta enquanto está levitando
    if (this.animacao === "levitar") {
      this.mover(personagem);
    }

    this.verificarIoio(personagem);

    if (this.vida <= 0) {
      this.derrotar();
      return 0;
    }

    this.aplicarEmpurrao(personagem);

    return this.atualizarProjeteis(personagem);
  }

  atualizarAnimacao(personagem) {
    let anim = this.config.animacoes[this.animacao];
    let i = this.indiceQuadro(anim);

    // Ataque automático, independentemente do movimento da Ladybella
    if (this.animacao === "levitar") {
      if (millis() >= this.proximoAtaque) {
        this.atacar();
      }
      return;
    }

    // Lança o projétil no quadro configurado
    if (this.animacao === "atacar") {
      if (!this.disparou && i >= this.config.ataque.quadroDisparo) {
        this.disparar(personagem);
        this.disparou = true;
      }
    }

    // Quando termina a animação
    if (i >= anim.frames.length) {

      // Se recebeu dois golpes, reage disparando
      if (this.animacao === "dano" && this.ataqueAposDano) {
        this.ataqueAposDano = false;
        this.atacar();
        return;
      }

      this.agendarAtaque();
      this.mudarAnimacao("levitar");
    }
  }

  // ---------- MOVIMENTO ----------

  mover(personagem) {
    let m = this.config.movimento;

    let centroLady = personagem.x + personagem.largura / 2;
    let distancia = abs(this.x - centroLady);
    let velocidade = m.velocidade;

    if (distancia > m.distanciaMaxima) {
      this.alvoX = constrain(
        centroLady + m.distanciaIdeal,
        m.areaX[0],
        m.areaX[1]
      );

      velocidade = m.velocidadeAproximar;

    } else if (millis() >= this.proximaTroca) {
      this.alvoX = random(m.areaX[0], m.areaX[1]);
      this.alvoY = random(m.areaY[0], m.areaY[1]);
      this.proximaTroca = millis() + random(m.trocaMin, m.trocaMax);
    }

    this.x += constrain(this.alvoX - this.x, -velocidade, velocidade);
    this.y += constrain(this.alvoY - this.y, -velocidade, velocidade);
  }

  // ---------- PROJÉTIL DO VILÃO ----------

  disparar(personagem) {
    let p = this.config.ataque.projetil;
    let e = this.escala;

    let x = this.x + p.saidaX * e;
    let y = this.y + p.saidaY * e;

    let alvoX = personagem.x + personagem.largura / 2;
    let alvoY = personagem.y + personagem.altura / 2;

    let angulo = atan2(alvoY - y, alvoX - x);

    this.projeteis.push({
      x: x,
      y: y,
      vx: cos(angulo) * p.velocidade,
      vy: sin(angulo) * p.velocidade,
      angulo: angulo
    });
  }

  atualizarProjeteis(personagem) {
    let a = this.config.ataque;
    let r = a.projetil.recorte;
    let e = this.escala;

    let largura = r.w * e * 0.6;
    let altura = r.h * e * 0.5;

    let acertos = 0;

    for (let i = this.projeteis.length - 1; i >= 0; i--) {
      let pr = this.projeteis[i];

      pr.x += pr.vx;
      pr.y += pr.vy;

      // Remove o projétil se sair da tela
      if (
        pr.x < -150 ||
        pr.x > width + 150 ||
        pr.y < -150 ||
        pr.y > height + 150
      ) {
        this.projeteis.splice(i, 1);
        continue;
      }

      let acertou =
        pr.x - largura / 2 < personagem.x + personagem.largura - 40 &&
        pr.x + largura / 2 > personagem.x + 40 &&
        pr.y - altura / 2 < personagem.y + personagem.altura &&
        pr.y + altura / 2 > personagem.y + 20;

      if (acertou) {
        if (millis() - this.ultimoAcerto >= a.invulnerabilidade) {
          acertos++;
          this.ultimoAcerto = millis();

          this.empurrao = {
            restante: a.empurrao || 0,
            direcao: pr.vx < 0 ? -1 : 1
          };
        }

        this.projeteis.splice(i, 1);
      }
    }

    return acertos;
  }

  aplicarEmpurrao(personagem) {
    if (this.empurrao.restante <= 0) return;

    let passo = min(9, this.empurrao.restante);

    personagem.x = constrain(
      personagem.x + this.empurrao.direcao * passo,
      0,
      width - personagem.largura
    );

    this.empurrao.restante -= passo;
  }

  // ---------- IOIÔ DA LADYBELLA ----------

  caixaCorpo() {
    let c = this.config.caixa;
    let e = this.escala;

    return {
      x: this.x - (c.largura * e) / 2,
      y: this.y + c.yOffset * e,
      largura: c.largura * e,
      altura: c.altura * e
    };
  }

  caixaIoio(personagem) {
    let io = this.config.ioio;

    let centro = personagem.x + personagem.largura / 2;
    let x = personagem.olhandoDireita ? centro : centro - io.alcance;

    return {
      x: x,
      y: personagem.y + personagem.altura * io.alturaDe,
      largura: io.alcance,
      altura: personagem.altura * (io.alturaAte - io.alturaDe)
    };
  }

  ioioAtivo(personagem) {
    if (!personagem.atacando) return false;

    let io = this.config.ioio;
    let tempo = millis() - personagem.inicioAtaque;

    return tempo >= io.inicio && tempo <= io.fim;
  }

  verificarIoio(personagem) {
    if (!this.ioioAtivo(personagem)) return;

    let io = this.config.ioio;

    // Um lançamento só pode acertar uma vez
    if (personagem.inicioAtaque === this.ultimoGolpeAcertado) return;

    // Invulnerabilidade temporária do vilão
    if (millis() - this.ultimoDanoSofrido < io.invulnerabilidade) return;

    let golpe = this.caixaIoio(personagem);
    let corpo = this.caixaCorpo();

    let acertou =
      golpe.x < corpo.x + corpo.largura &&
      golpe.x + golpe.largura > corpo.x &&
      golpe.y < corpo.y + corpo.altura &&
      golpe.y + golpe.altura > corpo.y;

    if (acertou) {
      this.ultimoGolpeAcertado = personagem.inicioAtaque;
      this.ultimoDanoSofrido = millis();

      this.vida = max(0, this.vida - io.dano);

      if (this.vida > 0) {
        this.golpesRecebidos++;

        // A cada dois golpes, prepara uma reação
        if (this.golpesRecebidos >= 2) {
          this.golpesRecebidos = 0;
          this.ataqueAposDano = true;
        }

        this.mudarAnimacao("dano");
      }
    }
  }

  // ---------- FIM DA BATALHA ----------

  derrotar() {
    this.projeteis = [];
    this.mudarAnimacao("dano");
    this.mudarEstado("derrotado");
  }

  atualizarDerrotado() {
    if (this.progressoEstado(this.config.final.duracaoDerrota) >= 1) {
      this.mudarEstado("fim");
    }
  }

  // ---------- DESENHO ----------

  quadroAtual() {
    let anim = this.config.animacoes[this.animacao];
    let i = this.indiceQuadro(anim);

    if (this.animacao === "levitar") {
      i = i % anim.frames.length;
    } else {
      i = min(i, anim.frames.length - 1);
    }

    return anim.frames[i];
  }

  desenhar(personagem) {
    if (!this.ativa) return;

    if (this.estado === "luta" || this.estado === "derrotado") {
      this.desenharVilao();
    }

    if (this.estado === "luta") {
      this.desenharProjeteis();
      this.desenharBarraDeVida();

      if (this.config.debug) {
        this.desenharCaixas(personagem);
      }
    }
  }

  desenharVilao() {
    let f = this.quadroAtual();
    let e = this.escala;

    let flutuar = sin(millis() / 400) * (this.config.flutuar || 0);

    let recuo = 0;

    if (this.animacao === "dano") {
      let anim = this.config.animacoes.dano;
      let duracao = (anim.frames.length * 1000) / anim.fps;
      let progresso = constrain(
        (millis() - this.inicioAnimacao) / duracao,
        0,
        1
      );

      recuo = sin(progresso * PI) * (this.config.recuo || 0);
    }

    let alfa = 255;

    if (this.estado === "derrotado") {
      alfa = 255 * (
        1 - this.progressoEstado(this.config.final.duracaoDerrota)
      );
    }

    push();
    translate(this.x + recuo, this.y + flutuar);
    tint(255, alfa);

    image(
      this.sprite,
      -f.ax * e,
      -f.ay * e,
      f.w * e,
      f.h * e,
      f.x,
      f.y,
      f.w,
      f.h
    );

    noTint();
    pop();
  }

  desenharProjeteis() {
    let r = this.config.ataque.projetil.recorte;
    let e = this.escala;

    for (let pr of this.projeteis) {
      push();
      translate(pr.x, pr.y);
      rotate(pr.angulo - PI);

      image(
        this.sprite,
        (-r.w * e) / 2,
        (-r.h * e) / 2,
        r.w * e,
        r.h * e,
        r.x,
        r.y,
        r.w,
        r.h
      );

      pop();
    }
  }

  desenharBarraDeVida() {
    let b = this.config.barra;

    let x = this.x - b.largura / 2;
    let y = this.y - b.acima;

    push();

    fill(255);
    stroke(0);
    strokeWeight(3);
    textAlign(LEFT, BOTTOM);
    textSize(13);
    text("HAWK TÔNIO", x, y - 3);

    noStroke();
    fill(30, 15, 45, 220);
    rect(x - 2, y - 2, b.largura + 4, b.altura + 4, 5);

    let proporcao = constrain(this.vida / this.vidaMax, 0, 1);

    fill(190, 40, 200);
    rect(x, y, b.largura * proporcao, b.altura, 3);

    pop();
  }

  desenharCaixas(personagem) {
    push();
    noFill();
    strokeWeight(2);

    let corpo = this.caixaCorpo();
    stroke(255, 0, 0);
    rect(corpo.x, corpo.y, corpo.largura, corpo.altura);

    let golpe = this.caixaIoio(personagem);
    stroke(0, 255, 0, this.ioioAtivo(personagem) ? 255 : 90);
    rect(golpe.x, golpe.y, golpe.largura, golpe.altura);

    stroke(0, 150, 255);
    rect(
      personagem.x + 40,
      personagem.y + 20,
      personagem.largura - 80,
      personagem.altura - 20
    );

    pop();
  }
}
