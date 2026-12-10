/* Funções compartilhadas pelas duas páginas. Não precisa mexer aqui. */

// ---------- Progresso (salvo no navegador dela) ----------
const CHAVE = "natal_progresso_v1";
function getProgresso() {
  try { return parseInt(localStorage.getItem(CHAVE) || "0", 10) || 0; } catch (e) { return 0; }
}
function setProgresso(n) {
  try { localStorage.setItem(CHAVE, String(n)); } catch (e) {}
}

// ---------- Foto com plano B (emoji) se a imagem não existir ----------
function fotoOuEmoji(src, emoji) {
  const img = new Image();
  img.alt = "";
  img.src = src;
  const wrap = document.createElement("span");
  wrap.textContent = emoji;
  img.onload = () => { wrap.replaceChildren(img); };
  return wrap;
}

// ---------- Pisca-pisca ----------
function criarLuzes() {
  const div = document.createElement("div");
  div.className = "luzes";
  div.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 18; i++) div.appendChild(document.createElement("span"));
  document.body.appendChild(div);
}

// ---------- Neve + alguns corações caindo ----------
function iniciarNeve() {
  const c = document.createElement("canvas");
  c.id = "neve";
  c.setAttribute("aria-hidden", "true");
  document.body.prepend(c);
  const ctx = c.getContext("2d");
  let w, h, flocos = [];
  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ajusta() {
    w = c.width = innerWidth;
    h = c.height = innerHeight;
  }
  addEventListener("resize", ajusta);
  ajusta();

  const total = Math.min(90, Math.floor(w / 14));
  for (let i = 0; i < total; i++) {
    flocos.push({
      x: Math.random() * w, y: Math.random() * h,
      r: 2 + Math.random() * 4, v: 0.4 + Math.random() * 1.1,
      d: Math.random() * Math.PI * 2,
      coracao: Math.random() < 0.08,
    });
  }

  function desenha() {
    ctx.clearRect(0, 0, w, h);
    for (const f of flocos) {
      ctx.globalAlpha = 0.85;
      if (f.coracao) {
        ctx.font = f.r * 5 + "px serif";
        ctx.fillText("❤", f.x, f.y);
      } else {
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      f.d += 0.01;
      f.y += f.v;
      f.x += Math.sin(f.d) * 0.6;
      if (f.y > h + 10) { f.y = -10; f.x = Math.random() * w; }
    }
    requestAnimationFrame(desenha);
  }
  if (reduzir) { desenha(); } else { requestAnimationFrame(desenha); }
}

// ---------- Chuva de corações (comemoração) ----------
function chuvaDeCoracoes(qtd = 28) {
  const emojis = ["❤️", "💖", "🎄", "✨", "💕", "🎁"];
  for (let i = 0; i < qtd; i++) {
    const s = document.createElement("span");
    s.className = "coracao-voa";
    s.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    s.style.left = Math.random() * 100 + "vw";
    s.style.fontSize = 18 + Math.random() * 28 + "px";
    s.style.animationDelay = Math.random() * 1.2 + "s";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 5000);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  criarLuzes();
  iniciarNeve();
});
