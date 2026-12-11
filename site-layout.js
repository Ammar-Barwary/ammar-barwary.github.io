(() => {
  const siteRoot = new URL(".", document.currentScript.src);
  const home = new URL("index.html", siteRoot).href;
  const logo = new URL("image/logo.jpg", siteRoot).href;
  const githubIcon = new URL("image/icons/GitHub.svg", siteRoot).href;
  const header = document.querySelector("[data-site-header]");
  const footer = document.querySelector("[data-site-footer]");
  const sectionPath = header.dataset.siteHeader === "home" ? "" : home;

  header.outerHTML = `
    <a class="skip-link" href="#main" data-ar-text="انتقل إلى المحتوى">بڕۆ بۆ ناڤەرۆکێ</a>
    <header class="site-header">
      <div class="wrap header-inner">
        <a class="brand" href="${home}">
          <img src="${logo}" width="36" height="36" alt="">
          <span data-ar-text="عمار برواري">عمار بەرواری</span>
        </a>
        <nav class="section-nav" aria-label="بەشێن ماڵپەڕی" data-ar-aria-label="أقسام الموقع">
          <a href="${sectionPath}#about" data-ar-text="نبذة عني">دەربارەی من</a>
          <a href="${sectionPath}#services" data-ar-text="الخدمات">خزمەتگوزاری</a>
          <a href="${sectionPath}#apps" data-ar-text="التطبيقات">پروگرام</a>
          <a href="${sectionPath}#skills" data-ar-text="المهارات">شارەزایی</a>
        </nav>
        <details class="languages" aria-label="زمانێ ماڵپەڕی" data-ar-aria-label="لغة الموقع" hidden>
          <summary></summary>
          <div class="language-options">
            <button type="button" lang="kmr-Arab-IQ" data-language="kmr-Arab-IQ">
              <img src="${new URL("image/flags/kurdistan.svg", siteRoot)}" alt="">کوردی بادینی
            </button>
            <button type="button" lang="ar" data-language="ar">
              <img src="${new URL("image/flags/iraq.svg", siteRoot)}" alt="">العربية
            </button>
          </div>
        </details>
      </div>
    </header>`;

  footer.outerHTML = `
    <footer id="contact" class="site-footer">
      <section class="wrap footer-contact" aria-labelledby="contact-title">
        <div class="contact-intro">
          <h2 id="contact-title" data-ar-text="تواصل معي">پەیوەندی</h2>
          <p data-ar-text="للاستفسار عن الخدمات أو لمناقشة مشروعك.">بۆ پرسیارێن خزمەتگوزاریان یان گفتوگۆ ل سەر پرۆژەیا تە.</p>
        </div>
        <address class="contact-links">
          <a href="tel:+9647503561165">
            <span data-ar-text="الهاتف">تەلەفۆن</span>
            <bdi dir="ltr">+964 750 356 1165</bdi>
          </a>
          <a href="mailto:ammarbarwary6@gmail.com">
            <span data-ar-text="البريد الإلكتروني">ئیمەیل</span>
            <bdi dir="ltr">ammarbarwary6@gmail.com</bdi>
          </a>
        </address>
      </section>
      <div class="wrap footer-inner">
        <span>© <bdi dir="ltr">Ammar Barwary</bdi></span>
        <a class="github-link" href="https://github.com/Ammar-Barwary">
          <img src="${githubIcon}" width="18" height="18" alt="">
          <bdi dir="ltr">GitHub</bdi>
        </a>
      </div>
    </footer>`;

  // A rebuilt history entry should show the list at its restored scroll position immediately.
  const navigation = performance.getEntriesByType("navigation")[0];
  if ("IntersectionObserver" in window && navigation?.type !== "back_forward") {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });

    document.querySelectorAll(
      ".service-card, .skill-grid > div, .coursework, .service-details dl > div, .odoo-gallery figure, .footer-contact"
    ).forEach(element => observer.observe(element));
  }
})();
