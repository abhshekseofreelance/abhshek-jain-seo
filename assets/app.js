document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Drawer (supports dynamically injected shared header)
  document.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('#mobileToggle');
    const drawer = document.getElementById('mobileDrawer');
    if (toggleBtn && drawer) {
      const isOpen = drawer.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.textContent = isOpen ? '✕' : '☰';
    }
  });

  // 2. Results & Blog Category Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterItems = document.querySelectorAll('[data-category]');
  if (filterBtns.length && filterItems.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.getAttribute('data-filter');
        filterItems.forEach((item) => {
          const cats = (item.getAttribute('data-category') || '').split(' ');
          if (target === 'all' || cats.includes(target)) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // 3. Screenshot Lightbox Zoom
  const lightbox = document.getElementById('shotLightbox');
  const lbImg = document.getElementById('lbImg');
  const lbTitle = document.getElementById('lbTitle');
  const lbClose = document.getElementById('lbClose');

  if (lightbox && lbImg && lbTitle) {
    document.querySelectorAll('.shot-frame img').forEach((img) => {
      img.addEventListener('click', () => {
        const card = img.closest('.shot-card');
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
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLb();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLb();
    });
  }

  // 4. Interactive Free SEO Audit Request Form (Contact Page)
  const auditForm = document.getElementById('auditRequestForm');
  if (auditForm) {
    const buildSummary = () => {
      const name = (document.getElementById('clientName')?.value || '').trim();
      const website = (document.getElementById('clientWebsite')?.value || '').trim();
      const service = (document.getElementById('clientService')?.value || 'Blog-Led SEO & Growth Audit').trim();
      const location = (document.getElementById('clientLocation')?.value || '').trim();
      const notes = (document.getElementById('clientNotes')?.value || '').trim();

      return [
        `Hi Abhishek, I'd like to request a Free 15-Minute SEO & Growth Audit.`,
        name ? `• Name: ${name}` : '',
        website ? `• Website / Profile: ${website}` : '',
        `• Primary Focus: ${service}`,
        location ? `• Target City / Market: ${location}` : '',
        notes ? `• Goals / Notes: ${notes}` : ''
      ].filter(Boolean).join('\n');
    };

    auditForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = encodeURIComponent(buildSummary());
      window.open(`https://wa.me/919873776693?text=${msg}`, '_blank', 'noopener,noreferrer');
    });

    const emailBtn = document.getElementById('sendEmailAudit');
    if (emailBtn) {
      emailBtn.addEventListener('click', () => {
        const subject = encodeURIComponent('Free 15-Min SEO Audit Request');
        const body = encodeURIComponent(buildSummary());
        window.location.href = `mailto:abhijain9873776693@gmail.com?subject=${subject}&body=${body}`;
      });
    }
  }

  // 5. Sticky Sidebar Blog Enquiry Form
  const blogSidebarForm = document.getElementById('blogSidebarForm');
  if (blogSidebarForm) {
    const articleTitle = document.body.getAttribute('data-article-title') || document.title;

    const buildBlogSummary = () => {
      const name = (document.getElementById('sidebarName')?.value || '').trim();
      const contact = (document.getElementById('sidebarContact')?.value || '').trim();
      const website = (document.getElementById('sidebarWebsite')?.value || '').trim();
      const goal = (document.getElementById('sidebarGoal')?.value || 'Blog Traffic & Organic SEO Growth').trim();

      return [
        `Hi Abhishek, I read "${articleTitle}" on your SEO blog and want to discuss my site.`,
        name ? `• Name: ${name}` : '',
        contact ? `• Phone / Email: ${contact}` : '',
        website ? `• Website URL: ${website}` : '',
        `• Growth Goal: ${goal}`
      ].filter(Boolean).join('\n');
    };

    blogSidebarForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = encodeURIComponent(buildBlogSummary());
      window.open(`https://wa.me/919873776693?text=${msg}`, '_blank', 'noopener,noreferrer');
    });

    const sidebarEmailBtn = document.getElementById('sidebarEmailBtn');
    if (sidebarEmailBtn) {
      sidebarEmailBtn.addEventListener('click', () => {
        const subject = encodeURIComponent(`SEO Enquiry from Blog: ${articleTitle}`);
        const body = encodeURIComponent(buildBlogSummary());
        window.location.href = `mailto:abhijain9873776693@gmail.com?subject=${subject}&body=${body}`;
      });
    }
  }
});
