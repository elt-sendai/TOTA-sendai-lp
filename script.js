(() => {
  "use strict";

  const config = window.TOTA_CONFIG || {};
  const $ = (selector, from = document) => from.querySelector(selector);
  const $$ = (selector, from = document) => [...from.querySelectorAll(selector)];
  const byId = id => document.getElementById(id);
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = matchMedia("(max-width: 760px)");

  function httpsUrl(value) {
    if (typeof value !== "string" || !/^https:\/\//i.test(value)) return "";
    try {
      const url = new URL(value);
      return url.username || url.password || url.hostname.endsWith(".example") ||
        ["example.com", "example.org", "example.net"].includes(url.hostname) ? "" : url.href;
    } catch {
      return "";
    }
  }

  /* Links, metadata and published content */
  const linkEvents = { booking: "booking_click", line: "line_click", instagram: "instagram_click", access: "access_click" };
  for (const link of $$("[data-link]")) {
    const url = httpsUrl(config.links?.[link.dataset.link]);
    if (!url) continue;
    link.href = url;
    link.removeAttribute("role");
    link.removeAttribute("aria-disabled");
    link.removeAttribute("title");
  }
  const activeHero = $$("[data-link][href]", byId("hero-actions")).map(link => link.dataset.link);
  const heroStatus = byId("hero-status");
  if (activeHero.length === 2) heroStatus.hidden = true;
  if (activeHero.length === 1) {
    heroStatus.textContent = activeHero[0] === "booking" ? "LINE相談リンクは準備中です。" : "予約リンクは準備中です。";
  }

  const siteUrl = httpsUrl(config.siteUrl);
  if (siteUrl) {
    const site = new URL(siteUrl);
    if (!site.pathname.endsWith("/")) site.pathname += "/";
    site.search = "";
    site.hash = "";
    $('link[rel="canonical"]').href = site.href;
    $('meta[property="og:url"]').content = site.href;
    const socialImage = new URL("assets/images/hero.webp", site).href;
    const ogImage = $('meta[property="og:image"]');
    if (!httpsUrl(ogImage.content)) ogImage.content = socialImage;
    const twitterImage = $('meta[name="twitter:image"]');
    if (!httpsUrl(twitterImage.content)) twitterImage.content = socialImage;
  }

  for (const field of $$("[data-salon]")) {
    const value = config.salon?.[field.dataset.salon];
    if (value) field.textContent = value;
  }
  for (const card of $$("[data-menu]")) {
    for (const field of $$("[data-menu-field]", card)) {
      const value = config.menus?.[card.dataset.menu]?.[field.dataset.menuField];
      if (value) field.textContent = value;
    }
  }

  const fallbackImage = "./assets/images/reviews/review.webp";
  function safeImagePath(value) {
    if (typeof value !== "string" || !/^\.\/assets\/images\/(?:[\w-]+\/)*[\w-]+\.(?:webp|avif|jpe?g|png)$/i.test(value)) return "";
    return value;
  }

  function useImage(img, source, alt) {
    img.addEventListener("error", () => {
      img.alt = "画像を表示できません";
      img.src = fallbackImage;
    }, { once: true });
    img.alt = alt;
    img.src = source;
  }

  let caseCount = 0;
  const caseCards = $$("[data-case]");
  for (const card of caseCards) {
    const details = config.cases?.[card.dataset.case];
    const beforeImage = safeImagePath(details?.beforeImage);
    const afterImage = safeImagePath(details?.afterImage);
    if (!beforeImage || !afterImage) continue;
    const [before, after] = $$("img", card);
    const title = $("h3", card).textContent;
    useImage(before, beforeImage, details.before || title + "の施術前");
    useImage(after, afterImage, details.after || title + "の仕上がり");
    $$(".media-label", card).forEach(label => { label.hidden = true; });
    for (const field of $$("[data-case-field]", card)) {
      const value = details[field.dataset.caseField];
      if (value === undefined || value === "") continue;
      field.textContent = value;
      if (field.closest("dl")) {
        field.parentElement.hidden = false;
        field.closest("dl").hidden = false;
      } else {
        field.hidden = false;
      }
    }
    caseCount += 1;
  }
  const casesNote = byId("cases-note");
  casesNote.hidden = caseCount === caseCards.length;
  if (caseCount && !casesNote.hidden) casesNote.textContent = "一部の施術事例は掲載準備中です。";

  const reviewGrid = byId("review-grid");
  const reviews = Array.isArray(config.reviews) ? config.reviews.filter(item => item?.title && item?.text) : [];
  if (reviews.length) {
    reviewGrid.replaceChildren(...reviews.map(review => {
      const card = document.createElement("article");
      card.className = "review";
      const image = safeImagePath(review.image);
      if (image) {
        const img = document.createElement("img");
        img.width = img.height = 96;
        img.loading = "lazy";
        img.decoding = "async";
        useImage(img, image, "");
        card.append(img);
      }
      const title = document.createElement("h3");
      const body = document.createElement("p");
      const info = document.createElement("small");
      title.textContent = review.title;
      body.textContent = review.text;
      info.textContent = [review.age, review.menu].filter(Boolean).join(" / ");
      card.append(title, body);
      if (info.textContent) card.append(info);
      return card;
    }));
  }

  /* Analytics */
  const measurementId = typeof config.ga4 === "string" ? config.ga4.trim() : "";
  let track = () => {};
  if (/^G-[A-Z0-9]{6,}$/i.test(measurementId) && !/^G-X+$/i.test(measurementId)) {
    const id = measurementId.toUpperCase();
    const layer = window.dataLayer = window.dataLayer || [];
    function gtag() { layer.push(arguments); }
    gtag("js", new Date());
    gtag("config", id);
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.append(script);
    track = (name, params) => gtag("event", name, params);
  }

  document.addEventListener("click", event => {
    const link = event.target.closest("[data-link][href]");
    if (!link) return;
    const placement = link.dataset.placement;
    const menu = link.closest("[data-menu]")?.dataset.menu;
    const params = { placement };
    if (menu) params.menu_id = menu;
    track(linkEvents[link.dataset.link], params);
    if (menu) track("menu_click", { ...params, destination: link.dataset.link });
  });

  /* Accessible native dialogs and navigation */
  const nav = byId("nav-dialog");
  const lightbox = byId("lightbox");
  const supportsDialog = typeof nav.showModal === "function";
  const trigger = byId("nav-trigger");
  const siteNav = byId("site-nav");
  const dialogTriggers = new WeakMap();

  function openDialog(dialog, opener) {
    dialogTriggers.set(dialog, opener);
    dialog.showModal();
    document.body.classList.add("modal-open");
  }

  if (supportsDialog) {
    byId("nav-slot").append(siteNav);
    trigger.setAttribute("role", "button");
    trigger.setAttribute("aria-controls", nav.id);
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.addEventListener("click", event => {
      event.preventDefault();
      trigger.setAttribute("aria-expanded", "true");
      openDialog(nav, trigger);
    });
    trigger.addEventListener("keydown", event => {
      if (event.key === " ") {
        event.preventDefault();
        trigger.click();
      }
    });
    for (const dialog of [nav, lightbox]) {
      $("[data-close]", dialog).addEventListener("click", () => dialog.close());
      dialog.addEventListener("click", event => {
        if (event.target !== dialog) return;
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
      });
      dialog.addEventListener("close", () => {
        document.body.classList.toggle("modal-open", nav.open || lightbox.open);
        if (dialog === nav) trigger.setAttribute("aria-expanded", "false");
        dialogTriggers.get(dialog)?.focus({ preventScroll: true });
        dialogTriggers.delete(dialog);
      });
    }
    siteNav.addEventListener("click", event => {
      const link = event.target.closest("a");
      if (!link) return;
      const target = byId(link.hash.slice(1));
      if (!target) return;
      nav.close();
      document.body.classList.remove("modal-open");
      dialogTriggers.delete(nav);
      const heading = $("h2", target) || target;
      heading.tabIndex = -1;
      requestAnimationFrame(() => heading.focus({ preventScroll: true }));
    });
  }

  /* Gallery, filtering, lightbox */
  const swatches = [
    ["white", "white", "ホワイトベージュ"],
    ["milk-tea", "milk", "ミルクティーベージュ"],
    ["pink", "pink", "ペールピンク"],
    ["design", "design", "デザインカラー"],
    ["inner", "inner", "インナーカラー"],
    ["pearl", "white", "パールホワイト"],
    ["beige", "milk", "ソフトベージュ"],
    ["rose", "pink", "ローズピンク"],
    ["contrast", "design", "コントラストカラー"],
    ["soft-inner", "inner", "ソフトインナーカラー"]
  ].map(([file, category, title]) => ({
    category, title, image: "./assets/images/styles/" + file + ".webp",
    description: "色選びの参考イメージです。", sample: true, alt: title + "の色見本"
  }));
  const filters = byId("filters");
  const filterButtons = $$("[data-category]", filters);
  const validCategories = new Set(filterButtons.slice(1).map(button => button.dataset.category));
  const gallery = byId("gallery");
  const showAll = byId("show-all");
  const realGallery = Array.isArray(config.gallery) ? config.gallery.filter(item =>
    item?.title && validCategories.has(item.category) && safeImagePath(item.image)) : [];
  const galleryItems = realGallery.length ? realGallery : swatches;
  if (realGallery.length) byId("gallery-note").hidden = true;
  let category = "all";
  let displayed = [];
  let expanded = false;
  let active = 0;

  function updateLightbox() {
    const item = displayed[active];
    const image = byId("lightbox-image");
    image.alt = item.alt || item.title;
    image.src = item.image;
    byId("lightbox-title").textContent = item.title;
    byId("lightbox-desc").textContent = item.description || "";
    byId("lightbox-count").textContent = (active + 1) + " / " + displayed.length;
    byId("previous").disabled = byId("next").disabled = displayed.length < 2;
    track("gallery_view", { category: item.category, style: item.title, sample: Boolean(item.sample) });
  }
  byId("lightbox-image").addEventListener("error", event => {
    if (event.target.src === new URL(fallbackImage, location.href).href) return;
    event.target.alt = "画像を表示できません";
    event.target.src = fallbackImage;
  });

  function makeCard(item, index) {
    const figure = document.createElement("figure");
    figure.className = "style-card";
    const frame = document.createElement("div");
    frame.className = "media";
    const img = document.createElement("img");
    img.width = 640;
    img.height = 800;
    img.loading = "lazy";
    img.decoding = "async";
    useImage(img, item.image, item.alt || item.title);
    frame.append(img);
    if (item.sample) {
      const label = document.createElement("span");
      label.className = "media-label";
      label.textContent = "色のイメージ";
      frame.append(label);
    }
    const caption = document.createElement("figcaption");
    caption.textContent = item.title;
    if (supportsDialog) {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", item.title + "を拡大");
      button.setAttribute("aria-haspopup", "dialog");
      button.addEventListener("click", () => {
        active = index;
        updateLightbox();
        openDialog(lightbox, button);
      });
      button.append(frame);
      figure.append(button, caption);
    } else {
      figure.append(frame, caption);
    }
    return figure;
  }

  function renderGallery() {
    const matching = galleryItems.filter(item => category === "all" || item.category === category);
    displayed = expanded ? matching : matching.slice(0, 8);
    gallery.replaceChildren(...displayed.map(makeCard));
    if (!matching.length) {
      const message = document.createElement("p");
      message.textContent = "このカテゴリーの写真は掲載準備中です。";
      gallery.append(message);
    }
    byId("gallery-status").textContent = matching.length + "件中 " + displayed.length + "件を表示";
    showAll.hidden = expanded || matching.length <= 8;
    gallery.classList.remove("changing");
    requestAnimationFrame(() => gallery.classList.add("changing"));
  }

  for (const button of filterButtons) {
    button.addEventListener("click", () => {
      category = button.dataset.category;
      expanded = false;
      for (const option of filterButtons) option.setAttribute("aria-pressed", String(option === button));
      track("gallery_filter", { category });
      renderGallery();
    });
  }
  showAll.addEventListener("click", () => {
    const firstAdded = displayed.length;
    expanded = true;
    renderGallery();
    $("button", gallery.children[firstAdded] || gallery)?.focus({ preventScroll: true });
  });
  filters.hidden = false;
  renderGallery();

  function stepLightbox(step) {
    if (displayed.length < 2) return;
    active = (active + step + displayed.length) % displayed.length;
    updateLightbox();
  }
  byId("previous").addEventListener("click", () => stepLightbox(-1));
  byId("next").addEventListener("click", () => stepLightbox(1));
  lightbox.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    stepLightbox(event.key === "ArrowLeft" ? -1 : 1);
  });
  const swipeImage = byId("lightbox-image");
  let swipeStart;
  swipeImage.addEventListener("touchstart", event => {
    swipeStart = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  swipeImage.addEventListener("touchend", event => {
    if (!swipeStart) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - swipeStart.clientX;
    const dy = touch.clientY - swipeStart.clientY;
    swipeStart = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) stepLightbox(dx > 0 ? -1 : 1);
  }, { passive: true });
  swipeImage.addEventListener("touchcancel", () => { swipeStart = null; });

  /* FAQ, fixed CTA, and scroll depth */
  for (const details of $$("[data-faq]")) {
    const summary = $("summary", details);
    summary.setAttribute("aria-expanded", String(details.open));
    details.addEventListener("toggle", () => {
      summary.setAttribute("aria-expanded", String(details.open));
      if (details.open) track("faq_open", { question_id: details.dataset.faq });
    });
  }
  const header = byId("header");
  const heroActions = byId("hero-actions");
  const fixed = byId("mobile-cta");
  const remainingDepths = new Set([25, 50, 75, 90]);
  let scheduled = false;

  function refreshScroll() {
    scheduled = false;
    header.classList.toggle("scrolled", scrollY > 12);
    // A CTA below the fold should not be covered by a second CTA on first load.
    const show = mobile.matches && heroActions.getBoundingClientRect().bottom <= header.getBoundingClientRect().bottom;
    fixed.hidden = !show;
    document.body.classList.toggle("has-fixed-cta", mobile.matches);
    document.documentElement.classList.toggle("has-fixed-cta", mobile.matches);
    const scrollable = document.documentElement.scrollHeight - innerHeight;
    if (scrollable <= 0) return;
    const depth = scrollY / scrollable * 100;
    for (const threshold of remainingDepths) {
      if (depth < threshold) continue;
      remainingDepths.delete(threshold);
      track("scroll_depth", { percent_scrolled: threshold });
    }
  }

  function queueScroll() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(refreshScroll);
  }

  window.addEventListener("scroll", queueScroll, { passive: true });
  window.addEventListener("resize", queueScroll, { passive: true });
  window.addEventListener("pageshow", queueScroll);
  document.fonts?.ready.then(queueScroll);
  refreshScroll();

  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.remove("reveal-pending");
        observer.unobserve(target);
      }
    }, { rootMargin: "0px 0px -4% 0px" });
    for (const heading of $$(".section-heading")) {
      if (heading.getBoundingClientRect().top <= innerHeight) continue;
      heading.classList.add("reveal", "reveal-pending");
      observer.observe(heading);
    }
  }
})();
````
