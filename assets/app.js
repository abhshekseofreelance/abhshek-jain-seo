document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Drawer
  document.addEventListener('click', (e) => {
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
          item.style.display = (target === 'all' || cats.includes(target)) ? '' : 'none';
        });
      });
    });
  }

  // 3. Proof Carousel Controls
  document.querySelectorAll('[data-carousel-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-carousel-target');
      const dir = Number(btn.getAttribute('data-carousel-dir') || 1);
      const track = document.getElementById(id);
      if (track) {
        track.scrollBy({ left: dir * 450, behavior: 'smooth' });
      }
    });
  });

  // 4. Analytics Screenshot Lightbox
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

  // 5. Contact Page Free Audit Builder
  const auditForm = document.getElementById('auditRequestForm');
  if (auditForm) {
    const buildSummary = () => {
      const name = (document.getElementById('clientName')?.value || '').trim();
      const website = (document.getElementById('clientWebsite')?.value || '').trim();
      const service = (document.getElementById('clientService')?.value || 'Full SEO Audit').trim();
      const location = (document.getElementById('clientLocation')?.value || '').trim();
      const notes = (document.getElementById('clientNotes')?.value || '').trim();

      return [
        `Hi Abhishek, I'd like to request a Free 15-Minute SEO Audit.`,
        name ? `• Name: ${name}` : '',
        website ? `• Website / Profile: ${website}` : '',
        `• Primary Focus: ${service}`,
        location ? `• Target Location: ${location}` : '',
        notes ? `• Goals / Notes: ${notes}` : ''
      ].filter(Boolean).join('\n');
    };

    auditForm.addEventListener('submit', (e) => {
      e.preventDefault();
      window.open(`https://wa.me/919873776693?text=${encodeURIComponent(buildSummary())}`, '_blank', 'noopener,noreferrer');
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

  // 6. Blog Sidebar Enquiry Form
  const blogSidebarForm = document.getElementById('blogSidebarForm');
  if (blogSidebarForm) {
    const articleTitle = document.body.getAttribute('data-article-title') || document.title;

    const buildBlogSummary = () => {
      const name = (document.getElementById('sidebarName')?.value || '').trim();
      const contact = (document.getElementById('sidebarContact')?.value || '').trim();
      const website = (document.getElementById('sidebarWebsite')?.value || '').trim();
      const goal = (document.getElementById('sidebarGoal')?.value || 'Monthly SEO Retainer').trim();

      return [
        `Hi Abhishek, I read "${articleTitle}" and would like to discuss SEO for my business.`,
        name ? `• Name: ${name}` : '',
        contact ? `• Phone / Email: ${contact}` : '',
        website ? `• Website / Profile: ${website}` : '',
        `• Primary Goal: ${goal}`
      ].filter(Boolean).join('\n');
    };

    blogSidebarForm.addEventListener('submit', (e) => {
      e.preventDefault();
      window.open(`https://wa.me/919873776693?text=${encodeURIComponent(buildBlogSummary())}`, '_blank', 'noopener,noreferrer');
    });

    const sidebarEmailBtn = document.getElementById('sidebarEmailBtn');
    if (sidebarEmailBtn) {
      sidebarEmailBtn.addEventListener('click', () => {
        const subject = encodeURIComponent(`SEO Enquiry: ${articleTitle}`);
        const body = encodeURIComponent(buildBlogSummary());
        window.location.href = `mailto:abhijain9873776693@gmail.com?subject=${subject}&body=${body}`;
      });
    }
  }
});
