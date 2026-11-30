/* AIgent – publication motion. Deterministic timeline, no dependencies. */
(() => {
  'use strict';

  const DURATION = 37;
  const IMG = './assets/avito/';

  const screens = [
    { t: 0.4,  img: '01-avito-home.png',                  label: 'Открываю Авито',                              cam: { x: 0.50, y: 0.50, z: 1.00 }, chapter: 0 },
    { t: 4.9,  img: '02-new-listing-start.png',           label: 'Выбираю категорию',                           cam: { x: 0.30, y: 0.56, z: 1.22 }, chapter: 1, load: true },
    { t: 5.8,  img: '03-category-house-hover.png',        label: 'Проверяю «Для дома и дачи»',                  cam: { x: 0.30, y: 0.56, z: 1.22 }, chapter: 1, transition: 'fade' },
    { t: 6.5,  img: '04-category-electronics-hover.png',  label: 'Проверяю «Электроника»',                      cam: { x: 0.30, y: 0.58, z: 1.22 }, chapter: 1, transition: 'fade' },
    { t: 7.2,  img: '02-new-listing-start.png',           label: 'Возвращаюсь к «Недвижимости»',                cam: { x: 0.30, y: 0.56, z: 1.22 }, chapter: 1, transition: 'fade' },
    { t: 7.9,  img: '05-category-root.png',               label: 'Выбираю «Недвижимость → Квартиры»',          cam: { x: 0.42, y: 0.32, z: 1.32 }, chapter: 1, load: true },
    { t: 9.5,  img: '06-category-rent-term.png',          label: 'Выбираю «Сдам»',                              cam: { x: 0.55, y: 0.30, z: 1.24 }, chapter: 1, transition: 'fade' },
    { t: 10.4, img: '07-location.png',                     label: 'Указываю адрес',                             cam: { x: 0.38, y: 0.64, z: 1.30 }, chapter: 2, load: true, camDur: 1.0 },
    { t: 11.8, img: '08-contacts.png',                     label: 'Контакты и способ связи',                     cam: { x: 0.36, y: 0.50, z: 1.30 }, chapter: 2, transition: 'scroll' },
    { t: 12.9, img: '09-about-flat.png',                   label: 'Заполняю параметры квартиры',                 cam: { x: 0.38, y: 0.36, z: 1.28 }, chapter: 2, load: true, transition: 'fade' },
    { t: 13.7, img: '10-flat-area.png',                    label: 'Площадь и планировка',                        cam: { x: 0.38, y: 0.44, z: 1.30 }, chapter: 2, transition: 'scroll' },
    { t: 14.4, img: '11-flat-amenities.png',               label: 'Мебель и техника',                            cam: { x: 0.38, y: 0.55, z: 1.26 }, chapter: 2, transition: 'scroll' },
    { t: 15.1, img: '12-about-house.png',                  label: 'Информация о доме',                           cam: { x: 0.38, y: 0.40, z: 1.28 }, chapter: 2, transition: 'scroll' },
    { t: 15.8, img: '13-house-territory.png',              label: 'Двор и парковка',                             cam: { x: 0.38, y: 0.55, z: 1.28 }, chapter: 2, transition: 'scroll' },
    { t: 16.5, img: '14-house-rules.png',                  label: 'Правила заселения',                           cam: { x: 0.38, y: 0.62, z: 1.30 }, chapter: 2, transition: 'scroll' },
    { t: 17.2, img: '15-photos.png',                       label: 'Добавляю фотографии',                         cam: { x: 0.38, y: 0.58, z: 1.32 }, chapter: 2, load: true, transition: 'fade' },
    { t: 18.8, img: '16-description.png',                  label: 'Пишу описание',                               cam: { x: 0.38, y: 0.52, z: 1.38 }, chapter: 2, load: true, transition: 'fade' },
    { t: 20.2, img: '17-rent-terms.png',                   label: 'Условия аренды',                              cam: { x: 0.38, y: 0.38, z: 1.38 }, chapter: 3, load: true, transition: 'fade' },
    { t: 21.6, img: '18-deposit.png',                      label: 'Залог и ЖКУ',                                 cam: { x: 0.38, y: 0.64, z: 1.34 }, chapter: 3, transition: 'scroll' },
    { t: 22.5, img: '19-publication-type.png',             label: 'Тип размещения',                              cam: { x: 0.34, y: 0.55, z: 1.30 }, chapter: 3, load: true, transition: 'fade' },
    { t: 25.4, img: '20-success.png',                      label: 'Объявление добавлено',                        cam: { x: 0.48, y: 0.35, z: 1.16 }, camEnd: { x: 0.42, y: 0.55, z: 1.22 }, pan: 2.2, chapter: 3, load: true, transition: 'fade' },
    { t: 28.0, img: '21-my-listings.png',                  label: 'Проверяю в личном кабинете',                  cam: { x: 0.42, y: 0.66, z: 1.32 }, chapter: 4, load: true, transition: 'fade' },
    { t: 29.8, img: '22-listing-page.png',                 label: 'Страница объявления',                         cam: { x: 0.48, y: 0.30, z: 1.16 }, camEnd: { x: 0.46, y: 0.55, z: 1.20 }, pan: 2.0, chapter: 4, load: true, transition: 'fade' },
  ];

  screens.forEach((s) => { s.src = IMG + s.img; });

  const cursorKeys = [
    { t: 3.85, x: 0.06, y: 0.84 },
    { t: 4.05, x: 0.54, y: 0.62 },
    { t: 4.60, x: 0.855, y: 0.218 },
    { t: 5.15, x: 0.32, y: 0.44 },
    { t: 5.80, x: 0.195, y: 0.710 },
    { t: 6.50, x: 0.195, y: 0.770 },
    { t: 7.20, x: 0.195, y: 0.475 },
    { t: 7.75, x: 0.195, y: 0.475 },
    { t: 8.35, x: 0.410, y: 0.260 },
    { t: 8.80, x: 0.410, y: 0.260 },
    { t: 9.25, x: 0.580, y: 0.305 },
    { t: 9.90, x: 0.765, y: 0.260 },
    { t: 10.25, x: 0.765, y: 0.260 },
    { t: 10.95, x: 0.440, y: 0.760 },
    { t: 11.25, x: 0.380, y: 0.930 },
    { t: 11.70, x: 0.380, y: 0.930 },
    { t: 12.15, x: 0.300, y: 0.480 },
    { t: 12.45, x: 0.215, y: 0.415 },
    { t: 12.90, x: 0.380, y: 0.500 },
    { t: 13.35, x: 0.380, y: 0.460 },
    { t: 13.90, x: 0.380, y: 0.440 },
    { t: 14.55, x: 0.380, y: 0.550 },
    { t: 15.20, x: 0.380, y: 0.400 },
    { t: 15.90, x: 0.380, y: 0.550 },
    { t: 16.60, x: 0.380, y: 0.620 },
    { t: 17.35, x: 0.380, y: 0.645 },
    { t: 17.55, x: 0.380, y: 0.645 },
    { t: 18.20, x: 0.380, y: 0.560 },
    { t: 19.40, x: 0.390, y: 0.520 },
    { t: 20.30, x: 0.380, y: 0.380 },
    { t: 20.90, x: 0.380, y: 0.330 },
    { t: 21.25, x: 0.380, y: 0.330 },
    { t: 21.60, x: 0.185, y: 0.425 },
    { t: 22.10, x: 0.380, y: 0.640 },
    { t: 22.75, x: 0.240, y: 0.740 },
    { t: 23.15, x: 0.240, y: 0.740 },
    { t: 23.55, x: 0.185, y: 0.425 },
    { t: 23.95, x: 0.240, y: 0.655 },
    { t: 24.45, x: 0.240, y: 0.655 },
    { t: 25.60, x: 0.500, y: 0.450 },
    { t: 27.90, x: 0.450, y: 0.660 },
    { t: 28.65, x: 0.450, y: 0.660 },
    { t: 29.40, x: 0.380, y: 0.360 },
    { t: 30.60, x: 0.380, y: 0.550 },
    { t: 31.80, x: 0.500, y: 0.700 },
    { t: 32.40, x: 0.500, y: 0.700 },
  ];

  const clicks = [
    { t: 4.60, x: 0.855, y: 0.218, w: 0.150, h: 0.034 },
    { t: 7.75, x: 0.195, y: 0.475, w: 0.105, h: 0.035 },
    { t: 8.80, x: 0.410, y: 0.260, w: 0.185, h: 0.042 },
    { t: 9.25, x: 0.580, y: 0.305, w: 0.170, h: 0.042 },
    { t: 9.90, x: 0.765, y: 0.260, w: 0.150, h: 0.042 },
    { t: 11.25, x: 0.380, y: 0.930, w: 0.430, h: 0.060 },
    { t: 12.45, x: 0.215, y: 0.415, w: 0.100, h: 0.050 },
    { t: 13.35, x: 0.380, y: 0.460, w: 0.430, h: 0.060 },
    { t: 17.50, x: 0.380, y: 0.645, w: 0.145, h: 0.210 },
    { t: 21.25, x: 0.380, y: 0.330, w: 0.430, h: 0.060 },
    { t: 21.60, x: 0.185, y: 0.425, w: 0.050, h: 0.040 },
    { t: 22.75, x: 0.240, y: 0.740, w: 0.145, h: 0.060 },
    { t: 23.55, x: 0.185, y: 0.425, w: 0.050, h: 0.040 },
    { t: 23.95, x: 0.240, y: 0.655, w: 0.145, h: 0.055 },
    { t: 28.65, x: 0.450, y: 0.660, w: 0.340, h: 0.210 },
  ];

  const MSG = {
    date: 1.05,
    welcome: 1.18,
    user: 1.50,
    typing: 2.10,
    reply: 2.72,
    card: 3.32,
    cat: 10.12,
    ready: 18.66,
    report: 26.72,
    reaction: 31.30,
  };

  const STEP_DONE = [4.92, 10.05, 18.62, 25.58];

  const $ = (sel) => document.querySelector(sel);

  const stage = $('#stage');
  const devices = $('#devices');
  const phone = $('#phone');
  const browser = $('#browser');
  const camera = $('#camera');
  const layerA = $('#layerA');
  const layerB = $('#layerB');
  const cursor = $('#cursor');
  const clickRing = $('#clickRing');
  const clickRipple = $('#clickRipple');
  const pageFlash = $('#pageFlash');
  const loadbar = $('#loadbar');
  const loadbarFill = loadbar.querySelector('span');
  const genChip = $('#genChip');
  const uploadChip = $('#uploadChip');
  const publishChip = $('#publishChip');
  const successMark = $('#successMark');
  const captionText = $('#captionText');
  const progressFill = $('#progressFill');
  const timecode = $('#timecode');
  const chapters = Array.from(document.querySelectorAll('.chapter'));
  const outro = $('#outro');
  const outroCard = outro.querySelector('.outro-card');
  const playPause = $('#playPause');
  const chat = $('#chat');
  const cardBar = $('#cardBar');
  const cardCount = $('#cardCount');
  const cardTitle = document.querySelector('.card-title');
  const cardIcon = document.querySelector('.card-icon');
  const stepEls = Array.from(document.querySelectorAll('.card-step'));
  const msgEls = {};
  document.querySelectorAll('[data-msg]').forEach((el) => { msgEls[el.dataset.msg] = el; });

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, p) => a + (b - a) * p;
  const easeOutCubic = (p) => 1 - Math.pow(1 - p, 3);
  const easeOutQuint = (p) => 1 - Math.pow(1 - p, 5);
  const easeInOutCubic = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const easeOutBack = (p) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
  };
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const fmt = (n) => String(n).padStart(2, '0');

  const params = new URLSearchParams(window.location.search);
  const fixedT = params.has('t') ? Math.max(0, Math.min(DURATION, parseFloat(params.get('t')) || 0)) : null;
  const startPaused = fixedT !== null || params.get('paused') === '1';
  let captureMode = params.get('capture') === '1';
  if (captureMode) document.body.classList.add('capture');

  let currentT = fixedT ?? 0;
  let playing = !startPaused;
  let ready = false;
  let rafId = 0;
  let lastTs = 0;
  let lastCur = -1;
  let lastPrev = -1;
  let lastCaption = '';
  let lastChapter = -1;

  function currentScreenIndex(t) {
    let idx = 0;
    for (let i = 0; i < screens.length; i += 1) {
      if (t >= screens[i].t) idx = i;
    }
    return idx;
  }

  function previousScreenIndex(t) {
    const idx = currentScreenIndex(t);
    return idx > 0 ? idx - 1 : -1;
  }

  function setVisible(el, on, p = 1, opts = {}) {
    if (!el) return;
    if (!on) {
      el.style.display = 'none';
      el.style.opacity = '0';
      return;
    }
    el.style.display = opts.display || '';
    const e = opts.ease ? opts.ease(p) : easeOutCubic(p);
    el.style.opacity = String(e);
    const y = opts.y == null ? 8 : opts.y;
    const scale = opts.scale == null ? 0.985 : opts.scale;
    el.style.transform = `translateY(${(1 - e) * y}px) scale(${scale + (1 - scale) * e})`;
  }

  function setChip(el, on, p, y = 10, scale = 0.97) {
    if (!el) return;
    if (!on) {
      el.style.opacity = '0';
      el.style.transform = `translate(-50%, ${y}px) scale(${scale})`;
      return;
    }
    const e = easeOutCubic(p);
    el.style.opacity = String(e);
    el.style.transform = `translate(-50%, ${(1 - e) * y}px) scale(${scale + (1 - scale) * e})`;
  }

  function interpolateCam(a, b, p) {
    return {
      x: lerp(a.x, b.x, p),
      y: lerp(a.y, b.y, p),
      z: lerp(a.z, b.z, p),
    };
  }

  function getCamera(t, cur, prev) {
    const cs = screens[cur];
    let cam = { ...cs.cam };

    if (prev >= 0) {
      const dur = cs.camDur || 0.9;
      const p = easeInOutCubic(seg(t, cs.t - 0.10, cs.t - 0.10 + dur));
      cam = interpolateCam(screens[prev].cam, cs.cam, p);
    }

    if (cs.camEnd && t > cs.t + 0.9) {
      const p = easeInOutCubic(seg(t, cs.t + 0.9, cs.t + 0.9 + (cs.pan || 2)));
      const base = prev >= 0
        ? interpolateCam(screens[prev].cam, cs.cam, 1)
        : cs.cam;
      cam = interpolateCam(base, cs.camEnd, p);
    }

    return cam;
  }

  function applyCamera(cam) {
    const W = browser.clientWidth;
    const H = browser.clientHeight;
    const z = Math.max(1, cam.z);
    let tx = W * (0.5 - cam.x * z);
    let ty = H * (0.5 - cam.y * z);
    tx = clamp(tx, W - W * z, 0);
    ty = clamp(ty, H - H * z, 0);
    camera.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${z.toFixed(4)})`;
    return { W, H, z, tx, ty };
  }

  function mapPoint(point, camState) {
    return {
      x: point.x * camState.W * camState.z + camState.tx,
      y: point.y * camState.H * camState.z + camState.ty,
    };
  }

  function pickCursorKey(t) {
    if (t <= cursorKeys[0].t) return { x: cursorKeys[0].x, y: cursorKeys[0].y, p: 0 };
    for (let i = 0; i < cursorKeys.length - 1; i += 1) {
      const a = cursorKeys[i];
      const b = cursorKeys[i + 1];
      if (t >= a.t && t <= b.t) {
        const raw = seg(t, a.t, b.t);
        const p = easeInOutCubic(raw);
        return { x: lerp(a.x, b.x, p), y: lerp(a.y, b.y, p), p: raw };
      }
    }
    const last = cursorKeys[cursorKeys.length - 1];
    return { x: last.x, y: last.y, p: 1 };
  }

  function latestClick(t) {
    let found = null;
    for (let i = 0; i < clicks.length; i += 1) {
      if (t >= clicks[i].t - 0.10) found = clicks[i];
      else break;
    }
    return found;
  }

  function setMessage(el, on, p, y = 9) {
    if (!el) return;
    if (!on) {
      el.style.display = 'none';
      el.style.opacity = '0';
      return;
    }
    el.style.display = '';
    const e = easeOutCubic(p);
    el.style.opacity = String(e);
    el.style.transform = `translateY(${(1 - e) * y}px) scale(${0.985 + 0.015 * e})`;
  }

  function renderMessages(t) {
    const dateP = easeOutCubic(seg(t, MSG.date, MSG.date + 0.35));
    setMessage(msgEls.date, t >= MSG.date, dateP, 6);

    const welcomeP = easeOutCubic(seg(t, MSG.welcome, MSG.welcome + 0.42));
    setMessage(msgEls.welcome, t >= MSG.welcome, welcomeP, 9);

    const userP = easeOutCubic(seg(t, MSG.user, MSG.user + 0.42));
    setMessage(msgEls.user, t >= MSG.user, userP, 12);

    const typingOn = t >= MSG.typing && t < MSG.reply + 0.05;
    if (msgEls.typing) {
      if (!typingOn) {
        msgEls.typing.style.display = 'none';
        msgEls.typing.style.opacity = '0';
      } else {
        msgEls.typing.style.display = '';
        const inP = clamp((t - MSG.typing) / 0.18);
        const outP = clamp((MSG.reply + 0.05 - t) / 0.12);
        msgEls.typing.style.opacity = String(Math.min(inP, outP));
        msgEls.typing.style.transform = `translateY(${(1 - inP) * 6}px)`;
      }
    }

    const replyP = easeOutCubic(seg(t, MSG.reply, MSG.reply + 0.42));
    setMessage(msgEls.reply, t >= MSG.reply, replyP, 9);

    const cardP = easeOutCubic(seg(t, MSG.card, MSG.card + 0.45));
    setMessage(msgEls.card, t >= MSG.card, cardP, 10);

    const catP = easeOutCubic(seg(t, MSG.cat, MSG.cat + 0.4));
    setMessage(msgEls.cat, t >= MSG.cat, catP, 8);

    const readyP = easeOutCubic(seg(t, MSG.ready, MSG.ready + 0.4));
    setMessage(msgEls.ready, t >= MSG.ready, readyP, 8);

    const reportP = easeOutCubic(seg(t, MSG.report, MSG.report + 0.5));
    setMessage(msgEls.report, t >= MSG.report, reportP, 12);

    const reactionP = easeOutBack(seg(t, MSG.reaction, MSG.reaction + 0.45));
    if (msgEls.reaction) {
      if (t < MSG.reaction) {
        msgEls.reaction.style.display = 'none';
        msgEls.reaction.style.opacity = '0';
      } else {
        msgEls.reaction.style.display = '';
        const e = clamp(reactionP);
        msgEls.reaction.style.opacity = String(clamp(seg(t, MSG.reaction, MSG.reaction + 0.2)));
        msgEls.reaction.style.transform = `scale(${0.7 + 0.3 * e})`;
      }
    }

    // card state
    let done = 0;
    for (let i = 0; i < STEP_DONE.length; i += 1) {
      const stepEl = stepEls[i];
      const dot = stepEl.querySelector('.step-dot');
      if (!stepEl || !dot) continue;
      const stepP = easeOutCubic(seg(t, STEP_DONE[i], STEP_DONE[i] + 0.35));
      const isDone = t >= STEP_DONE[i];
      if (isDone) done += 1;
      stepEl.classList.toggle('is-done', isDone);
      stepEl.classList.toggle('is-active', !isDone && i === done);
      dot.style.transform = isDone ? `scale(${1 + 0.2 * (1 - stepP)})` : '';
    }
    cardBar.style.width = `${(done / STEP_DONE.length) * 100}%`;
    cardCount.textContent = `${done} / ${STEP_DONE.length}`;
    if (done === STEP_DONE.length) {
      cardTitle.textContent = 'Готово';
      cardIcon.style.background = '#34c759';
    } else {
      cardTitle.textContent = 'Публикация объявления';
      cardIcon.style.background = '';
    }

    // keep the newest message in view
    chat.scrollTop = chat.scrollHeight;
  }

  function renderScreens(t) {
    const cur = currentScreenIndex(t);
    const prev = previousScreenIndex(t);
    const cs = screens[cur];
    const ps = prev >= 0 ? screens[prev] : null;

    if (cur !== lastCur || prev !== lastPrev) {
      if (ps) layerA.src = ps.src;
      layerB.src = cs.src;
      lastCur = cur;
      lastPrev = prev;
    }

    const transDur = cs.load ? 0.34 : (cs.transition === 'scroll' ? 0.52 : 0.38);
    const rawP = prev >= 0 ? seg(t, cs.t, cs.t + transDur) : 1;
    const p = easeOutCubic(rawP);

    if (!ps) {
      layerA.style.opacity = '0';
      layerB.style.opacity = '1';
      layerB.style.transform = 'none';
      layerB.style.clipPath = 'none';
      pageFlash.style.opacity = '0';
    } else {
      pageFlash.style.opacity = '0';

      if (cs.load) {
        // Focus-pull page transition: the two pages dissolve through a soft
        // blur and a light wash, so the cut never reads as a double exposure.
        const wave = Math.sin(clamp(p) * Math.PI);
        const blur = wave * 7;
        layerA.style.opacity = p >= 0.999 ? '0' : '1';
        layerB.style.opacity = String(p);
        layerB.style.clipPath = 'none';
        layerA.style.filter = `blur(${blur.toFixed(2)}px)`;
        layerB.style.filter = `blur(${blur.toFixed(2)}px)`;
        layerA.style.transform = `translateY(${-1.2 * p}%) scale(${1 + 0.012 * wave})`;
        layerB.style.transform = `translateY(${(1 - p) * 1.2}%) scale(${1 + 0.012 * wave})`;
        pageFlash.style.opacity = String(wave * 0.16);
        } else {
        // Keep the outgoing frame fully opaque underneath: fading both layers
        // lets the white stage show through and washes out the screenshot.
        layerA.style.opacity = p >= 0.999 ? '0' : '1';
        layerB.style.opacity = String(p);
        layerB.style.clipPath = 'none';
        layerA.style.filter = 'none';
        layerB.style.filter = 'none';
        pageFlash.style.opacity = '0';
  
        if (cs.transition === 'scroll') {
          layerA.style.transform = `translateY(${-3.2 * p}%)`;
          layerB.style.transform = `translateY(${(1 - p) * 3.2}%)`;
        } else if (cs.transition === 'zoom') {
          layerA.style.transform = `scale(${1 + 0.025 * p})`;
          layerB.style.transform = `scale(${1.025 - 0.025 * p})`;
        } else {
          layerA.style.transform = 'none';
          layerB.style.transform = 'none';
        }
      }
    }

    const cam = getCamera(t, cur, prev);
    const camState = applyCamera(cam);

    // cursor
    const ck = pickCursorKey(t);
    const cpos = mapPoint(ck, camState);
    const cursorOn = t >= 3.85 && t < 32.6;
    const cursorFade = cursorOn
      ? Math.min(easeOutCubic(seg(t, 3.85, 4.15)), 1 - seg(t, 32.2, 32.6) * 0.9)
      : 0;
    cursor.style.opacity = String(clamp(cursorFade));
    cursor.style.left = `${cpos.x.toFixed(2)}px`;
    cursor.style.top = `${cpos.y.toFixed(2)}px`;

    // click feedback
    const click = latestClick(t);
    let ringOn = false;
    if (click) {
      const age = t - (click.t - 0.10);
      if (age >= 0 && age <= 0.78) {
        ringOn = true;
        const cp = clamp(age / 0.78);
        const pos = mapPoint(click, camState);
        const w = click.w * camState.W * camState.z;
        const h = click.h * camState.H * camState.z;
        clickRing.style.width = `${w.toFixed(1)}px`;
        clickRing.style.height = `${h.toFixed(1)}px`;
        clickRing.style.left = `${(pos.x - w / 2).toFixed(1)}px`;
        clickRing.style.top = `${(pos.y - h / 2).toFixed(1)}px`;
        clickRing.style.opacity = String((1 - easeOutCubic(clamp(cp * 1.8))) * 0.95);
        clickRing.style.transform = `scale(${1.04 - 0.04 * easeOutCubic(clamp(cp * 2))})`;

        clickRipple.style.left = `${pos.x.toFixed(1)}px`;
        clickRipple.style.top = `${pos.y.toFixed(1)}px`;
        clickRipple.style.opacity = String((1 - cp) * 0.85);
        clickRipple.style.transform = `scale(${1 + cp * 3.4})`;

        const press = age < 0.16 ? 1 - 0.13 * easeOutCubic(age / 0.16) : 1;
        cursor.style.transform = `scale(${press})`;
      }
    }
    if (!ringOn) {
      clickRing.style.opacity = '0';
      clickRipple.style.opacity = '0';
      if (t > 32.6 || t < 3.85) cursor.style.transform = 'scale(1)';
    }

    // browser loading bar
    if (cs.load) {
      const lp = seg(t, cs.t - 0.12, cs.t + 0.55);
      if (lp > 0 && lp < 1.15) {
        const w = easeOutQuint(clamp(lp)) * 100;
        loadbar.style.opacity = String(lp < 0.85 ? 1 : 1 - seg(lp, 0.85, 1.15));
        loadbarFill.style.width = `${Math.min(100, w)}%`;
      } else {
        loadbar.style.opacity = '0';
      }
    } else {
      loadbar.style.opacity = '0';
    }

    // caption
    if (cs.label !== lastCaption) {
      captionText.textContent = cs.label;
      lastCaption = cs.label;
    }
    const capP = easeOutCubic(seg(t, cs.t, cs.t + 0.32));
    captionText.style.opacity = String(0.35 + 0.65 * capP);
    captionText.style.transform = `translateY(${(1 - capP) * 3}px)`;

    // chapters
    const chapterIdx = cs.chapter;
    if (chapterIdx !== lastChapter) {
      chapters.forEach((el, i) => el.classList.toggle('is-active', i === chapterIdx));
      lastChapter = chapterIdx;
    }
  }

  function renderOverlays(t) {
    const uploadOn = t >= 17.55 && t <= 18.75;
    if (uploadOn) {
      setChip(uploadChip, true, easeOutCubic(seg(t, 17.55, 17.85)), 10);
      uploadChip.querySelector('.upload-label').textContent = t > 18.15 ? '4 фото загружены' : 'Загружаю 4 фото';
      uploadChip.querySelector('.upload-ring').style.opacity = t > 18.15 ? '0' : '1';
    } else {
      setChip(uploadChip, false, 0);
    }

    const genOn = t >= 18.95 && t <= 20.2;
    setChip(genChip, genOn, easeOutCubic(seg(t, 18.95, 19.2)), 8);
    genChip.style.opacity = String(Number(genChip.style.opacity) * (1 - seg(t, 19.90, 20.2)));

    const publishOn = t >= 23.90 && t <= 25.45;
    if (publishOn) {
      setChip(publishChip, true, easeOutCubic(seg(t, 23.90, 24.15)), 12);
      publishChip.style.opacity = String(Number(publishChip.style.opacity) * (1 - seg(t, 25.12, 25.45)));
    } else {
      setChip(publishChip, false, 0);
    }

    const successIn = easeOutBack(seg(t, 25.72, 26.15));
    const successOut = seg(t, 27.35, 27.90);
    if (t >= 25.72 && t <= 27.90) {
      const s = 0.62 + 0.38 * successIn;
      successMark.style.opacity = String(clamp(seg(t, 25.72, 26.0)) * (1 - successOut));
      successMark.style.transform = `translate(-50%, -50%) scale(${s - 0.08 * successOut})`;
    } else {
      successMark.style.opacity = '0';
      successMark.style.transform = 'translate(-50%, -50%) scale(0.62)';
    }
  }

  function renderEntrance(t) {
    const pi = easeOutCubic(seg(t, 0.22, 1.18));
    phone.style.opacity = String(pi);
    phone.style.transform = `translateY(${(1 - pi) * 36}px) scale(${0.965 + 0.035 * pi})`;

    const bi = easeOutCubic(seg(t, 0.38, 1.30));
    browser.style.opacity = String(bi);
    browser.style.transform = `translateY(${(1 - bi) * 28}px) scale(${0.975 + 0.025 * bi})`;

    const headP = easeOutCubic(seg(t, 0.85, 1.65));
    document.querySelector('.stage-head').style.opacity = String(headP);
    document.querySelector('.stage-head').style.transform = `translateY(${(1 - headP) * -6}px)`;
    document.querySelector('.stage-caption').style.opacity = String(easeOutCubic(seg(t, 1.1, 1.9)));
    document.querySelector('.timeline').style.opacity = String(easeOutCubic(seg(t, 1.1, 1.9)));
  }

  function renderOutro(t) {
    const p = easeOutCubic(seg(t, 32.70, 33.75));
    outro.style.opacity = String(p);
    outro.classList.toggle('is-visible', p > 0.4);
    const e = easeOutCubic(seg(t, 32.90, 33.90));
    outroCard.style.transform = `translateY(${(1 - e) * 20}px) scale(${0.965 + 0.035 * e})`;

    const dim = easeOutCubic(seg(t, 32.55, 33.75));
    document.querySelector('.controls').style.opacity = String(1 - p);
    devices.style.opacity = String(1 - 0.58 * dim);
    devices.style.filter = `blur(${dim * 2.6}px) saturate(${1 - 0.18 * dim})`;
    devices.style.transform = `scale(${1 + 0.008 * dim})`;
  }

  function render(t) {
    renderEntrance(t);
    renderMessages(t);
    renderScreens(t);
    renderOverlays(t);
    renderOutro(t);

    const p = clamp(t / DURATION);
    progressFill.style.width = `${(p * 100).toFixed(3)}%`;
    const total = DURATION;
    timecode.textContent = `${fmt(Math.floor(t / 60))}:${fmt(Math.floor(t % 60))} / ${fmt(Math.floor(total / 60))}:${fmt(Math.floor(total % 60))}`;
  }

  function setPlaying(next) {
    playing = next;
    playPause.classList.toggle('is-paused', !playing);
    playPause.setAttribute('aria-label', playing ? 'Пауза' : 'Продолжить');
    if (playing) {
      lastTs = performance.now();
      if (!rafId) rafId = requestAnimationFrame(tick);
    } else if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function tick(now) {
    rafId = 0;
    if (!playing) return;
    if (!lastTs) lastTs = now;
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;
    currentT = Math.min(DURATION, currentT + dt);
    if (currentT >= DURATION) {
      currentT = DURATION;
      render(currentT);
      setPlaying(false);
      return;
    }
    render(currentT);
    rafId = requestAnimationFrame(tick);
  }

  function seek(time) {
    currentT = Math.max(0, Math.min(DURATION, time));
    render(currentT);
  }

  function replay() {
    outro.classList.remove('is-visible');
    currentT = 0;
    lastCur = -1;
    lastPrev = -1;
    lastCaption = '';
    lastChapter = -1;
    render(0);
    setPlaying(true);
  }

  playPause.addEventListener('click', () => {
    if (currentT >= DURATION) {
      replay();
      return;
    }
    setPlaying(!playing);
  });

  $('#replay').addEventListener('click', (e) => {
    e.stopPropagation();
    replay();
  });

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
      e.preventDefault();
      if (currentT >= DURATION) replay();
      else setPlaying(!playing);
    } else if (e.key === 'r' || e.key === 'R' || e.key === 'к' || e.key === 'К') {
      replay();
    }
  });

  function fitStage() {
    const scale = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
    stage.style.setProperty('--scale', String(scale));
  }

  window.addEventListener('resize', fitStage);
  fitStage();

  const allSources = screens.map((s) => s.src);
  const preload = allSources.map((src) => new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  }));

  const readyPromise = Promise.all([document.fonts ? document.fonts.ready : Promise.resolve(), ...preload]);
  readyPromise.then(() => {
    ready = true;
    document.body.classList.add('is-ready');
    if (fixedT !== null) {
      const boot = $('#boot');
      if (boot) boot.style.display = 'none';
      seek(fixedT);
      setPlaying(false);
    } else {
      render(0);
      setPlaying(!startPaused);
    }
  });

  window.__motion = {
    duration: DURATION,
    seek,
    play: () => setPlaying(true),
    pause: () => setPlaying(false),
    replay,
    get time() { return currentT; },
    get ready() { return ready; },
    readyPromise,
  };
})();
