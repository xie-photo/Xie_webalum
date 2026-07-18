import { albums, getAlbum, getPhoto, photoBase } from "./albums.js";

const app = document.querySelector("#app");
const page = document.body.dataset.page;
const albumSlug = document.body.dataset.album;
const photoId = document.body.dataset.photo;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const routeHref = (path = "") => path || "./";

function coverPhoto(album) {
  return getPhoto(album, album.cover) || album.photos[0];
}

function imageMarkup(album, photo, options = {}) {
  const {
    className = "",
    eager = false,
    sizes = "(max-width: 760px) 100vw, 80vw",
    viewTransition = false
  } = options;
  const base = photoBase(album, photo);
  const style = viewTransition
    ? ` style="view-transition-name: photo-${album.slug}-${photo.id}"`
    : "";

  return `
    <picture class="photo-picture ${className}">
      <source
        type="image/webp"
        srcset="${base}-720.webp 720w, ${base}-1280.webp 1120w"
        sizes="${sizes}"
      >
      <img
        src="${base}-1280.webp"
        width="1120"
        height="1400"
        alt="${photo.alt}"
        ${eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'}
        decoding="async"
        ${style}
      >
    </picture>`;
}

function headerMarkup(activePage = page) {
  return `
    <header class="site-header" data-header>
      <a class="site-brand pressable" href="${routeHref()}" aria-label="XIE 首页">
        <span>XIE</span><span class="site-brand__suffix">/ PHOTO</span>
      </a>
      <button class="menu-button pressable" type="button" aria-expanded="false" aria-controls="site-navigation">
        <span class="menu-button__label">Menu</span>
        <span class="menu-button__lines" aria-hidden="true"><i></i><i></i></span>
      </button>
      <nav class="site-nav" id="site-navigation" aria-label="主导航">
        <a class="nav-link pressable" href="albums/" ${["albums", "album"].includes(activePage) ? 'aria-current="page"' : ""}>Albums</a>
        <a class="nav-link pressable" href="about/" ${activePage === "about" ? 'aria-current="page"' : ""}>About</a>
      </nav>
    </header>`;
}

function footerMarkup() {
  return `
    <footer class="site-footer">
      <div class="site-footer__statement">
        <span class="eyebrow">Keep looking</span>
        <p>把一瞬间，留得久一点。</p>
      </div>
      <div class="site-footer__links">
        <a class="text-link pressable" href="albums/">所有相册</a>
        <a class="text-link pressable" href="about/">关于与联系</a>
        <a class="text-link pressable" href="https://github.com/xie-photo" target="_blank" rel="noreferrer">GitHub</a>
      </div>
      <p class="site-footer__meta">© <span data-year></span> XIE</p>
    </footer>`;
}

function albumMetaMarkup(album) {
  return `
    <div class="album-meta">
      <span>${album.date}</span>
      <span>${album.location}</span>
      <span>${String(album.photos.length).padStart(2, "0")} photographs</span>
    </div>`;
}

