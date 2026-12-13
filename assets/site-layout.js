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

  const waAuditUrl = `${SITE_CONFIG.whatsappBase}?text=${encodeURIComponent(
    "Hi Abhishek, I'd like to request a Free 15-Minute SEO Audit and custom quote for my website."
  )}`;

  const headerHtml = `
  <div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>
  <header class="nav" data-shared-header="true">
    <div class="container nav-inner">
      <a href="/" class="brand" aria-label="Abhishek Jain SEO Home">
        <img src="${SITE_CONFIG.logoLightSrc}" alt="Abhishek Jain SEO" class="brand-logo-img" width="158" height="44" />
      </a>

      <nav class="nav-menu" aria-label="Primary Navigation">
        <!-- SERVICES MEGA MENU -->
        <div class="nav-dropdown">
          <a href="/services" class="dropdown-trigger ${isServices ? "active" : ""}">Services ▾</a>
          <div class="mega-panel mega-services" role="menu">
            <div class="mega-cols-4">
              <div>
                <div class="mega-col-title">E-Commerce SEO</div>
                <a href="/services/ecommerce-seo" class="mega-link">
                  <strong>E-commerce SEO</strong>
                  <span>Category, product pages & store architecture</span>
                </a>
                <a href="/services/shopify-seo" class="mega-link">
                  <strong>Shopify SEO</strong>
                  <span>Duplicate URLs, collections & theme speed</span>
                </a>
                <a href="/services/woocommerce-seo" class="mega-link">
                  <strong>WooCommerce SEO</strong>
                  <span>WordPress store crawl & speed fixes</span>
                </a>
              </div>
              <div>
                <div class="mega-col-title">Technical & Recovery</div>
                <a href="/services/seo-audit" class="mega-link">
                  <strong>SEO Audit</strong>
                  <span>Manual review with prioritised fix list</span>
                </a>
                <a href="/services/traffic-drop-recovery" class="mega-link">
                  <strong>Traffic Drop Recovery</strong>
                  <span>Diagnose & recover after Google updates</span>
                </a>
                <a href="/services/technical-seo" class="mega-link">
                  <strong>Technical SEO</strong>
                  <span>Crawling, indexing, canonicals & schema</span>
                </a>
                <a href="/services/core-web-vitals" class="mega-link">
                  <strong>Core Web Vitals</strong>
                  <span>Faster mobile LCP, INP & CLS templates</span>
                </a>
                <a href="/services/seo-migration" class="mega-link">
                  <strong>SEO Migration</strong>
                  <span>Redesign or replatform without losing traffic</span>
                </a>
              </div>
              <div>
                <div class="mega-col-title">AI Search & Growth</div>
                <a href="/services/ai-search-optimisation" class="mega-link">
                  <strong>AI Search Optimisation</strong>
                  <span>Google AI Overviews, ChatGPT & Gemini (AEO/GEO)</span>
                </a>
                <a href="/services/content-strategy" class="mega-link">
                  <strong>Content Strategy</strong>
                  <span>Topic clusters & briefs that support money pages</span>
                </a>
                <a href="/services/paid-ads-social" class="mega-link">
                  <strong>Google & Meta Ads</strong>
                  <span>High-intent PPC & GA4 conversion tracking</span>
                </a>
              </div>
              <div>
                <div class="mega-col-title">Local SEO</div>
                <a href="/services/local-seo" class="mega-link">
                  <strong>Local SEO</strong>
                  <span>Google Map Pack & service-area pages</span>
                </a>
                <a href="/services/google-business-profile" class="mega-link">
                  <strong>Google Business Profile</strong>
                  <span>Profile tuning, posts, reviews & calls</span>
                </a>
                <a href="/services/on-page-seo" class="mega-link">
                  <strong>On-Page SEO</strong>
                  <span>Intent mapping, headings, CTR & links</span>
                </a>
                <a href="/services/off-page-seo" class="mega-link">
                  <strong>Off-Page SEO</strong>
                  <span>Clean citations, white-hat links & entities</span>
                </a>
              </div>
            </div>
            <div class="mega-footer">
              <span>Not sure where to start? Every engagement begins with a manual SEO audit.</span>
              <a href="/services">View all 15 services →</a>
            </div>
          </div>
        </div>

        <!-- INDUSTRIES MEGA MENU -->
        <div class="nav-dropdown">
          <a href="/industries" class="dropdown-trigger ${isIndustries ? "active" : ""}">Industries ▾</a>
          <div class="mega-panel mega-industries" role="menu">
            <div class="mega-cols-2">
              <div>
                <div class="mega-col-title">Online Stores & B2B</div>
                <a href="/industries/fashion-apparel" class="mega-link">
                  <strong>Fashion & Apparel</strong>
                  <span>Size/color filters & seasonal collections</span>
                </a>
                <a href="/industries/beauty-skincare" class="mega-link">
                  <strong>Beauty & Skincare</strong>
                  <span>Ingredient hubs, concerns & D2C guides</span>
                </a>
                <a href="/industries/health-wellness" class="mega-link">
                  <strong>Health & Wellness</strong>
                  <span>E-E-A-T trust signals & careful claims</span>
                </a>
                <a href="/industries/electronics-smart-home" class="mega-link">
                  <strong>Electronics & Smart Home</strong>
                  <span>Spec tables, lighting & automation niches</span>
                </a>
                <a href="/industries/manufacturing-b2b" class="mega-link">
                  <strong>Manufacturing & B2B</strong>
                  <span>Catalog indexing & direct RFQ capture</span>
                </a>
              </div>
              <div>
                <div class="mega-col-title">Local & Service Businesses</div>
                <a href="/industries/clinics-dental" class="mega-link">
                  <strong>Clinics & Dental</strong>
                  <span>Treatment pages, Map Pack & patient reviews</span>
                </a>
                <a href="/industries/home-improvement" class="mega-link">
                  <strong>Home Improvement & Interiors</strong>
                  <span>Service-area pages & quote-ready calls</span>
                </a>
                <a href="/industries/real-estate" class="mega-link">
                  <strong>Real Estate</strong>
                  <span>Suburb/corridor pages & buyer visibility</span>
                </a>
                <a href="/industries/ndis-providers" class="mega-link">
                  <strong>NDIS & Care Providers</strong>
                  <span>SIL, SDA, suburb pages & compliant reviews</span>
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
                <div class="mega-col-title">Local & Organic Proof</div>
                <a href="/case-studies/local-gbp-growth" class="mega-link">
                  <strong>Local Service Brand (GBP)</strong>
                  <span>4,247 actions (+149% YoY) & 1,284 calls</span>
                </a>
                <a href="/case-studies/organic-click-scale" class="mega-link">
                  <strong>Commercial Organic Scale</strong>
                  <span>54.2K clicks (11x scale) at 9.1% CTR</span>
                </a>
              </div>
              <div>
                <div class="mega-col-title">Niche & B2B Growth</div>
                <a href="/case-studies/home-automation-growth" class="mega-link">
                  <strong>Smart Home & Automation</strong>
                  <span>+1,107% GA4 user surge & +956% sessions</span>
                </a>
                <a href="/case-studies/b2b-manufacturing-seo" class="mega-link">
                  <strong>B2B Manufacturing & AI</strong>
                  <span>3.3K users / 17K events & 214K AI impr.</span>
                </a>
              </div>
            </div>
            <div class="mega-footer">
              <span>Inspect all 23 NDA-verified GSC, GA4 & Google Business Profile screenshots.</span>
              <a href="/case-studies">All case studies & proof →</a>
            </div>
          </div>
        </div>

        <!-- FOR AGENCIES MEGA MENU -->
        <div class="nav-dropdown">
          <a href="/white-label-seo" class="dropdown-trigger ${isAgencies ? "active" : ""}">For Agencies ▾</a>
          <div class="mega-panel mega-agencies" role="menu">
            <div class="mega-cols-2">
              <div>
                <div class="mega-col-title">White-Label SEO</div>
                <a href="/white-label-seo" class="mega-link">
                  <strong>White-Label SEO</strong>
                  <span>Unbranded SEO delivered under your agency name</span>
                </a>
                <a href="/white-label-ecommerce-seo" class="mega-link">
                  <strong>White-Label E-commerce SEO</strong>
                  <span>Shopify, WooCommerce & catalog delivery</span>
                </a>
                <a href="/white-label-local-seo" class="mega-link">
                  <strong>White-Label Local SEO</strong>
                  <span>GBP, citations & location pages for clients</span>
                </a>
              </div>
              <div>
                <div class="mega-col-title">How Partnering Works</div>
                <a href="/white-label-seo#partner-process" class="mega-link">
                  <strong>4-Step Partner Process</strong>
                  <span>Brief, audit, monthly execution & work log</span>
                </a>
                <a href="/white-label-seo#unbranded-nda" class="mega-link">
                  <strong>Unbranded Reports & NDA</strong>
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
          <span>Services (15)</span><span>▾</span>
        </button>
        <div class="mobile-acc-panel" id="mobServices">
          <a href="/services" class="sub-link">All SEO Services</a>
          <a href="/services/ecommerce-seo" class="sub-link">E-commerce SEO</a>
          <a href="/services/shopify-seo" class="sub-link">Shopify SEO</a>
          <a href="/services/woocommerce-seo" class="sub-link">WooCommerce SEO</a>
          <a href="/services/seo-audit" class="sub-link">SEO Audit</a>
          <a href="/services/traffic-drop-recovery" class="sub-link">Traffic Drop Recovery</a>
          <a href="/services/technical-seo" class="sub-link">Technical SEO</a>
          <a href="/services/core-web-vitals" class="sub-link">Core Web Vitals</a>
          <a href="/services/seo-migration" class="sub-link">SEO Migration</a>
          <a href="/services/ai-search-optimisation" class="sub-link">AI Search Optimisation (AEO/GEO)</a>
          <a href="/services/content-strategy" class="sub-link">Content Strategy</a>
          <a href="/services/local-seo" class="sub-link">Local SEO</a>
          <a href="/services/google-business-profile" class="sub-link">Google Business Profile</a>
          <a href="/services/on-page-seo" class="sub-link">On-Page SEO</a>
          <a href="/services/off-page-seo" class="sub-link">Off-Page SEO</a>
          <a href="/services/paid-ads-social" class="sub-link">Google & Meta Ads</a>
        </div>
      </div>

      <div class="mobile-drawer-group">
        <button type="button" class="mobile-acc-btn" data-mobile-acc="mobIndustries">
          <span>Industries</span><span>▾</span>
        </button>
        <div class="mobile-acc-panel" id="mobIndustries">
          <a href="/industries" class="sub-link">All Industries</a>
          <a href="/industries/fashion-apparel" class="sub-link">Fashion & Apparel</a>
          <a href="/industries/beauty-skincare" class="sub-link">Beauty & Skincare</a>
          <a href="/industries/health-wellness" class="sub-link">Health & Wellness</a>
          <a href="/industries/electronics-smart-home" class="sub-link">Electronics & Smart Home</a>
          <a href="/industries/manufacturing-b2b" class="sub-link">Manufacturing & B2B</a>
          <a href="/industries/clinics-dental" class="sub-link">Clinics & Dental</a>
          <a href="/industries/home-improvement" class="sub-link">Home Improvement</a>
          <a href="/industries/real-estate" class="sub-link">Real Estate</a>
          <a href="/industries/ndis-providers" class="sub-link">NDIS & Care Providers</a>
        </div>
      </div>

      <div class="mobile-drawer-group">
        <button type="button" class="mobile-acc-btn" data-mobile-acc="mobCases">
          <span>Case Studies & Agencies</span><span>▾</span>
        </button>
        <div class="mobile-acc-panel" id="mobCases">
          <a href="/case-studies" class="sub-link">All Case Studies & 23 Dashboards</a>
          <a href="/case-studies/local-gbp-growth" class="sub-link">Local GBP Growth (+149%)</a>
          <a href="/case-studies/organic-click-scale" class="sub-link">Organic Click Scale (54.2K)</a>
          <a href="/case-studies/home-automation-growth" class="sub-link">Smart Home (+1,107% Users)</a>
          <a href="/case-studies/b2b-manufacturing-seo" class="sub-link">B2B Manufacturing & AI</a>
          <a href="/white-label-seo" class="sub-link">White-Label SEO for Agencies</a>
          <a href="/locations" class="sub-link">Locations (India & Global)</a>
        </div>
      </div>

      <div class="mobile-drawer-cta">
        <a href="${SITE_CONFIG.phoneHref}" class="btn btn-outline btn-sm">Call Now</a>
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
            Turning search into measurable leads & revenue. Technical SEO, E-commerce SEO, Google Maps, and AI Search (AEO/GEO) for businesses across India and worldwide.
          </p>
          <a href="/free-seo-audit" style="color: #34d399; font-weight: 700; font-size: 0.85rem;">Request a free SEO audit →</a>
        </div>

        <div class="footer-col">
          <h4>SEO Services</h4>
          <ul>
            <li><a href="/services/ecommerce-seo">E-commerce SEO</a></li>
            <li><a href="/services/shopify-seo">Shopify SEO</a></li>
            <li><a href="/services/seo-audit">SEO Audit</a></li>
            <li><a href="/services/ai-search-optimisation">AI Search (AEO/GEO)</a></li>
            <li><a href="/services/technical-seo">Technical SEO</a></li>
            <li><a href="/services/local-seo">Local SEO</a></li>
            <li><a href="/services">All 15 services</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Industries</h4>
          <ul>
            <li><a href="/industries/fashion-apparel">Fashion & Apparel</a></li>
            <li><a href="/industries/beauty-skincare">Beauty & Skincare</a></li>
            <li><a href="/industries/health-wellness">Health & Wellness</a></li>
            <li><a href="/industries/electronics-smart-home">Electronics & Smart Home</a></li>
            <li><a href="/industries/manufacturing-b2b">Manufacturing & B2B</a></li>
            <li><a href="/industries/clinics-dental">Clinics & Dental</a></li>
            <li><a href="/industries/home-improvement">Home Improvement</a></li>
            <li><a href="/industries/real-estate">Real Estate</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Explore & Agencies</h4>
          <ul>
            <li><a href="/about">About</a></li>
            <li><a href="/case-studies">Case Studies (23 Proof)</a></li>
            <li><a href="/blog">Blog & SEO Guides</a></li>
            <li><a href="/free-seo-audit">Free SEO Audit</a></li>
            <li><a href="/white-label-seo">White-Label SEO</a></li>
            <li><a href="/white-label-ecommerce-seo">White-Label E-commerce</a></li>
            <li><a href="/white-label-local-seo">White-Label Local SEO</a></li>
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
          <h4>Contact & Profiles</h4>
          <ul>
            <li><a href="mailto:${SITE_CONFIG.email}">${SITE_CONFIG.email}</a></li>
            <li><a href="${SITE_CONFIG.phoneHref}">${SITE_CONFIG.phoneDisplay}</a></li>
            <li><a href="${waAuditUrl}" target="_blank" rel="noopener noreferrer">Message on WhatsApp</a></li>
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
  <div class="floating-dock" aria-label="Quick Contact Actions">
    <button type="button" class="float-top" id="backToTopBtn" aria-label="Back to top">↑</button>
    <a href="${waAuditUrl}" target="_blank" rel="noopener noreferrer" class="float-wa" aria-label="Chat on WhatsApp">
      <span>Free Audit on WhatsApp</span> →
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
