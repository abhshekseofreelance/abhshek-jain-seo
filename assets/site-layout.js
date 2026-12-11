
(function () {
  "use strict";

  const SITE_CONFIG = {
    siteName: "Abhishek Jain",
    tagline: "SEO & AI Search Consultant",

    logoHeaderSrc: "/images/logo-header.webp",
    logoFooterSrc: "/images/logo-footer.webp",
    favicon: "/images/favicon.png",

    phone: "+91 98737 76693",
    phoneHref: "tel:+919873776693",
    whatsapp: "https://wa.me/919873776693",
    email: "abhijain9873776693@gmail.com",
    linkedin: "https://www.linkedin.com/in/abhishek-jain-seo/",
    location: "Delhi, India",

    googleVerification: "gb8zI1pXaGFLtMHu4K84HN53Yynrc1VwxJXQn6mF-Ic",
    ga4Id: ""
  };

  const NAV_LINKS = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about/" },
    { label: "SEO Services", href: "/seo-services/" },
    { label: "Case Studies", href: "/case-studies/" },
    { label: "Blog", href: "/blog/" },
    { label: "Contact", href: "/contact/" }
  ];

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[char];
    });
  }

  function getHeaderLogo() {
    return `
      <a href="/" class="brand-full" aria-label="Abhishek Jain Home">
        <img
          src="${escapeHTML(SITE_CONFIG.logoHeaderSrc)}"
          alt="Abhishek Jain - SEO & AI Search Consultant"
          class="brand-full-logo header-full-logo"
          width="280"
          height="74"
          fetchpriority="high"
        >
      </a>
    `;
  }

  function getFooterLogo() {
    return `
      <a href="/" class="brand-full footer-brand" aria-label="Abhishek Jain Home">
        <img
          src="${escapeHTML(SITE_CONFIG.logoFooterSrc)}"
          alt="Abhishek Jain - SEO & AI Search Consultant"
          class="brand-full-logo footer-full-logo"
          width="280"
          height="74"
          loading="lazy"
        >
      </a>
    `;
  }

  function getHeader() {
    const links = NAV_LINKS.map(link => `
      <a href="${escapeHTML(link.href)}">${escapeHTML(link.label)}</a>
    `).join("");

    return `
      <header class="site-header" data-shared-header="true">
        <div class="nav-container">
          ${getHeaderLogo()}

          <nav class="desktop-nav" aria-label="Main navigation">
            ${links}
          </nav>

          <a class="header-cta"
             href="${escapeHTML(SITE_CONFIG.whatsapp)}"
             target="_blank"
             rel="noopener noreferrer">
            Let's Talk
          </a>

          <button
            class="mobile-menu-toggle"
            type="button"
            aria-label="Open navigation menu"
            aria-expanded="false"
            aria-controls="mobile-navigation">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        <nav class="mobile-nav" id="mobile-navigation" hidden aria-label="Mobile navigation">
          ${links}
          <a href="${escapeHTML(SITE_CONFIG.whatsapp)}"
             target="_blank"
             rel="noopener noreferrer">
            Let's Talk
          </a>
        </nav>
      </header>
    `;
  }

  function getFooter() {
    return `
      <footer class="site-footer" data-shared-footer="true">
        <div class="footer-container">

          <div class="footer-main">
            <div class="footer-brand-column">
              ${getFooterLogo()}
              <p>
                Helping businesses grow through SEO, organic visibility,
                and AI-powered search strategies.
              </p>
            </div>

            <div class="footer-column">
              <h3>Quick Links</h3>
              ${NAV_LINKS.map(link => `
                <a href="${escapeHTML(link.href)}">${escapeHTML(link.label)}</a>
              `).join("")}
            </div>

            <div class="footer-column">
              <h3>Get in Touch</h3>
              <a href="${escapeHTML(SITE_CONFIG.phoneHref)}">
                ${escapeHTML(SITE_CONFIG.phone)}
              </a>
              <a href="mailto:${escapeHTML(SITE_CONFIG.email)}">
                ${escapeHTML(SITE_CONFIG.email)}
              </a>
              <a href="${escapeHTML(SITE_CONFIG.whatsapp)}"
                 target="_blank"
                 rel="noopener noreferrer">
                WhatsApp
              </a>
              <a href="${escapeHTML(SITE_CONFIG.linkedin)}"
                 target="_blank"
                 rel="noopener noreferrer">
                LinkedIn
              </a>
              <span>${escapeHTML(SITE_CONFIG.location)}</span>
            </div>
          </div>

          <div class="footer-bottom">
            <p>© ${new Date().getFullYear()} ${escapeHTML(SITE_CONFIG.siteName)}. All rights reserved.</p>
            <a href="/privacy-policy/">Privacy Policy</a>
          </div>

        </div>
      </footer>
    `;
  }

  function addStyles() {
    if (document.getElementById("shared-site-styles")) return;

    const css = `
      .site-header, .site-footer {
        box-sizing: border-box;
        width: 100%;
        font-family: inherit;
      }

      .site-header *, .site-footer * {
        box-sizing: border-box;
      }

      .site-header {
        position: relative;
        z-index: 999;
        background: #ffffff;
        border-bottom: 1px solid #e9e9e9;
      }

      .nav-container {
        width: min(1200px, calc(100% - 40px));
        min-height: 88px;
        margin: 0 auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 25px;
      }

      .brand-full {
        display: inline-flex;
        align-items: center;
        flex-shrink: 0;
        text-decoration: none;
        line-height: 0;
      }

      .brand-full-logo {
        display: block;
        width: 280px;
        max-width: 100%;
        height: auto;
        object-fit: contain;
      }

      .desktop-nav {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 24px;
      }

      .desktop-nav a {
        color: #171717;
        text-decoration: none;
        font-size: 14px;
        font-weight: 600;
        transition: color .2s ease;
      }

      .desktop-nav a:hover {
        color: #777;
      }

      .header-cta {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 13px 22px;
        background: #111;
        color: #fff;
        text-decoration: none;
        border-radius: 5px;
        font-size: 14px;
        font-weight: 600;
        white-space: nowrap;
      }

      .mobile-menu-toggle {
        display: none;
        width: 42px;
        height: 42px;
        padding: 9px;
        border: 1px solid #ddd;
        border-radius: 5px;
        background: #fff;
        cursor: pointer;
      }

      .mobile-menu-toggle span {
        display: block;
        height: 2px;
        width: 100%;
        margin: 5px 0;
        background: #111;
      }

      .mobile-nav {
        padding: 12px 22px 22px;
        background: #fff;
        border-top: 1px solid #eee;
      }

      .mobile-nav[hidden] {
        display: none !important;
      }

      .mobile-nav a {
        display: block;
        padding: 12px 0;
        color: #171717;
        text-decoration: none;
        font-weight: 600;
        border-bottom: 1px solid #eee;
      }

      .site-footer {
        background: #101010;
        color: #fff;
        padding: 65px 20px 22px;
      }

      .footer-container {
        width: min(1200px, 100%);
        margin: 0 auto;
      }

      .footer-main {
        display: grid;
        grid-template-columns: 1.5fr 1fr 1.2fr;
        gap: 60px;
        padding-bottom: 45px;
      }

      .footer-brand-column p {
        max-width: 350px;
        color: #bcbcbc;
        line-height: 1.8;
        font-size: 14px;
        margin-top: 18px;
      }

      .footer-brand {
        margin-bottom: 5px;
      }

      .footer-brand .footer-full-logo {
        width: 280px;
      }

      .footer-column {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 13px;
      }

      .footer-column h3 {
        margin: 0 0 8px;
        color: #fff;
        font-size: 16px;
      }

      .footer-column a,
      .footer-column span {
        color: #bcbcbc;
        font-size: 14px;
        text-decoration: none;
        overflow-wrap: anywhere;
      }

      .footer-column a:hover {
        color: #fff;
      }

      .footer-bottom {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 20px;
        padding-top: 22px;
        border-top: 1px solid #333;
      }

      .footer-bottom p,
      .footer-bottom a {
        color: #aaa;
        font-size: 13px;
        text-decoration: none;
        margin: 0;
      }

      @media (max-width: 1000px) {
        .desktop-nav {
          gap: 14px;
        }

        .desktop-nav a {
          font-size: 13px;
        }

        .nav-container {
          gap: 15px;
        }

        .nav-container .header-full-logo {
          width: 220px;
        }
      }

      @media (max-width: 768px) {
        .nav-container {
          min-height: 76px;
        }

        .nav-container .header-full-logo {
          width: 220px;
        }

        .desktop-nav,
        .nav-container .header-cta {
          display: none;
        }

        .mobile-menu-toggle {
          display: block;
        }

        .footer-main {
          grid-template-columns: 1fr 1fr;
          gap: 35px;
        }

        .footer-brand-column {
          grid-column: 1 / -1;
        }

        .footer-brand .footer-full-logo {
          width: 240px;
        }
      }

      @media (max-width: 480px) {
        .nav-container {
          width: calc(100% - 28px);
        }

        .nav-container .header-full-logo {
          width: 185px;
        }

        .footer-main {
          grid-template-columns: 1fr;
          gap: 30px;
        }

        .footer-brand-column {
          grid-column: auto;
        }

        .footer-bottom {
          flex-direction: column;
          align-items: flex-start;
        }
      }
    `;

    const style = document.createElement("style");
    style.id = "shared-site-styles";
    style.textContent = css;
    document.head.appendChild(style);
  }

  function setupMobileMenu() {
    const button = document.querySelector(".mobile-menu-toggle");
    const menu = document.getElementById("mobile-navigation");

    if (!button || !menu || button.dataset.initialized === "true") return;

    button.dataset.initialized = "true";

    button.addEventListener("click", function () {
      const isExpanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isExpanded));
      button.setAttribute(
        "aria-label",
        isExpanded ? "Open navigation menu" : "Close navigation menu"
      );
      menu.hidden = isExpanded;
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        menu.hidden = true;
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-label", "Open navigation menu");
      }
    });
  }

  function renderSharedElements() {
    if (!document.body) return;

    const headerHTML = getHeader();
    const footerHTML = getFooter();

    const headerSlot = document.getElementById("shared-header");
    const oldHeader = document.querySelector(
      'header[data-shared-header="true"], header.site-header, header.nav'
    );

    if (headerSlot) {
      headerSlot.outerHTML = headerHTML;
    } else if (oldHeader) {
      oldHeader.outerHTML = headerHTML;
    } else {
      document.body.insertAdjacentHTML("afterbegin", headerHTML);
    }

    const footerSlot = document.getElementById("shared-footer");
    const oldFooter = document.querySelector(
      'footer[data-shared-footer="true"], footer.site-footer'
    );

    if (footerSlot) {
      footerSlot.outerHTML = footerHTML;
    } else if (oldFooter) {
      oldFooter.outerHTML = footerHTML;
    } else {
      document.body.insertAdjacentHTML("beforeend", footerHTML);
    }

    setupMobileMenu();
  }

  function addSEO() {
    const title = document.title || SITE_CONFIG.siteName;

    function setMeta(name, content, attribute) {
      if (!content) return;

      const selector = attribute === "property"
        ? `meta[property="${name}"]`
        : `meta[name="${name}"]`;

      let element = document.head.querySelector(selector);

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute || "name", name);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    }

    setMeta("google-site-verification", SITE_CONFIG.googleVerification);
    setMeta("og:title", title, "property");
    setMeta("og:site_name", SITE_CONFIG.siteName, "property");

    const description = document.querySelector(
      'meta[name="description"]'
    );

    if (description) {
      setMeta("og:description", description.content, "property");
    }

    if (SITE_CONFIG.favicon && !document.querySelector('link[rel="icon"]')) {
      const icon = document.createElement("link");
      icon.rel = "icon";
      icon.href = SITE_CONFIG.favicon;
      document.head.appendChild(icon);
    }
  }

  function addAnalytics() {
    if (!SITE_CONFIG.ga4Id) return;
    if (document.getElementById("ga4-script")) return;

    const script = document.createElement("script");
    script.id = "ga4-script";
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" +
      encodeURIComponent(SITE_CONFIG.ga4Id);

    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];

    function gtag() {
      window.dataLayer.push(arguments);
    }

    window.gtag = gtag;
    gtag("js", new Date());
    gtag("config", SITE_CONFIG.ga4Id);
  }

  function initialize() {
    addStyles();
    renderSharedElements();
    addSEO();
    addAnalytics();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }

})();
