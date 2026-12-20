// Homepage polish: section reveal, frosted scroll bar, video play cover. Content stays fully visible without JS or with reduced motion.
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasIO = 'IntersectionObserver' in window;

  // 1. Sections rise in once as they enter the viewport. Anything already on screen is shown at once.
  if (!reduce && hasIO) {
    document.documentElement.classList.add('rt-motion');
    const targets = document.querySelectorAll('#walkthrough .sample-heading, #walkthrough .walkthrough-wide, #walkthrough .walkthrough-tall, main > .sample-heading, main > .decision-demo, main > .home-meta, main > .home-after');
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
    }, {threshold: 0.12, rootMargin: '0px 0px -6% 0px'});
    for (const el of targets) {
      el.classList.add('rt-reveal');
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in'); else io.observe(el);
    }
  }

  // 2. Frosted bar with the wordmark and the app link once the opening screen has scrolled away.
  const opening = document.querySelector('.opening');
  const appLink = document.querySelector('header a.workspace-link');
  if (opening && appLink && hasIO) {
    const bar = document.createElement('div');
    bar.className = 'rt-scrollbar';
    bar.setAttribute('inert', ''); bar.setAttribute('aria-hidden', 'true');
    bar.innerHTML = '<div class="contain"><span class="brand" aria-hidden="true"><span class="rt-wordmark"><span class="wordmark-signature">R</span>iver Tide</span></span>'
      + `<a class="button outline workspace-link" href="${appLink.href}">Build a trial plan <span aria-hidden="true">↗</span></a></div>`;
    document.body.append(bar);
    new IntersectionObserver(([entry]) => {
      const on = !entry.isIntersecting;
      bar.classList.toggle('is-on', on);
      if (on) { bar.removeAttribute('inert'); bar.removeAttribute('aria-hidden'); } else { bar.setAttribute('inert', ''); bar.setAttribute('aria-hidden', 'true'); }
    }, {threshold: 0}).observe(opening);
  }

  // 3. Video play cover: poster plus one play button with the duration. Native controls appear once playing.
  for (const video of document.querySelectorAll('#walkthrough video.walkthrough-video')) {
    const wrap = document.createElement('div');
    wrap.className = 'rt-video';
    video.before(wrap); wrap.append(video);
    video.controls = false;
    const duration = video.dataset.duration || '';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'rt-play';
    button.innerHTML = '<span><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="17" fill="#fff"/><path d="M14.5 11.5 25 18l-10.5 6.5z" fill="#111"/></svg>'
      + `Watch the walkthrough${duration ? ` · ${duration}` : ''}</span>`;
    button.addEventListener('click', () => {
      button.hidden = true;
      video.controls = true;
      video.play().catch(() => {});
      video.focus();
    });
    video.addEventListener('play', () => { button.hidden = true; video.controls = true; end.hidden = true; });
    wrap.append(button);
    // When the walkthrough finishes, offer the next step instead of a frozen last frame.
    const end = document.createElement('div');
    end.className = 'rt-video-end'; end.hidden = true;
    end.innerHTML = '<p>That’s River Tide in under a minute.</p><div class="actions"><a class="button" href="#example">Try the sample</a><button type="button" class="button outline">Watch again</button></div>';
    end.querySelector('a').addEventListener('click', () => { end.hidden = true; });
    end.querySelector('button').addEventListener('click', () => { end.hidden = true; video.currentTime = 0; video.play().catch(() => {}); });
    video.addEventListener('ended', () => { end.hidden = false; video.controls = false; end.querySelector('a').focus({preventScroll: true}); });
    wrap.append(end);
  }
})();