function renderHome() {
  const daily = getAlbum("daily");
  const trip = getAlbum("trip");
  const heroPhoto = getPhoto(trip, "02");
  const dailyPhoto = getPhoto(daily, "02");
  const tripPhoto = getPhoto(trip, "01");

  return `
    ${headerMarkup("home")}
    <main id="content">
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero__media" data-parallax="0.08">
          ${imageMarkup(trip, heroPhoto, {
            className: "hero__picture",
            eager: true,
            sizes: "100vw",
            viewTransition: true
          })}
        </div>
        <div class="hero__shade" aria-hidden="true"></div>
        <div class="hero__content">
          <p class="hero__kicker"><span>Photography</span><span>2026 — Ongoing</span></p>
          <h1 class="hero__title" id="hero-title" aria-label="XIE">
            <span>X</span><span>I</span><span>E</span>
          </h1>
          <div class="hero__footer">
            <p>关于日常、途中<br>以及光线经过的时刻。</p>
            <a class="scroll-cue pressable" href="#journal">
              <span>向下观看</span><span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      <section class="manifesto" id="journal">
        <div class="manifesto__index eyebrow" data-reveal>01 / Journal</div>
        <p class="manifesto__text" data-reveal>
          我拍下那些不急着解释自己的画面。<br>
          一顿饭、一场电影、屋檐最后接住的光。
        </p>
      </section>

      <section class="story story--warm" aria-labelledby="daily-story-title">
        <a class="story__media pressable" href="albums/daily/" aria-label="查看相册：一次日常">
          <div class="story__image" data-parallax="0.035">
            ${imageMarkup(daily, dailyPhoto, { sizes: "100vw", viewTransition: true })}
          </div>
          <span class="story__view">View album ↗</span>
        </a>
        <div class="story__copy" data-reveal>
          <span class="eyebrow">01 / ${daily.date}</span>
          <h2 id="daily-story-title">${daily.title}</h2>
          <p>${daily.description}</p>
          ${albumMetaMarkup(daily)}
        </div>
      </section>

      <section class="story story--gold" aria-labelledby="trip-story-title">
        <a class="story__media pressable" href="albums/trip/" aria-label="查看相册：出去玩">
          <div class="story__image story__image--right" data-parallax="0.035">
            ${imageMarkup(trip, tripPhoto, { sizes: "100vw", viewTransition: true })}
          </div>
          <span class="story__view">View album ↗</span>
        </a>
        <div class="story__copy story__copy--right" data-reveal>
          <span class="eyebrow">02 / ${trip.date}</span>
          <h2 id="trip-story-title">${trip.title}</h2>
          <p>${trip.description}</p>
          ${albumMetaMarkup(trip)}
        </div>
      </section>

      <section class="home-index" aria-labelledby="home-index-title">
        <div class="home-index__head" data-reveal>
          <span class="eyebrow">Archive / 2026</span>
          <h2 id="home-index-title">Albums</h2>
        </div>
        <div class="home-index__list">
          ${albums.map((album, index) => `
            <a class="index-line pressable" href="albums/${album.slug}/" data-reveal>
              <span class="index-line__number">${String(index + 1).padStart(2, "0")}</span>
              <span class="index-line__name">${album.title}</span>
              <span class="index-line__english">${album.englishTitle}</span>
              <span class="index-line__count">${album.photos.length}</span>
              <span class="index-line__arrow" aria-hidden="true">↗</span>
            </a>`).join("")}
        </div>
      </section>
    </main>
    ${footerMarkup()}`;
}

function renderAlbums() {
  return `
    ${headerMarkup("albums")}
    <main id="content" class="archive-page">
      <header class="page-heading">
        <span class="eyebrow" data-reveal>Archive / Ongoing</span>
        <h1 data-reveal>Albums</h1>
        <p data-reveal>按时间保存，也按记忆重新排列。</p>
      </header>
      <section class="archive-list" aria-label="相册列表">
        ${albums.map((album, index) => {
          const cover = coverPhoto(album);
          return `
            <article class="archive-entry ${index % 2 ? "archive-entry--reverse" : ""}" data-reveal>
              <a class="archive-entry__image pressable" href="albums/${album.slug}/" aria-label="查看相册：${album.title}">
                ${imageMarkup(album, cover, {
                  sizes: "(max-width: 760px) 100vw, 62vw",
                  viewTransition: true
                })}
                <span class="archive-entry__hover">Open ↗</span>
              </a>
              <div class="archive-entry__content">
                <div class="archive-entry__number">${String(index + 1).padStart(2, "0")}</div>
                <h2><a href="albums/${album.slug}/">${album.title}</a></h2>
                <p class="archive-entry__english">${album.englishTitle}</p>
                <p class="archive-entry__description">${album.description}</p>
                ${albumMetaMarkup(album)}
              </div>
            </article>`;
        }).join("")}
      </section>
    </main>
    ${footerMarkup()}`;
}

