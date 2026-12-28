// Motore delle monete: due pile che crescono in scala, disegnate su un canvas.
//
// Ogni moneta vale la stessa cifra in entrambe le colonne, quindi l'altezza delle
// pile È il dato: la fisica le fa cadere e sistemare, non le gonfia mai.
// Verlet a passo fisso (240 Hz), massimo 240 monete: leggero anche su un telefono
// vecchio. Quando le monete si fermano si ferma anche il ciclo di disegno.

type Moneta = { x: number; y: number; px: number; py: number; a: number; col: 0 | 1; nata: number };
type Coppia = [number, number];

const PASSO = 1 / 240;
const VERSATA = 1.7; // secondi per versare la pila più alta
const CADUTA = 0.4; // dopo quanto una moneta conta nel totale
const RIPOSO = 2.4; // secondi dopo l'ultima moneta (o l'ultimo salto) e si dorme

export class Monete {
  private ctx: CanvasRenderingContext2D;
  private monete: Moneta[] = [];
  private w = 0;
  private h = 0;
  private r = 10;
  private dpr = 1;
  private sprite: HTMLCanvasElement | null = null;
  private quante: Coppia = [0, 0];
  private versate: Coppia = [0, 0];
  private t = 0;
  private sveglia = 0; // t fino a cui il ciclo resta acceso
  private salto = 0; // t fino a cui le monete possono saltare
  private raf = 0;
  private prima = 0;
  private aperto = false; // fondo aperto: le monete escono
  private conta: ((n: Coppia) => void) | null = null;
  private fine: (() => void) | null = null;
  private paracadute = 0;
  private oss: ResizeObserver;

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext("2d")!;
    this.misura();
    this.oss = new ResizeObserver(() => {
      if (canvas.clientWidth === this.w && canvas.clientHeight === this.h) return;
      this.misura();
      // Telefono girato a metà: si rimette la pila già posata, senza rifare lo spettacolo.
      if (this.monete.length && !this.aperto) this.posa();
      else this.disegna();
    });
    this.oss.observe(canvas);
  }

  /** Versa le due pile. `calmo` = niente animazione (movimento ridotto). */
  versa(quante: Coppia, calmo: boolean, conta: (n: Coppia) => void, fine: () => void) {
    this.ferma();
    this.quante = quante;
    this.conta = conta;
    this.fine = fine;
    this.svuotaTutto();
    this.raggio();
    if (calmo) return this.posa();
    this.sveglia = Infinity;
    this.avvia();
    // Scheda in secondo piano: requestAnimationFrame si ferma. Il gioco non deve restare appeso.
    this.paracadute = window.setTimeout(() => this.fine && this.posa(), 6000);
  }

  /** Apre il fondo: le monete cadono via prima del duello dopo. */
  apri(calmo: boolean) {
    this.concludi();
    if (calmo) {
      this.ferma();
      this.svuotaTutto();
      return this.disegna();
    }
    this.aperto = true;
    this.sveglia = this.t + 0.7;
    this.avvia();
  }

  /** Il dito sulla pila: le monete saltano. */
  scuoti(col: 0 | 1) {
    if (this.aperto || this.fine) return;
    for (const m of this.monete) {
      if (m.col !== col) continue;
      m.py = m.y + this.h * (0.004 + Math.random() * 0.006);
      m.px = m.x + (Math.random() - 0.5) * 1.6;
    }
    this.salto = this.t + 0.5;
    this.sveglia = this.t + RIPOSO;
    this.avvia();
  }

  distruggi() {
    this.ferma();
    this.oss.disconnect();
    this.fine = this.conta = null;
  }

  private ferma() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    window.clearTimeout(this.paracadute);
  }

  private svuotaTutto() {
    this.monete = [];
    this.versate = [0, 0];
    this.t = this.salto = 0;
    this.aperto = false;
  }

  private concludi() {
    const f = this.fine;
    this.fine = null;
    window.clearTimeout(this.paracadute);
    if (f) {
      this.conta?.([...this.quante]);
      f();
    }
  }

  /** Porta subito la scena alla fine: pile ferme, conteggio completo. */
  private posa() {
    this.ferma();
    this.svuotaTutto();
    this.raggio();
    const fine = VERSATA + 1.6;
    while (this.t < fine) this.passo();
    this.sveglia = 0;
    this.disegna();
    this.concludi();
  }

  private misura() {
    this.w = this.canvas.clientWidth;
    this.h = this.canvas.clientHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
  }

  // Raggio unico per le due colonne, scelto perché la pila più alta arrivi al 58% del vaso
  // e resti comunque sotto i nomi (due righe) e la cifra.
  private raggio() {
    const n = Math.max(...this.quante, 1);
    const alta = Math.min(this.h * 0.58, this.h - 136);
    const area = (this.w / 2 - 16) * Math.max(alta, 60) * 0.84;
    this.r = Math.max(4, Math.min(Math.sqrt(area / (n * Math.PI)), this.w / 14));
    this.sprite = this.conia(this.r);
  }

  private conia(r: number) {
    const c = document.createElement("canvas");
    const d = Math.ceil(r * 2 * this.dpr) + 2;
    c.width = c.height = d;
    const g = c.getContext("2d")!;
    const R = d / 2 - 1;
    g.translate(d / 2, d / 2);
    const cerchio = (raggio: number, fill: string | CanvasGradient) => {
      g.beginPath();
      g.arc(0, 0, raggio, 0, Math.PI * 2);
      g.fillStyle = fill;
      g.fill();
    };
    cerchio(R, "#8a5a0b");
    const oro = g.createLinearGradient(-R, -R, R, R);
    oro.addColorStop(0, "#fff0b3");
    oro.addColorStop(0.4, "#fbbf24");
    oro.addColorStop(1, "#c77f0a");
    cerchio(R * 0.94, oro);
    cerchio(R * 0.74, "#e09a12");
    const dentro = g.createLinearGradient(R, R, -R, -R);
    dentro.addColorStop(0, "#ffe28a");
    dentro.addColorStop(1, "#f0a91b");
    cerchio(R * 0.68, dentro);
    g.fillStyle = "#8a5a0b";
    g.font = `700 ${R * 1.02}px system-ui, sans-serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("€", 0, R * 0.06);
    return c;
  }

  private avvia() {
    if (this.raf) return;
    this.prima = performance.now();
    const giro = (ora: number) => {
      let dt = Math.min((ora - this.prima) / 1000, 1 / 20);
      this.prima = ora;
      for (; dt > 0; dt -= PASSO) this.passo();
      this.disegna();
      if (this.fine) {
        const cadute = this.cadute();
        this.conta?.(cadute);
        if (this.finitaVersata() && this.t > this.ultima() + 0.75) {
          this.sveglia = this.t + RIPOSO;
          this.concludi();
        }
      }
      if (this.aperto && this.t > this.sveglia) {
        this.monete = [];
        this.disegna();
      }
      this.raf = this.t < this.sveglia ? requestAnimationFrame(giro) : 0;
    };
    this.raf = requestAnimationFrame(giro);
  }

  private finitaVersata = () => this.versate[0] === this.quante[0] && this.versate[1] === this.quante[1];
  private ultima = () => this.monete.reduce((m, c) => Math.max(m, c.nata), 0);
  private cadute(): Coppia {
    const n: Coppia = [0, 0];
    for (const m of this.monete) if (this.t - m.nata > CADUTA) n[m.col]++;
    return n;
  }

  private passo() {
    this.t += PASSO;
    const { r, w, h } = this;

    // Stesso ritmo nelle due colonne: la pila più bassa smette prima, l'altra continua.
    if (!this.aperto) {
      const dovute = Math.floor((this.t / VERSATA) * Math.max(...this.quante));
      for (const col of [0, 1] as const) {
        while (this.versate[col] < Math.min(dovute, this.quante[col])) {
          const k = this.versate[col]++;
          const meta = w / 2;
          // Sezione aurea: due monete di fila non nascono mai una sull'altra.
          const x = col * meta + meta * (0.3 + 0.4 * ((k * 0.618034 + col * 0.3) % 1));
          const y = -r * (1 + (k % 3));
          this.monete.push({ x, y, px: x + Math.sin(k * 12.9) * 0.12, py: y - h * 0.0022, a: k * 2.4, col, nata: this.t });
        }
      }
    }

    const g = h * 5.2 * PASSO * PASSO;
    // Due monete che si urtano non devono schizzare via: verso l'alto si va piano,
    // tranne quando è il dito a farle saltare.
    const spinta = h * (this.t < this.salto ? 0.011 : 0.003);
    for (const m of this.monete) {
      const vx = Math.max(-spinta, Math.min(spinta, (m.x - m.px) * 0.998));
      const vy = Math.max(-spinta, (m.y - m.py) * 0.998);
      m.px = m.x;
      m.py = m.y;
      m.x += vx;
      m.y += vy + g;
      m.a += vx / r;
    }

    const lato = 8;
    const fondo = h - 8;
    const n = this.monete.length;
    for (let giro = 0; giro < 2; giro++) {
      for (let i = 0; i < n; i++) {
        const a = this.monete[i];
        for (let j = i + 1; j < n; j++) {
          const b = this.monete[j];
          if (a.col !== b.col) continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const q = dx * dx + dy * dy;
          if (q >= 4 * r * r || q === 0) continue;
          const dist = Math.sqrt(q);
          const s = ((2 * r - dist) / dist) * 0.5;
          a.x -= dx * s;
          a.y -= dy * s;
          b.x += dx * s;
          b.y += dy * s;
          // Attrito: a contatto le velocità si avvicinano, così la pila si ferma.
          const mx = (a.x - a.px - (b.x - b.px)) * 0.006;
          const my = (a.y - a.py - (b.y - b.py)) * 0.006;
          a.px += mx;
          a.py += my;
          b.px -= mx;
          b.py -= my;
        }
        const sx = a.col * (w / 2) + lato + r;
        const dx = (a.col + 1) * (w / 2) - lato - r;
        // Il bordo respinge appena verso il centro: niente torri di monete in equilibrio sul lato.
        if (a.x < sx) {
          a.x = sx;
          a.px = sx - r * 0.004;
        } else if (a.x > dx) {
          a.x = dx;
          a.px = dx + r * 0.004;
        }
        if (!this.aperto && a.y > fondo - r) {
          a.y = fondo - r;
          a.px += (a.x - a.px) * 0.12;
        }
      }
    }
  }

  private disegna() {
    const { ctx, dpr, r, sprite } = this;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    if (!sprite) return;
    for (const m of this.monete) {
      if (m.y - r > this.h) continue;
      const c = Math.cos(m.a) * dpr;
      const s = Math.sin(m.a) * dpr;
      ctx.setTransform(c, s, -s, c, m.x * dpr, m.y * dpr);
      ctx.drawImage(sprite, -r, -r, r * 2, r * 2);
    }
  }
}
