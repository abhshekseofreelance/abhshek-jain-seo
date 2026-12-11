(function () {
  // =========================================================================
  // CENTRAL SITE CONFIG — Edit GSC, GA4 & Brand settings ONCE here for all pages
  // =========================================================================
  const SITE_CONFIG = {
    siteName: "Abhishek Jain",
    tagline: "SEO & AI Search (AEO/GEO) Consultant",
    siteUrl: "https://abhishek-jain-seo.vercel.app",
    phoneDisplay: "+91 98737 76693",
    phoneHref: "tel:+919873776693",
    whatsappBase: "https://wa.me/919873776693",
    email: "abhijain9873776693@gmail.com",
    linkedin: "https://www.linkedin.com/in/abhishek-jain-seo/",
    location: "Shahdara, Delhi, India",
    logoSrc: "/images/logo.png",
    faviconHref: "/images/favicon.png",
    // Paste your Google Search Console HTML meta tag content token here if needed:
    googleSiteVerification: "gb8zI1pXaGFLtMHu4K84HN53Yynrc1VwxJXQn6mF-Ic",
    // Replace G-XXXXXXXXXX with your live Google Analytics 4 Measurement ID:
    ga4MeasurementId: ""
  };

  window.SITE_CONFIG = SITE_CONFIG;

  // Inject Favicon + Optional GA4 Tag once across every page
  const head = document.head;
  if (head) {
    if (!head.querySelector('link[rel="icon"]')) {
      const iconLink = document.createElement("link");
      iconLink.rel = "icon";
      iconLink.type = "image/png";
      iconLink.href = SITE_CONFIG.faviconHref;
      head.appendChild(iconLink);
    }

    if (SITE_CONFIG.googleSiteVerification && !head.querySelector('meta[name="google-site-verification"]')) {
      const gscMeta = document.createElement("meta");
      gscMeta.name = "google-site-verification";
      gscMeta.content = SITE_CONFIG.googleSiteVerification;
      head.appendChild(gscMeta);
    }

    if (SITE_CONFIG.ga4MeasurementId && SITE_CONFIG.ga4MeasurementId !== "G-XXXXXXXXXX") {
      const gaScript = document.createElement("script");
      gaScript.async = true;
      gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(SITE_CONFIG.ga4MeasurementId)}`;
      head.appendChild(gaScript);

      const gaInline = document.createElement("script");
      gaInline.textContent = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${SITE_CONFIG.ga4MeasurementId}');
      `;
      head.appendChild(gaInline);
    }
  }

  // Determine active section from current pathname
  const path = (window.location.pathname || "/").replace(/\/+$/, "") || "/";
  const isHome = path === "/" || path === "/index" || path === "/index.html";
  const isServices = path.startsWith("/services") || path.startsWith("/service");
  const isBlog = path.startsWith("/blog");
  const isResults = path === "/results" || path === "/results.html" || path === "/proof";
  const isAbout = path === "/about" || path === "/about.html";
  const isContact = path === "/contact" || path === "/contact.html";

  const waAuditUrl = `${SITE_CONFIG.whatsappBase}?text=${encodeURIComponent(
    "Hi Abhishek, I'd like to book a free 15-minute SEO & blog growth audit."
  )}`;
  const waChatUrl = `${SITE_CONFIG.whatsappBase}?text=${encodeURIComponent(
    "Hi Abhishek, let's discuss SEO, blog traffic growth, and digital marketing for my business."
  )}`;

  const headerHtml = `
  <header class="nav" data-shared-header="true">
    <div class="container nav-inner">
      <a href="/" class="brand">
        <img src="${SITE_CONFIG.logoSrc}" alt="Abhishek Jain SEO & Digital Marketing logo" class="brand-logo-img" width="40" height="40" />
        <span class="brand-text-wrap">
          <span class="brand-name">${SITE_CONFIG.siteName}</span>
          <span class="brand-sub">${SITE_CONFIG.tagline}</span>
        </span>
      </a>

      <nav class="nav-menu" aria-label="Primary Navigation">
        <a href="/" class="${isHome ? "active" : ""}">Home</a>
        <a href="/blog" class="${isBlog ? "active" : ""}">SEO Blog</a>

        <div class="nav-dropdown">
          <a href="/service" class="dropdown-trigger ${isServices ? "active" : ""}">Services &#9662;</a>
          <div class="dropdown-panel" role="menu">
            <a href="/service" class="dropdown-item">
              <strong>All Services &amp; Packages</strong>
              <span>Full overview, comparison &amp; retainers</span>
            </a>
            <div class="dropdown-divider"></div>
            <a href="/service/technical-seo" class="dropdown-item">
              <strong>Technical SEO &amp; Audits</strong>
              <span>Crawlability, indexing, speed &amp; schema</span>
            </a>
            <a href="/service/local-seo" class="dropdown-item">
              <strong>Local SEO &amp; Maps Growth</strong>
              <span>GBP optimization, citations &amp; local calls</span>
            </a>
            <a href="/service/on-page-content-seo" class="dropdown-item">
              <strong>On-Page, Content &amp; Off-Page</strong>
              <span>Intent mapping, refreshes &amp; backlinks</span>
            </a>
            <a href="/service/ai-search-aeo-geo" class="dropdown-item">
              <strong>AI Search (AEO &amp; GEO)</strong>
              <span>Google AI Overviews &amp; entity readiness</span>
            </a>
            <a href="/service/paid-ads-social" class="dropdown-item">
              <strong>Google Ads, Meta Ads &amp; Social</strong>
              <span>High-intent search &amp; social campaigns</span>
            </a>
          </div>
        </div>

        <a href="/results" class="${isResults ? "active" : ""}">Results</a>
        <a href="/about" class="${isAbout ? "active" : ""}">About</a>
        <a href="/contact" class="${isContact ? "active" : ""}">Contact</a>
      </nav>

      <div class="nav-actions">
        <a href="${waChatUrl}" target="_blank" rel="noopener" class="btn btn-outline">WhatsApp</a>
        <a href="/contact" class="btn btn-primary">Free SEO Audit</a>
        <button type="button" class="mobile-toggle" id="mobileToggle" aria-label="Toggle Menu" aria-expanded="false">&#9776;</button>
      </div>
    </div>

    <div class="mobile-drawer" id="mobileDrawer">
      <a href="/">Home</a>
      <a href="/blog">SEO Blog &amp; Guides</a>
      <a href="/service">All Services &amp; Packages</a>
      <a href="/service/technical-seo">Technical SEO &amp; Audits</a>
      <a href="/service/local-seo">Local SEO &amp; GBP Growth</a>
      <a href="/service/on-page-content-seo">On-Page, Content &amp; Off-Page</a>
      <a href="/service/ai-search-aeo-geo">AI Search (AEO &amp; GEO)</a>
      <a href="/service/paid-ads-social">Google Ads, Meta Ads &amp; Social</a>
      <a href="/results">Verified Results</a>
      <a href="/about">About &amp; Process</a>
      <a href="/contact">Contact &amp; Free Audit</a>
    </div>
  </header>`;

  const footerHtml = `
  <footer data-shared-footer="true">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <a href="/" class="brand" style="color: #fff; margin-bottom: 14px;">
            <img src="${SITE_CONFIG.logoSrc}" alt="Abhishek Jain logo mark" class="brand-logo-img" width="40" height="40" />
            <span class="brand-text-wrap">
              <span class="brand-name">${SITE_CONFIG.siteName}</span>
              <span class="brand-sub">${SITE_CONFIG.tagline}</span>
            </span>
          </a>
          <p style="max-width: 320px; line-height: 1.65;">
            Blog-led SEO, Local Search, AI Search (AEO/GEO), and Digital Marketing consultancy based in ${SITE_CONFIG.location}, turning search guides and organic traffic into qualified enquiries.
          </p>
        </div>

        <div class="footer-col">
          <h4>SEO &amp; Growth Services</h4>
          <ul>
            <li><a href="/service/technical-seo">Technical SEO &amp; Audits</a></li>
            <li><a href="/service/local-seo">Local SEO &amp; GBP Growth</a></li>
            <li><a href="/service/on-page-content-seo">On-Page &amp; Content SEO</a></li>
            <li><a href="/service/ai-search-aeo-geo">AI Search (AEO &amp; GEO)</a></li>
            <li><a href="/service/paid-ads-social">Google Ads, Meta &amp; Social</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Blog &amp; Portfolio</h4>
          <ul>
            <li><a href="/blog">SEO Blog Hub</a></li>
            <li><a href="/blog/best-seo-freelancer-in-delhi">SEO Freelancer in Delhi</a></li>
            <li><a href="/results">Verified Proof Gallery</a></li>
            <li><a href="/service">Service Packages</a></li>
            <li><a href="/about">4-Step Methodology</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Direct Contact</h4>
          <ul>
            <li><a href="${SITE_CONFIG.phoneHref}">${SITE_CONFIG.phoneDisplay}</a></li>
            <li><a href="${waAuditUrl}" target="_blank" rel="noopener">Chat on WhatsApp</a></li>
            <li><a href="mailto:${SITE_CONFIG.email}">${SITE_CONFIG.email}</a></li>
            <li><a href="${SITE_CONFIG.linkedin}" target="_blank" rel="noopener">LinkedIn Profile</a></li>
            <li><span>${SITE_CONFIG.location}</span></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; 2026 ${SITE_CONFIG.siteName} &mdash; Freelance SEO, Blog Growth &amp; Digital Marketing Consultant.</span>
        <span>${SITE_CONFIG.location} &bull; <a href="/contact" style="color: #94a3b8;">Free 15-Min SEO Audit</a></span>
      </div>
    </div>
  </footer>`;

  const headerSlot = document.getElementById("shared-header");
  if (headerSlot) {
    headerSlot.outerHTML = headerHtml;
  } else {
    const existingHeader = document.querySelector("header.nav");
    if (existingHeader) existingHeader.outerHTML = headerHtml;
  }

  const footerSlot = document.getElementById("shared-footer");
  if (footerSlot) {
    footerSlot.outerHTML = footerHtml;
  } else {
    const existingFooter = document.querySelector("footer");
    if (existingFooter) existingFooter.outerHTML = footerHtml;
  }
})();