function renderAlbum(album) {
  const cover = coverPhoto(album);
  const currentIndex = albums.indexOf(album);
  const nextAlbum = albums[(currentIndex + 1) % albums.length];
  return `
    ${headerMarkup("album")}
    <main id="content" class="album-page">
      <header class="album-hero">
        <div class="album-hero__image" data-parallax="0.05">
          ${imageMarkup(album, cover, {
            className: "album-hero__picture",
            eager: true,
            sizes: "100vw",
            viewTransition: true
          })}
        </div>
        <div class="album-hero__shade" aria-hidden="true"></div>
        <div class="album-hero__content">
          <span class="eyebrow">Album / ${album.year}</span>
          <h1>${album.title}</h1>
          <p class="album-hero__english">${album.englishTitle}</p>
          <p class="album-hero__description">${album.description}</p>
          ${albumMetaMarkup(album)}
        </div>
      </header>

      <section class="photo-sequence" aria-label="${album.title}照片序列">
        ${album.photos.map((photo, index) => `
          <figure class="sequence-photo sequence-photo--${photo.layout}" data-reveal>
            <a class="sequence-photo__link pressable" href="albums/${album.slug}/${photo.id}/" aria-label="单独查看：${photo.caption}">
              ${imageMarkup(album, photo, {
                sizes: photo.layout === "wide" ? "(max-width: 760px) 100vw, 76vw" : "(max-width: 760px) 100vw, 52vw",
                viewTransition: true
              })}
              <span class="sequence-photo__open">View ${photo.id}</span>
            </a>
            <figcaption><span>${String(index + 1).padStart(2, "0")}</span><span>${photo.caption}</span></figcaption>
          </figure>`).join("")}
      </section>

      <nav class="next-album" aria-label="下一个相册">
        <span class="eyebrow">Next album</span>
        <a class="next-album__link pressable" href="albums/${nextAlbum.slug}/">
          <span>${nextAlbum.title}</span><span aria-hidden="true">↗</span>
        </a>
      </nav>
    </main>
    ${footerMarkup()}`;
}

function renderAbout() {
  const daily = getAlbum("daily");
  const portrait = getPhoto(daily, "03");
  return `
    ${headerMarkup("about")}
    <main id="content" class="about-page">
      <header class="about-intro">
        <span class="eyebrow" data-reveal>About / XIE</span>
        <h1 data-reveal>慢一点看。<br>再靠近一点。</h1>
      </header>

      <section class="about-grid">
        <figure class="about-image" data-reveal>
          ${imageMarkup(daily, portrait, { sizes: "(max-width: 760px) 100vw, 43vw" })}
          <figcaption>在影像里，为普通时刻留出位置。</figcaption>
        </figure>
        <div class="about-copy" data-reveal>
          <span class="eyebrow">Statement</span>
          <p class="about-copy__lead">我把摄影当作一种缓慢的注意力。</p>
          <p>镜头里的事物不必宏大。人群散去前的灯光、吃到一半的甜点、建筑边缘最后一小段夕阳，都值得被认真看见。</p>
          <p>这个网站持续收录生活与出行中的个人作品。它不是完成的档案，而是一份仍在生长的视觉日记。</p>
          <div class="contact-block">
            <span class="eyebrow">Contact</span>
            <a class="contact-link pressable" href="https://github.com/xie-photo" target="_blank" rel="noreferrer">
              <span>GitHub</span><span>@xie-photo ↗</span>
            </a>
            <div class="contact-link contact-link--placeholder">
              <span>Email</span><span>待补充</span>
            </div>
            <div class="contact-link contact-link--placeholder">
              <span>Instagram</span><span>待补充</span>
            </div>
          </div>
        </div>
      </section>
    </main>
    ${footerMarkup()}`;
}

function renderPhoto(album, photo) {
  const index = album.photos.indexOf(photo);
  const previous = album.photos[(index - 1 + album.photos.length) % album.photos.length];
  const next = album.photos[(index + 1) % album.photos.length];
  document.body.classList.add("photo-mode");
  return `
    <main id="content" class="photo-view" aria-label="单张照片查看">
      <header class="photo-view__bar">
        <a class="site-brand site-brand--photo pressable" href="${routeHref()}" aria-label="XIE 首页">XIE</a>
        <a class="photo-view__close pressable" href="albums/${album.slug}/" aria-label="返回相册 ${album.title}">
          <span>Close</span><span aria-hidden="true">×</span>
        </a>
      </header>
      <div class="photo-stage" data-photo-stage>
        <a class="photo-nav photo-nav--previous pressable" href="albums/${album.slug}/${previous.id}/" aria-label="上一张照片">
          <span aria-hidden="true">←</span><span class="photo-nav__label">Previous</span>
        </a>
        <figure class="photo-stage__figure">
          ${imageMarkup(album, photo, {
            className: "photo-stage__picture",
            eager: true,
            sizes: "100vw",
            viewTransition: true
          })}
          <figcaption>
            <span>${album.title} / ${photo.caption}</span>
            <span>${String(index + 1).padStart(2, "0")} — ${String(album.photos.length).padStart(2, "0")}</span>
          </figcaption>
        </figure>
        <a class="photo-nav photo-nav--next pressable" href="albums/${album.slug}/${next.id}/" aria-label="下一张照片">
          <span class="photo-nav__label">Next</span><span aria-hidden="true">→</span>
        </a>
      </div>
      <p class="photo-view__hint">← → 浏览 · Esc 返回</p>
    </main>`;
}

