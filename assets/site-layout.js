(function () {
  const SITE_CONFIG = {
    siteName: "Abhishek Jain SEO",
    tagline: "Technical & Local SEO Consultant",
    siteUrl: "https://abhishek-jain-seo.vercel.app",
    phoneDisplay: "+91 98737 76693",
    phoneHref: "tel:+919873776693",
    whatsappBase: "https://wa.me/919873776693",
    email: "abhijain9873776693@gmail.com",
    linkedin: "https://www.linkedin.com/in/abhishek-jain-seo/",
    instagram: "https://www.instagram.com/abhishekjainseo/",
    facebook: "https://www.facebook.com/abhishekjainseoindia",
    gbpUrl: "https://share.google/pqZCXuh1Scxd1zxsZ",
    address: "Goverdhan Behari Colony, Block N, Bihari Colony, Shahdara, Delhi, 110032",
    location: "Delhi, India",
    logoSrc: "/images/logo.png",
    logoLightSrc: "/images/logo-light.png",
    logoDarkSrc: "/images/logo-dark.png",
    faviconHref: "/images/favicon.png",
    googleSiteVerification: "gb8zI1pXaGFLtMHu4K84HN53Yynrc1VwxJXQn6mF-Ic",
    gtmId: "GTM-M5SRDWWC"
  };

  window.SITE_CONFIG = SITE_CONFIG;

  // Load Google Tag Manager once per page
  if (SITE_CONFIG.gtmId && !window.__gtmLoaded) {
    window.__gtmLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      "gtm.start": new Date().getTime(),
      event: "gtm.js"
    });
    const gtmScript = document.createElement("script");
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(SITE_CONFIG.gtmId)}`;
    document.head.appendChild(gtmScript);
  }

  const path = (window.location.pathname || "/").replace(/\/+$/, "") || "/";
  const isServices = path.startsWith("/services");
  const isIndustries = path.startsWith("/industries");
  const isCases = path.startsWith("/case-studies");
  const isAgencies = path.startsWith("/white-label");
  const isBlog = path.startsWith("/blog");
  const isAbout = path === "/about";

  const waHeaderUrl = `${SITE_CONFIG.whatsappBase}?text=${encodeURIComponent(
    "Hi Abhishek, I'd like to discuss SEO for my website."
  )}`;

  const waIconSvg = `<svg class="wa-icon" viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.15 1.59 5.96L0 24l6.31-1.65a11.86 11.86 0 0 0 5.76 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.47-8.43ZM12.08 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.87 9.87 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.89-9.91 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>`;

  const headerHtml = `
  <div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>
  <header class="nav" data-shared-header="true">
    <div class="container nav-inner">
      <a href="/" class="brand" aria-label="Abhishek Jain SEO Home">
        <img src="${SITE_CONFIG.logoLightSrc}" alt="Abhishek Jain SEO" class="brand-logo-img" width="158" height="44" />
      </a>

      <nav class="nav-menu" aria-label="Primary Navigation">
        <!-- SERVICES MEGA MENU (6 CLEAN CORE SERVICES) -->
        <div class="nav-dropdown">
          <a href="/services" class="dropdown-trigger ${isServices ? "active" : ""}">Services ▾</a>
          <div class="mega-panel mega-services" role="menu">
            <div class="mega-cols-2">
              <div>
                <div class="mega-col-title">Core SEO Services</div>
                <a href="/services/technical-seo" class="mega-link">
                  <strong>Technical SEO</strong>
                  <span>Crawling, indexing, speed, migrations &amp; recovery</span>
                </a>
                <a href="/services/local-seo" class="mega-link">
                  <strong>Local SEO &amp; Google Maps</strong>
                  <span>Google Business Profile, Map Pack &amp; citations</span>
                </a>
                <a href="/services/ecommerce-seo" class="mega-link">
                  <strong>E-commerce SEO</strong>
                  <span>Shopify, WooCommerce &amp; catalog revenue growth</span>
                </a>
              </div>
              <div>
                <div class="mega-col-title">Content, AI &amp; Diagnostics</div>
                <a href="/services/on-page-seo" class="mega-link">
                  <strong>On-Page SEO</strong>
                  <span>Intent mapping, CTR, content &amp; internal links</span>
                </a>
                <a href="/services/ai-search-optimisation" class="mega-link">
                  <strong>AI Search Optimisation (AEO/GEO)</strong>
                  <span>Google AI Overviews, ChatGPT &amp; Gemini citations</span>
                </a>
                <a href="/services/seo-audit" class="mega-link">
                  <strong>Manual SEO Audit</strong>
                  <span>Hands-on diagnostic with prioritised 90-day fix list</span>
                </a>
              </div>
            </div>
            <div class="mega-footer">
              <span>Not sure where to start? Every engagement begins with a manual SEO audit.</span>
              <a href="/services">View all 6 core services →</a>
            </div>
          </div>
        </div>

        <!-- INDUSTRIES MEGA MENU -->
        <div class="nav-dropdown">
          <a href="/industries" class="dropdown-trigger ${isIndustries ? "active" : ""}">Industries ▾</a>
          <div class="mega-panel mega-industries" role="menu">
            <div class="mega-cols-2">
              <div>
                <div class="mega-col-title">Online Stores &amp; B2B</div>
                <a href="/industries/fashion-apparel" class="mega-link">
                  <strong>Fashion &amp; Apparel</strong>
                  <span>Size/color filters &amp; seasonal collections</span>
                </a>
                <a href="/industries/beauty-skincare" class="mega-link">
                  <strong>Beauty &amp; Skincare</strong>
                  <span>Ingredient hubs, concerns &amp; D2C guides</span>
                </a>
                <a href="/industries/health-wellness" class="mega-link">
                  <strong>Health &amp; Wellness</strong>
                  <span>E-E-A-T trust signals &amp; careful claims</span>
                </a>
                <a href="/industries/electronics-smart-home" class="mega-link">
                  <strong>Electronics &amp; Smart Home</strong>
                  <span>Spec tables, lighting &amp; automation niches</span>
                </a>
                <a href="/industries/manufacturing-b2b" class="mega-link">
                  <strong>Manufacturing &amp; B2B</strong>
                  <span>Catalog indexing &amp; direct RFQ capture</span>
                </a>
              </div>
              <div>
                <div class="mega-col-title">Local &amp; Service Businesses</div>
                <a href="/industries/clinics-dental" class="mega-link">
                  <strong>Clinics &amp; Dental</strong>
                  <span>Treatment pages, Map Pack &amp; patient reviews</span>
                </a>
                <a href="/industries/home-improvement" class="mega-link">
                  <strong>Home Improvement &amp; Interiors</strong>
                  <span>Service-area pages &amp; quote-ready calls</span>
                </a>
                <a href="/industries/real-estate" class="mega-link">
                  <strong>Real Estate</strong>
                  <span>Suburb/corridor pages &amp; buyer visibility</span>
                </a>
                <a href="/industries/ndis-providers" class="mega-link">
                  <strong>NDIS &amp; Care Providers</strong>
                  <span>SIL, SDA, suburb pages &amp; compliant reviews</span>
                </a>
              </div>
            </div>
            <div class="mega-footer">
              <span>SEO built around how your specific buyers search and convert.</span>
              <a href="/industries">All industries →</a>
            </div>
          </div>
        </div>

        <!-- CASE STUDIES MEGA MENU -->
        <div class="nav-dropdown">
          <a href="/case-studies" class="dropdown-trigger ${isCases ? "active" : ""}">Case Studies ▾</a>
          <div class="mega-panel mega-cases" role="menu">
            <div class="mega-cols-2">
              <div>
                <div class="mega-col-title">Local &amp; Organic Proof</div>
                <a href="/case-studies/local-gbp-growth" class="mega-link">
                  <strong>Local Service Brand (GBP)</strong>
                  <span>4,247 actions (+149% YoY) &amp; 1,284 calls</span>
                </a>
                <a href="/case-studies/organic-click-scale" class="mega-link">
                  <strong>Commercial Organic Scale</strong>
                  <span>54.2K clicks (11x scale) at 9.1% CTR</span>
                </a>
              </div>
              <div>
                <div class="mega-col-title">Niche &amp; B2B Growth</div>
                <a href="/case-studies/home-automation-growth" class="mega-link">
                  <strong>Smart Home &amp; Automation</strong>
                  <span>+1,107% GA4 user surge &amp; +956% sessions</span>
                </a>
                <a href="/case-studies/b2b-manufacturing-seo" class="mega-link">
                  <strong>B2B Manufacturing &amp; AI</strong>
                  <span>3.3K users / 17K events &amp; 214K AI impr.</span>
                </a>
              </div>
            </div>
            <div class="mega-footer">
              <span>Inspect all 23 NDA-verified GSC, GA4 &amp; Google Business Profile screenshots.</span>
              <a href="/case-studies">All case studies &amp; proof →</a>
            </div>
          </div>
        </div>

        <!-- FOR AGENCIES MEGA MENU -->
        <div class="nav-dropdown">
          <a href="/white-label-seo" class="dropdown-trigger ${isAgencies ? "active" : ""}">For Agencies ▾</a>
          <div class="mega-panel mega-agencies" role="menu">
            <div class="mega-cols-2">
              <div>
                <div class="mega-col-title">White-Label Delivery</div>
                <a href="/white-label-seo" class="mega-link">
                  <strong>White-Label SEO</strong>
                  <span>Technical, E-commerce &amp; Local SEO under your brand</span>
                </a>
                <a href="/white-label-seo#partner-process" class="mega-link">
                  <strong>4-Step Partner Process</strong>
                  <span>Brief, audit, monthly execution &amp; work log</span>
                </a>
              </div>
              <div>
                <div class="mega-col-title">Partner Safeguards</div>
                <a href="/white-label-seo#unbranded-nda" class="mega-link">
                  <strong>Unbranded Reports &amp; NDA</strong>
                  <span>Your logo, your client relationship, zero outreach</span>
                </a>
                <a href="/contact" class="mega-link">
                  <strong>Partner Custom Quotes</strong>
                  <span>Per project or monthly retainer per client</span>
                </a>
              </div>
            </div>
            <div class="mega-footer">
              <span>Run an agency? You keep the client. I do the SEO behind your brand.</span>
              <a href="/white-label-seo">Become a partner →</a>
            </div>
          </div>
        </div>

        <a href="/blog" class="${isBlog ? "active" : ""}">Blog</a>
        <a href="/about" class="${isAbout ? "active" : ""}">About</a>
      </nav>

      <div class="nav-actions">
        <a href="${waHeaderUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-wa-header btn-sm" aria-label="Chat on WhatsApp">${waIconSvg}<span>WhatsApp</span></a>
        <a href="/free-seo-audit" class="btn btn-primary btn-sm">Free SEO Audit →</a>
        <button type="button" class="mobile-toggle" id="mobileToggle" aria-label="Open Navigation Menu" aria-expanded="false">☰</button>
      </div>
    </div>

    <!-- MOBILE DRAWER -->
    <div class="mobile-drawer" id="mobileDrawer">
      <div class="mobile-drawer-group">
        <a href="/">Home</a>
        <a href="/blog">Blog</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </div>

      <div class="mobile-drawer-group">
        <button type="button" class="mobile-acc-btn" data-mobile-acc="mobServices">
          <span>Services (6)</span><span>▾</span>
        </button>
        <div class="mobile-acc-panel" id="mobServices">
          <a href="/services" class="sub-link">All SEO Services</a>
          <a href="/services/technical-seo" class="sub-link">Technical SEO</a>
          <a href="/services/local-seo" class="sub-link">Local SEO &amp; Google Maps</a>
          <a href="/services/ecommerce-seo" class="sub-link">E-commerce SEO</a>
          <a href="/services/on-page-seo" class="sub-link">On-Page SEO</a>
          <a href="/services/ai-search-optimisation" class="sub-link">AI Search Optimisation (AEO/GEO)</a>
          <a href="/services/seo-audit" class="sub-link">Manual SEO Audit</a>
        </div>
      </div>

      <div class="mobile-drawer-group">
        <button type="button" class="mobile-acc-btn" data-mobile-acc="mobIndustries">
          <span>Industries</span><span>▾</span>
        </button>
        <div class="mobile-acc-panel" id="mobIndustries">
          <a href="/industries" class="sub-link">All Industries</a>
          <a href="/industries/fashion-apparel" class="sub-link">Fashion &amp; Apparel</a>
          <a href="/industries/beauty-skincare" class="sub-link">Beauty &amp; Skincare</a>
          <a href="/industries/health-wellness" class="sub-link">Health &amp; Wellness</a>
          <a href="/industries/electronics-smart-home" class="sub-link">Electronics &amp; Smart Home</a>
          <a href="/industries/manufacturing-b2b" class="sub-link">Manufacturing &amp; B2B</a>
          <a href="/industries/clinics-dental" class="sub-link">Clinics &amp; Dental</a>
          <a href="/industries/home-improvement" class="sub-link">Home Improvement</a>
          <a href="/industries/real-estate" class="sub-link">Real Estate</a>
          <a href="/industries/ndis-providers" class="sub-link">NDIS &amp; Care Providers</a>
        </div>
      </div>

      <div class="mobile-drawer-group">
        <button type="button" class="mobile-acc-btn" data-mobile-acc="mobCases">
          <span>Case Studies &amp; Agencies</span><span>▾</span>
        </button>
        <div class="mobile-acc-panel" id="mobCases">
          <a href="/case-studies" class="sub-link">All Case Studies &amp; 23 Dashboards</a>
          <a href="/case-studies/local-gbp-growth" class="sub-link">Local GBP Growth (+149%)</a>
          <a href="/case-studies/organic-click-scale" class="sub-link">Organic Click Scale (54.2K)</a>
          <a href="/case-studies/home-automation-growth" class="sub-link">Smart Home (+1,107% Users)</a>
          <a href="/case-studies/b2b-manufacturing-seo" class="sub-link">B2B Manufacturing &amp; AI</a>
          <a href="/white-label-seo" class="sub-link">White-Label SEO for Agencies</a>
          <a href="/locations" class="sub-link">Locations (India &amp; Global)</a>
        </div>
      </div>

      <div class="mobile-drawer-cta">
        <a href="${waHeaderUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-wa-header btn-sm">${waIconSvg}<span>WhatsApp</span></a>
        <a href="/free-seo-audit" class="btn btn-primary btn-sm">Free SEO Audit</a>
      </div>
    </div>
  </header>`;

  const footerHtml = `
  <footer data-shared-footer="true">
    <div class="container">
      <div class="footer-grid-6">
        <div class="footer-col">
          <a href="/" class="brand footer-brand" aria-label="Abhishek Jain SEO Home">
            <img src="${SITE_CONFIG.logoDarkSrc}" alt="Abhishek Jain SEO" class="brand-logo-img footer-logo-img" width="165" height="46" />
          </a>
          <p style="line-height: 1.65; margin-bottom: 14px;">
            Turning search into measurable leads &amp; revenue. Technical SEO, E-commerce SEO, Google Maps, and AI Search (AEO/GEO) for businesses across India and worldwide.
          </p>
          <a href="/free-seo-audit" style="color: #34d399; font-weight: 700; font-size: 0.85rem;">Request a free SEO audit →</a>
        </div>

        <div class="footer-col">
          <h4>SEO Services</h4>
          <ul>
            <li><a href="/services/technical-seo">Technical SEO</a></li>
            <li><a href="/services/local-seo">Local SEO &amp; Maps</a></li>
            <li><a href="/services/ecommerce-seo">E-commerce SEO</a></li>
            <li><a href="/services/on-page-seo">On-Page SEO</a></li>
            <li><a href="/services/ai-search-optimisation">AI Search (AEO/GEO)</a></li>
            <li><a href="/services/seo-audit">Manual SEO Audit</a></li>
            <li><a href="/services">All 6 core services</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Industries</h4>
          <ul>
            <li><a href="/industries/fashion-apparel">Fashion &amp; Apparel</a></li>
            <li><a href="/industries/beauty-skincare">Beauty &amp; Skincare</a></li>
            <li><a href="/industries/health-wellness">Health &amp; Wellness</a></li>
            <li><a href="/industries/electronics-smart-home">Electronics &amp; Smart Home</a></li>
            <li><a href="/industries/manufacturing-b2b">Manufacturing &amp; B2B</a></li>
            <li><a href="/industries/clinics-dental">Clinics &amp; Dental</a></li>
            <li><a href="/industries/home-improvement">Home Improvement</a></li>
            <li><a href="/industries/real-estate">Real Estate</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Explore &amp; Agencies</h4>
          <ul>
            <li><a href="/about">About</a></li>
            <li><a href="/case-studies">Case Studies (23 Proof)</a></li>
            <li><a href="/blog">Blog &amp; SEO Guides</a></li>
            <li><a href="/free-seo-audit">Free SEO Audit</a></li>
            <li><a href="/white-label-seo">White-Label SEO</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Markets Served</h4>
          <ul>
            <li><a href="/locations/india">India (Pan-India)</a></li>
            <li><a href="/locations/delhi">Delhi NCR</a></li>
            <li><a href="/locations/united-states">United States</a></li>
            <li><a href="/locations/united-kingdom">United Kingdom</a></li>
            <li><a href="/locations/australia">Australia</a></li>
            <li><a href="/locations/uae">UAE (Dubai)</a></li>
            <li><a href="/locations">All 23 locations →</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Contact &amp; Profiles</h4>
          <ul>
            <li><a href="mailto:${SITE_CONFIG.email}">${SITE_CONFIG.email}</a></li>
            <li><a href="${SITE_CONFIG.phoneHref}">${SITE_CONFIG.phoneDisplay}</a></li>
            <li><a href="${SITE_CONFIG.gbpUrl}" target="_blank" rel="noopener noreferrer">Google Business Profile</a></li>
            <li><a href="${SITE_CONFIG.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href="${SITE_CONFIG.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a> · <a href="${SITE_CONFIG.facebook}" target="_blank" rel="noopener noreferrer">Facebook</a></li>
            <li><a href="/contact">Contact Page</a></li>
            <li><a href="${SITE_CONFIG.gbpUrl}" target="_blank" rel="noopener noreferrer">${SITE_CONFIG.address}</a></li>
            <li><span>Serving India, USA, UK, UAE &amp; AU</span></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© 2026 Abhishek Jain SEO. All rights reserved.</span>
        <span>
          <a href="/privacy-policy" style="color: #94a3b8;">Privacy Policy</a>
          ·
          <a href="/sitemap.xml" style="color: #94a3b8;">Sitemap</a>
        </span>
      </div>
    </div>
  </footer>
  <div class="floating-dock" aria-label="Scroll Navigation">
    <button type="button" class="float-top" id="backToTopBtn" aria-label="Back to top">↑</button>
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
