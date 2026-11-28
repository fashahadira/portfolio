(function () {
  const mobile = () => matchMedia('(max-width: 768px)').matches;
  const page = (location.pathname.split('/').pop() || 'index.html').replace('.html', '');
  const SECS = ['biodata', 'portfolio', 'video', 'comments'];

  if (mobile() && SECS.includes(page) && location.protocol !== 'file:') {
    location.replace('index.html#' + page);
    return;
  }

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function navH() {
    const s = document.querySelector('.side');
    document.documentElement.style.setProperty('--nav-h', s ? s.offsetHeight + 'px' : '0px');
  }

  function menu() {
    const t = document.getElementById('menuToggle');
    const n = document.getElementById('navLinks');
    const set = (o) => {
      n.classList.toggle('open', o);
      t.setAttribute('aria-expanded', o);
      t.textContent = o ? '✕' : '☰';
    };

    t.addEventListener('click', () => set(!n.classList.contains('open')));
    n.addEventListener('click', (e) => {
      if (e.target.closest('a')) set(false);
    });
  }

  function net() {
    const c = document.getElementById('net');
    if (!c) return;

    const x = c.getContext('2d');
    let w;
    let h;
    let raf = 0;
    const B = [];
    const M = [];

    const size = () => {
      const d = devicePixelRatio || 1;
      w = c.parentElement.clientWidth;
      h = c.parentElement.clientHeight;
      c.width = w * d;
      c.height = h * d;
      x.setTransform(d, 0, 0, d, 0, 0);
    };

    size();
    addEventListener('resize', size);

    for (let i = 0; i < 14; i++) {
      B.push({
        x: Math.random() * w,
        y: Math.random() * h,
        s: 9 + Math.random() * 9,
        v: 0.25 + Math.random() * 0.4,
        r: Math.random() * 6,
        vr: (Math.random() - 0.5) * 0.02,
        a: Math.random() * 6
      });
    }

    for (let i = 0; i < 28; i++) {
      M.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.8 + 0.6,
        v: 0.1 + Math.random() * 0.25,
        p: Math.random() * 6
      });
    }

    function draw() {
      x.clearRect(0, 0, w, h);

      B.forEach((b) => {
        if (!reduce) {
          b.y += b.v;
          b.r += b.vr;
          b.a += 0.015;
          b.x += Math.sin(b.a) * 0.4;
          if (b.y > h + 20) {
            b.y = -20;
            b.x = Math.random() * w;
          }
        }

        x.save();
        x.translate(b.x, b.y);
        x.rotate(b.r);
        x.fillStyle = 'rgba(111,78,55,.28)';
        x.beginPath();
        x.ellipse(0, 0, b.s, b.s * 0.62, 0, 0, 7);
        x.fill();

        x.strokeStyle = 'rgba(59,42,32,.35)';
        x.lineWidth = 1.5;
        x.beginPath();
        x.moveTo(-b.s * 0.7, 0);
        x.quadraticCurveTo(0, b.s * 0.3, b.s * 0.7, 0);
        x.stroke();
        x.restore();
      });

      x.fillStyle = 'rgba(255,247,232,.75)';
      M.forEach((m) => {
        if (!reduce) {
          m.y -= m.v;
          m.p += 0.03;
          if (m.y < -5) {
            m.y = h + 5;
            m.x = Math.random() * w;
          }
        }

        x.beginPath();
        x.arc(m.x + Math.sin(m.p) * 6, m.y, m.r, 0, 7);
        x.fill();
      });

      raf = (!reduce && !document.hidden) ? requestAnimationFrame(draw) : 0;
    }

    draw();

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !raf && !reduce) draw();
    });
  }

  function goPage(i) {
    const P = ['home', 'biodata', 'portfolio', 'video', 'comments'];
    const F = ['index', 'biodata', 'portfolio', 'video', 'comments'];
    const sec = document.getElementById(P[i]);

    if (sec && (i === 0 || sec.classList.contains('page-section'))) {
      sec.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    } else {
      location.href = F[i] + '.html';
    }
  }

  function keyboard() {
    const kb = document.getElementById('kbd');
    const lcd = document.getElementById('lcd');
    if (!kb || !lcd) return;

    const rows = ['12345', 'QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
    let text = '';

    const key = (k, label, cls) => (
      '<button type="button" class="key ' + (cls || '') + '" tabindex="-1" data-k="' + k + '">'
      + (label || k)
      + '</button>'
    );

    kb.innerHTML = rows
      .map((r) => '<div class="krow">' + [...r].map((k) => key(k, k, /\d/.test(k) ? 'num' : '')).join('') + '</div>')
      .join('')
      + '<div class="krow">' + key(' ', 'space', 'space') + key('Backspace', '⌫') + '</div>';

    const show = () => {
      lcd.textContent = text;
      lcd.classList.toggle('empty', !text);
    };

    const flash = (k) => {
      const el = kb.querySelector('[data-k="' + (k.length === 1 ? k.toUpperCase() : k) + '"]');
      if (el) {
        el.classList.add('down');
        setTimeout(() => el.classList.remove('down'), 130);
      }
    };

    const press = (k) => {
      if (k === 'Backspace') {
        text = text.slice(0, -1);
      } else if (text.length < 26) {
        text += k.toLowerCase();
      }

      show();
      const el = kb.querySelector('[data-k="' + (k.length === 1 ? k.toUpperCase() : k) + '"]');
      if (el) {
        el.classList.add('down');
        setTimeout(() => el.classList.remove('down'), 130);
      }
    };

    show();

    kb.addEventListener('click', (e) => {
      const b = e.target.closest('.key');
      if (!b) return;
      const k = b.dataset.k;
      if (/^[1-5]$/.test(k)) {
        flash(k);
        goPage(+k - 1);
      } else {
        press(k);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input,textarea,select,[contenteditable]')) return;
      if (e.key === 'Backspace') {
        press('Backspace');
      } else if (/^[1-5]$/.test(e.key)) {
        flash(e.key);
      } else if (/^[a-z ]$/i.test(e.key)) {
        const r = kb.getBoundingClientRect();
        if (e.key === ' ' && r.top < innerHeight && r.bottom > 0) e.preventDefault();
        press(e.key);
      }
    });
  }

  function typed() {
    const el = document.getElementById('typed');
    if (!el || reduce) return;

    const W = el.dataset.words.split('|').map((s) => s.replace(/&amp;/g, '&'));
    let wi = 0;
    let ci = 0;
    let del = false;

    (function t() {
      const s = W[wi];
      el.textContent = s.slice(0, ci);

      if (!del && ci === s.length) {
        del = true;
        return setTimeout(t, 1600);
      }
      if (del && ci === 0) {
        del = false;
        wi = (wi + 1) % W.length;
      }

      ci += del ? -1 : 1;
      setTimeout(t, del ? 35 : 70);
    })();
  }

  function reveal() {
    if (reduce || !('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.08 }
    );

    document.querySelectorAll('.card:not(.reveal)').forEach((c) => {
      c.classList.add('reveal');
      io.observe(c);
    });
  }

  function imgs() {
    document.querySelectorAll('img').forEach((i) => {
      const m = () => i.classList.add('img-missing');
      if (i.complete && !i.naturalWidth) m();
      i.addEventListener('error', m);
    });
  }

  function form() {
    const f = document.getElementById('commentForm');
    if (!f || f.dataset.ready) return;
    f.dataset.ready = 1;

    const box = document.getElementById('feedbackMessage');
    const say = (t, ok) => {
      box.style.display = 'block';
      const p = document.createElement('p');
      p.style.cssText = 'font-weight:600;color:' + (ok ? '#4ade80' : '#f87171');
      p.textContent = t;
      box.replaceChildren(p);
    };

    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!f.checkValidity()) return f.reportValidity();

      const name = f.elements.name.value.trim();
      const ep = f.dataset.endpoint;

      try {
        if (ep) {
          const r = await fetch(ep, {
            method: 'POST',
            body: new FormData(f),
            headers: { Accept: 'application/json' }
          });
          if (!r.ok) throw 0;
        }
        say('Thank you, ' + name + '! Your comment has been sent.', true);
        f.reset();
      } catch (_) {
        say('Sorry, something went wrong. Please try again or message me on social media.', false);
      }
    });
  }

  async function onePage() {
    const main = document.getElementById('home');
    const ok = ['home'];

    for (const n of SECS) {
      try {
        const r = await fetch(n + '.html');
        if (!r.ok) throw 0;
        const src = new DOMParser().parseFromString(await r.text(), 'text/html').querySelector('main');
        if (!src) throw 0;

        const s = document.createElement('section');
        s.className = 'page-section';
        s.id = n;
        s.innerHTML = src.innerHTML;

        const h1 = s.querySelector('h1');
        if (h1) {
          const h = document.createElement('h2');
          h.className = h1.className;
          h.innerHTML = h1.innerHTML;
          h1.replaceWith(h);
        }

        main.appendChild(s);
        ok.push(n);
      } catch (_) {}
    }

    const links = [...document.querySelectorAll('#navLinks a')];
    links.forEach((a) => {
      const n = a.getAttribute('href').replace('.html', '').replace('index', 'home');
      if (ok.includes(n)) a.setAttribute('href', '#' + n);
    });

    form();
    reveal();
    imgs();

    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
        }
      }),
      { rootMargin: '-40% 0px -55% 0px' }
    );

    ok.forEach((id) => io.observe(document.getElementById(id)));

    if (location.hash) {
      setTimeout(() => {
        const t = document.querySelector(location.hash);
        if (t) t.scrollIntoView();
      }, 150);
    }
  }

  /* ================= JAVASCRIPT EVENTS ================= */
  function events() {
    const $ = (s) => document.querySelector(s);
    const mmss = (n) => Math.floor(n / 60) + ':' + String(Math.floor(n % 60)).padStart(2, '0');
    const PAGES = ['home', 'biodata', 'portfolio', 'video', 'comments'];
    const FILES = ['index', 'biodata', 'portfolio', 'video', 'comments'];

    // helper: toast message
    const toastEl = document.createElement('div');
    toastEl.id = 'toast';
    toastEl.hidden = true;
    toastEl.setAttribute('role', 'status');
    document.body.appendChild(toastEl);

    let tt;
    const toast = (m) => {
      clearTimeout(tt);
      toastEl.textContent = m;
      toastEl.hidden = false;
      requestAnimationFrame(() => toastEl.classList.add('show'));
      tt = setTimeout(() => toastEl.classList.remove('show'), 3000);
    };

    // 01 UI EVENTS: scroll (progress bar + back-to-top), resize
    const bar = document.createElement('div');
    bar.id = 'progress';
    document.body.appendChild(bar);

    const top = document.createElement('button');
    top.id = 'toTop';
    top.type = 'button';
    top.setAttribute('aria-label', 'Back to top');
    top.textContent = '↑';
    document.body.appendChild(top);

    addEventListener('scroll', () => {
      const h = document.documentElement;
      bar.style.width = (h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1) * 100) + '%';
      top.classList.toggle('show', h.scrollTop > 400);
    }, { passive: true });

    addEventListener('resize', () => {
      if (!mobile()) {
        const n = document.getElementById('navLinks');
        if (n) n.classList.remove('open');
      }
    });

    // 02 FOCUS & BLUR EVENTS: highlight label + validate when leaving a field
    const rules = {
      name: (v) => (v.trim() ? '' : 'Please enter your name.'),
      email: (v) => (/^\S+@\S+\.\S+$/.test(v) ? '' : 'Please enter a valid email address.'),
      comments: (v) => (v.trim().length >= 5 ? '' : 'Your message should be at least 5 characters.')
    };
    const inForm = (t) => t.closest && t.closest('#commentForm') && t.id;

    document.addEventListener('focusin', (e) => {
      if (inForm(e.target)) {
        const l = $('label[for="' + e.target.id + '"]');
        if (l) l.classList.add('focused');
      }
    });

    document.addEventListener('focusout', (e) => {
      const t = e.target;
      if (!inForm(t)) return;

      const l = $('label[for="' + t.id + '"]');
      if (l) l.classList.remove('focused');

      if (!rules[t.id]) return;
      let err = $('.err[data-for="' + t.id + '"]');
      if (!err) {
        err = document.createElement('small');
        err.className = 'err';
        err.dataset.for = t.id;
        t.insertAdjacentElement('afterend', err);
      }
      err.textContent = rules[t.id](t.value);
    });

    // 03 MOUSE EVENTS: mousemove (AR frame parallax), dblclick (spin photo), mouseover/mouseout (timetable)
    document.addEventListener('mousemove', (e) => {
      const ar = $('.ar');
      if (!ar || reduce) return;
      ar.style.transform = 'translate(' + (e.clientX / innerWidth - 0.5) * 18 + 'px,' + (e.clientY / innerHeight - 0.5) * 18 + 'px)';
    });

    document.addEventListener('dblclick', (e) => {
      if (e.target.matches('.about img')) {
        e.target.classList.add('spin');
        toast('Wheee! ✦');
      }
    });

    const course = (el) => {
      const m = el.closest && el.closest('.class-slot');
      return m && (m.className.match(/course-\w+/) || [])[0];
    };

    document.addEventListener('mouseover', (e) => {
      const c = course(e.target);
      if (c) document.querySelectorAll('.' + c).forEach((x) => x.classList.add('hl'));
    });

    document.addEventListener('mouseout', (e) => {
      const c = course(e.target);
      if (c) document.querySelectorAll('.' + c).forEach((x) => x.classList.remove('hl'));
    });

    top.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

    // 04 KEYBOARD EVENTS: keydown shortcuts (1-5 pages, Esc closes menu) + keyup character counter
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input,textarea,select,[contenteditable]')) return;
      if (e.key === 'Escape') {
        const n = document.getElementById('navLinks');
        const t = document.getElementById('menuToggle');
        if (n) n.classList.remove('open');
        if (t) {
          t.setAttribute('aria-expanded', 'false');
          t.textContent = '☰';
        }
        return;
      }
      const i = '12345'.indexOf(e.key);
      if (e.key.length !== 1 || i < 0) return;
      goPage(i);
    });

    const count = (e) => {
      if (e.target.id !== 'comments') return;
      let c = $('.count');
      if (!c) {
        c = document.createElement('div');
        c.className = 'count';
        e.target.insertAdjacentElement('afterend', c);
      }
      c.textContent = e.target.value.length + ' / 500';
    };

    document.addEventListener('keyup', count);

    // 05 FORM EVENTS: input (live count + limit), reset (clear messages), invalid (friendly hint)
    document.addEventListener('input', (e) => {
      if (e.target.id === 'comments') {
        if (e.target.value.length > 500) e.target.value = e.target.value.slice(0, 500);
        count(e);
      }
    });

    document.addEventListener('reset', (e) => {
      if (e.target.id === 'commentForm') document.querySelectorAll('.err,.count').forEach((x) => x.remove());
    });

    document.addEventListener('invalid', (e) => {
      if (inForm(e.target)) e.target.setCustomValidity('');
    }, true);

    // 06 MUTATION EVENTS (MutationObserver): react when the thank-you message is added to the page
    new MutationObserver((ms) => ms.forEach((m) => {
      const t = m.target;
      if (t.id !== 'feedbackMessage' || !t.children.length) return;
      t.classList.add('pop');
      t.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
      setTimeout(() => {
        t.style.display = 'none';
        t.replaceChildren();
      }, 8000);
    })).observe(document.body, { childList: true, subtree: true });

    // 07 HTML5 EVENTS: video play/pause/ended/loadedmetadata, online/offline
    const status = (v, txt) => {
      let s = v.nextElementSibling;
      if (!s || !s.classList.contains('vstatus')) {
        s = document.createElement('p');
        s.className = 'vstatus';
        v.insertAdjacentElement('afterend', s);
      }
      s.textContent = txt;
    };

    document.addEventListener('play', (e) => {
      const v = e.target;
      if (v.tagName !== 'VIDEO') return;
      document.querySelectorAll('video').forEach((o) => {
        if (o !== v) o.pause();
      });
      status(v, '▶ Playing');
    }, true);

    document.addEventListener('pause', (e) => {
      const v = e.target;
      if (v.tagName === 'VIDEO' && !v.ended) status(v, '⏸ Paused at ' + mmss(v.currentTime));
    }, true);

    document.addEventListener('ended', (e) => {
      if (e.target.tagName === 'VIDEO') status(e.target, '✔ Finished');
    }, true);

    addEventListener('offline', () => toast('You are offline'));
    addEventListener('online', () => toast('Back online ✦'));

    // 08 CSS EVENTS: animationend (remove one-shot animations), transitionend (hide toast after fade)
    document.addEventListener('animationend', (e) => e.target.classList.remove('spin', 'pop'));
    toastEl.addEventListener('transitionend', (e) => {
      if (e.propertyName === 'opacity' && !toastEl.classList.contains('show')) toastEl.hidden = true;
    });
  }

  /* click a project image to view it full size */
  function lightbox() {
    let box = null, img, cap, last = null;
    const build = () => {
      box = document.createElement('div');
      box.id = 'lightbox';
      box.hidden = true;
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true');
      box.setAttribute('aria-label', 'Image preview');
      box.innerHTML = '<button type="button" class="lb-close" aria-label="Close preview">✕</button><img alt=""><p class="lb-cap"></p>';
      document.body.appendChild(box);
      img = box.querySelector('img');
      cap = box.querySelector('.lb-cap');
    };
    const open = (t) => {
      if (!box) build();
      last = t;
      img.src = t.currentSrc || t.src;
      img.alt = t.alt;
      cap.textContent = t.alt.replace(/\s*\(image \d\)$/, '');
      box.hidden = false;
      document.body.style.overflow = 'hidden';
      box.querySelector('.lb-close').focus();
    };
    const close = () => {
      if (!box || box.hidden) return;
      box.hidden = true;
      document.body.style.overflow = '';
      if (last) last.focus();
    };
    document.addEventListener('click', (e) => {
      const t = e.target.closest('.shot img');
      if (t) open(t);
      else if (box && !box.hidden && (e.target === box || e.target.closest('.lb-close'))) close();
    });
    document.addEventListener('keydown', (e) => {
      if (box && !box.hidden && e.key === 'Escape') close();
      else if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.shot img')) { e.preventDefault(); open(e.target); }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    navH();
    addEventListener('resize', navH);
    addEventListener('load', navH);
    menu();
    net();
    keyboard();
    events();
    typed();
    form();
    reveal();
    imgs();
    lightbox();
    if (mobile() && document.getElementById('net')) onePage();
  });
})();