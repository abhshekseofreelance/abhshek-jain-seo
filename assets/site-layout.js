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
  const isServices = path.startsWith("/service");
  const isLocations = path === "/locations" || path.startsWith("/seo-expert-in-") || path === "/international-seo-consultant";
  const isBlog = path.startsWith("/blog");
  const isResults = path === "/results" || path === "/results.html" || path === "/proof";
  const isAbout = path === "/about" || path === "/about.html";
  const isContact = path === "/contact" || path === "/contact.html";

  const waAuditUrl = `${SITE_CONFIG.whatsappBase}?text=${encodeURIComponent(
    "Hi Abhishek, I'd like to discuss SEO & a custom quote for my website."
  )}`;

  const headerHtml = `
  <div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>
  <header class="nav" data-shared-header="true">
    <div class="container nav-inner">
      <a href="/" class="brand" aria-label="Abhishek Jain SEO Home">
        <img src="${SITE_CONFIG.logoSrc}" alt="Abhishek Jain SEO logo" class="brand-logo-img" width="38" height="38" />
        <span class="brand-text-wrap">
          <span class="brand-name">${SITE_CONFIG.siteName}</span>
          <span class="brand-sub">${SITE_CONFIG.tagline}</span>
        </span>
      </a>

      <nav class="nav-menu" aria-label="Primary Navigation">
        <div class="nav-dropdown">
          <a href="/service" class="dropdown-trigger ${isServices ? "active" : ""}">Services &#9662;</a>
          <div class="dropdown-panel" role="menu">
            <a href="/service" class="dropdown-item">
              <strong>All SEO Services</strong>
              <span>Overview &amp; custom engagement models</span>
            </a>
            <div class="dropdown-divider"></div>
            <a href="/service/local-seo" class="dropdown-item">
              <strong>Local SEO &amp; Google Maps</strong>
              <span>GBP optimization, citations &amp; map calls</span>
            </a>
            <a href="/service/technical-seo" class="dropdown-item">
              <strong>Technical SEO &amp; Audits</strong>
              <span>Crawling, indexing, speed &amp; schema</span>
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

        <div class="nav-dropdown">
          <a href="/locations" class="dropdown-trigger ${isLocations ? "active" : ""}">Locations &#9662;</a>
          <div class="dropdown-panel dropdown-panel-wide" role="menu">
            <a href="/locations" class="dropdown-item">
              <strong>All India &amp; Worldwide Directory (20+ Markets)</strong>
              <span>Search every Indian city &amp; international region covered</span>
            </a>
            <div class="dropdown-divider"></div>
            <div class="dropdown-group-title">National &amp; Global</div>
            <div class="dropdown-grid-2">
              <a href="/seo-expert-in-india" class="dropdown-item">
                <strong>SEO Expert in India</strong>
                <span>Pan-India B2B, D2C &amp; Local</span>
              </a>
              <a href="/international-seo-consultant" class="dropdown-item">
                <strong>Worldwide / Global SEO</strong>
                <span>USA, UK, UAE, CA, AU &amp; Global</span>
              </a>
            </div>
            <div class="dropdown-divider"></div>
            <div class="dropdown-group-title">Major Indian Cities</div>
            <div class="dropdown-grid-3">
              <a href="/seo-expert-in-delhi" class="dropdown-item"><strong>Delhi</strong></a>
              <a href="/seo-expert-in-mumbai" class="dropdown-item"><strong>Mumbai</strong></a>
              <a href="/seo-expert-in-bangalore" class="dropdown-item"><strong>Bangalore</strong></a>
              <a href="/seo-expert-in-hyderabad" class="dropdown-item"><strong>Hyderabad</strong></a>
              <a href="/seo-expert-in-noida" class="dropdown-item"><strong>Noida</strong></a>
              <a href="/seo-expert-in-gurgaon" class="dropdown-item"><strong>Gurgaon</strong></a>
              <a href="/seo-expert-in-pune" class="dropdown-item"><strong>Pune</strong></a>
              <a href="/seo-expert-in-chennai" class="dropdown-item"><strong>Chennai</strong></a>
              <a href="/seo-expert-in-kolkata" class="dropdown-item"><strong>Kolkata</strong></a>
              <a href="/seo-expert-in-ahmedabad" class="dropdown-item"><strong>Ahmedabad</strong></a>
              <a href="/seo-expert-in-jaipur" class="dropdown-item"><strong>Jaipur</strong></a>
              <a href="/seo-expert-in-ghaziabad" class="dropdown-item"><strong>Ghaziabad</strong></a>
              <a href="/seo-expert-in-chandigarh" class="dropdown-item"><strong>Chandigarh</strong></a>
              <a href="/seo-expert-in-lucknow" class="dropdown-item"><strong>Lucknow</strong></a>
              <a href="/seo-expert-in-indore" class="dropdown-item"><strong>Indore</strong></a>
              <a href="/seo-expert-in-surat" class="dropdown-item"><strong>Surat</strong></a>
              <a href="/seo-expert-in-kochi" class="dropdown-item"><strong>Kochi</strong></a>
              <a href="/seo-expert-in-faridabad" class="dropdown-item"><strong>Faridabad</strong></a>
            </div>
          </div>
        </div>

        <a href="/blog" class="${isBlog ? "active" : ""}">Blog</a>
        <a href="/about" class="${isAbout ? "active" : ""}">About</a>
        <a href="/contact" class="${isContact ? "active" : ""}">Contact</a>
      </nav>

      <div class="nav-actions">
        <a href="${SITE_CONFIG.phoneHref}" class="nav-phone">${SITE_CONFIG.phoneDisplay}</a>
        <a href="/contact" class="btn btn-primary btn-sm">Free Audit</a>
        <button type="button" class="mobile-toggle" id="mobileToggle" aria-label="Open Navigation Menu" aria-expanded="false">&#9776;</button>
      </div>
    </div>

    <div class="mobile-drawer" id="mobileDrawer">
      <div class="mobile-drawer-group">
        <a href="/">Home</a>
        <a href="/results">Verified Results (23)</a>
        <a href="/blog">Blog</a>
        <a href="/about">About &amp; Process</a>
        <a href="/contact">Contact / Custom Quote</a>
      </div>

      <div class="mobile-drawer-group">
        <button type="button" class="mobile-acc-btn" data-mobile-acc="mobServices">
          <span>SEO Services</span><span>&#9662;</span>
        </button>
        <div class="mobile-acc-panel" id="mobServices">
          <a href="/service" class="sub-link">All SEO Services</a>
          <a href="/service/local-seo" class="sub-link">Local SEO &amp; Google Maps</a>
          <a href="/service/technical-seo" class="sub-link">Technical SEO &amp; Audits</a>
          <a href="/service/on-page-content-seo" class="sub-link">On-Page &amp; Content SEO</a>
          <a href="/service/ai-search-aeo-geo" class="sub-link">AI Search (AEO &amp; GEO)</a>
          <a href="/service/paid-ads-social" class="sub-link">Google &amp; Meta Ads</a>
        </div>
      </div>

      <div class="mobile-drawer-group">
        <button type="button" class="mobile-acc-btn" data-mobile-acc="mobLocations">
          <span>India &amp; Global Locations</span><span>&#9662;</span>
        </button>
        <div class="mobile-acc-panel" id="mobLocations">
          <a href="/locations" class="sub-link">All Locations Directory</a>
          <a href="/seo-expert-in-india" class="sub-link">SEO Expert in India</a>
          <a href="/international-seo-consultant" class="sub-link">Worldwide / Global SEO</a>
          <a href="/seo-expert-in-delhi" class="sub-link">Delhi</a>
          <a href="/seo-expert-in-mumbai" class="sub-link">Mumbai</a>
          <a href="/seo-expert-in-bangalore" class="sub-link">Bangalore</a>
          <a href="/seo-expert-in-hyderabad" class="sub-link">Hyderabad</a>
          <a href="/seo-expert-in-noida" class="sub-link">Noida</a>
          <a href="/seo-expert-in-gurgaon" class="sub-link">Gurgaon</a>
          <a href="/seo-expert-in-pune" class="sub-link">Pune</a>
          <a href="/seo-expert-in-chennai" class="sub-link">Chennai</a>
          <a href="/seo-expert-in-kolkata" class="sub-link">Kolkata</a>
          <a href="/seo-expert-in-ahmedabad" class="sub-link">Ahmedabad</a>
          <a href="/seo-expert-in-jaipur" class="sub-link">Jaipur</a>
          <a href="/seo-expert-in-chandigarh" class="sub-link">Chandigarh</a>
          <a href="/seo-expert-in-lucknow" class="sub-link">Lucknow</a>
          <a href="/seo-expert-in-indore" class="sub-link">Indore</a>
          <a href="/seo-expert-in-surat" class="sub-link">Surat</a>
          <a href="/seo-expert-in-kochi" class="sub-link">Kochi</a>
          <a href="/seo-expert-in-ghaziabad" class="sub-link">Ghaziabad</a>
          <a href="/seo-expert-in-faridabad" class="sub-link">Faridabad</a>
        </div>
      </div>

      <div class="mobile-drawer-cta">
        <a href="${SITE_CONFIG.phoneHref}" class="btn btn-outline btn-sm">Call Now</a>
        <a href="/contact" class="btn btn-primary btn-sm">Request Quote</a>
      </div>
    </div>
  </header>`;

  const footerHtml = `
  <footer data-shared-footer="true">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <a href="/" class="brand" style="color: #fff; margin-bottom: 12px;">
            <img src="${SITE_CONFIG.logoSrc}" alt="Abhishek Jain SEO logo" class="brand-logo-img" width="38" height="38" />
            <span class="brand-text-wrap">
              <span class="brand-name">${SITE_CONFIG.siteName}</span>
              <span class="brand-sub">${SITE_CONFIG.tagline}</span>
            </span>
          </a>
          <p style="max-width: 300px; line-height: 1.65;">
            Independent Technical SEO, Local Search, Google Business Profile, and AI Search (AEO/GEO) consultant based in ${SITE_CONFIG.location}, serving businesses across India and worldwide.
          </p>
        </div>

        <div class="footer-col">
          <h4>Services</h4>
          <ul>
            <li><a href="/service/local-seo">Local SEO &amp; Google Maps</a></li>
            <li><a href="/service/technical-seo">Technical SEO &amp; Audits</a></li>
            <li><a href="/service/on-page-content-seo">On-Page &amp; Content SEO</a></li>
            <li><a href="/service/ai-search-aeo-geo">AI Search (AEO &amp; GEO)</a></li>
            <li><a href="/service/paid-ads-social">Google &amp; Meta Ads</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>India &amp; Global Markets</h4>
          <ul>
            <li><a href="/seo-expert-in-india">SEO Expert in India</a> &middot; <a href="/international-seo-consultant">Worldwide</a></li>
            <li><a href="/seo-expert-in-delhi">Delhi</a> &middot; <a href="/seo-expert-in-noida">Noida</a> &middot; <a href="/seo-expert-in-gurgaon">Gurgaon</a></li>
            <li><a href="/seo-expert-in-mumbai">Mumbai</a> &middot; <a href="/seo-expert-in-bangalore">Bangalore</a> &middot; <a href="/seo-expert-in-pune">Pune</a></li>
            <li><a href="/seo-expert-in-hyderabad">Hyderabad</a> &middot; <a href="/seo-expert-in-chennai">Chennai</a> &middot; <a href="/seo-expert-in-kolkata">Kolkata</a></li>
            <li><a href="/seo-expert-in-ahmedabad">Ahmedabad</a> &middot; <a href="/seo-expert-in-jaipur">Jaipur</a> &middot; <a href="/seo-expert-in-surat">Surat</a></li>
            <li><a href="/locations">View All 20 Locations &rarr;</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Direct Contact</h4>
          <ul>
            <li><a href="${SITE_CONFIG.phoneHref}">${SITE_CONFIG.phoneDisplay}</a></li>
            <li><a href="${waAuditUrl}" target="_blank" rel="noopener noreferrer">Message on WhatsApp</a></li>
            <li><a href="mailto:${SITE_CONFIG.email}">${SITE_CONFIG.email}</a></li>
            <li><a href="${SITE_CONFIG.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn Profile</a></li>
            <li><span>India &amp; Worldwide &middot; Mon&ndash;Sun, 09:00&ndash;19:00 IST</span></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; 2026 Abhishek Jain SEO. All rights reserved.</span>
        <span>Delhi, India &amp; Remote Worldwide &middot; <a href="/results" style="color: #94a3b8;">Results</a> &middot; <a href="/contact" style="color: #94a3b8;">Request Custom Quote</a></span>
      </div>
    </div>
  </footer>
  <div class="floating-dock" aria-label="Quick Contact Actions">
    <button type="button" class="float-top" id="backToTopBtn" aria-label="Back to top">&uarr;</button>
    <a href="${waAuditUrl}" target="_blank" rel="noopener noreferrer" class="float-wa" aria-label="Chat on WhatsApp">
      <span>WhatsApp Quote</span> &rarr;
    </a>
  </div>`;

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
