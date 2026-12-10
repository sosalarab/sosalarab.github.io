const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));

const rootEl = document.documentElement, themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', () => {
  themeBtn.classList.add('swapping');
  rootEl.dataset.theme = rootEl.dataset.theme === 'light' ? 'dark' : 'light';
  setTimeout(() => themeBtn.classList.remove('swapping'), 320);
});

const mmenu = document.getElementById('mmenu'), burger = document.getElementById('burger');
burger.addEventListener('click', e => { e.stopPropagation(); mmenu.classList.toggle('open'); });
document.addEventListener('click', e => { if (!mmenu.contains(e.target)) mmenu.classList.remove('open'); });
mmenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mmenu.classList.remove('open')));

const tilt = document.getElementById('tilt');
const finePointer = window.matchMedia('(pointer:fine)').matches;
const pbox = tilt ? tilt.closest('.portrait-box') : null;
if (finePointer && pbox) {
  pbox.addEventListener('pointermove', e => {
    const r = pbox.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
    pbox.style.transition = 'transform .12s ease-out';
    pbox.style.transform = 'perspective(900px) rotateY(' + (px * 7) + 'deg) rotateX(' + (-py * 7) + 'deg)';
  });
  pbox.addEventListener('pointerleave', () => {
    pbox.style.transition = 'transform .65s cubic-bezier(.34,1.45,.44,1)';
    pbox.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
  });
}

document.querySelectorAll('.proj').forEach(card => {
  card.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    const wasOpen = card.classList.contains('expanded');
    document.querySelectorAll('.proj.expanded').forEach(c => c.classList.remove('expanded'));
    if (!wasOpen) card.classList.add('expanded');
  });
});

const form = document.getElementById('contactForm'), sendBtn = document.getElementById('sendBtn'), note = document.getElementById('sendNote');
form.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(form);
  const lines = ['New message from my portfolio site:', '', 'Name: ' + data.get('name'), 'Email: ' + data.get('email')];
  if (data.get('subject')) lines.push('Subject: ' + data.get('subject'));
  lines.push('Project type: ' + data.get('ptype'));
  lines.push('Budget: ' + data.get('budget'));
  lines.push('', data.get('msg'));
  window.open('https://wa.me/2348135006380?text=' + encodeURIComponent(lines.join('\n')), '_blank');
  sendBtn.classList.remove('pulsed'); void sendBtn.offsetWidth; sendBtn.classList.add('pulsed');
  note.textContent = 'WhatsApp opened with your message ready — just press send there. Rather email? sosalarab2006@gmail.com';
});

document.getElementById('emailInstead').addEventListener('click', ev => {
  ev.preventDefault();
  const d2 = new FormData(form);
  const l2 = ['Name: ' + d2.get('name'), 'Email: ' + d2.get('email'), 'Project type: ' + d2.get('ptype'), 'Budget: ' + d2.get('budget'), '', d2.get('msg')];
  const subj = d2.get('subject') || 'New message from your portfolio site';
  window.location.href = 'mailto:sosalarab2006@gmail.com?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(l2.join('\n'));
});

// Text animations — Blur (hero), Fold (Work), Split (Services), Scroll Reveal (About)
(function () {
  var h1 = document.getElementById('heroH1');
  if (h1) {
    h1.innerHTML = h1.textContent.trim().split(/\s+/)
      .map(function (w, i) { return '<span class="bw" style="transition-delay:' + (i * 110) + 'ms">' + w + '</span>'; }).join(' ');
    requestAnimationFrame(function () { requestAnimationFrame(function () { h1.classList.add('played'); }); });
  }
  var workH2 = document.getElementById('workH2');
  if (workH2) {
    var lines = ['Built to be used,', 'not just', 'looked at.'];
    workH2.innerHTML = lines.map(function (t, i) {
      return '<span class="fd-line"><span class="fd-inner" style="transition-delay:' + (i * 150) + 'ms">' + t + '</span></span>';
    }).join('');
    var ioF = new IntersectionObserver(function (es) { es.forEach(function (e) {
      if (e.isIntersecting) { workH2.classList.add('played'); ioF.disconnect(); } }); }, { threshold: .4 });
    ioF.observe(workH2);
  }
  var svcH2 = document.getElementById('svcH2');
  if (svcH2) {
    svcH2.innerHTML = svcH2.textContent.trim().split(/\s+/)
      .map(function (w, i) { return '<span class="mask"><span class="sw" style="transition-delay:' + (i * 70) + 'ms">' + w + '</span></span>'; }).join(' ');
    var ioS = new IntersectionObserver(function (es) { es.forEach(function (e) {
      if (e.isIntersecting) { svcH2.classList.add('played'); ioS.disconnect(); } }); }, { threshold: .4 });
    ioS.observe(svcH2);
  }
  var aboutSec = document.getElementById('about');
  if (aboutSec) {
    function wrapWords(el) {
      Array.prototype.slice.call(el.childNodes).forEach(function (node) {
        if (node.nodeType === 3) {
          var frag = document.createDocumentFragment();
          node.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var sp = document.createElement('span'); sp.className = 'rw'; sp.textContent = part;
            frag.appendChild(sp);
          });
          el.replaceChild(frag, node);
        } else if (node.nodeType === 1) { wrapWords(node); }
      });
    }
    var ah = document.getElementById('aboutH2'); if (ah) wrapWords(ah);
    var at = document.getElementById('aboutText'); if (at) wrapWords(at);
    var units = aboutSec.querySelectorAll('.rw');
    function reveal() {
      var r = aboutSec.getBoundingClientRect(), vh = window.innerHeight;
      var p = Math.min(1, Math.max(0, (vh * .9 - r.top) / (r.height + vh * .3)));
      var n = Math.floor(p * units.length);
      units.forEach(function (u, i) { u.classList.toggle('on', i < n); });
    }
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(function () { reveal(); ticking = false; }); }
    }, { passive: true });
    reveal();
  }
})();
