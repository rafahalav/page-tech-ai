/* Mini Drone — companheiro de rolagem do portfólio
   Uso: <script src="mini-drone-perfil.js" defer></script> (versão de perfil/lateral) antes de </body>.
   Sem dependências. Não captura cliques, respeita prefers-reduced-motion,
   pode ser ocultado/restaurado e encolhe em telas estreitas. */
(function () {
  "use strict";
  var reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var css = [
    ".mini-drone{position:fixed;right:18px;bottom:90px;width:120px;height:70px;z-index:40;pointer-events:none;opacity:0;transition:opacity .6s ease;filter:drop-shadow(0 10px 18px rgba(0,0,0,.45))}",
    ".mini-drone.visivel{opacity:1}",
    "@media (max-width:480px){.mini-drone.visivel{opacity:.92}}",
    ".mini-drone svg{width:100%;height:auto;display:block}",
    ".mini-drone svg [fill='#0b1220']{fill:#0b1220!important}",
    ".mini-drone svg [fill='#111827']{fill:#111827!important}",
    ".mini-drone svg [fill='#374151']{fill:#374151!important}",
    ".mini-drone svg [fill='#2563eb']{fill:#2563eb!important}",
    ".mini-drone svg [fill='#38bdf8']{fill:#38bdf8!important}",
    ".mini-drone svg [stroke='#111827']{stroke:#111827!important}",
    ".mini-drone svg [stroke='#1f2937']{stroke:#1f2937!important}",
    ".mini-drone svg [stroke='#374151']{stroke:#374151!important}",
    ".mini-drone svg [stroke='#2563eb']{stroke:#2563eb!important}",
    ".mini-drone .corpo{animation:md-pairar 3.2s ease-in-out infinite;transform-origin:50% 50%}",
    ".mini-drone .helice{transform-origin:center;transform-box:fill-box;animation:md-girar .18s linear infinite}",
    ".mini-drone-ocultar{position:fixed;right:14px;bottom:190px;z-index:41;width:22px;height:22px;border-radius:50%;border:1px solid rgba(96,165,250,.5);background:rgba(11,18,32,.85);color:#93c5fd;font-size:13px;line-height:1;cursor:pointer;display:none}",
    ".mini-drone-ocultar.visivel{display:block}",
    ".mini-drone-voltar{position:fixed;right:16px;bottom:24px;z-index:41;width:44px;height:44px;border-radius:50%;border:1px solid rgba(96,165,250,.5);background:rgba(11,18,32,.9);color:#93c5fd;font-size:19px;cursor:pointer;display:none}",
    ".mini-drone-voltar.visivel{display:block}",
    "@keyframes md-pairar{0%,100%{transform:translateY(0) rotate(-1.2deg)}50%{transform:translateY(-7px) rotate(1.2deg)}}",
    "@keyframes md-girar{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.15)}}",
    "@media (max-width:900px){.mini-drone{width:84px;height:49px;right:10px}.mini-drone-ocultar{right:6px}}",
    "@media (max-width:480px){.mini-drone{opacity:0;width:68px;height:40px;right:8px}.mini-drone-ocultar{right:4px;width:20px;height:20px}.mini-drone-voltar{width:40px;height:40px;right:12px}}",
    "@media (prefers-reduced-motion:reduce){.mini-drone .corpo,.mini-drone .helice{animation:none}}"
  ].join("");
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  function rotor(cx, cy, fundo) {
    var op = fundo ? ' opacity=".55"' : '';
    return '<g' + op + '>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="24" ry="7" fill="rgba(11,18,32,.55)" stroke="#1f2937" stroke-width="4"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="24" ry="7" fill="none" stroke="#2563eb" stroke-width="1.3" opacity=".85"/>' +
      '<g class="helice"><ellipse cx="' + cx + '" cy="' + cy + '" rx="20" ry="3.2" fill="#374151"/></g>' +
      '<rect x="' + (cx - 2.5) + '" y="' + cy + '" width="5" height="9" rx="2" fill="#111827" stroke="#4b5563" stroke-width=".8"/>' +
    '</g>';
  }

  var drone = document.createElement("div");
  drone.className = "mini-drone";
  drone.setAttribute("aria-hidden", "true");
  drone.innerHTML =
    '<svg viewBox="0 0 140 82" width="120" height="70" role="img" aria-label="Mini drone de perfil, companheiro de rolagem">' +
      '<g class="corpo">' +
        rotor(34, 16, true) + rotor(106, 16, true) +
        '<path d="M34 24 L56 38 M106 24 L84 38" stroke="#111827" stroke-width="7" stroke-linecap="round"/>' +
        '<rect x="46" y="34" width="48" height="24" rx="12" fill="#0b1220" stroke="#374151" stroke-width="1.6"/>' +
        '<rect x="56" y="41" width="20" height="3.6" rx="1.8" fill="#2563eb"/>' +
        '<circle cx="82" cy="46" r="2.4" fill="#38bdf8"/>' +
        '<path d="M56 58 l-4 10 M84 58 l4 10" stroke="#374151" stroke-width="3.4" stroke-linecap="round"/>' +
        rotor(26, 24, false) + rotor(114, 24, false) +
      '</g>' +
    '</svg>';

  var ocultar = document.createElement("button");
  ocultar.className = "mini-drone-ocultar";
  ocultar.type = "button";
  ocultar.textContent = "×";
  ocultar.setAttribute("aria-label", "Ocultar mini drone");

  var voltar = document.createElement("button");
  voltar.className = "mini-drone-voltar";
  voltar.type = "button";
  voltar.textContent = "✈";
  voltar.setAttribute("aria-label", "Mostrar mini drone");

  document.body.appendChild(drone);
  document.body.appendChild(ocultar);
  document.body.appendChild(voltar);

  var oculto = false;
  ocultar.addEventListener("click", function () {
    oculto = true;
    drone.classList.remove("visivel");
    ocultar.classList.remove("visivel");
    voltar.classList.add("visivel");
  });
  voltar.addEventListener("click", function () {
    oculto = false;
    voltar.classList.remove("visivel");
    atualizar();
  });

  /* Aparece depois do hero, acompanha a rolagem com suavidade
     e estaciona perto do rodapé na seção de contato. */
  var alvoY = 90, atualY = 90;
  function atualizar() {
    if (oculto) return;
    var rolagem = window.scrollY || 0;
    var altura = document.documentElement.scrollHeight - window.innerHeight;
    var progresso = altura > 0 ? rolagem / altura : 0;
    var mostrar = rolagem > window.innerHeight * 0.55;
    drone.classList.toggle("visivel", mostrar);
    ocultar.classList.toggle("visivel", mostrar);
    /* sobe na tela conforme o visitante desce a página */
    alvoY = 90 + progresso * (window.innerHeight * 0.45);
  }
  function animar() {
    atualY += (alvoY - atualY) * (reduzido ? 1 : 0.06);
    drone.style.bottom = atualY.toFixed(1) + "px";
    ocultar.style.bottom = (atualY + 78).toFixed(1) + "px";
    requestAnimationFrame(animar);
  }
  window.addEventListener("scroll", atualizar, { passive: true });
  window.addEventListener("resize", atualizar);
  atualizar();
  requestAnimationFrame(animar);
})();
