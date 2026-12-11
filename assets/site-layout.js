(function () {
  const SITE_CONFIG = {
    siteName: "Abhishek Jain",
    tagline: "SEO & AI Search Consultant",
    siteUrl: "https://abhishek-jain-seo.vercel.app",
    phoneDisplay: "+91 98737 76693",
    phoneHref: "tel:+919873776693",
    whatsappBase: "https://wa.me/919873776693",
    email: "abhijain9873776693@gmail.com",
    linkedin: "https://www.linkedin.com/in/abhishek-jain-seo/",
    location: "Delhi, India",
    logoSrc: "/images/logo.png",
    faviconHref: "/images/favicon.png",
    googleSiteVerification: "gb8zI1pXaGFLtMHu4K84HN53Yynrc1VwxJXQn6mF-Ic",
    ga4MeasurementId: ""
  };

  window.SITE_CONFIG = SITE_CONFIG;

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

  const path = (window.location.pathname || "/").replace(/\/+$/, "") || "/";
  const isHome = path === "/" || path === "/index" || path === "/index.html";
  const isServices = path.startsWith("/service");
  const isBlog = path.startsWith("/blog");
  const isResults = path === "/results" || path === "/results.html" || path === "/proof";
  const isAbout = path === "/about" || path === "/about.html";
  const isContact = path === "/contact" || path === "/contact.html";

  const waAuditUrl = `${SITE_CONFIG.whatsappBase}?text=${encodeURIComponent(
    "Hi Abhishek, I'd like to book a free 15-minute SEO audit for my website."
  )}`;

  const headerHtml = `
  <header class="nav" data-shared-header="true">
    <div class="container nav-inner">
      <a href="/" class="brand" aria-label="Abhishek Jain Home">
        <img src="${SITE_CONFIG.logoSrc}" alt="Abhishek Jain logo" class="brand-logo-img" width="38" height="38" />
        <span class="brand-text-wrap">
          <span class="brand-name">${SITE_CONFIG.siteName}</span>
          <span class="brand-sub">${SITE_CONFIG.tagline}</span>
        </span>
      </a>

      <nav class="nav-menu" aria-label="Primary Navigation">
        <a href="/" class="${isHome ? "active" : ""}">Home</a>

        <div class="nav-dropdown">
          <a href="/service" class="dropdown-trigger ${isServices ? "active" : ""}">Services &#9662;</a>
          <div class="dropdown-panel" role="menu">
            <a href="/service" class="dropdown-item">
              <strong>All SEO Services</strong>
              <span>Overview, packages &amp; comparison</span>
            </a>
            <div class="dropdown-divider"></div>
            <a href="/service/technical-seo" class="dropdown-item">
              <strong>Technical SEO &amp; Audits</strong>
              <span>Crawling, indexing, speed &amp; schema</span>
            </a>
            <a href="/service/local-seo" class="dropdown-item">
              <strong>Local SEO &amp; Google Maps</strong>
              <span>Business Profile growth, citations &amp; calls</span>
            </a>
            <a href="/service/on-page-content-seo" class="dropdown-item">
              <strong>On-Page &amp; Content SEO</strong>
              <span>Keyword intent, CTR &amp; clean authority</span>
            </a>
            <a href="/service/ai-search-aeo-geo" class="dropdown-item">
              <strong>AI Search (AEO &amp; GEO)</strong>
              <span>Google AI Overviews &amp; entity signals</span>
            </a>
            <a href="/service/paid-ads-social" class="dropdown-item">
              <strong>Google &amp; Meta Ads</strong>
              <span>Search PPC, social funnels &amp; GA4 tracking</span>
            </a>
          </div>
        </div>

        <a href="/results" class="${isResults ? "active" : ""}">Results</a>
        <a href="/blog" class="${isBlog ? "active" : ""}">Blog</a>
        <a href="/about" class="${isAbout ? "active" : ""}">About</a>
        <a href="/contact" class="${isContact ? "active" : ""}">Contact</a>
      </nav>

      <div class="nav-actions">
        <a href="${waAuditUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">WhatsApp</a>
        <a href="/contact" class="btn btn-primary btn-sm">Free Audit</a>
        <button type="button" class="mobile-toggle" id="mobileToggle" aria-label="Open Navigation Menu" aria-expanded="false">&#9776;</button>
      </div>
    </div>

    <div class="mobile-drawer" id="mobileDrawer">
      <div class="mobile-drawer-group">
        <a href="/">Home</a>
        <a href="/results">Client Results</a>
        <a href="/blog">Blog</a>
        <a href="/about">About &amp; Process</a>
        <a href="/contact">Contact</a>
      </div>
      <div class="mobile-drawer-group">
        <div class="mobile-drawer-label">SEO Services</div>
        <a href="/service" class="sub-link">All SEO Services</a>
        <a href="/service/technical-seo" class="sub-link">Technical SEO &amp; Audits</a>
        <a href="/service/local-seo" class="sub-link">Local SEO &amp; Google Maps</a>
        <a href="/service/on-page-content-seo" class="sub-link">On-Page &amp; Content SEO</a>
        <a href="/service/ai-search-aeo-geo" class="sub-link">AI Search (AEO &amp; GEO)</a>
        <a href="/service/paid-ads-social" class="sub-link">Google &amp; Meta Ads</a>
      </div>
      <div class="mobile-drawer-cta">
        <a href="${waAuditUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">WhatsApp</a>
        <a href="/contact" class="btn btn-primary btn-sm">Free Audit</a>
      </div>
    </div>
  </header>`;

  const footerHtml = `
  <footer data-shared-footer="true">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <a href="/" class="brand" style="color: #fff; margin-bottom: 12px;">
            <img src="${SITE_CONFIG.logoSrc}" alt="Abhishek Jain logo" class="brand-logo-img" width="38" height="38" />
            <span class="brand-text-wrap">
              <span class="brand-name">${SITE_CONFIG.siteName}</span>
              <span class="brand-sub">${SITE_CONFIG.tagline}</span>
            </span>
          </a>
          <p style="max-width: 300px; line-height: 1.65;">
            Independent Technical SEO, Local Search, AI Search (AEO/GEO), and Paid Acquisition consultant based in ${SITE_CONFIG.location}, serving clients locally and worldwide.
          </p>
        </div>

        <div class="footer-col">
          <h4>Services</h4>
          <ul>
            <li><a href="/service/technical-seo">Technical SEO &amp; Audits</a></li>
            <li><a href="/service/local-seo">Local SEO &amp; Google Maps</a></li>
            <li><a href="/service/on-page-content-seo">On-Page &amp; Content SEO</a></li>
            <li><a href="/service/ai-search-aeo-geo">AI Search (AEO &amp; GEO)</a></li>
            <li><a href="/service/paid-ads-social">Google &amp; Meta Ads</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/service">All Services</a></li>
            <li><a href="/results">Client Results</a></li>
            <li><a href="/about">About &amp; Process</a></li>
            <li><a href="/contact">Free SEO Audit</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Direct Contact</h4>
          <ul>
            <li><a href="${SITE_CONFIG.phoneHref}">${SITE_CONFIG.phoneDisplay}</a></li>
            <li><a href="${waAuditUrl}" target="_blank" rel="noopener noreferrer">Message on WhatsApp</a></li>
            <li><a href="mailto:${SITE_CONFIG.email}">${SITE_CONFIG.email}</a></li>
            <li><a href="${SITE_CONFIG.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn Profile</a></li>
            <li><span>${SITE_CONFIG.location} &middot; Remote Worldwide</span></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; 2026 ${SITE_CONFIG.siteName}. All rights reserved.</span>
        <span>${SITE_CONFIG.location} &middot; <a href="/contact" style="color: #94a3b8;">Request a Free Audit</a></span>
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
