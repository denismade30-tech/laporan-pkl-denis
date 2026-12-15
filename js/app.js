(function () {
  const data = window.PKL_REPORT;

  const ROUTES = [
    { path: "/", title: "Sampul Presentasi", chapterIndex: 0, isChapterCover: true },
    { path: "/chapter-1", title: "Chapter 1: Tentang Industri", chapterIndex: 1, isChapterCover: true },
    { path: "/chapter-1/info-umum", title: "Informasi Umum Perusahaan", chapterIndex: 1 },
    { path: "/chapter-1/suasana-kantor", title: "Kondisi Lingkungan Kerja", chapterIndex: 1 },
    { path: "/chapter-2", title: "Chapter 2: Pengalaman PKL", chapterIndex: 2, isChapterCover: true },
    { path: "/chapter-2/tools", title: "Tools yang Digunakan", chapterIndex: 2 },
    { path: "/chapter-2/tugas-tugas", title: "Tugas & Proyek PKL", chapterIndex: 2 },
    { path: "/chapter-2/panduan-teknis", title: "Tahapan Pembuatan Portfolio", chapterIndex: 2 },
    { path: "/chapter-3", title: "Chapter 3: Penutup", chapterIndex: 3, isChapterCover: true },
    { path: "/chapter-3/penutup", title: "Penutup & Terima Kasih", chapterIndex: 3 },
  ];

  const CHAPTER_PATHS = ["/", "/chapter-1", "/chapter-2", "/chapter-3"];

  const TOOL_LOGOS = {
    antigravity: `<svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M64 16L108 106H86L64 58L42 106H20L64 16Z" fill="#FFFFFF"/>
      <ellipse cx="64" cy="78" rx="46" ry="14" transform="rotate(-14 64 78)" stroke="#38BDF8" stroke-width="6"/>
      <circle cx="98" cy="34" r="7" fill="#38BDF8"/>
    </svg>`,
    chatgpt: `<svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="52" fill="#10A37F"/>
      <path d="M64 30C55.5 30 48.2 35.4 45.6 43C38 45.6 32.6 52.9 32.6 61.4C32.6 67 35 72.1 38.9 75.7C37.6 83.6 40.9 91.8 47.9 96.2C53.6 99.8 60.6 100.1 66.5 97.2C72.4 100.1 79.4 99.8 85.1 96.2C92.1 91.8 95.4 83.6 94.1 75.7C98 72.1 100.4 67 100.4 61.4C100.4 52.9 95 45.6 87.4 43C84.8 35.4 77.5 30 69 30H64Z" stroke="#FFFFFF" stroke-width="5.5" stroke-linejoin="round"/>
      <circle cx="64" cy="64" r="10" stroke="#FFFFFF" stroke-width="5"/>
    </svg>`,
    google: `<svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="64" r="52" fill="#FFFFFF"/>
      <path d="M98.5 65.2C98.5 62.6 98.3 60.1 97.8 57.7H64V71.9H83.3C82.5 76.4 79.9 80.3 76 82.8V92H87.7C94.6 85.6 98.5 76.2 98.5 65.2Z" fill="#4285F4"/>
      <path d="M64 100C73.7 100 81.9 96.8 87.7 92L76 82.8C72.8 85 68.7 86.3 64 86.3C54.7 86.3 46.8 80 44 71.5H31.9V81C37.8 92.7 50 100 64 100Z" fill="#34A853"/>
      <path d="M44 71.5C43.3 69.3 42.9 67 42.9 64.5C42.9 62 43.3 59.7 44 57.5V48H31.9C29.4 53 28 58.6 28 64.5C28 70.4 29.4 76 31.9 81L44 71.5Z" fill="#FBBC05"/>
      <path d="M64 42.7C69.3 42.7 74 44.5 77.8 48.1L88 37.9C81.8 32.1 73.7 29 64 29C50 29 37.8 36.3 31.9 48L44 57.5C46.8 49 54.7 42.7 64 42.7Z" fill="#EA4335"/>
    </svg>`,
    vscode: `<svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M93.7 12.6L117 23.8V104.2L93.7 115.4L44.2 70.3L22.6 86.7L11 80.5V47.5L22.6 41.3L44.2 57.7L93.7 12.6Z" fill="#23A9F2"/>
      <path d="M93.7 12.6L44.2 57.7L93.7 115.4L117 104.2V23.8L93.7 12.6ZM93.7 41.5V86.5L63.5 64L93.7 41.5Z" fill="#007ACC"/>
    </svg>`,
    gitgithub: `<svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M64 14C36.4 14 14 36.4 14 64C14 86.1 28.3 104.8 48.2 111.4C50.7 111.9 51.6 110.3 51.6 109C51.6 107.8 51.5 103.9 51.5 99.6C39 101.9 35.8 96.5 34.8 93.7C34.2 92.2 31.8 87.7 29.7 86.5C28 85.6 25.5 83.3 29.6 83.2C33.5 83.1 36.3 86.8 37.2 88.3C41.7 95.8 48.8 93.7 51.8 92.4C52.2 89.2 53.5 87 55 85.7C43.9 84.4 32.3 80.1 32.3 61C32.3 55.6 34.2 51.1 37.4 47.6C36.9 46.3 35.2 41.2 37.9 34.4C37.9 34.4 42.1 33.1 51.6 39.5C55.6 38.4 59.8 37.8 64 37.8C68.2 37.8 72.4 38.4 76.4 39.5C85.9 33 90.1 34.4 90.1 34.4C92.8 41.2 91.1 46.3 90.6 47.6C93.8 51.1 95.7 55.5 95.7 61C95.7 80.2 84 84.4 72.9 85.7C74.7 87.3 76.3 90.3 76.3 95C76.3 101.8 76.2 107.2 76.2 109C76.2 110.3 77.1 112 79.6 111.4C99.7 104.8 114 86 114 64C114 36.4 91.6 14 64 14Z" fill="#FFFFFF"/>
    </svg>`,
    vercel: `<svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M64 20L116 108H12L64 20Z" fill="#FFFFFF"/>
    </svg>`,
  };

  const els = {
    main: document.getElementById("main-content"),
    presenter: document.getElementById("header-presenter"),
    btnBack: document.getElementById("btn-back"),
    btnToc: document.getElementById("btn-toc"),
    btnTocClose: document.getElementById("btn-toc-close"),
    tocDrawer: document.getElementById("toc-drawer"),
    tocBackdrop: document.getElementById("toc-backdrop"),
    tocList: document.getElementById("toc-list"),
    prevSection: document.getElementById("link-prev-section"),
    nextSection: document.getElementById("link-next-section"),
    prevChapter: document.getElementById("link-prev-chapter"),
    nextChapter: document.getElementById("link-next-chapter"),
    slideIndicator: document.getElementById("slide-indicator"),
    lightbox: document.getElementById("lightbox"),
    lightboxImg: document.getElementById("lightbox-img"),
    lightboxClose: document.getElementById("lightbox-close"),
  };

  let routeHistory = ["/"];
  let revealObserver = null;
  let routeCleanups = [];

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getRouteFromHash() {
    const raw = window.location.hash.replace(/^#/, "");
    const normalized = raw.startsWith("/") ? raw : `/${raw}`;
    const found = ROUTES.find((r) => r.path === normalized);
    return found ? found.path : "/";
  }

  function navigateTo(path) {
    window.location.hash = `#${path}`;
  }

  function renderCover() {
    const { student, company } = data;
    return `
      <section class="cover-wrap">
        <h1 class="type-head-2 cover-title slide slide-down">
          PRESENTASI LAPORAN PRAKTIK KERJA LAPANGAN<br/>
          DI<br/>
          ${escapeHtml(company.name)}
        </h1>

        <div class="cover-emblem slide slide-up">
          <img src="${escapeHtml(student.schoolLogo)}" alt="Logo ${escapeHtml(student.schoolName)}" />
          <div class="cover-school-name">${escapeHtml(student.schoolName)}</div>
        </div>

        <div class="cover-presenter-box slide slide-up">
          <h2 class="type-head-5">Dipersembahkan oleh:</h2>
          <div class="meta-table">
            <span class="meta-key">Nama</span><span class="meta-colon">:</span><span>${escapeHtml(student.name)}</span>
            <span class="meta-key">${escapeHtml(student.idLabel)}</span><span class="meta-colon">:</span><span>${escapeHtml(student.idValue)}</span>
            <span class="meta-key">${escapeHtml(student.classLabel)}</span><span class="meta-colon">:</span><span>${escapeHtml(student.classValue)}</span>
            ${
              student.majorValue
                ? `<span class="meta-key">${escapeHtml(student.majorLabel || "Jurusan")}</span><span class="meta-colon">:</span><span>${escapeHtml(student.majorValue)}</span>`
                : ""
            }
          </div>
        </div>
      </section>
    `;
  }

  function renderChapterDivider(chapterNumber, title) {
    return `
      <section class="chapter-divider">
        <span class="chapter-badge slide slide-down">Bagian Presentasi</span>
        <h1 class="type-head-2 slide slide-down">Chapter ${chapterNumber}</h1>
        <h2 class="type-head-4 slide slide-up">${escapeHtml(title)}</h2>
      </section>
    `;
  }

  function renderInfoUmum() {
    const { company } = data;
    return `
      <section>
        <div class="section-header slide slide-down">
          <h1 class="type-head-2">Informasi Umum</h1>
          <h2 class="type-head-5">${escapeHtml(company.name)}</h2>
        </div>

        <img
          class="info-hero-img slide slide-down"
          src="${escapeHtml(company.heroImage)}"
          alt="Foto ${escapeHtml(company.name)}"
          data-lightbox="${escapeHtml(company.heroImage)}"
          data-caption="${escapeHtml(company.name)}"
        />

        <div class="info-meta-grid slide slide-up">
          <span class="meta-key">Pimpinan</span><span class="meta-colon">:</span>
          <span>${escapeHtml(company.leader)}</span>

          <span class="meta-key">Alamat</span><span class="meta-colon">:</span>
          <span>${escapeHtml(company.address)}</span>

          <span class="meta-key">Website</span><span class="meta-colon">:</span>
          <span>
            <a class="link" href="${escapeHtml(company.websiteUrl)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(company.websiteLabel)}
              <svg width="14" height="14" viewBox="0 0 512 512" aria-hidden="true">
                <path fill="currentColor" d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0L201.4 265.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3l0 82.7c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 32C35.8 32 0 67.8 0 112L0 432c0 44.2 35.8 80 80 80l320 0c44.2 0 80-35.8 80-80l0-112c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 112c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-320c0-8.8 7.2-16 16-16l112 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 32z"/>
              </svg>
            </a>
          </span>

          <span class="meta-key">Logo</span><span class="meta-colon">:</span>
          <span><img class="info-company-logo" src="${escapeHtml(company.logo)}" alt="Logo ${escapeHtml(company.name)}" /></span>
        </div>

        <p class="type-body-lg info-summary slide slide-up">${escapeHtml(company.summary)}</p>
      </section>
    `;
  }

  function renderSuasanaKantor() {
    const { officeAtmosphere } = data;
    const first = officeAtmosphere.gallery[0] || { src: "", caption: "" };

    const thumbsHtml = officeAtmosphere.gallery
      .map(
        (item, idx) => `
          <button
            type="button"
            class="gallery-thumb-btn ${idx === 0 ? "active" : ""}"
            data-gallery-idx="${idx}"
            aria-label="Pilih foto: ${escapeHtml(item.caption)}"
          >
            <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption)}" />
          </button>
        `
      )
      .join("");

    const paragraphsHtml = officeAtmosphere.paragraphs
      .map((p) => `<p class="type-body-lg">${escapeHtml(p)}</p>`)
      .join("");

    return `
      <section>
        <div class="section-header slide slide-down">
          <h1 class="type-head-2">${escapeHtml(officeAtmosphere.heading)}</h1>
        </div>

        <div class="gallery-split">
          <div class="gallery-featured-wrap slide slide-right">
            <img
              id="gallery-main-img"
              class="gallery-featured-img"
              src="${escapeHtml(first.src)}"
              alt="${escapeHtml(first.caption)}"
              data-lightbox="${escapeHtml(first.src)}"
              data-caption="${escapeHtml(first.caption)}"
            />
          </div>

          <div class="slide slide-left">
            <div class="gallery-heading-box">
              <h2 class="type-head-4">${escapeHtml(officeAtmosphere.subheading)}</h2>
            </div>
            <div class="gallery-paragraphs">${paragraphsHtml}</div>
          </div>
        </div>

        <div class="gallery-thumbs slide slide-up">${thumbsHtml}</div>
      </section>
    `;
  }

  function renderTools() {
    const cardsHtml = data.tools
      .map((tool, index) => {
        const direction = index % 2 === 0 ? "slide-right" : "slide-left";
        const svgLogo = TOOL_LOGOS[tool.logoKey] || TOOL_LOGOS.vscode;
        return `
          <article class="tool-card slide ${direction}">
            <img class="tool-card-bg" src="${escapeHtml(tool.bgImage)}" alt="" aria-hidden="true" />
            <div class="tool-card-tint" style="background-color: ${escapeHtml(tool.tintColor)};"></div>
            <div class="tool-card-logo-col">
              <div class="tool-logo-wrap">${svgLogo}</div>
            </div>
            <div class="tool-card-text-col">
              <h2 class="type-head-3">${escapeHtml(tool.name)}</h2>
              <p>${escapeHtml(tool.description)}</p>
            </div>
          </article>
        `;
      })
      .join("");

    return `
      <section>
        <div class="section-header slide slide-down">
          <h1 class="type-head-2">Tools Yang Saya Gunakan Saat Di</h1>
          <h2 class="type-head-5">${escapeHtml(data.company.name)}</h2>
        </div>

        <div class="tools-stack">${cardsHtml}</div>
      </section>
    `;
  }

  function renderTugas() {
    const tasksHtml = data.tasks
      .map((task, taskIdx) => {
        const slidesHtml = task.images
          .map(
            (img) => `
              <div class="carousel-slide" data-lightbox="${escapeHtml(img.src)}" data-caption="${escapeHtml(img.caption)}">
                <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption)}" />
              </div>
            `
          )
          .join("");

        const dotsHtml = task.images
          .map(
            (_, dotIdx) => `
              <button
                type="button"
                class="carousel-dot ${dotIdx === 0 ? "active" : ""}"
                data-carousel-dot="${taskIdx}:${dotIdx}"
                aria-label="Slide ${dotIdx + 1}"
              ></button>
            `
          )
          .join("");

        return `
          <article class="task-item slide slide-up">
            <h2 class="type-head-3">${escapeHtml(task.title)}</h2>
            <p class="type-body-lg task-desc">${escapeHtml(task.description)}</p>

            <div class="carousel-shell" data-carousel="${taskIdx}">
              <div class="carousel-viewport">
                <div class="carousel-track" data-carousel-track="${taskIdx}">${slidesHtml}</div>
              </div>
              <div class="carousel-controls">
                <button type="button" class="carousel-arrow" data-carousel-prev="${taskIdx}" aria-label="Slide sebelumnya">&lsaquo;</button>
                <div class="carousel-dots">${dotsHtml}</div>
                <button type="button" class="carousel-arrow" data-carousel-next="${taskIdx}" aria-label="Slide berikutnya">&rsaquo;</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    return `
      <section>
        <div class="section-header slide slide-down">
          <h1 class="type-head-2">Tugas Yang Saya Kerjakan Di</h1>
          <h2 class="type-head-5">${escapeHtml(data.company.name)}</h2>
        </div>

        <div class="tasks-list">${tasksHtml}</div>
      </section>
    `;
  }

  function renderPanduanTeknis() {
    const { technicalGuide } = data;
    const stepsHtml = technicalGuide.steps
      .map((step) => {
        const codeHtml = step.code
          ? `<div><code class="guide-code">${escapeHtml(step.code)}</code></div>`
          : "";
        const imgHtml = step.image
          ? `<img class="guide-img" src="${escapeHtml(step.image)}" alt="Ilustrasi langkah teknis" data-lightbox="${escapeHtml(step.image)}" data-caption="${escapeHtml(step.text)}" />`
          : "";
        return `
          <div class="guide-step slide slide-up">
            <p class="type-body-lg guide-step-text">${escapeHtml(step.text)}</p>
            ${codeHtml}
            ${imgHtml}
          </div>
        `;
      })
      .join("");

    return `
      <section>
        <div class="section-header slide slide-down">
          <h1 class="type-head-2">${escapeHtml(technicalGuide.title)}</h1>
          <h2 class="type-head-5">${escapeHtml(technicalGuide.subtitle)}</h2>
        </div>

        <div class="guide-list">${stepsHtml}</div>
      </section>
    `;
  }

  function renderPenutup() {
    const { closing } = data;
    const photos = Array.isArray(closing.photos) && closing.photos.length
      ? closing.photos
      : closing.photo
        ? [{ src: closing.photo, caption: closing.photoCaption || "" }]
        : [];

    const mediaHtml = photos.length > 1
      ? `<div class="closing-gallery slide slide-down">
          ${photos
            .map(
              (item) => `
                <figure class="closing-card">
                  <img
                    class="closing-card-img"
                    src="${escapeHtml(item.src)}"
                    alt="${escapeHtml(item.caption)}"
                    data-lightbox="${escapeHtml(item.src)}"
                    data-caption="${escapeHtml(item.caption)}"
                  />
                </figure>
              `
            )
            .join("")}
        </div>`
      : photos.length === 1
        ? `<img
            class="closing-photo slide slide-down"
            src="${escapeHtml(photos[0].src)}"
            alt="${escapeHtml(photos[0].caption)}"
            data-lightbox="${escapeHtml(photos[0].src)}"
            data-caption="${escapeHtml(photos[0].caption)}"
          />`
        : "";

    return `
      <section class="closing-wrap">
        ${mediaHtml}
        <h1 class="type-head-2 slide slide-up">${escapeHtml(closing.message)}</h1>
        <p class="type-body-lg closing-sub slide slide-up">${escapeHtml(closing.subMessage)}</p>
      </section>
    `;
  }

  function renderRoute(path) {
    switch (path) {
      case "/":
        return renderCover();
      case "/chapter-1":
        return renderChapterDivider(1, "Tentang Industri");
      case "/chapter-1/info-umum":
        return renderInfoUmum();
      case "/chapter-1/suasana-kantor":
        return renderSuasanaKantor();
      case "/chapter-2":
        return renderChapterDivider(2, "Pengalaman Praktik Kerja Lapangan");
      case "/chapter-2/tools":
        return renderTools();
      case "/chapter-2/tugas-tugas":
        return renderTugas();
      case "/chapter-2/panduan-teknis":
        return renderPanduanTeknis();
      case "/chapter-3":
        return renderChapterDivider(3, "Penutup");
      case "/chapter-3/penutup":
        return renderPenutup();
      default:
        return renderCover();
    }
  }

  function setupRevealAnimations() {
    if (revealObserver) {
      revealObserver.disconnect();
    }

    const targets = document.querySelectorAll(".slide");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    targets.forEach((el) => revealObserver.observe(el));
  }

  function setupGalleryInteractions() {
    const mainImg = document.getElementById("gallery-main-img");
    const buttons = document.querySelectorAll("[data-gallery-idx]");
    if (!mainImg || buttons.length === 0) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-gallery-idx"));
        const item = data.officeAtmosphere.gallery[idx];
        if (!item) return;

        mainImg.src = item.src;
        mainImg.alt = item.caption;
        mainImg.setAttribute("data-lightbox", item.src);
        mainImg.setAttribute("data-caption", item.caption);

        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });
  }

  function setupCarousels() {
    const shells = document.querySelectorAll("[data-carousel]");
    shells.forEach((shell) => {
      const idx = Number(shell.getAttribute("data-carousel"));
      const track = shell.querySelector(`[data-carousel-track="${idx}"]`);
      const prevBtn = shell.querySelector(`[data-carousel-prev="${idx}"]`);
      const nextBtn = shell.querySelector(`[data-carousel-next="${idx}"]`);
      const dots = Array.from(shell.querySelectorAll(".carousel-dot"));
      const slides = Array.from(track ? track.children : []);
      if (!track || slides.length === 0) return;

      let activeIndex = 0;

      function getVisibleCount() {
        return window.innerWidth <= 768 ? 1 : 2;
      }

      function getMaxIndex() {
        return Math.max(0, slides.length - getVisibleCount());
      }

      function updateCarousel() {
        const maxIndex = getMaxIndex();
        if (activeIndex > maxIndex) activeIndex = maxIndex;
        if (activeIndex < 0) activeIndex = 0;

        const firstSlide = slides[0];
        const gap = 20; // 1.25rem
        const slideWidth = firstSlide.getBoundingClientRect().width;
        const offset = activeIndex * (slideWidth + gap);
        track.style.transform = `translateX(-${offset}px)`;

        dots.forEach((dot, i) => dot.classList.toggle("active", i === activeIndex));
        if (prevBtn) prevBtn.disabled = activeIndex === 0;
        if (nextBtn) nextBtn.disabled = activeIndex >= maxIndex;
      }

      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          activeIndex = Math.max(0, activeIndex - 1);
          updateCarousel();
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          activeIndex = Math.min(getMaxIndex(), activeIndex + 1);
          updateCarousel();
        });
      }

      dots.forEach((dot, dotIdx) => {
        dot.addEventListener("click", () => {
          activeIndex = Math.min(getMaxIndex(), dotIdx);
          updateCarousel();
        });
      });

      window.addEventListener("resize", updateCarousel);
      routeCleanups.push(() => window.removeEventListener("resize", updateCarousel));
      requestAnimationFrame(updateCarousel);
    });
  }

  function setupLightboxTriggers() {
    const triggers = document.querySelectorAll("[data-lightbox]");
    triggers.forEach((el) => {
      el.addEventListener("click", () => {
        const src = el.getAttribute("data-lightbox");
        const caption = el.getAttribute("data-caption") || "";
        if (!src) return;
        els.lightboxImg.src = src;
        els.lightboxImg.alt = caption;
        els.lightbox.classList.remove("hidden");
      });
    });
  }

  function closeLightbox() {
    els.lightbox.classList.add("hidden");
    els.lightboxImg.src = "";
  }

  function updateNavigationUI(currentPath) {
    const idx = ROUTES.findIndex((r) => r.path === currentPath);
    const route = ROUTES[idx] || ROUTES[0];

    const prevIdx = (idx - 1 + ROUTES.length) % ROUTES.length;
    const nextIdx = (idx + 1) % ROUTES.length;

    els.prevSection.href = `#${ROUTES[prevIdx].path}`;
    els.nextSection.href = `#${ROUTES[nextIdx].path}`;
    els.slideIndicator.textContent = `${idx + 1} / ${ROUTES.length} — ${route.title}`;

    const chapIdx = route.chapterIndex;
    const prevChapIdx = (chapIdx - 1 + CHAPTER_PATHS.length) % CHAPTER_PATHS.length;
    const nextChapIdx = (chapIdx + 1) % CHAPTER_PATHS.length;

    els.prevChapter.href = `#${CHAPTER_PATHS[prevChapIdx]}`;
    els.nextChapter.href = `#${CHAPTER_PATHS[nextChapIdx]}`;

    els.btnBack.disabled = currentPath === "/" && routeHistory.length <= 1;

    document.querySelectorAll(".toc-item").forEach((item) => {
      item.classList.toggle("active", item.getAttribute("data-route") === currentPath);
    });
  }

  function renderToc() {
    els.tocList.innerHTML = ROUTES.map(
      (route, idx) => `
        <a class="toc-item" href="#${route.path}" data-route="${route.path}">
          <span class="toc-item-num">${String(idx + 1).padStart(2, "0")}</span>
          <span>${escapeHtml(route.title)}</span>
        </a>
      `
    ).join("");

    els.tocList.querySelectorAll(".toc-item").forEach((item) => {
      item.addEventListener("click", () => toggleToc(false));
    });
  }

  function toggleToc(forceState) {
    const shouldOpen =
      typeof forceState === "boolean" ? forceState : els.tocDrawer.classList.contains("hidden");
    els.tocDrawer.classList.toggle("hidden", !shouldOpen);
    els.tocBackdrop.classList.toggle("hidden", !shouldOpen);
  }

  function handleRouteChange(pushHistory = true) {
    routeCleanups.forEach((fn) => fn());
    routeCleanups = [];

    const currentPath = getRouteFromHash();
    if (pushHistory && routeHistory[routeHistory.length - 1] !== currentPath) {
      routeHistory.push(currentPath);
    }

    els.main.innerHTML = renderRoute(currentPath);
    window.scrollTo({ top: 0, behavior: "instant" });

    updateNavigationUI(currentPath);
    setupRevealAnimations();
    setupGalleryInteractions();
    setupCarousels();
    setupLightboxTriggers();
  }

  function init() {
    els.presenter.textContent = data.student.name;
    document.title = `Laporan PKL — ${data.student.name}`;
    renderToc();

    els.btnBack.addEventListener("click", () => {
      if (routeHistory.length > 1) {
        routeHistory.pop();
        const prev = routeHistory[routeHistory.length - 1] || "/";
        navigateTo(prev);
      } else {
        navigateTo("/");
      }
    });

    els.btnToc.addEventListener("click", () => toggleToc(true));
    els.btnTocClose.addEventListener("click", () => toggleToc(false));
    els.tocBackdrop.addEventListener("click", () => toggleToc(false));

    els.lightboxClose.addEventListener("click", closeLightbox);
    els.lightbox.addEventListener("click", (e) => {
      if (e.target === els.lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "Escape") {
        closeLightbox();
        toggleToc(false);
        return;
      }
      if (!els.lightbox.classList.contains("hidden")) return;

      const currentPath = getRouteFromHash();
      const idx = ROUTES.findIndex((r) => r.path === currentPath);
      if (e.key === "ArrowRight") {
        const nextIdx = (idx + 1) % ROUTES.length;
        navigateTo(ROUTES[nextIdx].path);
      } else if (e.key === "ArrowLeft") {
        const prevIdx = (idx - 1 + ROUTES.length) % ROUTES.length;
        navigateTo(ROUTES[prevIdx].path);
      } else if (e.key.toLowerCase() === "m") {
        toggleToc();
      }
    });

    window.addEventListener("hashchange", () => handleRouteChange(true));
    handleRouteChange(false);
  }

  init();
})();
