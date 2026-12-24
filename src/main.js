(function(){
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var coarse = window.matchMedia('(pointer: coarse)').matches;

  /* ---------- 滚动进度 + 导航阴影 + 回到顶部 ---------- */
  var progress = document.getElementById('progress');
  var nav = document.getElementById('nav');
  var toTop = document.getElementById('toTop');
  var scrollTicking = false;

  function onScroll(){
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(function(){
      var st = window.scrollY || document.documentElement.scrollTop;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.transform = 'scaleX(' + (h > 0 ? Math.min(st / h, 1) : 0) + ')';
      if (nav) nav.classList.toggle('scrolled', st > 8);
      if (toTop) toTop.classList.toggle('show', st > 640);
      scrollTicking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', function(){ window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); });

  /* ---------- 视差光斑（仅 GPU transform） ---------- */
  if (!reduced && !coarse && 'IntersectionObserver' in window) {
    var plxEls = document.querySelectorAll('[data-plx]');
    if (plxEls.length) {
      var plxTicking = false;
      window.addEventListener('scroll', function(){
        if (plxTicking) return; plxTicking = true;
        requestAnimationFrame(function(){
          var vh = window.innerHeight;
          plxEls.forEach(function(el){
            var r = el.getBoundingClientRect();
            var mid = r.top + r.height / 2;
            var offset = (mid - vh / 2) / vh;
            el.style.transform = 'translate3d(0,' + (offset * parseFloat(el.getAttribute('data-plx')) * 1000).toFixed(1) + 'px,0)';
          });
          plxTicking = false;
        });
      }, { passive: true });
    }
  }

  /* ---------- 滚动显现（方向感知） ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function(el){ io.observe(el); });
  } else {
    reveals.forEach(function(el){ el.classList.add('in'); });
  }

  /* ---------- 导航高亮 ---------- */
  var sections = ['features','demo','install','build','launch','resources'];
  var navMap = {};
  document.querySelectorAll('.nav-links a').forEach(function(a){
    navMap[a.getAttribute('href').slice(1)] = a;
  });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) {
          Object.keys(navMap).forEach(function(k){ navMap[k].classList.remove('active'); });
          var link = navMap[e.target.id];
          if (link) link.classList.add('active');
        }
      });
    }, { rootMargin: '-38% 0px -55% 0px' });
    sections.forEach(function(id){
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* ---------- 移动端菜单 ---------- */
  var burger = document.getElementById('burger');
  var navLinks = document.getElementById('navLinks');
  function closeMenu(refocus){
    if (!navLinks || !navLinks.classList.contains('open')) return;
    navLinks.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', '打开菜单');
    document.body.classList.remove('no-scroll');
    if (refocus) burger.focus();
  }
  if (burger && navLinks) {
    burger.addEventListener('click', function(){
      var open = navLinks.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
      document.body.classList.toggle('no-scroll', open);
    });
    navLinks.addEventListener('click', function(e){
      if (e.target.tagName === 'A') closeMenu(false);
    });
    // Close menu on Escape
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape') closeMenu(true);
    });
    // Close menu when resizing to desktop width
    window.addEventListener('resize', function(){
      if (window.innerWidth > 860) closeMenu(false);
    });
  }

  /* ---------- 复制按钮 ---------- */
  function fallbackCopy(text, done){
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch(e){}
    document.body.removeChild(ta);
  }
  var liveStatus = document.getElementById('liveStatus');
  document.querySelectorAll('[data-copy]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var text = btn.getAttribute('data-copy');
      var label = btn.querySelector('span');
      var done = function(){
        btn.classList.add('done');
        if (liveStatus) liveStatus.textContent = '命令已复制到剪贴板';
        if (label) {
          var old = label.textContent;
          label.textContent = '已复制 ✓';
          setTimeout(function(){ label.textContent = old; btn.classList.remove('done'); }, 1600);
        }
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function(){ fallbackCopy(text, done); });
      } else { fallbackCopy(text, done); }
    });
  });

  /* ---------- 安装选项卡（含键盘导航 + 漫游 tabindex） ---------- */
  function wireTabs(listSel, tabSel, activate){
    document.querySelectorAll(listSel).forEach(function(list){
      var tabs = Array.prototype.slice.call(list.querySelectorAll(tabSel));
      if (!tabs.length) return;
      function select(tab, focus){
        tabs.forEach(function(t){
          var on = t === tab;
          t.classList.toggle('active', on);
          t.setAttribute('aria-selected', String(on));
          t.tabIndex = on ? 0 : -1;
        });
        activate(tab);
        if (focus) tab.focus();
      }
      tabs.forEach(function(tab){
        tab.addEventListener('click', function(){ select(tab, false); });
        tab.addEventListener('keydown', function(e){
          var i = tabs.indexOf(tab), n = tabs.length, next = null;
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = tabs[(i + 1) % n];
          else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = tabs[(i - 1 + n) % n];
          else if (e.key === 'Home') next = tabs[0];
          else if (e.key === 'End') next = tabs[n - 1];
          if (next) { e.preventDefault(); select(next, true); }
        });
      });
      tabs.forEach(function(t){ t.tabIndex = t.classList.contains('active') ? 0 : -1; });
    });
  }
  wireTabs('.tabs', '.tab', function(tab){
    document.querySelectorAll('.tab-panel').forEach(function(p){ p.classList.remove('active'); });
    var panel = document.getElementById('tab-' + tab.getAttribute('data-tab'));
    if (panel) panel.classList.add('active');
  });
  wireTabs('.subtabs', '.subtab', function(tab){
    var group = tab.closest('.subtabs');
    var scope = (group && group.parentElement) || document;
    scope.querySelectorAll('.subpanel').forEach(function(p){ p.hidden = true; });
    var sp = document.getElementById('sub-' + tab.getAttribute('data-subtab'));
    if (sp) sp.hidden = false;
  });

  /* ---------- 卡片聚光 ---------- */
  if (!coarse) {
    document.querySelectorAll('.res, .b-card').forEach(function(card){
      card.addEventListener('pointermove', function(e){
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
        card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
      });
    });
  }

  /* ---------- 终端倾斜视差 ---------- */
  var termWin = document.getElementById('termWindow');
  if (termWin && !reduced && !coarse && window.matchMedia('(min-width: 1020px)').matches) {
    var scene = termWin.closest('.term-scene');
    if (scene) {
      scene.addEventListener('pointermove', function(e){
        var r = scene.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        termWin.style.transform =
          'rotate(' + (1.1 + px * 3) + 'deg) rotateX(' + (-py * 6).toFixed(2) + 'deg) rotateY(' + (px * 6).toFixed(2) + 'deg)';
      });
      scene.addEventListener('pointerleave', function(){
        termWin.style.transform = 'rotate(1.1deg)';
      });
    }
  }

  /* ---------- 终端打字动画 ---------- */
  var termBody = document.getElementById('termBody');
  var lines = [
    { html: '<span class="p">$</span> spf', type: true },
    { html: '<span class="d">┌ superfile · 终端文件管理器 ───────────┐</span>', type: false },
    { html: ' <span class="ok">~</span> <span class="d">projects</span>', type: false },
    { html: ' <span class="ok">▸</span> <span class="c">documents</span>     <span class="d">drwxr-xr-x  4.0K</span>', type: false },
    { html: ' <span class="ok">▸</span> <span class="c">projects</span>      <span class="d">drwxr-xr-x  4.0K</span>', type: false },
    { html: '   <span class="a">superfile</span>     <span class="d">-rw-r--r--  8.2K</span>', type: false },
    { html: '   <span class="a">themes/</span>      <span class="d">drwxr-xr-x  2.0K</span>', type: false },
    { html: '<span class="d">└────────────────────────────────────────┘</span>', type: false },
    { html: '<span class="p">›</span> <span class="c">j</span> 下移 · <span class="c">k</span> 上移 · <span class="c">l</span> 进入 · <span class="c">h</span> 返回 · <span class="c">q</span> 退出', type: false },
    { html: '<span class="p">$</span> <span class="tcaret"></span>', type: false }
  ];

  function startTerm(){
    if (!termBody || termBody.dataset.started) return;
    termBody.dataset.started = '1';
    termBody.hidden = false;
    if (reduced) {
      termBody.innerHTML = lines.map(function(l){ return '<div>' + l.html + '</div>'; }).join('');
      return;
    }
    var li = 0;
    function typeLine(){
      if (li >= lines.length) {
        setTimeout(function(){ termBody.innerHTML = ''; li = 0; typeLine(); }, 4600);
        return;
      }
      var line = lines[li];
      var row = document.createElement('div');
      termBody.appendChild(row);
      if (!line.type) {
        row.innerHTML = line.html;
        li++;
        setTimeout(typeLine, 120);
      } else {
        var plain = line.html.replace(/<[^>]+>/g, '');
        var ci = 0;
        var prefix = '<span class="p">$</span> ';
        (function step(){
          if (ci <= plain.replace('$ ','').length) {
            row.innerHTML = prefix + plain.slice(2, 2 + ci) + '<span class="tcaret"></span>';
            ci++;
            setTimeout(step, 80);
          } else {
            row.innerHTML = line.html;
            li++;
            setTimeout(typeLine, 240);
          }
        })();
      }
    }
    typeLine();
  }

  /* ---------- 外部资源统一降级（真实资源优先，断网时回退文字版） ---------- */
  document.querySelectorAll('img[data-fb]').forEach(function(img){
    var fb = img.nextElementSibling;
    var showFb = function(){
      img.style.display = 'none';
      if (fb) fb.hidden = false;
      if (fb && fb.id === 'termBody') startTerm();
    };
    var hideFb = function(){
      img.style.display = '';
      if (fb) fb.hidden = true;
    };
    img.addEventListener('error', showFb);
    img.addEventListener('load', hideFb);
    if (!('IntersectionObserver' in window)) {
      setTimeout(function(){ if (!img.complete || !img.naturalWidth) showFb(); }, 7000);
      return;
    }
    var io2 = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (!e.isIntersecting) return;
        io2.unobserve(img);
        setTimeout(function(){ if (!img.complete || !img.naturalWidth) showFb(); }, 7000);
      });
    }, { rootMargin: '120px' });
    io2.observe(img);
  });
})();
