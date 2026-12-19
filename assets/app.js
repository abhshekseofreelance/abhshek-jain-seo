document.addEventListener('DOMContentLoaded', () => {
  const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/abhijain9873776693@gmail.com';

  // 1. Mobile Navigation Drawer + Mobile Accordions
  document.addEventListener('click', (e) => {
    const accBtn = e.target.closest('[data-mobile-acc]');
    if (accBtn) {
      const targetId = accBtn.getAttribute('data-mobile-acc');
      const panel = document.getElementById(targetId);
      if (panel) panel.classList.toggle('open');
      return;
    }

    const toggleBtn = e.target.closest('#mobileToggle');
    const drawer = document.getElementById('mobileDrawer');
    if (toggleBtn && drawer) {
      const isOpen = drawer.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.textContent = isOpen ? '✕' : '☰';
      return;
    }
    if (drawer && drawer.classList.contains('open') && e.target.closest('#mobileDrawer a')) {
      drawer.classList.remove('open');
      const btn = document.getElementById('mobileToggle');
      if (btn) {
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = '☰';
      }
    }
  });

  // 2. Scroll Progress Bar & Back-to-Top Button
  const progressBar = document.getElementById('scrollProgress');
  const topBtn = document.getElementById('backToTopBtn');
  const updateScrollUI = () => {
    const doc = document.documentElement;
    const scrollTop = window.scrollY || doc.scrollTop;
    const maxScroll = Math.max(1, doc.scrollHeight - doc.clientHeight);
    if (progressBar) {
      progressBar.style.width = `${Math.min(100, (scrollTop / maxScroll) * 100)}%`;
    }
    if (topBtn) {
      topBtn.classList.toggle('visible', scrollTop > 420);
    }
  };
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();
  if (topBtn) {
    topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // 3. Scroll-Reveal Observer & Animated KPI Counters
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach((el) => revObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('revealed'));
  }

  const counterEls = document.querySelectorAll('[data-count-to]');
  const animateCounter = (el) => {
    const end = parseFloat(el.getAttribute('data-count-to'));
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 900;
    const startTime = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = end * eased;
      el.textContent = (decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString('en-US')) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window && counterEls.length) {
    const cntObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });
    counterEls.forEach((el) => cntObs.observe(el));
  }

  // 4. Interactive Channel Growth Showcase Tabs
  const tabBtns = document.querySelectorAll('[data-channel-tab]');
  if (tabBtns.length) {
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-channel-tab');
        tabBtns.forEach((b) => b.classList.toggle('active', b === btn));
        document.querySelectorAll('[data-channel-panel]').forEach((panel) => {
          panel.classList.toggle('active', panel.getAttribute('data-channel-panel') === target);
        });
      });
    });
  }

  // 5. Interactive SEO Strategy & Audit Planner Widget
  const plannerRoot = document.getElementById('seoPlannerWidget');
  if (plannerRoot) {
    const state = { type: 'local', market: 'city', site: 'existing' };
    const plans = {
      local: {
        title: 'Local Maps & High-Intent Service SEO Plan',
        focus: 'Local SEO & Google Maps',
        timeline: 'Quick GBP wins in 4–8 weeks · Organic compounding in 3–4 months',
        items: [
          'Full Google Business Profile audit: primary/secondary categories, custom services & policy hygiene',
          'NAP consistency cleanup across Justdial, Sulekha, IndiaMART & local citations',
          'Dedicated high-converting service + locality landing pages with click-to-call CTAs',
          'LocalBusiness & FAQ JSON-LD schema so Google Maps & AI Overviews surface your profile cleanly'
        ]
      },
      b2b: {
        title: 'B2B, Industrial & Pan-India Lead Generation SEO Plan',
        focus: 'Technical SEO',
        timeline: 'Technical indexing gains in 4–6 weeks · Qualified B2B leads in 3–6 months',
        items: [
          'Screaming Frog & Search Console crawl audit fixing duplicate URLs, thin product pages & canonicals',
          'Commercial buyer-intent keyword mapping across product/service categories',
          'Core Web Vitals speed tuning, clean internal linking hubs & authoritative B2B content',
          'Entity optimization & structured schema to capture B2B buyer research in Google AI Overviews'
        ]
      },
      ecom: {
        title: 'E-Commerce & D2C Organic Scale SEO Plan',
        focus: 'E-commerce SEO',
        timeline: 'Crawl & category gains in 4–8 weeks · Compounding organic orders in 3–6 months',
        items: [
          'Faceted filter & parameter crawl-budget cleanup so Google indexes money categories first',
          'Category & product page title/meta CTR upgrades with validated Product & FAQ schema',
          'Mobile page speed & image compression tuning for 4G/5G shoppers',
          'GA4 e-commerce event tracking paired with high-intent buyer comparison guides'
        ]
      },
      saas: {
        title: 'SaaS, Startup & Global AEO/GEO Growth Plan',
        focus: 'AI Search Optimisation (AEO/GEO)',
        timeline: 'Technical & indexing fixes in 3–6 weeks · High-intent demos in 3–6 months',
        items: [
          'Technical rendering & crawlability audit for WordPress, Webflow, React & Next.js stacks',
          'Bottom-of-funnel comparison, use-case & integration landing page architecture',
          'Answer-first formatting, entity alignment & schema built for AI Overviews, ChatGPT & Gemini',
          'International targeting (hreflang / regional SERP intent) & full GA4 conversion tracking'
        ]
      }
    };

    const marketLabels = {
      city: 'Single City / Metro Focus',
      india: 'Pan-India Multi-City Focus',
      global: 'International / Worldwide Focus'
    };

    const siteAddons = {
      existing: 'Priority #1: Run a Screaming Frog + Search Console diagnostic to unlock hidden gains on existing URLs first.',
      new: 'Priority #1: Build a clean URL architecture, XML sitemap, schema foundation & fast mobile templates from day one.',
      dropped: 'Priority #1: Diagnose indexing drops, redirect chains, Core Web Vitals & recent core/local algorithm shifts immediately.'
    };

    const renderPlan = () => {
      const p = plans[state.type];
      const outTitle = document.getElementById('plannerOutTitle');
      const outMeta = document.getElementById('plannerOutMeta');
      const outList = document.getElementById('plannerOutList');
      const auditBtn = document.getElementById('plannerAuditBtn');
      if (outTitle) outTitle.textContent = p.title;
      if (outMeta) outMeta.textContent = `${marketLabels[state.market]} · ${p.timeline}`;
      if (outList) {
        const allItems = [siteAddons[state.site], ...p.items];
        outList.innerHTML = allItems
          .map((item) => `<li><span class="check-icon">&#10003;</span><span>${item}</span></li>`)
          .join('');
      }
      if (auditBtn) {
        const params = new URLSearchParams({
          service: p.focus,
          market: marketLabels[state.market]
        });
        auditBtn.href = `/free-seo-audit?${params.toString()}`;
      }
    };

    plannerRoot.querySelectorAll('.planner-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.getAttribute('data-plan-group');
        const val = btn.getAttribute('data-plan-val');
        state[group] = val;
        plannerRoot.querySelectorAll(`.planner-opt[data-plan-group="${group}"]`).forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        renderPlan();
      });
    });
    renderPlan();
  }

  // 6. Results, Blog & Locations Category / Live Search Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterItems = document.querySelectorAll('[data-category]');
  const locSearch = document.getElementById('locationSearchInput');

  const applyFilters = () => {
    const activeBtn = document.querySelector('.filter-btn.active');
    const target = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
    const query = (locSearch ? locSearch.value : '').trim().toLowerCase();

    filterItems.forEach((item) => {
      const cats = (item.getAttribute('data-category') || '').split(' ');
      const catMatch = target === 'all' || cats.includes(target);
      const textMatch = !query || item.textContent.toLowerCase().includes(query);
      item.style.display = (catMatch && textMatch) ? '' : 'none';
    });
  };

  if (filterBtns.length && filterItems.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        applyFilters();
      });
    });
  }
  if (locSearch) {
    locSearch.addEventListener('input', applyFilters);
  }

  // 7. Proof Carousel Controls
  document.querySelectorAll('[data-carousel-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-carousel-target');
      const dir = Number(btn.getAttribute('data-carousel-dir') || 1);
      const track = document.getElementById(id);
      if (track) track.scrollBy({ left: dir * 440, behavior: 'smooth' });
    });
  });

  // 8. Analytics Screenshot Lightbox
  const lightbox = document.getElementById('shotLightbox');
  const lbImg = document.getElementById('lbImg');
  const lbTitle = document.getElementById('lbTitle');
  const lbClose = document.getElementById('lbClose');

  if (lightbox && lbImg && lbTitle) {
    document.querySelectorAll('.shot-frame img').forEach((img) => {
      img.addEventListener('click', () => {
        const card = img.closest('.shot-card') || img.closest('.channel-shot-box');
        const titleEl = card ? card.querySelector('.shot-title') : null;
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lbTitle.textContent = titleEl ? titleEl.textContent : img.alt;
        lightbox.classList.add('open');
      });
    });

    const closeLb = () => {
      lightbox.classList.remove('open');
      lbImg.src = '';
    };

    if (lbClose) lbClose.addEventListener('click', closeLb);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLb(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLb();
    });
  }

  // 9. Direct Background Email Sender (No Gmail / mailto: redirect)
  async function sendDirectEnquiry({ form, fields, subject, replyTo, statusEl, submitBtn }) {
    const honey = form.querySelector('input[name="_honey"]');
    if (honey && honey.value.trim() !== '') return;

    const originalLabel = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.classList.add('is-loading');
    submitBtn.innerHTML = 'Sending Enquiry...';

    if (statusEl) {
      statusEl.className = 'form-status loading';
      statusEl.textContent = 'Sending your enquiry directly to Abhishek Jain...';
    }

    const payload = {
      _subject: subject,
      _template: 'table',
      _captcha: 'false',
      ...(replyTo ? { _replyto: replyTo } : {}),
      ...fields,
      'Submitted From': window.location.href
    };

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Unable to send enquiry right now.');
      }

      form.reset();
      if (statusEl) {
        statusEl.className = 'form-status success';
        statusEl.innerHTML = '<strong>Enquiry sent!</strong> Thank you — Abhishek Jain has received your details and will reply within 24 hours.';
      }
      if (window.dataLayer) {
        window.dataLayer.push({ event: 'enquiry_submitted', form_id: form.id });
      }
    } catch (err) {
      if (statusEl) {
        statusEl.className = 'form-status error';
        statusEl.innerHTML = 'Could not send right now. Please check your connection and try again, or call <a href="tel:+919873776693" style="text-decoration:underline;font-weight:700;">+91 98737 76693</a>.';
      }
    } finally {
      submitBtn.disabled = false;
      submitBtn.classList.remove('is-loading');
      submitBtn.innerHTML = originalLabel;
    }
  }

  // Main Enquiry & Free Audit Form (#auditRequestForm)
  const auditForm = document.getElementById('auditRequestForm');
  if (auditForm) {
    const urlParams = new URLSearchParams(window.location.search);
    const presetService = urlParams.get('service');
    const presetMarket = urlParams.get('market');
    const serviceSel = document.getElementById('clientService');
    const locationInp = document.getElementById('clientLocation');
    if (presetService && serviceSel) {
      for (const opt of serviceSel.options) {
        if (opt.value.toLowerCase().includes(presetService.toLowerCase())) {
          serviceSel.value = opt.value;
          break;
        }
      }
    }
    if (presetMarket && locationInp && !locationInp.value) {
      locationInp.value = presetMarket;
    }

    auditForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!auditForm.reportValidity()) return;

      const name = (document.getElementById('clientName')?.value || '').trim();
      const email = (document.getElementById('clientEmail')?.value || '').trim();
      const phone = (document.getElementById('clientPhone')?.value || '').trim();
      const website = (document.getElementById('clientWebsite')?.value || '').trim();
      const service = (document.getElementById('clientService')?.value || 'Manual SEO Audit').trim();
      const location = (document.getElementById('clientLocation')?.value || '').trim();
      const notes = (document.getElementById('clientNotes')?.value || '').trim();

      const statusEl = document.getElementById('auditFormStatus');
      const submitBtn = auditForm.querySelector('button[type="submit"]');

      sendDirectEnquiry({
        form: auditForm,
        subject: `New SEO Enquiry (${service}) — ${name}`,
        replyTo: email,
        fields: {
          Name: name,
          Email: email,
          Phone: phone || 'Not provided',
          'Website / GBP': website,
          Service: service,
          'Target Market / City': location || 'Not specified',
          'Goals / Notes': notes || 'None'
        },
        statusEl,
        submitBtn
      });
    });
  }

  // 10. Blog Sidebar Direct Enquiry Form
  const blogSidebarForm = document.getElementById('blogSidebarForm');
  if (blogSidebarForm) {
    const articleTitle = document.body.getAttribute('data-article-title') || document.title;

    blogSidebarForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!blogSidebarForm.reportValidity()) return;

      const name = (document.getElementById('sidebarName')?.value || '').trim();
      const email = (document.getElementById('sidebarEmail')?.value || '').trim();
      const phone = (document.getElementById('sidebarPhone')?.value || '').trim();
      const website = (document.getElementById('sidebarWebsite')?.value || '').trim();
      const goal = (document.getElementById('sidebarGoal')?.value || 'Technical SEO').trim();

      const statusEl = document.getElementById('sidebarFormStatus');
      const submitBtn = blogSidebarForm.querySelector('button[type="submit"]');

      sendDirectEnquiry({
        form: blogSidebarForm,
        subject: `Blog SEO Enquiry (${goal}) — ${name}`,
        replyTo: email,
        fields: {
          Name: name,
          Email: email,
          Phone: phone || 'Not provided',
          'Website / GBP': website || 'Not provided',
          'Primary Service': goal,
          Article: articleTitle
        },
        statusEl,
        submitBtn
      });
    });
  }
});
