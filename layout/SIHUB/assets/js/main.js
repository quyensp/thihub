/* =====================================================================
   THiHUB template v21 · main.js (JavaScript thuần, không thư viện)
   1 Ngày/Đêm, ngôn ngữ      2 Menu: sub menu, hamburger, đánh dấu trang đang xem
   3 Nút lên đầu trang       4 Sơ đồ hệ sinh thái + nền lưới động (chỉ Trang chủ)
   5 Bộ lọc + tìm kiếm       6 Biểu mẫu DEMO (chỉ kiểm tra, KHÔNG gửi)   7 Sao chép liên kết
   ===================================================================== */
(function(){
  'use strict';
  var each = function(list, fn){ Array.prototype.forEach.call(list, fn); };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var site = document.getElementById('site');

  /* Reveal homepage sections as they enter the viewport. */
  if (site && document.body.classList.contains('home') && !reduce) {
    var revealItems = document.querySelectorAll('.home main .new-metrics, .home main .new-manifesto, .home main .new-paths, .home main .new-ecosystem, .home main #doi-tac, .home main #san-pham, .home main .new-news, .home main .home-notices, .home main .home-events, .home main #ket-noi');
    if ('IntersectionObserver' in window && revealItems.length) {
      document.body.classList.add('reveal-ready');
      revealItems.forEach(function(item, index){
        item.setAttribute('data-reveal','');
        item.style.setProperty('--reveal-delay', (index % 3) * 90 + 'ms');
      });
      var revealObserver = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      }, {threshold:0.12, rootMargin:'0px 0px -36px 0px'});
      revealItems.forEach(function(item){ revealObserver.observe(item); });
    }
  }

  if (site && document.body.classList.contains('subpage') && !reduce && 'IntersectionObserver' in window) {
    var pageSections = document.querySelectorAll('.subpage main > .ph, .subpage main > .pg');
    if (pageSections.length) {
      document.body.classList.add('page-reveal-ready');
      var pageRevealObserver = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if (!entry.isIntersecting) return;
          entry.target.classList.add('page-visible');
          pageRevealObserver.unobserve(entry.target);
        });
      }, {threshold:0.06, rootMargin:'0px 0px -28px 0px'});
      pageSections.forEach(function(section, index){
        section.style.setProperty('--page-reveal-delay', Math.min(index, 2) * 70 + 'ms');
        pageRevealObserver.observe(section);
      });
    }
  }

  /* Keep the Facebook and Zalo rail available throughout the Vietnamese site. */
  if (site && !site.querySelector('.social-rail')) {
    var socialRail = document.createElement('nav');
    socialRail.className = 'social-rail';
    socialRail.setAttribute('aria-label', 'Kết nối mạng xã hội');
    var facebookLink = document.createElement('a');
    facebookLink.className = 'social-rail-link social-facebook';
    facebookLink.href = 'https://www.facebook.com/thihubthanhhoa';
    facebookLink.target = '_blank';
    facebookLink.rel = 'noopener';
    facebookLink.setAttribute('aria-label', 'THiHUB trên Facebook');
    facebookLink.title = 'Facebook';
    var facebookIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    facebookIcon.setAttribute('viewBox', '0 0 24 24');
    facebookIcon.setAttribute('aria-hidden', 'true');
    var facebookPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    facebookPath.setAttribute('d', 'M13.6 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6H17V3.1c-.8-.1-1.7-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.4H7.5v3.2h2.8V21z');
    facebookIcon.appendChild(facebookPath);
    facebookLink.appendChild(facebookIcon);
    var zaloLink = document.createElement('a');
    zaloLink.className = 'social-rail-link social-zalo';
    zaloLink.href = 'https://zalo.me/0981997066';
    zaloLink.target = '_blank';
    zaloLink.rel = 'noopener';
    zaloLink.setAttribute('aria-label', 'Liên hệ THiHUB qua Zalo');
    zaloLink.title = 'Zalo';
    zaloLink.textContent = 'Zalo';
    socialRail.appendChild(facebookLink);
    socialRail.appendChild(zaloLink);
    function addSocialIconLink(className, href, label, title, pathData) {
      var link = document.createElement('a');
      link.className = 'social-rail-link ' + className;
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener';
      link.setAttribute('aria-label', label);
      link.title = title;
      var icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      icon.setAttribute('viewBox', '0 0 24 24');
      icon.setAttribute('aria-hidden', 'true');
      var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', pathData);
      icon.appendChild(path);
      link.appendChild(icon);
      socialRail.appendChild(link);
    }
    addSocialIconLink('social-youtube', 'https://www.youtube.com/@THiHUB', 'THiHUB trên YouTube', 'YouTube', 'M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6z');
    addSocialIconLink('social-linkedin', 'https://www.linkedin.com/in/thanh-hoa-innovation-center-34505b450/', 'THiHUB trên LinkedIn', 'LinkedIn', 'M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.44-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.25 2.36 4.25 5.43v6.31zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zm1.78 13.02H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z');
    site.appendChild(socialRail);
  }

  /* Repeat partner logos enough times to cover the viewport at any zoom level. */
  var partnerMarquee = document.querySelector('#doi-tac .marquee');
  if (partnerMarquee) {
    var partnerRow = partnerMarquee.querySelector('.row');
    var sourceItems = partnerRow ? Array.prototype.filter.call(partnerRow.children, function(item){ return item.classList.contains('plogo') && !item.hasAttribute('aria-hidden'); }) : [];
    if (partnerRow && sourceItems.length) {
      var sourceGroup = document.createElement('div');
      sourceGroup.className = 'marquee-group';
      sourceItems.forEach(function(item){ sourceGroup.appendChild(item); });
      partnerRow.innerHTML = '';
      partnerRow.appendChild(sourceGroup);
      var syncPartnerMarquee = function(){
        var gap = parseFloat(getComputedStyle(partnerRow).columnGap) || 0;
        var step = sourceGroup.getBoundingClientRect().width + gap;
        if (!step) return;
        partnerRow.style.setProperty('--partner-shift', '-' + step + 'px');
        var count = Math.max(3, Math.ceil(partnerMarquee.getBoundingClientRect().width / step) + 2);
        while (partnerRow.children.length > count) partnerRow.removeChild(partnerRow.lastElementChild);
        while (partnerRow.children.length < count) {
          var clone = sourceGroup.cloneNode(true);
          clone.setAttribute('aria-hidden', 'true');
          partnerRow.appendChild(clone);
        }
      };
      syncPartnerMarquee();
      window.addEventListener('resize', syncPartnerMarquee, {passive:true});
      if (window.ResizeObserver) new ResizeObserver(syncPartnerMarquee).observe(partnerMarquee);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncPartnerMarquee);
    }
  }

  /* 1. Ngày/Đêm — giữ khóa lưu của v12 để người dùng không mất lựa chọn */
  var KEY = 'thihub-pa2-mode';
  var modeBtn = document.getElementById('mode-btn'), modeUse = document.getElementById('mode-use'), modeLabel = document.getElementById('mode-label');
  var onMode = [];
  function applyMode(m){
    site.dataset.mode = m;
    document.body.style.background = m === 'night' ? '#070F1F' : '#F4F8FB';
    if (modeUse) modeUse.setAttribute('href', m === 'night' ? '#i-sun' : '#i-moon');
    if (modeLabel) modeLabel.textContent = m === 'night' ? 'Ngày' : 'Đêm';
    onMode.forEach(function(f){ f(); });
  }
  if (modeBtn) modeBtn.addEventListener('click', function(){
    var m = site.dataset.mode === 'night' ? 'day' : 'night';
    applyMode(m);
    try { localStorage.setItem(KEY, m); } catch(e) {}
  });
  /* Nút ngôn ngữ: chuyển tới trang tương ứng. Trang không có cặp khai báo ở <body data-alt>. Dev gán phía máy chủ. */
  var langBtn = document.getElementById('lang-btn');
  if (langBtn) {
    var here = location.pathname.split('/').pop() || 'index.html';
    var alternate = document.body.getAttribute('data-alt') || (document.documentElement.lang === 'en' ? '../' + here : 'en/' + here);
    langBtn.href = alternate + location.search + location.hash;
    try {
      var pendingLanguageBack = JSON.parse(sessionStorage.getItem('thihub-language-back') || 'null');
      if (pendingLanguageBack && location.href !== pendingLanguageBack.source && location.href !== pendingLanguageBack.destination) sessionStorage.removeItem('thihub-language-back');
    } catch(e) {}
    langBtn.addEventListener('click', function(){
      var navTarget = document.body.getAttribute('data-nav');
      var topicView = new URLSearchParams(location.search).has('chuyen-muc');
      if (!navTarget && !topicView) return;
      var translatedParent;
      try {
        if (topicView) {
          var topicParent = new URL(location.href);
          if (document.documentElement.lang === 'en') topicParent.pathname = topicParent.pathname.replace(/\/en(?=\/)/, '');
          else if (!topicParent.pathname.startsWith('/en/')) topicParent.pathname = '/en' + topicParent.pathname;
          topicParent.search = '';
          topicParent.hash = '';
          translatedParent = topicParent.href;
        } else {
          translatedParent = document.documentElement.lang === 'en' ? '../' + navTarget : 'en/' + navTarget;
          var referrer = document.referrer ? new URL(document.referrer) : null;
          if (referrer && referrer.origin === location.origin && referrer.pathname.endsWith('/' + navTarget)) {
            var parentPath = referrer.pathname;
            if (document.documentElement.lang === 'en') parentPath = parentPath.replace(/\/en(?=\/)/, '');
            else if (!parentPath.startsWith('/en/')) parentPath = '/en' + parentPath;
            translatedParent = parentPath + referrer.search + referrer.hash;
          }
        }
        sessionStorage.setItem('thihub-language-back', JSON.stringify({ source: location.href, destination: new URL(langBtn.href, location.href).href, parent: new URL(translatedParent, location.href).href }));
      } catch(e) {}
    });
  }

  window.addEventListener('pageshow', function(event){
    var navigation = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    if (!event.persisted && (!navigation || navigation.type !== 'back_forward')) return;
    try {
      var pending = JSON.parse(sessionStorage.getItem('thihub-language-back') || 'null');
      if (pending && pending.source === location.href && pending.parent) {
        sessionStorage.removeItem('thihub-language-back');
        location.replace(pending.parent);
      }
    } catch(e) {}
  });

    /* 2. Home-template menu controller: works with .panel/.menu/.burger markup. */
  var panel = document.getElementById('panel');
  var menu = document.querySelector('.menu');
  var burger = document.querySelector('.burger');
  var subs = menu ? menu.querySelectorAll(':scope > li') : [];
  function closeSubs(except){
    each(subs, function(li){
      if (li === except) return;
      var button = li.querySelector(':scope > button');
      if (button) button.setAttribute('aria-expanded', 'false');
    });
  }
  each(subs, function(li){
    var button = li.querySelector(':scope > button');
    var submenu = li.querySelector('.sub');
    if (!button || !submenu) return;
    button.addEventListener('click', function(){
      var open = button.getAttribute('aria-expanded') !== 'true';
      closeSubs(li);
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  function setPanel(open){
    if (panel) panel.classList.toggle('open', open);
    if (burger) {
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    }
  }
  if (burger) burger.addEventListener('click', function(){ setPanel(!panel || !panel.classList.contains('open')); });
  document.addEventListener('click', function(e){
    if (panel && !panel.contains(e.target) && burger && !burger.contains(e.target)) { closeSubs(); setPanel(false); }
  });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape') { closeSubs(); setPanel(false); if (burger) burger.focus(); }
  });/* Trang đang xem: header + cột phụ. Trang chi tiết khai báo trang cha qua <body data-nav="tin-tuc.html">.
     Dev dựng thật thì gán aria-current="page" và class is-active phía máy chủ theo URL. */
  var file = (location.pathname.split('/').pop() || 'index.html');
  var cur = document.body.getAttribute('data-nav') || file;
  each(document.querySelectorAll('.menu .sub a, .side-nav a'), function(a){
    if (a.getAttribute('href') === cur) {
      a.setAttribute('aria-current', 'page');
      var li = a.closest('.ni'); if (li) li.classList.add('is-active');
    }
  });

  /* 3. Nút lên đầu trang (v12) */
  var tt = document.getElementById('totop');
  if (tt) {
    addEventListener('scroll', function(){ tt.classList.toggle('on', scrollY > 600); }, {passive:true});
    tt.addEventListener('click', function(e){
      e.preventDefault();
      scrollTo({top:0, behavior: reduce ? 'auto' : 'smooth'});
    });
  }

  /* 4. Sơ đồ hệ sinh thái + nền lưới động — mã v12, chỉ chạy khi trang có sơ đồ (Trang chủ).
        Liên kết trong panel trỏ sang trang con thay cho neo của bản một trang. */
  var orbit = document.querySelector('.orbit');
  if (orbit) {
    var DATA = {
      st: {x:280, y:349, d:'down', t:'Startup — khởi nghiệp sáng tạo', l:['Ý tưởng và nhóm khởi nghiệp','Dự án đang ươm tạo','Doanh nghiệp khởi nghiệp sáng tạo','Doanh nghiệp đang tăng trưởng'], a:'Tìm hiểu chương trình ươm tạo →', h:'uom-tao.html'},
      dn: {x:149, y:149, d:'down', t:'Nhà doanh nghiệp', l:['Doanh nghiệp nhỏ và vừa','Hợp tác xã','Doanh nghiệp lớn đồng hành','Doanh nghiệp khoa học và công nghệ'], a:'Gửi bài toán cho Trung tâm →', h:'gui-bai-toan.html'},
      tt: {x:411, y:411, d:'up', t:'Nhà đầu tư thiên thần', l:['Nhà đầu tư cá nhân','Mạng lưới nhà đầu tư thiên thần']},
      qm: {x:280, y:465, d:'up', t:'Quỹ đầu tư mạo hiểm', l:['Quỹ đầu tư mạo hiểm','Quỹ đầu tư khởi nghiệp sáng tạo','Ngân hàng, tổ chức tài chính']},
      ht: {x:149, y:411, d:'up', t:'Tổ chức hỗ trợ', l:['Vườn ươm','Tổ chức thúc đẩy kinh doanh','Đơn vị tư vấn pháp lý và sở hữu trí tuệ','Đơn vị kế toán, kiểm toán']},
      qt: {x:95, y:280, d:'right', t:'Tổ chức quốc tế', l:['Đại sứ quán','Cơ quan xúc tiến','Đối tác phát triển','Tổ chức quốc tế'], a:'Hợp tác quốc tế →', h:'doi-tac.html'},
      vt: {x:411, y:149, d:'down', t:'Viện/Trường Đại học', l:['Viện nghiên cứu','Trường Đại học','Trung tâm nghiên cứu và phát triển']},
      nn: {x:280, y:95, d:'down', t:'Nhà nước', l:['UBND tỉnh','Sở, ban, ngành','Chính quyền địa phương'], a:'Cơ sở hình thành →', h:'co-so-hinh-thanh.html'},
      cg: {x:465, y:280, d:'left', t:'Chuyên gia và cố vấn', l:['Chuyên gia trong nước và quốc tế','Nhà khoa học','Cố vấn khởi nghiệp'], a:'Mạng lưới chuyên gia →', h:'chuyen-gia.html'}
    };
    var panel = document.getElementById('panel'), pt = document.getElementById('panel-t'), pl = document.getElementById('panel-l'), pa = document.getElementById('panel-a');
    var BOX_W = 186, BOX_H = 42, GAP = 12, EDGE = 6, VB = 560, openKey = null, closeTimer = null;
    var place = function(d){
      var w = orbit.clientWidth, h = orbit.clientHeight, s = w / VB;
      var nx = d.x * s, ny = d.y * s, hw = (BOX_W / 2) * s, hh = (BOX_H / 2) * s;
      var pw = panel.offsetWidth, ph = panel.offsetHeight, L, T;
      if (d.d === 'down')      { L = nx - pw / 2;        T = ny + hh + GAP; }
      else if (d.d === 'up')   { L = nx - pw / 2;        T = ny - hh - GAP - ph; }
      else if (d.d === 'right'){ L = nx + hw + GAP;      T = ny - ph / 2; }
      else                     { L = nx - hw - GAP - pw; T = ny - ph / 2; }
      L = Math.max(EDGE, Math.min(L, w - pw - EDGE));
      T = Math.max(EDGE, Math.min(T, h - ph - EDGE));
      panel.style.left = Math.round(L) + 'px';
      panel.style.top  = Math.round(T) + 'px';
    };
    var openP = function(k){
      var d = DATA[k]; if (!d) return;
      openKey = k; pt.textContent = d.t; pl.innerHTML = '';
      d.l.forEach(function(x){ var li = document.createElement('li'); li.textContent = x; pl.appendChild(li); });
      if (d.a) { pa.textContent = d.a; pa.setAttribute('href', d.h); pa.style.display = 'inline-block'; } else { pa.style.display = 'none'; }
      panel.classList.add('on'); place(d);
    };
    var closeP = function(){ panel.classList.remove('on'); openKey = null; };
    var deferClose = function(){ clearTimeout(closeTimer); closeTimer = setTimeout(closeP, 140); };
    each(orbit.querySelectorAll('.nd'), function(g){
      g.addEventListener('pointerenter', function(){ clearTimeout(closeTimer); openP(g.getAttribute('data-k')); });
      g.addEventListener('pointerleave', deferClose);
      g.addEventListener('click', function(e){ e.stopPropagation(); openP(g.getAttribute('data-k')); });
      g.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); openP(g.getAttribute('data-k')); } });
    });
    panel.addEventListener('pointerenter', function(){ clearTimeout(closeTimer); });
    panel.addEventListener('pointerleave', deferClose);
    document.getElementById('panel-x').addEventListener('click', function(e){ e.stopPropagation(); closeP(); });
    document.addEventListener('click', function(e){ if (!panel.contains(e.target)) closeP(); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeP(); });
    window.addEventListener('resize', function(){ if (openKey) place(DATA[openKey]); });
  }
  var cv = document.getElementById('net');
  if (cv) {
    var ctx = cv.getContext('2d'), pts = [], W = 0, H = 0, nodeCol = '#3FC7DE', edgeCol = 'rgba(63,199,222,.16)';
    var draw = function(){
      ctx.clearRect(0,0,W,H);
      for (var i = 0; i < pts.length; i++){
        var p = pts[i];
        for (var j = i+1; j < pts.length; j++){
          var q = pts[j], dx = p.x-q.x, dy = p.y-q.y;
          if (dx*dx+dy*dy < 15000){ ctx.strokeStyle = edgeCol; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y); ctx.stroke(); }
        }
      }
    };
    var readColors = function(){
      var cs = getComputedStyle(site);
      nodeCol = cs.getPropertyValue('--node').trim() || nodeCol;
      edgeCol = cs.getPropertyValue('--edge').trim() || edgeCol;
      if (reduce) draw();
    };
    var size = function(){
      var r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
      W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d,0,0,d,0,0);
      var n = Math.min(70, Math.round(W * H / 16000)); pts = [];
      for (var i = 0; i < n; i++) pts.push({x: Math.random()*W, y: Math.random()*H, vx: (Math.random()-.5)*.25, vy: (Math.random()-.5)*.25});
    };
    var tick = function(){
      pts.forEach(function(p){ p.x += p.vx; p.y += p.vy; if (p.x<0||p.x>W) p.vx*=-1; if (p.y<0||p.y>H) p.vy*=-1; });
      draw(); requestAnimationFrame(tick);
    };
    onMode.push(readColors);
    size(); window.addEventListener('resize', function(){ size(); if (reduce) draw(); });
    readColors();
    if (reduce) draw(); else requestAnimationFrame(tick);
  }
  try { var saved = localStorage.getItem(KEY); if (saved === 'day' || saved === 'night') applyMode(saved); } catch(e) {}

  /* 5. Bộ lọc + tìm kiếm (mẫu THVC): <div data-filter="id-danh-sach">; mỗi mục có data-cat="a b" */
  each(document.querySelectorAll('[data-filter]'), function(f){
    var list = document.getElementById(f.getAttribute('data-filter')); if (!list) return;
    var items = list.querySelectorAll('[data-cat]'), chips = f.querySelectorAll('.fchip'), q = f.querySelector('input[type="search"]'), sel = f.querySelector('select[data-facet]'), from = f.querySelector('[data-date-from]'), to = f.querySelector('[data-date-to]');
    var cnt = document.querySelector('[data-count="' + list.id + '"]'), empty = document.querySelector('[data-empty="' + list.id + '"]');
    var pressed = f.querySelector('.fchip[aria-pressed="true"]'), cat = pressed ? pressed.getAttribute('data-value') : 'all';
    var normalize = function(value){ return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\s+/g, ' ').trim(); };
    var apply = function(){
      var s = normalize(q && q.value || ''), n = 0;
      each(items, function(it){
        var heading = it.querySelector('h3'), info = it.querySelector('.info');
        var content = list.id === 'ds-su-kien' ? (heading ? heading.textContent : '') + ' ' + (info ? info.textContent : '') + ' ' + (it.getAttribute('data-location') || '') : it.textContent;
        var eventStart = it.getAttribute('data-date-start') || (list.id === 'ds-su-kien' ? '' : it.getAttribute('data-date'));
        var eventEnd = it.getAttribute('data-date-end') || eventStart;
        var dateOk = ((!from || !from.value) && (!to || !to.value)) || (!!eventStart && (!from || !from.value || eventEnd >= from.value) && (!to || !to.value || eventStart <= to.value));
        var ok = (cat === 'all' || (' ' + it.getAttribute('data-cat') + ' ').indexOf(' ' + cat + ' ') > -1)
              && (!sel || sel.value === 'all' || (' ' + (it.getAttribute('data-nt') || '') + ' ').indexOf(' ' + sel.value + ' ') > -1)
              && (!s || normalize(content).indexOf(s) > -1)
              && dateOk;
        it.classList.toggle('hide', !ok); if (ok) n++;
      });
      if (cnt) cnt.textContent = n + ' kết quả';
      if (empty) empty.classList.toggle('show', n === 0);
    };
    each(chips, function(b){ b.addEventListener('click', function(){
      cat = b.getAttribute('data-value');
      each(chips, function(x){ x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      apply();
    }); });
    if (q) {
      q.setAttribute('aria-controls', list.id);
      q.addEventListener('input', apply);
      q.addEventListener('search', apply);
      q.addEventListener('keydown', function(e){ if (e.key === 'Escape' && q.value) { q.value = ''; apply(); } });
    }
    if (sel) sel.addEventListener('change', apply);
    if (from) from.addEventListener('change', apply);
    if (to) to.addEventListener('change', apply);
    each(f.querySelectorAll('[data-date-picker]'), function(button){ button.addEventListener('click', function(){ var input = document.getElementById(button.getAttribute('data-date-picker')); if (!input) return; if (input.showPicker) input.showPicker(); else { input.focus(); input.click(); } }); });
    apply();
  });

  /* 6. Biểu mẫu DEMO: chỉ kiểm tra dữ liệu, KHÔNG gửi đi. Dev nối máy chủ, chống spam (ô .hp), lưu tệp. */
  each(document.querySelectorAll('form[data-demo]'), function(form){
    var ok = form.querySelector('.fmsg.ok'), bad = form.querySelector('.fmsg.bad');
    var check = function(fld){
      var inp = fld.querySelector('input, select, textarea'); if (!inp) return true;
      var filled = inp.type === 'checkbox' ? inp.checked : (inp.type === 'file' ? inp.files.length > 0 : inp.value.trim() !== '');
      var valid = filled && inp.checkValidity();
      fld.classList.toggle('invalid', !valid);
      inp.setAttribute('aria-invalid', valid ? 'false' : 'true');
      return valid;
    };
    each(form.querySelectorAll('.fld[data-req]'), function(fld){
      var inp = fld.querySelector('input, select, textarea');
      inp.addEventListener('blur', function(){ check(fld); });
      inp.addEventListener('change', function(){ if (fld.classList.contains('invalid')) check(fld); });
    });
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var first = null;
      each(form.querySelectorAll('.fld[data-req]'), function(fld){ if (!check(fld) && !first) first = fld; });
      ok.classList.remove('show'); bad.classList.remove('show');
      var box = first ? bad : ok;
      box.classList.add('show');
      box.scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block:'center'});
      if (!first) form.reset();
    });
  });

  /* 8. Trang Liên hệ mở từ trang sản phẩm: ?sp=Tên sản phẩm -> điền sẵn nội dung */
  try {
    var spName = new URLSearchParams(location.search).get('sp'), msg = document.getElementById('f-message');
    if (spName && msg && !msg.value) msg.value = 'Tôi quan tâm sản phẩm:' + ' ' + spName + '. ' + 'Đề nghị Trung tâm tư vấn và trình diễn.';
  } catch(e) {}

  /* 7. Sao chép liên kết bài viết */
  each(document.querySelectorAll('[data-copy-link]'), function(b){
    b.addEventListener('click', function(){
      var done = function(){ b.textContent = 'Đã sao chép'; setTimeout(function(){ b.textContent = 'Sao chép liên kết'; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, done); else done();
    });
  });
})();