function renderNotFound() {
  return `
    ${headerMarkup()}
    <main id="content" class="not-found">
      <span class="eyebrow">404</span>
      <h1>这里没有照片。</h1>
      <a class="text-link pressable" href="${routeHref()}">返回首页 →</a>
    </main>`;
}

function render() {
  let markup;
  if (page === "home") markup = renderHome();
  else if (page === "albums") markup = renderAlbums();
  else if (page === "about") markup = renderAbout();
  else if (page === "album") {
    const album = getAlbum(albumSlug);
    markup = album ? renderAlbum(album) : renderNotFound();
  } else if (page === "photo") {
    const album = getAlbum(albumSlug);
    const photo = getPhoto(album, photoId);
    markup = album && photo ? renderPhoto(album, photo) : renderNotFound();
  } else markup = renderNotFound();

  app.innerHTML = markup;
}

function setupMenu() {
  const button = document.querySelector(".menu-button");
  const header = document.querySelector(".site-header");
  if (!button || !header) return;

  button.addEventListener("click", () => {
    const open = header.classList.toggle("is-menu-open");
    button.setAttribute("aria-expanded", String(open));
    button.querySelector(".menu-button__label").textContent = open ? "Close" : "Menu";
  });
}

function setupHeader() {
  const header = document.querySelector("[data-header]");
  if (!header) return;
  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

function setupReveal() {
  const elements = [...document.querySelectorAll("[data-reveal]")];
  if (!elements.length) return;
  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px -10%", threshold: 0.08 });

  elements.forEach((element) => observer.observe(element));
}

function setupParallax() {
  const elements = [...document.querySelectorAll("[data-parallax]")];
  if (!elements.length || reducedMotion.matches) return;
  let frameRequested = false;

  const update = () => {
    for (const element of elements) {
      const rect = element.parentElement.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) continue;
      const rate = Number(element.dataset.parallax || 0);
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * rate;
      element.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0) scale(1.035)`;
    }
    frameRequested = false;
  };

  const requestUpdate = () => {
    if (frameRequested) return;
    frameRequested = true;
    window.requestAnimationFrame(update);
  };

  update();
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });
}

function setupPhotoControls() {
  if (page !== "photo") return;
  const previous = document.querySelector(".photo-nav--previous");
  const next = document.querySelector(".photo-nav--next");
  const close = document.querySelector(".photo-view__close");
  const stage = document.querySelector("[data-photo-stage]");

  window.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") window.location.href = previous.href;
    if (event.key === "ArrowRight") window.location.href = next.href;
    if (event.key === "Escape") window.location.href = close.href;
  });

  if (!stage) return;
  let pointerStart = null;
  stage.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse") return;
    pointerStart = { x: event.clientX, time: performance.now() };
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener("pointerup", (event) => {
    if (!pointerStart) return;
    const distance = event.clientX - pointerStart.x;
    const elapsed = Math.max(performance.now() - pointerStart.time, 1);
    const velocity = Math.abs(distance) / elapsed;
    if (Math.abs(distance) > 64 || velocity > 0.55) {
      window.location.href = distance > 0 ? previous.href : next.href;
    }
    pointerStart = null;
  });
}

function setupYear() {
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
}

render();
setupMenu();
setupHeader();
setupReveal();
setupParallax();
setupPhotoControls();
setupYear();
