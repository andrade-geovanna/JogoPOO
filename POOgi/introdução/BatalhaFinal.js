// Batalha final contra o Hawk Moth.
//
// ETAPA 5: o vilão aparece na arena, flutuando, com as 3 animações do
// sprite sheet (levitar, atacar e dano). Os ataques de verdade, a vida
// e o fim da luta entram nas próximas etapas, dentro desta mesma classe.
//
// Todos os números (posição, tamanho, velocidade e recortes dos quadros)
// ficam no fase3.json, no bloco "batalha".
class BatalhaFinal {
  constructor(config, imagemVilao) {
    this.config = config.vilao;
    this.sprite = imagemVilao;

    this.ativa = false;

    // Posição do vilão na tela:
    // x = centro da cabeça, y = topo da cabeça
    this.x = this.config.x;
    this.y = this.config.y;
    this.escala = this.config.escala;

    // Animação atual: "levitar", "atacar" ou "dano"
    this.animacao = "levitar";
    this.inicioAnimacao = 0;
  }

  // Chamada quando a transição termina e a arena começa
  iniciar() {
    this.ativa = true;
    this.mudarAnimacao("levitar");
  }

  mudarAnimacao(nome) {
    this.animacao = nome;
    this.inicioAnimacao = millis();
  }

  // Número do quadro que já deveria estar aparecendo
  indiceQuadro(anim) {
    return floor((millis() - this.inicioAnimacao) / (1000 / anim.fps));
  }

  // "atacar" e "dano" tocam uma vez e voltam a levitar
  atualizar() {
    if (!this.ativa) return;

    let anim = this.config.animacoes[this.animacao];

    if (
      this.animacao !== "levitar" &&
      this.indiceQuadro(anim) >= anim.frames.length
    ) {
      this.mudarAnimacao("levitar");
    }
  }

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

  desenhar() {
    if (!this.ativa) return;

    let f = this.quadroAtual();
    let e = this.escala;

    // Flutuar: sobe e desce devagar
    let flutuar = sin(millis() / 400) * (this.config.flutuar || 0);

    // Ao levar dano, recua para trás (para a direita) e volta
    let recuo = 0;

    if (this.animacao === "dano") {
      let anim = this.config.animacoes.dano;
      let duracao = (anim.frames.length * 1000) / anim.fps;
      let progresso = constrain((millis() - this.inicioAnimacao) / duracao, 0, 1);

      recuo = sin(progresso * PI) * (this.config.recuo || 0);
    }

    // O sprite sheet já desenha o vilão virado para a esquerda
    // (para a Ladybella), então não precisa espelhar.
    push();
    translate(this.x + recuo, this.y + flutuar);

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

    pop();
  }

  // Só para testar as animações (tirar depois):
  // T = o vilão ataca, H = o vilão leva dano
  testarTecla(tecla) {
    if (!this.ativa) return;

    if (tecla === "t" || tecla === "T") {
      this.mudarAnimacao("atacar");
    }

    if (tecla === "h" || tecla === "H") {
      this.mudarAnimacao("dano");
    }
  }
}
