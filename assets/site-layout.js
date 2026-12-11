
(function () {
  "use strict";

  // Prevent duplicate initialization
  if (window.__ABHISHEK_SITE_INITIALIZED__) return;
  window.__ABHISHEK_SITE_INITIALIZED__ = true;

  // ==========================================
  // 1. WEBSITE CONFIGURATION
  // ==========================================

  const SITE_CONFIG = Object.freeze({
    siteName: "Abhishek Jain",
    tagline: "SEO & AI Search Consultant",

    siteUrl: "https://abhishek-jain-seo.vercel.app",

    phoneDisplay: "+91 98737 76693",
    phoneHref: "tel:+919873776693",
    whatsappBase: "https://wa.me/919873776693",

    email: "abhijain9873776693@gmail.com",
    linkedin: "https://www.linkedin.com/in/abhishek-jain-seo/",

    location: "Delhi, India",

    logoSrc: "/images/logo.webp",
    faviconHref: "/images/favicon-48.png",

    // Add your actual social sharing image when ready.
    socialImage: "",

    googleSiteVerification:
      "gb8zI1pXaGFLtMHu4K84HN53Yynrc1VwxJXQn6mF-Ic",

    // Enter your real GA4 ID, e.g. G-XXXXXXXXXX
    ga4MeasurementId: ""
  });

  window.SITE_CONFIG = SITE_CONFIG;

  // ==========================================
  // 2. SECURITY AND HELPER FUNCTIONS
  // ==========================================

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[char];
    });
  }

  function normalizePath(path) {
    const clean = (path || "/")
      .replace(/\/+/g, "/")
      .replace(/\/+$/, "");

    return clean || "/";
  }

  function setMeta(name, content, attribute) {
    if (!content) return;

    const key = attribute || "name";
    let element = document.head.querySelector(
      `meta[${key}="${name}"]`
    );

    if (!element) {
      element = document.createElement("meta");
      element.setAttribute(key, name);
      document.head.appendChild(element);
    }

    element.setAttribute("content", content);
  }

  function setLink(rel, href) {
    if (!href) return;

    let element = document.head.querySelector(
      `link[rel="${rel}"]`
    );

    if (!element) {
      element = document.createElement("link");
      element.rel = rel;
      document.head.appendChild(element);
    }

    element.href = href;
  }

  // ==========================================
  // 3. PAGE-SPECIFIC SEO CONFIGURATION
  // ==========================================

  const PAGE_META = {
    "/": {
      title: "Abhishek Jain | SEO & AI Search Consultant",
      description:
        "Grow your organic visibility with technical SEO, local SEO, content optimization and AI search strategies. Work with Abhishek Jain."
    },

    "/service": {
      title: "SEO Services | Technical, Local & AI SEO | Abhishek Jain",
      description:
        "Explore technical SEO, local SEO, on-page SEO, AI search optimization and paid acquisition services by Abhishek Jain."
    },

    "/service/technical-seo": {
      title: "Technical SEO Services & Audits | Abhishek Jain",
      description:
        "Improve website crawling, indexing, Core Web Vitals, site architecture and technical SEO performance."
    },

    "/service/local-seo": {
      title: "Local SEO & Google Maps Optimization | Abhishek Jain",
      description:
        "Improve local search visibility, Google Business Profile performance, local rankings and customer enquiries."
    },

    "/service/on-page-content-seo": {
      title: "On-Page SEO & Content Optimization | Abhishek Jain",
      description:
        "Improve keyword targeting, search intent, content quality, internal linking and organic search performance."
    },

    "/service/ai-search-aeo-geo": {
      title: "AI Search Optimization, AEO & GEO | Abhishek Jain",
      description:
        "Improve your brand's visibility across AI-powered search experiences with Answer Engine Optimization and Generative Engine Optimization."
    },

    "/service/paid-ads-social": {
      title: "Google Ads & Meta Ads Management | Abhishek Jain",
      description:
        "Build measurable acquisition campaigns with Google Ads, Meta Ads, conversion tracking and GA4 analytics."
    },

    "/results": {
      title: "SEO Results & Case Studies | Abhishek Jain",
      description:
        "Explore SEO projects, organic growth results, search visibility improvements and client case studies."
    },

    "/proof": {
      title: "SEO Results & Case Studies | Abhishek Jain",
      description:
        "Explore SEO projects, organic growth results and search performance improvements."
    },

    "/about": {
      title: "About Abhishek Jain | SEO & AI Search Consultant",
      description:
        "Learn about Abhishek Jain, his SEO approach, search optimization expertise and growth process."
    },

    "/contact": {
      title: "Contact Abhishek Jain | Request a Free SEO Audit",
      description:
        "Contact Abhishek Jain to discuss technical SEO, local SEO, AI search optimization and organic growth opportunities."
    },

    "/blog": {
      title: "SEO Blog & AI Search Insights | Abhishek Jain",
      description:
        "Read practical insights on technical SEO, local SEO, Google rankings, AI search and organic growth."
    }
  };

  // ==========================================
  // 4. APPLY SEO METADATA
  // ==========================================

  function initializeSEO() {
    const path = normalizePath(window.location.pathname);
    const page = PAGE_META[path];

    // Only override metadata when a matching page exists.
    // Other pages retain their own existing metadata.

    if (page) {
      document.title = page.title;

      setMeta("description", page.description);
      setMeta("og:title", page.title, "property");
      setMeta("og:description", page.description, "property");
      setMeta("twitter:title", page.title);
      setMeta("twitter:description", page.description);
    }

    // Canonical URL: remove query parameters and fragments.
    const canonicalURL = SITE_CONFIG.siteUrl + path;

    setLink("canonical", canonicalURL);

    setMeta(
      "og:type",
      "website",
      "property"
    );

    setMeta(
      "og:url",
      canonicalURL,
      "property"
    );

    setMeta(
      "og:site_name",
      SITE_CONFIG.siteName,
      "property"
    );

    setMeta(
      "twitter:card",
      "summary_large_image"
    );

    setMeta(
      "twitter:site",
      "@",
    );

    // Only add a social image if the actual image is configured.
    if (SITE_CONFIG.socialImage) {
      const imageURL = new URL(
        SITE_CONFIG.socialImage,
        SITE_CONFIG.siteUrl
      ).href;

      setMeta("og:image", imageURL, "property");
      setMeta("twitter:image", imageURL);
    }

    // Google Search Console verification
    if (SITE_CONFIG.googleSiteVerification) {
      setMeta(
        "google-site-verification",
        SITE_CONFIG.googleSiteVerification
      );
    }

    // Favicon
    if (!document.querySelector('link[rel="icon"]')) {
      const favicon = document.createElement("link");
      favicon.rel = "icon";
      favicon.type = "image/png";
      favicon.href = SITE_CONFIG.faviconHref;
      document.head.appendChild(favicon);
    }
  }

  // ==========================================
  // 5. GOOGLE ANALYTICS 4
  // ==========================================

  function initializeGA4() {
    const measurementId = SITE_CONFIG.ga4MeasurementId;

    if (
      !measurementId ||
      !/^G-[A-Z0-9]+$/.test(measurementId)
    ) {
      return;
    }

    // Avoid duplicate GA4 installation.
    if (window.__ABHISHEK_GA4_INITIALIZED__) return;

    window.__ABHISHEK_GA4_INITIALIZED__ = true;

    window.dataLayer = window.dataLayer || [];

    window.gtag = window.gtag || function () {
      window.dataLayer.push(arguments);
    };

    window.gtag("js", new Date());

    window.gtag("config", measurementId);

    const script = document.createElement("script");

    script.async = true;

    script.src =
      "https://www.googletagmanager.com/gtag/js?id=" +
      encodeURIComponent(measurementId);

    document.head.appendChild(script);
  }

  // ==========================================
  // 6. ROUTE DETECTION
  // ==========================================

  const path = normalizePath(window.location.pathname);

  const isHome = path === "/";

  const isServices =
    path === "/service" ||
    path.startsWith("/service/");

  const isBlog =
    path === "/blog" ||
    path.startsWith("/blog/");

  const isResults =
    path === "/results" ||
    path === "/proof";

  const isAbout = path === "/about";

  const isContact = path === "/contact";

  function activeClass(condition) {
    return condition ? "active" : "";
  }

  function currentPage(condition) {
    return condition ? 'aria-current="page"' : "";
  }

  // ==========================================
  // 7. WHATSAPP AUDIT LINK
  // ==========================================

  const waAuditUrl =
    SITE_CONFIG.whatsappBase +
    "?text=" +
    encodeURIComponent(
      "Hi Abhishek, I'd like to book a free 15-minute SEO audit for my website."
    );

  // ==========================================
  // 8. SHARED HEADER
  // ==========================================

  const headerHtml = `
  <header class="nav" data-shared-header="true">

    <div class="container nav-inner">

      <a href="/" class="brand" aria-label="Abhishek Jain Home">

        <img
          src="${escapeHTML(SITE_CONFIG.logoSrc)}"
          alt="Abhishek Jain SEO Consultant logo"
          class="brand-logo-img"
          width="48"
          height="48"
          fetchpriority="high"
        />

        <span class="brand-text-wrap">
          <span class="brand-name">
            ${escapeHTML(SITE_CONFIG.siteName)}
          </span>

          <span class="brand-sub">
            ${escapeHTML(SITE_CONFIG.tagline)}
          </span>
        </span>

      </a>

      <nav class="nav-menu" aria-label="Primary Navigation">

        <a href="/"
          class="${activeClass(isHome)}"
          ${currentPage(isHome)}>
          Home
        </a>

        <div class="nav-dropdown">

          <a
            href="/service"
            class="dropdown-trigger ${activeClass(isServices)}"
            aria-haspopup="true"
          >
            Services &#9662;
          </a>

          <div class="dropdown-panel" role="menu">

            <a href="/service" class="dropdown-item" role="menuitem">
              <strong>All SEO Services</strong>
              <span>Overview, packages &amp; comparison</span>
            </a>

            <div class="dropdown-divider"></div>

            <a href="/service/technical-seo" class="dropdown-item" role="menuitem">
              <strong>Technical SEO &amp; Audits</strong>
              <span>Crawling, indexing, speed &amp; schema</span>
            </a>

            <a href="/service/local-seo" class="dropdown-item" role="menuitem">
              <strong>Local SEO &amp; Google Maps</strong>
              <span>Business Profile growth, citations &amp; calls</span>
            </a>

            <a href="/service/on-page-content-seo" class="dropdown-item" role="menuitem">
              <strong>On-Page &amp; Content SEO</strong>
              <span>Keyword intent, CTR &amp; content optimization</span>
            </a>

            <a href="/service/ai-search-aeo-geo" class="dropdown-item" role="menuitem">
              <strong>AI Search (AEO &amp; GEO)</strong>
              <span>Google AI Overviews &amp; entity signals</span>
            </a>

            <a href="/service/paid-ads-social" class="dropdown-item" role="menuitem">
              <strong>Google &amp; Meta Ads</strong>
              <span>Search PPC, social funnels &amp; GA4 tracking</span>
            </a>

          </div>
        </div>

        <a href="/results"
          class="${activeClass(isResults)}"
          ${currentPage(isResults)}>
          Results
        </a>

        <a href="/blog"
          class="${activeClass(isBlog)}"
          ${currentPage(isBlog)}>
          Blog
        </a>

        <a href="/about"
          class="${activeClass(isAbout)}"
          ${currentPage(isAbout)}>
          About
        </a>

        <a href="/contact"
          class="${activeClass(isContact)}"
          ${currentPage(isContact)}>
          Contact
        </a>

      </nav>

      <div class="nav-actions">

        <a
          href="${escapeHTML(waAuditUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-outline btn-sm"
        >
          WhatsApp
        </a>

        <a href="/contact" class="btn btn-primary btn-sm">
          Free Audit
        </a>

        <button
          type="button"
          class="mobile-toggle"
          id="mobileToggle"
          aria-label="Open Navigation Menu"
          aria-controls="mobileDrawer"
          aria-expanded="false"
        >
          &#9776;
        </button>

      </div>

    </div>

    <div
      class="mobile-drawer"
      id="mobileDrawer"
      aria-hidden="true"
      hidden
    >

      <div class="mobile-drawer-group">

        <a href="/">Home</a>
        <a href="/results">Client Results</a>
        <a href="/blog">Blog</a>
        <a href="/about">About &amp; Process</a>
        <a href="/contact">Contact</a>

      </div>

      <div class="mobile-drawer-group">

        <div class="mobile-drawer-label">
          SEO Services
        </div>

        <a href="/service" class="sub-link">All SEO Services</a>
        <a href="/service/technical-seo" class="sub-link">Technical SEO &amp; Audits</a>
        <a href="/service/local-seo" class="sub-link">Local SEO &amp; Google Maps</a>
        <a href="/service/on-page-content-seo" class="sub-link">On-Page &amp; Content SEO</a>
        <a href="/service/ai-search-aeo-geo" class="sub-link">AI Search (AEO &amp; GEO)</a>
        <a href="/service/paid-ads-social" class="sub-link">Google &amp; Meta Ads</a>

      </div>

      <div class="mobile-drawer-cta">

        <a
          href="${escapeHTML(waAuditUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-outline btn-sm"
        >
          WhatsApp
        </a>

        <a href="/contact" class="btn btn-primary btn-sm">
          Free Audit
        </a>

      </div>

    </div>

  </header>`;

  // ==========================================
  // 9. SHARED FOOTER
  // ==========================================

  const footerHtml = `
  <footer data-shared-footer="true">

    <div class="container">

      <div class="footer-grid">

        <div class="footer-col">

          <a href="/" class="brand" style="color:#fff; margin-bottom:12px;">

            <img
              src="${escapeHTML(SITE_CONFIG.logoSrc)}"
              alt="Abhishek Jain logo"
              class="brand-logo-img"
              width="48"
              height="48"
              loading="lazy"
            />

            <span class="brand-text-wrap">

              <span class="brand-name">
                ${escapeHTML(SITE_CONFIG.siteName)}
              </span>

              <span class="brand-sub">
                ${escapeHTML(SITE_CONFIG.tagline)}
              </span>

            </span>

          </a>

          <p style="max-width:300px; line-height:1.65;">

            Independent Technical SEO, Local Search,
            AI Search (AEO/GEO), and Paid Acquisition
            consultant based in
            ${escapeHTML(SITE_CONFIG.location)},
            serving clients locally and worldwide.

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

            <li>
              <a href="${escapeHTML(SITE_CONFIG.phoneHref)}">
                ${escapeHTML(SITE_CONFIG.phoneDisplay)}
              </a>
            </li>

            <li>
              <a
                href="${escapeHTML(waAuditUrl)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                Message on WhatsApp
              </a>
            </li>

            <li>
              <a href="mailto:${escapeHTML(SITE_CONFIG.email)}">
                ${escapeHTML(SITE_CONFIG.email)}
              </a>
            </li>

            <li>
              <a
                href="${escapeHTML(SITE_CONFIG.linkedin)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn Profile
              </a>
            </li>

            <li>
              <span>
                ${escapeHTML(SITE_CONFIG.location)} &middot; Remote Worldwide
              </span>
            </li>

          </ul>

        </div>

      </div>

      <div class="footer-bottom">

        <span>
          &copy; ${new Date().getFullYear()}
          ${escapeHTML(SITE_CONFIG.siteName)}.
          All rights reserved.
        </span>

        <span>
          ${escapeHTML(SITE_CONFIG.location)}
          &middot;
          <a href="/contact" style="color:#94a3b8;">
            Request a Free Audit
          </a>
        </span>

      </div>

    </div>

  </footer>`;

  // ==========================================
  // 10. RENDER SHARED HEADER AND FOOTER
  // ==========================================

  function renderSharedElements() {

    const headerSlot = document.getElementById("shared-header");

    if (headerSlot) {
      headerSlot.outerHTML = headerHtml;
    } else {
      const existingHeader = document.querySelector("header.nav");

      if (existingHeader) {
        existingHeader.outerHTML = headerHtml;
      }
    }

    const footerSlot = document.getElementById("shared-footer");

    if (footerSlot) {
      footerSlot.outerHTML = footerHtml;
    } else {
      const existingFooter = document.querySelector("footer");

      if (existingFooter) {
        existingFooter.outerHTML = footerHtml;
      }
    }
  }

  // ==========================================
  // 11. MOBILE NAVIGATION
  // ==========================================

  function initializeMobileNavigation() {

    const toggle = document.getElementById("mobileToggle");
    const drawer = document.getElementById("mobileDrawer");

    if (!toggle || !drawer) return;

    function openMenu() {
      drawer.hidden = false;
      drawer.classList.add("active");
      drawer.setAttribute("aria-hidden", "false");

      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close Navigation Menu");
      toggle.innerHTML = "&times;";
    }

    function closeMenu() {
      drawer.classList.remove("active");
      drawer.hidden = true;
      drawer.setAttribute("aria-hidden", "true");

      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open Navigation Menu");
      toggle.innerHTML = "&#9776;";
    }

    toggle.addEventListener("click", function () {

      const isOpen =
        toggle.getAttribute("aria-expanded") === "true";

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }

    });

    // Close menu when a navigation link is clicked.
    drawer.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", closeMenu);

    });

    // Close menu with Escape key.
    document.addEventListener("keydown", function (event) {

      if (
        event.key === "Escape" &&
        toggle.getAttribute("aria-expanded") === "true"
      ) {
        closeMenu();
        toggle.focus();
      }

    });

    // Close menu when switching to desktop width.
    window.addEventListener("resize", function () {

      if (window.innerWidth > 900) {
        closeMenu();
      }

    });

  }

  // ==========================================
  // 12. INITIALIZE WEBSITE
  // ==========================================

  function initializeWebsite() {

    initializeSEO();

    initializeGA4();

    renderSharedElements();

    initializeMobileNavigation();

  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeWebsite,
      { once: true }
    );

  } else {

    initializeWebsite();

  }

})();
