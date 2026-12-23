const LINK = 'https://www.atom.bio/aanitagamer_7';

// Copiar o link
const botao = document.getElementById('copiar');
botao.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(LINK);
    botao.textContent = 'Link copiado!';
  } catch (e) {
    getSelection().selectAllChildren(document.querySelector('.link'));
    botao.textContent = 'Link selecionado, copie abaixo';
  }
  setTimeout(() => botao.textContent = 'Copiar link', 2500);
});

// Contagem para o Natal
function contar() {
  const agora = new Date();
  const alvo = new Date(agora.getFullYear(), 11, 25);
  const el = document.getElementById('contagem');
  if (agora.getMonth() === 11 && agora.getDate() === 25) { el.textContent = 'Feliz Natal! 🎄'; return; }
  if (agora > alvo) alvo.setFullYear(alvo.getFullYear() + 1);
  const s = Math.floor((alvo - agora) / 1000);
  el.textContent = `Natal em ${Math.floor(s/86400)}d ${Math.floor(s/3600)%24}h ${Math.floor(s/60)%60}m ${s%60}s`;
}
contar();
setInterval(contar, 1000);

// Neve caindo
const canvas = document.getElementById('neve');
const ctx = canvas.getContext('2d');
let flocos = [];
function ajustar() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  flocos = Array.from({length: 80}, () => ({
    x: Math.random() * canvas.width, y: Math.random() * canvas.height,
    r: Math.random() * 2.5 + 1, v: Math.random() + 0.4
  }));
}
function nevar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(255,255,255,.7)';
  for (const f of flocos) {
    f.y += f.v;
    f.x += Math.sin(f.y / 40) * 0.4;
    if (f.y > canvas.height) f.y = -5;
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(nevar);
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  addEventListener('resize', ajustar);
  ajustar();
  nevar();
}