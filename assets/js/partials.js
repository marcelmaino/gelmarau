/* ==========================================================================
   GEL Marau - Partials
   Injeta Navbar, Mega Menu e Footer em páginas internas para manter o DRY.
   Use data-partial="nav" ou data-partial="footer" no elemento alvo.
   ========================================================================== */

(function () {
  'use strict';

  const navHTML = `
<header class="gel-nav" data-nav>
  <div class="max-w-8xl mx-auto px-6 lg:px-10 py-5 flex items-center justify-between gap-6">
    <a href="index.html" class="flex items-center gap-3 group">
      <img src="assets/img/logo_gremio_esportivo_liberdade.png" alt="GEL Marau" class="h-16">
    </a>
    <nav class="hidden lg:flex items-center gap-8">
      <a href="institucional.html" class="nav-link" data-nav-link="institucional">Institucional</a>
      <a href="infraestrutura.html" class="nav-link" data-nav-link="infraestrutura">Infraestrutura</a>
      <a href="eventos.html" class="nav-link" data-nav-link="eventos">Eventos</a>
      <a href="comenda-do-gel.html" class="nav-link" data-nav-link="comendas">Comendas</a>
      <a href="horarios.html" class="nav-link" data-nav-link="horarios">Horários</a>
      <a href="contato.html" class="nav-link" data-nav-link="contato">Contato</a>
    </nav>
    <div class="flex items-center gap-3">
      <a href="contato.html" class="hidden sm:inline-flex btn btn-aqua">
        Visite o GEL
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M2 8h12m0 0L9 3m5 5L9 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
      <button class="menu-toggle lg:hidden" data-menu-toggle aria-label="Abrir menu">
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
      </button>
    </div>
  </div>
</header>

<div class="mega-menu" data-mega-menu>
  <div class="h-full flex flex-col px-6 lg:px-10 pt-32 pb-12 max-w-8xl mx-auto w-full">
    <div class="flex-1 grid lg:grid-cols-3 gap-8">
      <div class="lg:col-span-2">
        <div class="eyebrow text-aqua-soft mb-8" data-menu-meta>navegue</div>
        <ul class="space-y-3">
          <li><a href="index.html" class="mega-menu-link">Início</a></li>
          <li><a href="institucional.html" class="mega-menu-link"><em>Institucional</em></a></li>
          <li><a href="infraestrutura.html" class="mega-menu-link">Infraestrutura</a></li>
          <li><a href="eventos.html" class="mega-menu-link">Eventos</a></li>
          <li><a href="comenda-do-gel.html" class="mega-menu-link"><em>Comendas</em></a></li>
          <li><a href="horarios.html" class="mega-menu-link">Horários</a></li>
          <li><a href="contato.html" class="mega-menu-link">Contato</a></li>
        </ul>
      </div>
      <div class="space-y-10">
        <div data-menu-meta>
          <div class="eyebrow text-aqua-soft mb-3">Endereço</div>
          <p class="text-cream/90 leading-relaxed">Rua Clemente Gaspodini, 65<br/>Marau · RS</p>
        </div>
        <div data-menu-meta>
          <div class="eyebrow text-aqua-soft mb-3">Contato</div>
          <p class="text-cream/90 leading-relaxed">(54) 3342-6650<br/>atendimento@gelmarau.com.br</p>
        </div>
        <div data-menu-meta>
          <div class="eyebrow text-aqua-soft mb-3">Atalhos</div>
          <div class="flex flex-col gap-2">
            <a href="diretoria.html" class="link-underline text-cream/80">Diretoria</a>
            <a href="estatuto.html" class="link-underline text-cream/80">Estatuto</a>
            <a href="eleicoes-2026.html" class="link-underline text-cream/80">Eleições 2026</a>
            <a href="20-anos-gel.html" class="link-underline text-cream/80">20 anos GEL</a>
          </div>
        </div>
      </div>
    </div>
    <div class="border-t border-cream/10 pt-6 flex justify-between items-center text-cream/60 text-sm" data-menu-meta>
      <span>© <span data-year>2026</span> Grêmio Esportivo Liberdade</span>
      <a href="https://facebook.com" class="link-underline">Facebook</a>
    </div>
  </div>
</div>
`;

  const footerHTML = `
<footer class="bg-night text-cream pt-24 pb-10 relative">
  <div class="absolute top-0 left-0 right-0 -translate-y-1/2 hidden md:block">
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" class="w-full h-24" fill="none">
      <path d="M0,80 Q360,0 720,60 T1440,40 V120 H0 Z" fill="#061425"/>
    </svg>
  </div>
  <div class="max-w-8xl mx-auto px-6 lg:px-10 relative">
    <div class="grid lg:grid-cols-12 gap-10 mb-16">
      <div class="lg:col-span-5">
        <a href="index.html" class="flex items-center gap-3 mb-6">
          <img src="assets/img/logo_gremio_esportivo_liberdade.png" alt="GEL Marau" class="h-16">
        </a>
        <p class="text-cream/60 leading-relaxed max-w-md">
          O mais completo clube social e esportivo de Marau. Há quase um século conectando gerações em torno do esporte, da cultura e da convivência.
        </p>
      </div>
      <div class="lg:col-span-7 grid sm:grid-cols-3 gap-8">
        <div>
          <div class="eyebrow text-aqua-soft mb-5">Navegação</div>
          <ul class="space-y-3 text-cream/80">
            <li><a href="institucional.html" class="hover:text-aqua transition">Institucional</a></li>
            <li><a href="diretoria.html" class="hover:text-aqua transition">Diretoria</a></li>
            <li><a href="infraestrutura.html" class="hover:text-aqua transition">Infraestrutura</a></li>
            <li><a href="eventos.html" class="hover:text-aqua transition">Eventos</a></li>
            <li><a href="horarios.html" class="hover:text-aqua transition">Horários</a></li>
          </ul>
        </div>
        <div>
          <div class="eyebrow text-aqua-soft mb-5">Tradições</div>
          <ul class="space-y-3 text-cream/80">
            <li><a href="comenda-do-gel.html" class="hover:text-aqua transition">Comenda do GEL</a></li>
            <li><a href="comenda-jovem.html" class="hover:text-aqua transition">Comenda Jovem</a></li>
            <li><a href="20-anos-gel.html" class="hover:text-aqua transition">20 anos GEL</a></li>
            <li><a href="estatuto.html" class="hover:text-aqua transition">Estatuto</a></li>
            <li><a href="eleicoes-2026.html" class="hover:text-aqua transition">Eleições 2026</a></li>
          </ul>
        </div>
        <div>
          <div class="eyebrow text-aqua-soft mb-5">Contato</div>
          <ul class="space-y-3 text-cream/80">
            <li>Rua Clemente Gaspodini, 65<br/>Marau · RS</li>
            <li><a href="tel:+555433426650" class="hover:text-aqua transition">(54) 3342-6650</a></li>
            <li><a href="mailto:atendimento@gelmarau.com.br" class="hover:text-aqua transition break-all">atendimento@gelmarau.com.br</a></li>
            <li><a href="localizacao.html" class="link-underline text-aqua-soft">Veja no mapa</a></li>
          </ul>
        </div>
      </div>
    </div>
    <div class="bg-deep-2/40 border border-cream/10 rounded-3xl p-8 lg:p-12 mb-16">
      <div class="grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <div class="eyebrow text-aqua mb-4">fique por dentro</div>
          <h3 class="font-display text-3xl lg:text-4xl">Receba os comunicados oficiais do GEL.</h3>
        </div>
        <form class="flex flex-col sm:flex-row gap-3 items-end">
          <div class="flex-1 w-full">
            <label class="eyebrow text-cream/50 mb-2 block">seu e-mail</label>
            <input type="email" required placeholder="seu@email.com" class="gel-input gel-input-light" />
          </div>
          <button type="submit" class="btn btn-aqua">Inscrever-se</button>
        </form>
      </div>
    </div>
    <div class="border-t border-cream/10 pt-8 flex flex-col lg:flex-row gap-4 items-center justify-between text-sm text-cream/50">
      <div>© <span data-year>2026</span> Grêmio Esportivo Liberdade. Todos os direitos reservados.</div>
      <div class="flex items-center gap-6">
        <a href="#" class="hover:text-aqua transition">Política de Privacidade</a>
        <a href="#" class="hover:text-aqua transition">Cookies</a>
        <a href="#" class="hover:text-aqua transition">Facebook</a>
      </div>
    </div>
  </div>
</footer>
`;

  const navMount = document.querySelector('[data-partial="nav"]');
  if (navMount) {
    navMount.outerHTML = navHTML;

    const active = document.body.dataset.page;
    if (active) {
      const el = document.querySelector(`[data-nav-link="${active}"]`);
      if (el) {
        el.classList.add('text-aqua');
        el.style.fontWeight = '600';
      }
    }

    const navTheme = document.body.dataset.navTheme;
    if (navTheme === 'dark') {
      document.querySelector('.gel-nav')?.classList.add('theme-dark');
    }
  }

  const footMount = document.querySelector('[data-partial="footer"]');
  if (footMount) {
    footMount.outerHTML = footerHTML;
  }
})();
