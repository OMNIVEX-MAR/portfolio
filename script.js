/* Portfolio interactions: course gallery and video projects with filters, lightbox (keys and swipe), mobile menu and bottom bar,
   active nav link, back-to-top, counting stats, reveal on scroll. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  document.documentElement.classList.remove('no-js');
  $('#year').textContent = new Date().getFullYear();

  // ---------------------------------------------------------------- nav
  const nav = $('.nav');
  const menu = $('#menu');
  const menuBtn = $('.menu-btn');
  let scrim = null;
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    // Tapping anywhere outside the open menu closes it (phones).
    if (open && !scrim) {
      scrim = document.createElement('div');
      scrim.className = 'menu-scrim';
      scrim.addEventListener('click', () => setMenu(false));
      nav.after(scrim);
    } else if (!open && scrim) {
      scrim.remove();
      scrim = null;
    }
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  const toTop = $('.to-top');
  toTop.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 8);
    toTop.classList.toggle('show', window.scrollY > 700);
  };
  window.addEventListener('scroll', onScroll, {passive: true});
  onScroll();

  const links = [...$$('a[href^="#"]', menu), ...$$('.dock a')];
  const spy = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${e.target.id}`));
      }
    },
    {rootMargin: '-45% 0px -50% 0px'},
  );
  new Set(links.map((a) => a.getAttribute('href').slice(1))).forEach((id) => {
    const sec = document.getElementById(id);
    if (sec) spy.observe(sec);
  });
  // Experience and Skills have no bottom-bar button, so keep "About" lit while reading them.
  for (const id of ['experience', 'skills']) {
    const sec = document.getElementById(id);
    if (sec) new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && $$('.dock a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#about'))), {rootMargin: '-45% 0px -50% 0px'}).observe(sec);
  }

  // ---------------------------------------------------------------- reveal on scroll
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          reveal.unobserve(e.target);
        }
      }
    },
    {rootMargin: '0px 0px -8% 0px'},
  );
  const watch = (root = document) => $$('.reveal:not(.in)', root).forEach((el) => reveal.observe(el));
  watch();

  // ---------------------------------------------------------------- row of design tools under the photo (decoration only)
  // letters, full name, letter color, tile color. The order keeps similar colors apart; the last one is next to the first.
  const TOOLS = [
    ['Ps', 'Photoshop', '#31a8ff', '#001e36'], ['Ai', 'Illustrator', '#ff9a00', '#330000'], ['An', 'Animate', '#9999ff', '#00005b'], ['Kr', 'Krita', '#ff7ad9', '#2b1140'],
    ['Cc', 'CapCut', '#ffffff', '#111111'], ['Br', 'Bridge', '#ffb84d', '#2b1a00'], ['Xd', 'Adobe XD', '#ff61f6', '#470137'], ['3d', '3ds Max', '#2ec4c4', '#062a2a'],
    ['Af', 'Affinity', '#a7e92f', '#16240a'], ['Cs', 'Clip Studio Paint', '#d5dbe6', '#2b3140'], ['Fi', 'Figma', '#ff8571', '#1e1e1e'], ['Dw', 'Dreamweaver', '#4be32a', '#072401'],
    ['Gi', 'GIMP', '#c9b799', '#2a241c'], ['Su', 'SketchUp', '#ff4d4f', '#2a0d0d'], ['Sb', 'Substance 3D', '#8ee36a', '#0c2410'], ['Rh', 'Rhino', '#c2c7cf', '#0d0f14'],
    ['Zb', 'ZBrush', '#ff9466', '#2a1712'], ['Ca', 'Canva', '#22d3dc', '#2a1266'], ['Pc', 'Procreate', '#ff9ecb', '#151515'], ['Tb', 'Toon Boom', '#ffcc00', '#2a2200'],
    ['Me', 'Media Encoder', '#b98cff', '#2a0a5e'], ['In', 'Inkscape', '#e6edf5', '#1b232e'], ['Cad', 'AutoCAD', '#ff4f79', '#2b0713'], ['Cd', 'CorelDRAW', '#35c26b', '#06281a'],
    ['Ho', 'Houdini', '#ff7a1a', '#1a1a1a'], ['Ae', 'After Effects', '#cf96fd', '#1f0040'], ['Fr', 'Fresco', '#7fd8ff', '#04243a'], ['Bl', 'Blender', '#f5792a', '#1d2b3a'],
    ['Fm', 'Filmora', '#4fd69c', '#0b2233'], ['Pr', 'Premiere Pro', '#a78bff', '#14004d'], ['Sk', 'Sketch', '#fdb300', '#3a2400'], ['C4', 'Cinema 4D', '#5b8cff', '#0a1440'],
    ['Ac', 'Acrobat', '#ff5a4a', '#3a0a06'], ['Ma', 'Maya', '#5ce1e6', '#10303a'], ['Fc', 'Final Cut Pro', '#d7f205', '#1c1c22'], ['Ic', 'InCopy', '#ee6ad0', '#32002a'],
    ['Lr', 'Lightroom', '#5cc4ff', '#00263d'], ['Dr', 'DaVinci Resolve', '#ffd98a', '#14202e'], ['Au', 'Audition', '#00e4bb', '#003a33'], ['Id', 'InDesign', '#ff3366', '#49021f'],
  ];
  const dial = $('.dial ul');
  const dialName = $('.dial p');
  let center = 0;
  const tile = (i, at) => {
    const [letters, , color, bg] = TOOLS[(i + TOOLS.length) % TOOLS.length];
    const li = document.createElement('li');
    li.textContent = letters;
    li.dataset.at = at;
    li.style.setProperty('--c', color);
    li.style.setProperty('--bg', bg);
    return li;
  };
  dial.replaceChildren(...[-2, -1, 0, 1, 2].map((at) => tile(at, at)));
  const turnDial = () => {
    $$('[data-at="-3"]', dial).forEach((li) => li.remove()); // the tile that left on the last turn
    dial.append(tile(center + 3, 3));
    dial.lastChild.getBoundingClientRect(); // start the new tile from its hidden place
    $$('li', dial).forEach((li) => (li.dataset.at = li.dataset.at - 1));
    center = (center + 1) % TOOLS.length;
    dialName.textContent = TOOLS[center][1];
  };
  let dialTimer = 0;
  const runDial = () => {
    clearInterval(dialTimer);
    if (!document.hidden) dialTimer = setInterval(turnDial, 7000);
  };
  document.addEventListener('visibilitychange', runDial); // no turns while the tab is hidden
  runDial();

  // ---------------------------------------------------------------- stats count up once they are seen
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counter = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      counter.unobserve(e.target);
      const end = Number(e.target.dataset.count);
      if (still || !end) continue;
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 1100);
        e.target.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  });
  $$('[data-count]').forEach((el) => counter.observe(el));

  // ---------------------------------------------------------------- course gallery
  const works = window.WORKS || [];
  const order = ['All', 'Photoshop', 'Illustrator', 'InDesign', 'CorelDRAW', 'Animate', 'Video & Photo', '3D', 'TVET & Tech'];
  const counts = works.reduce((m, w) => ((m[w.group] = (m[w.group] || 0) + 1), m), {});
  const filters = $('#work-filters');
  const grid = $('#works');
  const PAGE = 12;
  let group = 'All';
  let shown = PAGE;

  order.forEach((g) => {
    if (g !== 'All' && !counts[g]) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = `${g}<span>${g === 'All' ? works.length : counts[g]}</span>`;
    b.setAttribute('aria-pressed', String(g === group));
    b.addEventListener('click', () => {
      group = g;
      shown = PAGE;
      $$('button', filters).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      draw();
      // Keep the chosen chip in view in the swipeable row, and bring the list back to its first lesson.
      b.scrollIntoView({inline: 'center', block: 'nearest', behavior: 'smooth'});
      if (grid.getBoundingClientRect().top < 0) $('#courses').scrollIntoView({behavior: 'smooth'});
    });
    filters.appendChild(b);
  });

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
  const visible = () => works.filter((w) => group === 'All' || w.group === group);

  function draw() {
    const list = visible();
    grid.innerHTML = list
      .slice(0, shown)
      .map(
        (w, i) => `<button class="work reveal" type="button" data-i="${i}">
          <img loading="lazy" ${w.srcset ? `srcset="${esc(w.srcset)}" sizes="(max-width: 560px) 46vw, 380px" ` : ''}src="${esc(w.img)}" alt="${esc(w.series)}: ${esc(w.title)}" width="960" height="540" />
          <div><small>${esc(w.series)}</small><strong>${esc(w.title)}</strong></div>
        </button>`,
      )
      .join('');
    if (grid.nextElementSibling?.classList.contains('more')) grid.nextElementSibling.remove();
    if (list.length > shown) {
      const more = document.createElement('button');
      more.type = 'button';
      more.className = 'btn btn-ghost more';
      more.textContent = `Show all ${list.length} lessons`;
      more.addEventListener('click', () => {
        const y = window.scrollY;
        shown = list.length;
        draw();
        window.scrollTo(0, y);
      });
      grid.after(more);
    }
    $$('.work', grid).forEach((b) =>
      b.addEventListener('click', () => {
        const items = visible().map((w) => ({src: w.img, caption: `${w.series} · ${w.title}`}));
        openBox(items, Number(b.dataset.i));
      }),
    );
    watch(grid);
  }
  draw();

  // ---------------------------------------------------------------- video projects (reels, motorcycle, refrigeration, electronics)
  // The web version (scripts/portfolio-build.py) removes the whole section when no video has an online link.
  if ($('#videos')) initVideos();
  function initVideos() {
    const videos = window.VIDEOS || [];
    const vOrder = ['All', 'Reels', 'Motorcycle', 'Refrigeration', 'Electronics'];
    const vRank = {Electronics: 0, Refrigeration: 1, Motorcycle: 2, Reels: 3}; // "All" shows the few long explainers before the 63 reels
    const vAbout = videos.reduce((m, v) => ((m[v.group] = v.about), m), {});
    const vCounts = videos.reduce((m, v) => ((m[v.group] = (m[v.group] || 0) + 1), m), {});
    const vFilters = $('#video-filters');
    const vGrid = $('#video-grid');
    const vAboutEl = $('#video-about');
    let vGroup = 'All';
    let vAll = false; // false: only the first full rows, true: every video in the group
    // Wide (16:9) cards take two columns, so the first page is counted in grid cells and always ends on a full row.
    const firstPage = (list) => {
      const cols = getComputedStyle(vGrid).gridTemplateColumns.split(' ').length || 1;
      const cells = Math.max(12, cols * 3);
      let used = 0;
      let n = 0;
      for (const v of list) {
        const w = v.vertical || cols < 2 ? 1 : 2;
        if (used + w > cells) break;
        used += w;
        n++;
      }
      return n;
    };
    $$('[data-video-total]').forEach((el) => {
      el.textContent = videos.length;
      if (el.dataset.count) el.dataset.count = videos.length;
    });
    const clock = (n) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
    const vVisible = () =>
      videos
        .map((v, i) => ({...v, i}))
        .filter((v) => vGroup === 'All' || v.group === vGroup)
        .sort((a, b) => (vGroup === 'All' ? vRank[a.group] - vRank[b.group] : 0) || a.i - b.i);

    vOrder.forEach((g) => {
      if (g !== 'All' && !vCounts[g]) return;
      const b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = `${g}<span>${g === 'All' ? videos.length : vCounts[g]}</span>`;
      b.setAttribute('aria-pressed', String(g === vGroup));
      b.addEventListener('click', () => {
        vGroup = g;
        vAll = false;
        $$('button', vFilters).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        vDraw();
        b.scrollIntoView({inline: 'center', block: 'nearest', behavior: 'smooth'});
        if (vGrid.getBoundingClientRect().top < 0) $('#videos').scrollIntoView({behavior: 'smooth'});
      });
      vFilters.appendChild(b);
    });

    function vDraw() {
      const list = vVisible();
      const vShown = vAll ? list.length : firstPage(list);
      vAboutEl.textContent = vGroup === 'All' ? '' : vAbout[vGroup] || '';
      vGrid.innerHTML = list
        .slice(0, vShown)
        .map(
          (v, i) => `<button class="vcard reveal${v.vertical ? '' : ' wide'}" type="button" data-i="${i}" aria-label="Play ${esc(v.title)} (${clock(v.seconds)})">
            <div class="vthumb">${v.vertical ? '' : `<span class="vblur" style="background-image:url('${esc(v.img)}')"></span>`}
              <img loading="lazy" src="${esc(v.img)}" alt="" />
              ${v.posted ? '<span class="vposted">Posted</span>' : ''}<span class="vplay" aria-hidden="true">▶</span><span class="vtime">${clock(v.seconds)}</span>
            </div>
            <div><small>${esc(v.group)}</small><strong>${esc(v.title)}</strong></div>
          </button>`,
        )
        .join('');
      if (vGrid.nextElementSibling?.classList.contains('more')) vGrid.nextElementSibling.remove();
      if (list.length > vShown) {
        const more = document.createElement('button');
        more.type = 'button';
        more.className = 'btn btn-ghost more';
        more.textContent = `Show all ${list.length} videos`;
        more.addEventListener('click', () => {
          const y = window.scrollY;
          vAll = true;
          vDraw();
          window.scrollTo(0, y);
        });
        vGrid.after(more);
      }
      $$('.vcard', vGrid).forEach((b) =>
        b.addEventListener('click', () => {
          const items = vVisible().map((v) => ({video: v.src, youtube: v.youtube, vertical: v.vertical, src: v.img, caption: `${v.group} · ${v.title}`}));
          openBox(items, Number(b.dataset.i));
        }),
      );
      watch(vGrid);
    }
    vDraw();
    let vCols = 0;
    window.addEventListener('resize', () => {
      const c = getComputedStyle(vGrid).gridTemplateColumns.split(' ').length;
      if (c !== vCols && !vAll) vDraw();
      vCols = c;
    });
  }

  // ---------------------------------------------------------------- lightbox (pictures and videos)
  const box = $('#lightbox');
  const boxImg = $('img', box);
  const boxCap = $('figcaption', box);
  const boxVid = $('video', box);
  const boxErr = $('.lb-error', box);
  let boxFrame = null; // YouTube player: made when a linked video is opened, removed when it is left
  const media = () => boxFrame || (boxVid.hidden ? boxImg : boxVid);
  const stopFrame = () => {
    boxFrame?.remove();
    boxFrame = null;
  };
  const playYouTube = (it) => {
    boxFrame = document.createElement('iframe');
    boxFrame.title = it.caption;
    boxFrame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    boxFrame.allowFullscreen = true;
    boxFrame.referrerPolicy = 'strict-origin-when-cross-origin'; // YouTube refuses to play without a referrer
    boxFrame.style.setProperty('--ar', it.vertical ? '9 / 16' : '16 / 9');
    boxFrame.src = `https://www.youtube-nocookie.com/embed/${it.youtube}?autoplay=1&playsinline=1&rel=0`;
    boxVid.after(boxFrame);
  };
  const stopVideo = () => {
    boxVid.pause();
    boxVid.removeAttribute('src');
    boxVid.load();
  };
  boxVid.addEventListener('error', () => {
    if (!boxVid.getAttribute('src')) return;
    // The page plays the original file from its project folder; it is only there on the computer that made it.
    boxVid.hidden = true;
    boxImg.hidden = false;
    boxErr.hidden = false;
    boxErr.textContent = 'This video plays from its project folder on the computer that made it, so it is not available here.';
  });
  let items = [];
  let at = 0;
  let lastFocus = null;

  function show(i) {
    at = (i + items.length) % items.length;
    const it = items[at];
    boxErr.hidden = true;
    stopFrame();
    boxImg.src = it.src;
    boxImg.alt = it.caption;
    boxImg.hidden = !!(it.video || it.youtube);
    boxVid.hidden = !it.video || !!it.youtube;
    if (it.youtube) {
      stopVideo();
      playYouTube(it);
    } else if (it.video) {
      boxVid.poster = it.src;
      boxVid.src = it.video;
      boxVid.play().catch(() => {}); // autoplay may need a tap; the controls are there
    } else stopVideo();
    boxCap.textContent = items[at].caption;
    $('.lb-prev', box).hidden = $('.lb-next', box).hidden = items.length < 2;
    $('.lb-count', box).textContent = items.length > 1 ? `${at + 1} / ${items.length}` : '';
    $('.lb-hint', box).hidden = items.length < 2 || !!it.youtube; // the player keeps its own touches
    // Load the next and previous pictures early so swiping feels instant.
    for (const d of [1, -1]) if (items.length > 1 && !it.video && !it.youtube) new Image().src = items[(at + d + items.length) % items.length].src;
  }
  function openBox(list, i) {
    items = list;
    lastFocus = document.activeElement;
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    show(i);
    $('.lb-close', box).focus();
  }
  function closeBox() {
    box.hidden = true;
    stopFrame();
    stopVideo();
    document.body.style.overflow = '';
    lastFocus?.focus();
  }
  $('.lb-close', box).addEventListener('click', closeBox);
  $('.lb-prev', box).addEventListener('click', () => show(at - 1));
  $('.lb-next', box).addEventListener('click', () => show(at + 1));
  box.addEventListener('click', (e) => {
    if (e.target === box) closeBox();
  });

  // Swipe left/right for the next picture, swipe down to close. Two-finger pinch zoom is left to the browser.
  let touch = null;
  const zoomed = () => (window.visualViewport ? visualViewport.scale > 1.01 : false);
  box.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    const vr = boxVid.hidden ? null : boxVid.getBoundingClientRect();
    const onControls = vr && t.clientY > vr.bottom - 70 && t.clientY < vr.bottom + 10;
    touch = e.touches.length === 1 && !zoomed() && !onControls ? {x: t.clientX, y: t.clientY, dx: 0, dy: 0} : null;
  }, {passive: true});
  box.addEventListener('touchmove', (e) => {
    const el = media();
    if (!touch || e.touches.length !== 1) return (touch = null), el.classList.remove('dragging'), (el.style.transform = '');
    touch.dx = e.touches[0].clientX - touch.x;
    touch.dy = e.touches[0].clientY - touch.y;
    el.classList.add('dragging');
    const down = Math.abs(touch.dy) > Math.abs(touch.dx) && touch.dy > 0;
    el.style.transform = down ? `translateY(${touch.dy}px) scale(${Math.max(0.85, 1 - touch.dy / 1200)})` : `translateX(${touch.dx}px)`;
    el.style.opacity = down ? String(Math.max(0.4, 1 - touch.dy / 400)) : '';
  }, {passive: true});
  box.addEventListener('touchend', () => {
    for (const el of [boxImg, boxVid]) {
      el.classList.remove('dragging');
      el.style.transform = '';
      el.style.opacity = '';
    }
    if (!touch) return;
    const {dx, dy} = touch;
    touch = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) && items.length > 1) show(at + (dx < 0 ? 1 : -1));
    else if (dy > 90 && dy > Math.abs(dx)) closeBox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) return setMenu(false);
    if (box.hidden) return;
    if (e.key === 'Escape') closeBox();
    else if (document.activeElement === boxVid) return;
    else if (e.key === 'ArrowLeft') show(at - 1);
    else if (e.key === 'ArrowRight') show(at + 1);
  });

  // Design and app images open in the same viewer, grouped by section.
  for (const sel of ['#designs', '#apps']) {
    const buttons = $$(`${sel} button[data-full]`);
    buttons.forEach((b, i) =>
      b.addEventListener('click', () => {
        const list = buttons.map((x) => ({src: x.dataset.full, caption: x.closest('figure')?.querySelector('figcaption')?.textContent || x.querySelector('img').alt}));
        openBox(list, i);
      }),
    );
  }
})();
