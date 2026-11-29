/* Alma Premium — comportamento do site */
(function () {
  document.documentElement.classList.add('js');
  var D = window.ALMA || { encontros: [], viagens: [], galeria: [], vitrine: [], patrocinadores: [] };
  var reduz = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function foto(src, rotulo, classe, alt) {
    return '<div class="foto ' + (classe || 'r45') + '">' +
      (src ? '<img src="' + esc(src) + '" alt="' + esc(alt || rotulo) + '" loading="lazy">' : '<span class="rotulo">' + esc(rotulo) + '</span>') +
      '</div>';
  }
  function linkMarca(m, cor) {
    if (!m) return '';
    if (m.site) return '<a href="' + esc(m.site) + '" target="_blank" rel="noopener"' + (cor ? ' style="color:' + cor + '"' : '') + '>' + esc(m.nome) + '</a>';
    return esc(m.nome);
  }
  function porId(lista, id) { for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i]; return null; }
  function param(n) { return new URLSearchParams(location.search).get(n); }
  function idPagina() { var h = decodeURIComponent((location.hash || '').slice(1)); return h || param('id'); }

  /* ---------- Menu móvel ---------- */
  var botao = $('.menu-btn');
  if (botao) {
    botao.addEventListener('click', function () {
      var aberto = document.body.classList.toggle('menu-aberto');
      botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
      document.body.style.overflow = aberto ? 'hidden' : '';
    });
    $$('.menu-movel a').forEach(function (a) {
      a.addEventListener('click', function () { document.body.classList.remove('menu-aberto'); document.body.style.overflow = ''; });
    });
  }

  /* ---------- Agenda (próximos encontros) ---------- */
  $$('[data-agenda]').forEach(function (el) {
    var lim = +el.getAttribute('data-limite') || 99;
    var itens = D.encontros.filter(function (e) { return e.situacao === 'proximo'; }).slice(0, lim);
    if (!itens.length) { el.innerHTML = '<p class="vazio">Novas datas em breve.</p>'; return; }
    el.innerHTML = itens.map(function (e, i) {
      return '<div class="agenda-linha revela atraso-' + (i % 3) + '">' +
        '<div class="agenda-data"><b>' + esc(e.dia) + '</b><span>' + esc(e.mes) + '</span></div>' +
        '<div><a class="agenda-nome" href="encontro.html#' + encodeURIComponent(e.id) + '" style="color:inherit">' + esc(e.titulo) + '</a>' +
        '<p class="pequeno">' + esc(e.local) + ' · ' + esc(e.cidade) + (e.traje ? ' · Traje ' + esc(e.traje.toLowerCase()) : '') + '</p></div>' +
        '<span class="agenda-meta">Anfitrião: ' + linkMarca(e.anfitriao) + '</span>' +
        '<a class="btn btn-linha btn-pequeno" href="encontro.html#' + encodeURIComponent(e.id) + '">Confirmar presença</a>' +
        '</div>';
    }).join('');
  });

  /* ---------- Arquivo de encontros (com filtro por cidade e formato) ---------- */
  $$('[data-arquivo]').forEach(function (el) {
    var lim = +el.getAttribute('data-limite') || 99;
    var todos = D.encontros.filter(function (e) { return e.situacao === 'realizado'; });
    var filtroEl = $('[data-filtros-arquivo]');
    var estado = { cidade: 'Todas' };
    function desenha() {
      var itens = todos.filter(function (e) { return estado.cidade === 'Todas' || e.cidade === estado.cidade; }).slice(0, lim);
      el.innerHTML = itens.length ? itens.map(function (e, i) {
        return '<a class="card revela atraso-' + (i % 3) + '" href="encontro.html#' + encodeURIComponent(e.id) + '">' +
          '<div style="position:relative">' + '<span class="selo">' + esc(e.tipo) + '</span>' + foto(e.foto, '[Foto do encontro]', 'r32') + '</div>' +
          '<div class="legenda"><strong>' + esc(e.titulo) + '</strong><span>' + esc(e.local) + ' · ' + esc(e.cidade) + ' · ' + esc(e.mes) + ' ' + esc(e.ano) + '</span></div></a>';
      }).join('') : '<p class="vazio">Nenhum encontro nesta cidade ainda.</p>';
      observa(el);
    }
    if (filtroEl) {
      var cidades = ['Todas'].concat(todos.map(function (e) { return e.cidade; }).filter(function (c, i, a) { return a.indexOf(c) === i; }));
      filtroEl.innerHTML = cidades.map(function (c) {
        return '<button type="button" class="filtro" aria-pressed="' + (c === 'Todas') + '">' + esc(c) + '</button>';
      }).join('');
      $$('.filtro', filtroEl).forEach(function (b) {
        b.addEventListener('click', function () {
          $$('.filtro', filtroEl).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
          b.setAttribute('aria-pressed', 'true');
          estado.cidade = b.textContent;
          desenha();
        });
      });
    }
    desenha();
  });

  /* ---------- Galeria + lightbox ---------- */
  var lb = $('.lightbox');
  function abreLightbox(g) {
    if (!lb) return;
    $('.lightbox-conteudo', lb).innerHTML = foto(g.foto, '[Foto do encontro]', 'r32', g.nome) +
      '<div class="legenda"><strong>' + esc(g.nome) + '</strong><span>' + esc(g.cargo) + (g.encontro ? ' · ' + esc(g.encontro) : '') + '</span></div>';
    lb.classList.add('aberto');
    $('.lightbox-fechar', lb).focus();
  }
  if (lb) {
    $('.lightbox-fechar', lb).addEventListener('click', function () { lb.classList.remove('aberto'); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.classList.remove('aberto'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.classList.remove('aberto'); });
  }
  $$('[data-galeria]').forEach(function (el) {
    var lim = +el.getAttribute('data-limite') || 99;
    var so = el.hasAttribute('data-destaque');
    var itens = D.galeria.filter(function (g) { return !so || g.destaque; }).slice(0, lim);
    var formato = el.getAttribute('data-formato') || 'r45';
    el.innerHTML = itens.map(function (g, i) {
      var f = el.classList.contains('mosaico') ? ['r45', 'r32', 'r11'][i % 3] : formato;
      return '<button type="button" class="card revela atraso-' + (i % 3) + '" data-i="' + i + '" style="background:none;border:0;padding:0;text-align:left;cursor:zoom-in;font:inherit;color:inherit">' +
        foto(g.foto, '[Foto do encontro]', f, g.nome) +
        '<span class="legenda"><strong>' + esc(g.nome) + '</strong><span>' + esc(g.cargo) + ' · ' + esc(g.encontro) + '</span></span></button>';
    }).join('');
    $$('[data-i]', el).forEach(function (b) { b.addEventListener('click', function () { abreLightbox(itens[+b.getAttribute('data-i')]); }); });
  });

  /* ---------- Viagens ---------- */
  $$('[data-viagens]').forEach(function (el) {
    var lim = +el.getAttribute('data-limite') || 99;
    el.innerHTML = D.viagens.slice(0, lim).map(function (v, i) {
      return '<a class="card revela atraso-' + (i % 3) + '" href="viagem.html#' + encodeURIComponent(v.id) + '">' +
        foto(v.foto, '[Foto da viagem]', 'r32') +
        '<div class="legenda"><strong>' + esc(v.destino) + '</strong><span>' + esc(v.periodo) + ' · ' + esc(v.socios) + ' sócios</span></div></a>';
    }).join('');
  });

  /* ---------- Vitrine (com filtro por categoria) ---------- */
  $$('[data-vitrine]').forEach(function (el) {
    var lim = +el.getAttribute('data-limite') || 99;
    var so = el.hasAttribute('data-destaque');
    var todos = D.vitrine.filter(function (v) { return !so || v.destaque; });
    var filtroEl = $('[data-filtros-vitrine]');
    var cat = 'Todas';
    function desenha() {
      var itens = todos.filter(function (v) { return cat === 'Todas' || v.categoria === cat; }).slice(0, lim);
      el.innerHTML = itens.map(function (v, i) {
        var vendido = v.situacao === 'vendido';
                return '<div class="moldura revela atraso-' + (i % 3) + '" style="border-color:' + (vendido ? 'var(--line-2)' : 'var(--gold)') + '">' +
          '<div class="moldura-in" style="padding:12px 12px 24px">' +
          '<div style="position:relative">' + (vendido ? '<span class="selo">Vendido</span>' : '') + foto(v.foto, '[Foto do produto]', 'r43') + '</div>' +
          '<div style="padding:4px 12px 0;display:flex;flex-direction:column;gap:6px">' +
          '<span class="overline">' + esc(v.categoria) + '</span>' +
          '<strong style="font-family:var(--display);font-weight:400;font-size:22px">' + esc(v.titulo) + '</strong>' +
          '<span class="pequeno">' + linkMarca(v.patrocinador, 'var(--gold)') + ' · ' + esc(v.condicao) + '</span>' +
          '<span class="pequeno">' + esc(v.preco) + '</span>' +
          (vendido ? '' : '<a class="link-fio" style="margin-top:10px;align-self:flex-start" data-interesse="' + esc(v.categoria + ' · ' + v.titulo) + '" href="contato.html#form">Tenho interesse</a>') +
          '</div></div></div>';
      }).join('');
      $$('[data-interesse]', el).forEach(function (a) {
        a.addEventListener('click', function () { try { sessionStorage.setItem('almaInteresse', a.getAttribute('data-interesse')); } catch (x) {} });
      });
      observa(el);
    }
    if (filtroEl) {
      var cats = ['Todas'].concat(todos.map(function (v) { return v.categoria; }).filter(function (c, i, a) { return a.indexOf(c) === i; }));
      filtroEl.innerHTML = cats.map(function (c) { return '<button type="button" class="filtro" aria-pressed="' + (c === 'Todas') + '">' + esc(c) + '</button>'; }).join('');
      $$('.filtro', filtroEl).forEach(function (b) {
        b.addEventListener('click', function () {
          $$('.filtro', filtroEl).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
          b.setAttribute('aria-pressed', 'true'); cat = b.textContent; desenha();
        });
      });
    }
    desenha();
  });

  /* ---------- Patrocinadores ---------- */
  $$('[data-faixa]').forEach(function (el) {
    var lista = D.patrocinadores.map(function (p) {
      return '<a class="marca" href="' + esc(p.site) + '" target="_blank" rel="noopener">' + esc(p.nome) + '</a>';
    }).join('');
    var oculta = lista.replace(/<a /g, '<a tabindex="-1" ');
    el.innerHTML = '<div class="faixa-trilho"><div>' + lista + '</div><div aria-hidden="true">' + oculta + '</div></div>';
  });
  $$('[data-patrocinadores]').forEach(function (el) {
    el.innerHTML = D.patrocinadores.map(function (p, i) {
      return '<a class="moldura revela atraso-' + (i % 3) + '" href="' + esc(p.site) + '" target="_blank" rel="noopener" style="color:inherit">' +
        '<div class="moldura-in" style="align-items:center;justify-content:center;text-align:center;min-height:180px">' +
        '<span style="font-size:17px;font-weight:500;letter-spacing:.28em;text-transform:uppercase">' + esc(p.nome) + '</span>' +
        '<span class="pequeno">' + esc(p.setor) + '</span>' +
        '<span class="link-fio" style="margin-top:6px">Visitar o site</span></div></a>';
    }).join('');
  });

  /* ---------- Página de um encontro ---------- */
  var det = $('[data-encontro]');
  if (det) {
    var e = porId(D.encontros, idPagina()) || D.encontros[0];
    if (e) {
      document.title = e.titulo + ' · Alma Premium Brasil';
      $$('[data-e]').forEach(function (n) {
        var k = n.getAttribute('data-e');
        if (k === 'anfitriao') n.innerHTML = linkMarca(e.anfitriao);
        else if (k === 'data') n.textContent = e.dia + ' ' + e.mes + ' ' + e.ano;
        else n.textContent = e[k] || '';
      });
      var lista = function (arr) { return arr && arr.length ? arr.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') : '<li><span>[A preencher]</span></li>'; };
      var c = $('[data-e-cardapio]'); if (c) c.innerHTML = lista(e.cardapio);
      var b = $('[data-e-bebidas]'); if (b) b.innerHTML = lista(e.bebidas);
      var h = $('[data-e-charutos]'); if (h) h.innerHTML = lista(e.charutos);
      var g = $('[data-e-fotos]');
      if (g) {
        var fotos = e.fotos && e.fotos.length ? e.fotos : [{}, {}, {}];
        g.innerHTML = fotos.map(function (f, i) {
          return '<div class="card revela atraso-' + (i % 3) + '">' + foto(f.foto, '[Foto do encontro]', ['r45', 'r32', 'r11'][i % 3], f.nome) +
            (f.nome ? '<div class="legenda"><strong>' + esc(f.nome) + '</strong><span>' + esc(f.cargo) + '</span></div>' : '') + '</div>';
        }).join('');
      }
      var v = $('[data-e-video]');
      if (v && e.video) { v.outerHTML = '<a class="video revela visivel" href="' + esc(e.video) + '" target="_blank" rel="noopener"><span class="pulso"></span><span class="play"></span><span class="overline">Assistir ao vídeo</span></a>'; }
      $$('[data-so-proximo]').forEach(function (n) { n.hidden = e.situacao !== 'proximo'; });
      $$('[data-so-realizado]').forEach(function (n) { n.hidden = e.situacao !== 'realizado'; });
    }
  }

  /* ---------- Página de uma viagem ---------- */
  var detV = $('[data-viagem]');
  if (detV) {
    var vg = porId(D.viagens, idPagina()) || D.viagens[0];
    if (vg) {
      document.title = vg.destino + ' · Viagens · Alma Premium Brasil';
      $$('[data-v]').forEach(function (n) { n.textContent = vg[n.getAttribute('data-v')] || ''; });
      var gv = $('[data-v-fotos]');
      if (gv) {
        var fv = vg.fotos && vg.fotos.length ? vg.fotos : [{}, {}, {}, {}, {}, {}];
        gv.innerHTML = fv.map(function (f, i) {
          return '<div class="card revela atraso-' + (i % 3) + '">' + foto(f.foto, '[Foto da viagem]', ['r45', 'r32', 'r11'][i % 3]) + '</div>';
        }).join('');
      }
    }
  }

  window.addEventListener('hashchange', function () { if ($('[data-encontro]') || $('[data-viagem]')) location.reload(); });

  /* ---------- Formulários (demonstração: não enviam nada) ---------- */
  $$('form[data-form]').forEach(function (f) {
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ok = f.parentNode.querySelector('.form-ok');
      f.style.display = 'none';
      if (ok) { ok.classList.add('visivel'); ok.setAttribute('tabindex', '-1'); ok.focus(); }
    });
  });
  var assunto = param('assunto'), item = param('item');
  try { var guardado = sessionStorage.getItem('almaInteresse'); if (guardado && $('#mensagem')) { assunto = 'vitrine'; item = guardado; sessionStorage.removeItem('almaInteresse'); } } catch (x) {}
  if (assunto) {
    var sel = $('#assunto'); if (sel) sel.value = assunto;
    var msg = $('#mensagem'); if (msg && item) msg.value = 'Tenho interesse em: ' + item;
  }

  /* ---------- Revelação ao rolar ---------- */
  var io = null;
  function observa(raiz) {
    var els = $$('.revela:not(.visivel)', raiz || document);
    if (reduz || !('IntersectionObserver' in window)) { els.forEach(function (x) { x.classList.add('visivel'); }); return; }
    if (!io) io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('visivel'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (x) { io.observe(x); });
  }
  observa();

  /* ---------- Números que contam ---------- */
  $$('[data-contar]').forEach(function (el) {
    var alvo = +el.getAttribute('data-contar');
    var pre = el.getAttribute('data-prefixo') || '', suf = el.getAttribute('data-sufixo') || '';
    var fim = el.textContent;
    if (reduz || !('IntersectionObserver' in window)) return;
    el.textContent = pre + '0' + suf;
    var o = new IntersectionObserver(function (ents) {
      if (!ents[0].isIntersecting) return;
      o.disconnect();
      var t0 = performance.now(), dur = 2200;
      (function passo(t) {
        var x = Math.min(1, (t - t0) / dur), v = Math.round(alvo * (1 - Math.pow(1 - x, 3)));
        el.textContent = x < 1 ? pre + v.toLocaleString('pt-BR') + suf : fim;
        if (x < 1) requestAnimationFrame(passo);
      })(t0);
    }, { threshold: 0.5 });
    o.observe(el);
  });

  /* ---------- Topo mais escuro ao rolar ---------- */
  var topo = $('.topo');
  if (topo) window.addEventListener('scroll', function () {
    topo.style.background = window.scrollY > 40 ? 'rgba(11,11,12,.94)' : '';
  }, { passive: true });

  var ano = $('[data-ano]'); if (ano) ano.textContent = new Date().getFullYear();
})();
