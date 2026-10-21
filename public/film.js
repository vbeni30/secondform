(() => {
  'use strict';
  const root = document.documentElement;
  const film = document.querySelector('#film-root');
  const stage = film.querySelector('.film-stage');
  const main = document.querySelector('#main');
  const pageHeader = document.querySelector('.site-header');
  const pageFooter = document.querySelector('.site-footer');
  const returnButton = document.querySelector('.return-to-film');
  const device = film.querySelector('.film-device');
  const phone = film.querySelector('.film-phone');
  const craft = film.querySelector('.film-craft');
  const sheets = [...film.querySelectorAll('.craft-sheet')];
  const processControls = film.querySelector('.film-craft-controls');
  const processButtons = [...processControls.querySelectorAll('[data-process-focus]')];
  const processStatus = processControls.querySelector('[role="status"]');
  const processText = sheets.map(sheet => `${sheet.querySelector('h3').textContent} ${sheet.querySelector('p').innerText.replace(/\s+/g,' ')}`);
  let currentProcess = -1;
  const endMark = film.querySelector('.film-end-mark');
  const scenes = [...film.querySelectorAll('[data-scene]')];
  const contactCard = document.querySelector('#start');
  const contactHome = document.querySelector('.contact-page-home');
  const contactSlot = film.querySelector('.film-contact-slot');
  const chapterLinks = [...film.querySelectorAll('.film-chapters a')];
  const scrubber = film.querySelector('#film-scrubber');
  const counter = film.querySelector('.film-position b');
  const status = film.querySelector('#film-status');
  const chapterName = film.querySelector('.film-current-title');
  const studyDialog = document.querySelector('#study-dialog');
  const comparisonHome = document.querySelector('.study-comparison-home');
  const comparisonGroup = document.querySelector('.study-comparison');
  let studyOpener = null;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const shortViewport = matchMedia('(max-height: 480px)');
  const titles = ['A new perspective', 'The Standard', 'The opportunity', 'The transformation', 'Every screen', 'Four disciplines, one room', 'The craft', 'The Terms', 'Your next chapter'];
  const chapterCount = scenes.length;
  const lastChapter = chapterCount - 1;
  const clamp = (n, low = 0, high = 1) => Math.max(low, Math.min(high, n));
  const ease = n => { const x = clamp(n); return x * x * x * (x * (x * 6 - 15) + 10); };
  const ramp = (t, start, end) => ease((t - start) / (end - start));
  const mix = (a, b, t) => a + (b - a) * t;
  let mode = 'page';
  let preference = null;
  let frame = 0;
  let lastProgress = 0;
  let currentChapter = -1;
  let manualScrub = false;
  let targetProgress = 0;
  let displayedProgress = 0;
  let lastFrameTime = null;
  let layout;
  try { preference = localStorage.getItem('second-form-view'); } catch { /* A view never requires storage. */ }

  // The camera and lighting are continuous across all chapters. Scroll position
  // is the playhead; no wheel event is intercepted and there is no autoplay.
  // One nine-chapter clock. Objects keep moving through the editorial chapters
  // instead of fading away or stopping a second, remapped six-chapter clock.
  const cameraKeys = [
    {t:0,x:24,y:1,s:.72,rx:5,ry:-15,rz:5,z:0,o:1},
    {t:.75,x:25,y:2,s:.73,rx:4,ry:-13,rz:3,z:0,o:1},
    {t:1.35,x:25,y:3,s:.73,rx:6,ry:-16,rz:1,z:0,o:1},
    {t:1.95,x:26,y:5,s:.75,rx:10,ry:-20,rz:-5,z:0,o:1},
    {t:2.5,x:26,y:6,s:.77,rx:8,ry:-15,rz:-3,z:0,o:1},
    {t:3.1,x:10,y:11,s:.86,rx:4,ry:-8,rz:-2,z:0,o:1},
    {t:3.75,x:0,y:11,s:.88,rx:0,ry:0,rz:0,z:0,o:1},
    {t:4.25,x:-16,y:4,s:.78,rx:2,ry:12,rz:-2,z:0,o:1},
    {t:4.65,x:-18,y:4,s:.76,rx:0,ry:8,rz:-1,z:0,o:1},
    {t:5.1,x:-19,y:8,s:.65,rx:-4,ry:15,rz:-3,z:-140,o:.85},
    {t:5.75,x:-20,y:12,s:.45,rx:-8,ry:20,rz:-5,z:-320,o:0},
    {t:6.25,x:-22,y:14,s:.24,rx:-10,ry:25,rz:-7,z:-450,o:0},
    {t:9,x:30,y:40,s:.1,rx:0,ry:0,rz:0,z:-600,o:0}
  ];
  const mobileKeys = [
    {t:0,x:1,y:22,s:1},{t:1.5,x:1,y:18,s:.96},
    {t:2.5,x:0,y:17,s:1},{t:3.8,x:1,y:10,s:1},
    {t:4.6,x:-15,y:16,s:.92},{t:5.3,x:16,y:21,s:.8},
    {t:6.25,x:0,y:36,s:.5},{t:9,x:0,y:40,s:.3}
  ];
  const lightKeys = [
    {t:0,bg:[244,241,233],ink:[40,46,38],muted:[101,110,94],accent:[189,72,43]},
    {t:.8,bg:[244,241,233],ink:[40,46,38],muted:[101,110,94],accent:[189,72,43]},
    {t:1.3,bg:[29,42,33],ink:[241,237,224],muted:[184,197,170],accent:[213,159,112]},
    {t:2.85,bg:[29,42,33],ink:[241,237,224],muted:[184,197,170],accent:[213,159,112]},
    {t:3.8,bg:[233,233,215],ink:[40,52,37],muted:[94,109,81],accent:[161,73,39]},
    {t:5.05,bg:[233,233,215],ink:[40,52,37],muted:[94,109,81],accent:[161,73,39]},
    {t:5.7,bg:[39,46,38],ink:[241,237,224],muted:[186,196,172],accent:[216,165,119]},
    {t:7.8,bg:[39,46,38],ink:[241,237,224],muted:[186,196,172],accent:[216,165,119]},
    {t:8.4,bg:[244,241,233],ink:[40,46,38],muted:[101,110,94],accent:[189,72,43]},
    {t:9,bg:[244,241,233],ink:[40,46,38],muted:[101,110,94],accent:[189,72,43]}
  ];
  const phoneKeys = [
    {t:3.9,x:3,y:5,s:.98,ry:-10,rz:8},
    {t:4.5,x:-1,y:4,s:.98,ry:0,rz:-3},
    {t:4.83,x:-1,y:2,s:1,ry:0,rz:-3},
    {t:5.15,x:29,y:0,s:1.02,ry:0,rz:3},
    {t:5.78,x:29,y:1,s:.98,ry:4,rz:0},
    {t:6.35,x:30,y:-5,s:.5,ry:20,rz:-12}
  ];
  const craftKeys = [
    {t:5.65,x:29,y:5,s:.45,spread:35},
    {t:6.1,x:12,y:8,s:.8,spread:200},
    {t:6.3,x:0,y:8,s:1,spread:365},
    {t:6.78,x:0,y:8,s:1,spread:365},
    {t:7.12,x:31,y:0,s:.63,spread:30},
    {t:7.6,x:32,y:1,s:.62,spread:28},
    {t:7.9,x:32,y:2,s:.6,spread:28},
    {t:8.55,x:34,y:-6,s:.35,spread:20}
  ];
  const processReadKeys = [
    {t:6.15,index:0},{t:6.4,index:0},{t:6.55,index:1},
    {t:6.68,index:1},{t:6.82,index:2},{t:7.05,index:2}
  ];
  // Monotone cubic tracks carry velocity through keyframes, without overshoot.
  // Tracks and tangents are compiled once rather than allocated on every frame.
  const compileTrack = keys => {
    const times = keys.map(key => key.t);
    const intervals = times.slice(1).map((time, index) => time - times[index]);
    const output = {};
    const channels = Object.keys(keys[0]).filter(key => key !== 't').map(name => {
      const vector = Array.isArray(keys[0][name]);
      const components = Array.from({length: vector ? keys[0][name].length : 1}, (_, component) => {
        const values = keys.map(key => vector ? key[name][component] : key[name]);
        const delta = intervals.map((step, index) => (values[index + 1] - values[index]) / step);
        const slopes = values.map((_, index) => {
          if (index === 0) return delta[0];
          if (index === values.length - 1) return delta[delta.length - 1];
          const previous = delta[index - 1], next = delta[index];
          if (previous * next <= 0) return 0;
          const w1 = 2 * intervals[index] + intervals[index - 1];
          const w2 = intervals[index] + 2 * intervals[index - 1];
          return (w1 + w2) / (w1 / previous + w2 / next);
        });
        return {values, slopes};
      });
      output[name] = vector ? new Array(components.length).fill(0) : 0;
      return {name, vector, components};
    });
    return time => {
      let index = 0;
      while (index < times.length - 2 && time > times[index + 1]) index++;
      const h = intervals[index];
      const u = clamp((time - times[index]) / h), u2 = u * u, u3 = u2 * u;
      const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u;
      const h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
      channels.forEach(({name, vector, components}) => components.forEach(({values, slopes}, component) => {
        const value = h00 * values[index] + h10 * h * slopes[index] + h01 * values[index + 1] + h11 * h * slopes[index + 1];
        if (vector) output[name][component] = value;
        else output[name] = value;
      }));
      return output;
    };
  };
  const cameraAt = compileTrack(cameraKeys);
  const mobileAt = compileTrack(mobileKeys);
  const lightAt = compileTrack(lightKeys);
  const phoneAt = compileTrack(phoneKeys);
  const craftAt = compileTrack(craftKeys);
  const processAt = compileTrack(processReadKeys);
  const styleCache = new WeakMap();
  const style = (element, name, value) => {
    let values = styleCache.get(element);
    if (!values) { values = new Map(); styleCache.set(element, values); }
    const next = String(value);
    if (values.get(name) === next) return;
    values.set(name, next);
    element.style.setProperty(name, next);
  };
  const cssValues = new Map();
  const css = (name, value) => {
    const next = String(value);
    if (cssValues.get(name) === next) return;
    cssValues.set(name, next);
    stage.style.setProperty(name, next);
  };
  const dimensions = () => {
    const width = window.innerWidth || 1440;
    const height = window.innerHeight || 900;
    const mobile = width <= 700;
    return { width, height, mobile, headerHeight:film.querySelector('.film-header').offsetHeight || (mobile ? height <= 740 ? 65 : 78 : height <= 740 ? 75 : height <= 800 ? 85 : 98),length:Math.max(1,document.documentElement.scrollHeight - height),
      copyOverflow: scenes.map(scene => {
        const content = scene.querySelector('.editorial-content');
        return content ? Math.max(0, content.scrollHeight - scene.clientHeight) : 0;
      }) };
  };

  const paint = () => {
    if (mode !== 'film') return;
    const {width, height, mobile} = layout;
    const compactProcess = width <= 1100 || height <= 740;
    const progress = displayedProgress;
    const narrativeTime = Math.min(chapterCount - .001, progress * chapterCount);
    const chapter = Math.floor(narrativeTime);
    const time = narrativeTime;
    lastProgress = progress;
    const camera = cameraAt(time);
    const portrait = mobileAt(time);
    const light = lightAt(time);
    Object.entries(light).forEach(([name, rgb]) => css(`--film-${name}`, `rgb(${rgb.map(Math.round).join(',')})`));
    css('--film-progress', progress.toFixed(5));
    const fit = mobile ? Math.min(width / 900, height / 1200) : Math.min(width / 1440, height / 900);
    const x = mobile ? portrait.x : camera.x;
    const y = mobile ? portrait.y : camera.y;
    const scale = camera.s * fit * (mobile ? portrait.s * 1.12 : 1);
    style(device, 'transform', `translate(-50%,-50%) translate3d(${x}vw,${y}vh,${camera.z}px) rotateX(${camera.rx}deg) rotateY(${camera.ry}deg) rotateZ(${camera.rz}deg) scale(${scale})`);
    style(device, 'opacity', camera.o.toFixed(4));

    const explosion = ramp(time, 1.6, 2.55) * (1 - ramp(time, 2.95, 3.75));
    const reveal = ramp(time, 3.08, 3.78);
    css('--explode', explosion.toFixed(5));
    css('--fragment-opacity', (ramp(time, 1.85, 2.3) * (1 - ramp(time, 3.3, 3.72))).toFixed(4));
    css('--wire-opacity', (ramp(time, 1.8, 2.35) * (1 - ramp(time, 3.3, 3.78)) * .9).toFixed(4));
    css('--old-screen-opacity', (1 - .6 * explosion).toFixed(4));
    css('--site-reveal', `${(reveal * 100).toFixed(3)}%`);
    css('--scan-opacity', (ramp(time, 3.08, 3.2) * (1 - ramp(time, 3.65, 3.82))).toFixed(4));
    css('--dimension-opacity', (ramp(time, 1.85, 2.35) * (1 - ramp(time, 5.65, 6.1)) * .65).toFixed(4));
    css('--device-caption-opacity', (.45 + .35 * ramp(time, 3.5, 4)).toFixed(4));
    css('--grid-opacity', ((.13 + .24 * ramp(time, .8, 2) - .3 * ramp(time, 7.8, 8.5)) * .26).toFixed(4));
    css('--grid-rx', `${15 * ramp(time, 1, 2.3) - 10 * ramp(time, 3.3, 4)}deg`);
    css('--grid-rz', `${-6 * time}deg`);
    css('--grid-size', 1 + .09 * time);
    css('--orbit-turn', `${time * 16}deg`);
    css('--orbit-opacity', (.035 * (1 - ramp(time, 7.8, 8.5))).toFixed(4));
    css('--study-label-opacity', (1 - ramp(time,5.55,6.15)).toFixed(4));

    const phoneIn = ramp(time, 4, 4.5);
    const phoneOut = ramp(time, 5.85, 6.35);
    const handset = phoneAt(time);
    const phoneFit = mobile ? Math.min(width / 430, height / 1000) : Math.min(width / 1440, height / 900);
    style(phone, 'opacity', (phoneIn * (1 - phoneOut)).toFixed(4));
    style(phone, 'transform', `translate(-50%,-50%) translate3d(${mobile ? mix(16,12,phoneIn) : handset.x}vw,${mobile ? 21 : handset.y}vh,${40 - phoneOut * 160}px) rotateY(${handset.ry}deg) rotateZ(${handset.rz}deg) scale(${phoneFit * (mobile ? .72 : handset.s)})`);

    const craftIn = ramp(time, 5.65, 6.25);
    const craftOut = ramp(time, 8.05, 8.55);
    const papers = craftAt(time);
    const reading = ramp(time,6.12,6.34) * (1 - ramp(time,6.85,7.15));
    const readIndex = processAt(time).index;
    const controlsBottom = height <= 650 ? 69 : mobile ? 80 : 85;
    const readingTop = layout.headerHeight + 18;
    const readingBottom = height - controlsBottom - 56 - 18;
    const readingY = (readingTop + readingBottom) / 2 / height * 100 - 50;
    const craftFit = compactProcess
      ? Math.min(width * .90 / 320, Math.max(160,readingBottom - readingTop) / 380, 1.08)
      : Math.min(width * .84 / 1050, height * .49 / 430, 1.12);
    const compactOpen = ramp(time,6.18,6.34) * (1 - ramp(time,6.96,7.18));
    const craftX = compactProcess ? mix(mobile ? 18 : 29,0,compactOpen) : papers.x;
    const craftY = compactProcess ? mix(mobile ? 28 : 0,readingY,compactOpen) : papers.y;
    const craftScale = craftFit * (compactProcess ? mix(.37,1,compactOpen) : papers.s);
    style(craft, 'opacity', (craftIn * (1 - craftOut)).toFixed(4));
    style(craft, 'transform', `translate3d(${craftX}vw,${craftY}vh,0) scale(${craftScale})`);
    sheets.forEach((sheet, index) => {
      const side = index - 1;
      const sx = compactProcess ? mix(side * 35,(index - readIndex) * 365,compactOpen) : side * papers.spread;
      const sy = mix(110 + index * 35,Math.abs(side) * 6,craftIn) * (1 - reading) - craftOut * 280;
      const rz = side * mix(8,compactProcess ? 0 : 1.2,compactProcess ? compactOpen : reading) + craftOut * side * 14;
      const ry = -side * 5 * (1 - reading);
      const z = index * 14 * (1 - reading);
      style(sheet, 'transform', `translate(-50%,-50%) translate3d(${sx}px,${sy}px,${z}px) rotateX(${mix(20,0,craftIn)}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`);
    });
    const readingControls = compactProcess && time >= 6.28 && time < 7;
    if (processControls.hidden === readingControls) processControls.hidden = !readingControls;
    const processIndex = Math.round(readIndex);
    if (processIndex !== currentProcess) {
      currentProcess = processIndex;
      processButtons.forEach((button,index) => button.setAttribute('aria-pressed',String(index === processIndex)));
      processStatus.textContent = `Step ${processIndex + 1} of 3. ${processText[processIndex]}`;
    }
    const end = ramp(time, 7.9, 8.7);
    style(endMark, 'opacity', (end * .075).toFixed(4));
    style(endMark, 'transform', `translate(-10%,-25%) rotate(${-20 + 35 * end}deg) scale(${mobile ? 1 : 1.45})`);

    scenes.forEach((scene, index) => {
      const local = narrativeTime - index;
      const entry = index === 0 ? 1 : ramp(local,index === 5 ? .13 : index === 7 ? .1 : .01,index === 5 || index === 7 ? .28 : .18);
      const exit = index === lastChapter ? 1 : index === 4 ? 1 - ramp(local,.68,.85) : 1 - ramp(local,.84,1);
      const readingHeader = index === 6 && compactProcess ? 1 - ramp(time,6.16,6.29) : 1;
      const opacity = local < 0 || local >= 1 ? 0 : entry * exit * readingHeader;
      const active = index === chapter && opacity > .12;
      style(scene, 'opacity', opacity.toFixed(4));
      style(scene, 'transform', `translate3d(0,${(1 - entry) * 2.2 - (1 - exit) * 1.4}vh,0)`);
      style(scene, '--copy-pan', `${mobile || height <= 650 ? -ramp(local,.14,.83) * layout.copyOverflow[index] : 0}px`);
      if (scene.classList.contains('is-current') !== active) {
        scene.classList.toggle('is-current', active);
        scene.inert = !active;
        scene.setAttribute('aria-hidden', String(!active));
      }
    });
    if (!manualScrub) scrubber.value = (progress * 100).toFixed(1);
    if (chapter !== currentChapter) {
      currentChapter = chapter;
      counter.textContent = String(chapter + 1).padStart(2, '0');
      chapterName.textContent = titles[chapter];
      scrubber.setAttribute('aria-valuetext', `${titles[chapter]}, chapter ${chapter + 1} of ${chapterCount}`);
      chapterLinks.forEach((link, index) => {
        if (index === chapter) link.setAttribute('aria-current', 'step');
        else link.removeAttribute('aria-current');
      });
      status.textContent = `${titles[chapter]}. Chapter ${chapter + 1} of ${chapterCount}.`;
    }
  };
  // Damping is time-based, so 30, 60, and 120 Hz displays feel alike. The single
  // loop stops when settled; native scrolling and touch momentum remain intact.
  const animate = timestamp => {
    frame = 0;
    if (mode !== 'film' || document.hidden) { lastFrameTime = null; return; }
    const elapsed = lastFrameTime === null ? 1000 / 60 : clamp(timestamp - lastFrameTime, 0, 64);
    lastFrameTime = timestamp;
    const weight = 1 - Math.exp(-elapsed / (layout.mobile ? 50 : 60));
    displayedProgress += (targetProgress - displayedProgress) * weight;
    const settled = Math.abs(targetProgress - displayedProgress) < .000015;
    if (settled) displayedProgress = targetProgress;
    paint();
    if (!settled) frame = requestAnimationFrame(animate);
    else lastFrameTime = null;
  };
  const queue = () => {
    if (mode !== 'film' || document.hidden || studyDialog.open) return;
    targetProgress = clamp(window.scrollY / layout.length);
    if (!frame) frame = requestAnimationFrame(animate);
  };
  const stopAnimation = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    lastFrameTime = null;
  };
  const snapToScroll = () => {
    stopAnimation();
    targetProgress = displayedProgress = clamp(window.scrollY / layout.length);
    paint();
  };
  const refreshLayout = () => {
    if (mode !== 'film') return;
    const previous = layout;
    layout = dimensions();
    // Browser chrome can resize a mobile viewport without an intentional seek.
    // Preserve the scene through resize rather than reinterpreting the playhead.
    if (previous && (layout.width !== previous.width || layout.height !== previous.height)) {
      window.scrollTo({top: targetProgress * layout.length, behavior:'instant'});
    }
    queue();
  };
  const storeView = value => {
    preference = value;
    try { localStorage.setItem('second-form-view', value); } catch { /* Optional preference only. */ }
  };
  const setView = (view, target = 'top', persist = false) => {
    if (studyDialog.open) closeStudy(false);
    stopAnimation();
    const editingContact = contactCard.contains(document.activeElement);
    const canAnimate = !reduced.matches && (!shortViewport.matches || editingContact);
    mode = view === 'film' && canAnimate ? 'film' : 'page';
    if (persist) storeView(mode);
    const active = mode === 'film';
    const destinationHome = active ? contactSlot : contactHome;
    if (contactCard.parentElement !== destinationHome) destinationHome.append(contactCard);
    film.hidden = !active;
    film.inert = !active;
    main.hidden = active;
    pageHeader.hidden = active;
    pageFooter.hidden = active;
    root.classList.toggle('film-active', active);
    returnButton.hidden = active || !canAnimate;
    if (active) {
      layout = dimensions();
      window.scrollTo({ top: lastProgress * layout.length, behavior: 'instant' });
      snapToScroll();
      if (persist) film.querySelector('.film-page-link').focus({preventScroll:true});
    } else {
      const destination = document.getElementById(target) || main;
      const top = window.scrollY + destination.getBoundingClientRect().top - 102;
      window.scrollTo({top: Math.max(0, top), behavior: 'instant'});
      if (target === 'start') document.querySelector('#name').focus({preventScroll:true});
      else if (persist) {
        destination.setAttribute('tabindex', '-1');
        destination.focus({preventScroll:true});
      }
    }
  };
  const jumpTo = index => {
    const position = index === 0 ? 0 : (index + (index === 6 ? .38 : .23)) / chapterCount;
    if (contactCard.contains(document.activeElement)) document.activeElement.blur();
    window.scrollTo({top: position * layout.length, behavior: 'smooth'});
    queue();
  };
  film.querySelectorAll('[data-film-jump]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    jumpTo(Number(link.dataset.filmJump));
  }));
  processButtons.forEach((button,index) => button.addEventListener('click', () => {
    const time = [6.38,6.6,6.88][index];
    window.scrollTo({top:time / chapterCount * layout.length,behavior:'instant'});
    snapToScroll();
    button.focus({preventScroll:true});
  }));
  film.querySelectorAll('[data-page-target]').forEach(button => button.addEventListener('click', () => setView('page', button.dataset.pageTarget, true)));
  const restoreStudy = () => {
    if (studyDialog.open) return;
    if (comparisonGroup.parentElement !== comparisonHome) comparisonHome.append(comparisonGroup);
    root.classList.remove('study-open');
    if (mode === 'film') {
      targetProgress = displayedProgress = lastProgress;
      window.scrollTo({top:lastProgress * layout.length,behavior:'instant'});
    }
    if (studyOpener) studyOpener.focus({preventScroll:true});
    studyOpener = null;
  };
  const closeStudy = (restoreFocus = true) => {
    if (!restoreFocus) studyOpener = null;
    studyDialog.close();
    restoreStudy();
  };
  film.querySelector('[data-open-study]').addEventListener('click', event => {
    stopAnimation();
    targetProgress = displayedProgress;
    window.scrollTo({top:displayedProgress * layout.length,behavior:'instant'});
    studyOpener = event.currentTarget;
    studyDialog.querySelector('.study-preview-slot').append(comparisonGroup);
    root.classList.add('study-open');
    studyDialog.showModal();
    studyDialog.querySelector('.study-close').focus({preventScroll:true});
  });
  studyDialog.querySelector('.study-close').addEventListener('click', () => closeStudy());
  studyDialog.addEventListener('cancel', event => { event.preventDefault(); closeStudy(); });
  studyDialog.addEventListener('close', restoreStudy);
  film.querySelector('[data-focus-contact]').addEventListener('click', () => {
    const result = contactCard.querySelector('#enquiry-result');
    const target = result.hidden ? contactCard.querySelector('#name') : result;
    target.focus({preventScroll:true});
    contactCard.scrollIntoView?.({block:'nearest',behavior:'smooth'});
  });
  returnButton.addEventListener('click', () => setView('film', 'top', true));
  scrubber.addEventListener('input', () => {
    manualScrub = true;
    window.scrollTo({top: Number(scrubber.value) / 100 * layout.length, behavior:'instant'});
    snapToScroll();
    manualScrub = false;
  });
  window.addEventListener('scroll', queue, {passive:true});
  window.addEventListener('resize', refreshLayout, {passive:true});
  window.addEventListener('load', refreshLayout, {once:true});
  document.fonts?.ready.then(refreshLayout);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAnimation();
    else queue();
  });
  const matchPreference = () => setView(preference === 'page' ? 'page' : 'film');
  reduced.addEventListener('change', matchPreference);
  shortViewport.addEventListener('change', matchPreference);
  const pageHash = ['#start', '#work', '#approach', '#standard', '#disciplines', '#terms'].includes(location.hash);
  setView(preference === 'page' || pageHash ? 'page' : 'film', pageHash ? location.hash.slice(1) : 'top');
})();
