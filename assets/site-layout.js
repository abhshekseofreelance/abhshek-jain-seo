
/* =================================
   HEADER FULL LOGO - BLACK TEXT
================================= */

.nav .brand-full {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.header-full-logo {
  display: block;
  width: 280px;
  height: auto;
  object-fit: contain;
  border: none;
  box-shadow: none;
  border-radius: 0;
}

/* =================================
   FOOTER FULL LOGO - WHITE TEXT
================================= */

.footer-brand {
  display: inline-flex;
  align-items: center;
  margin-bottom: 16px;
}

.footer-full-logo {
  display: block;
  width: 280px;
  height: auto;
  object-fit: contain;
  border: none;
  box-shadow: none;
  border-radius: 0;
}

/* Remove separate HTML branding text */

.brand-full .brand-text-wrap {
  display: none !important;
}

/* =================================
   RESPONSIVE
================================= */

@media (max-width: 768px) {
  .header-full-logo {
    width: 220px;
  }

  .footer-full-logo {
    width: 240px;
  }
}

@media (max-width: 380px) {
  .header-full-logo {
    width: 185px;
  }
}
