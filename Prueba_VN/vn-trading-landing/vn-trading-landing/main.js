/* ==========================================================================
   VN TRADING AND LOGISTICS, LLC — Interaction, Motion & Bilingual Engine
   Zero external dependencies | 60fps GPU-composited animations
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Official Bilingual Dictionary (100% Faithful to Corporate Profile)
     ------------------------------------------------------------------------ */
  const I18N = {
    es: {
      page_title: 'VN Trading and Logistics, LLC — Procura Internacional, Corretaje y Logística Industrial',
      nav_about: 'Quiénes Somos',
      nav_services: 'Servicios',
      nav_purpose: 'Misión y Visión',
      nav_values: 'Valores',
      nav_cta: 'Solicitar Cotización',

      hero_eyebrow: 'VN TRADING AND LOGISTICS, LLC  ·  LAS AMÉRICAS',
      hero_line_1: 'Procura Internacional,',
      hero_line_2: 'Corretaje y Logística',
      hero_line_3: 'Industrial.',
      hero_lead:
        'Actuamos como el enlace estratégico entre fabricantes globales y operaciones industriales, garantizando el abastecimiento oportuno, competitivo y seguro de insumos críticos.',
      hero_cta_primary: 'Solicitar Cotización',
      hero_cta_secondary: 'Explorar Servicios',
      pillar_1: 'Procura & Brokerage Global',
      pillar_2: 'Repuestos & Materia Prima',
      pillar_3: 'Logística Aérea & Marítima',
      scroll_label: 'Desplazar',

      ticker_1: 'Procura Internacional',
      ticker_2: 'Corretaje (Brokerage) Industrial',
      ticker_3: 'Repuestos y Componentes Críticos',
      ticker_4: 'Abastecimiento de Materia Prima',
      ticker_5: 'Fletes Aéreos y Marítimos',
      ticker_6: 'Consolidación de Carga',

      about_eyebrow: '01 / Perfil Comercial',
      about_title: 'Continuidad operativa sin interrupciones para su planta.',
      about_p1:
        'VN Trading and Logistics, LLC es una empresa especializada en el corretaje (brokerage), procura internacional y gestión logística integral de repuestos, componentes y materia prima para el sector industrial en general.',
      about_p2:
        'Actuamos como el enlace estratégico entre fabricantes globales y operaciones industriales, optimizando cada eslabón de la cadena de suministro. Gracias a nuestra red internacional de proveedores y operadores logísticos, garantizamos el abastecimiento oportuno, competitivo y seguro de insumos críticos, permitiendo que las plantas y empresas mantengan su continuidad operativa sin interrupciones.',
      about_meta_1_label: 'Cobertura Estratégica',
      about_meta_1_val: 'Fabricantes Globales → América',
      about_meta_2_label: 'Especialidad',
      about_meta_2_val: 'Insumos Críticos y Cadena Integral',
      about_plaque_code: 'ENLACE INDUSTRIAL',
      about_plaque_text: 'Abastecimiento oportuno, competitivo y seguro desde el fabricante hasta su planta.',

      services_eyebrow: '02 / Nuestros Servicios Clave',
      services_title: 'Cuatro pilares que optimizan cada eslabón de su cadena.',
      services_note:
        'Desde la negociación directa con fabricantes autorizados hasta la consolidación y entrega documental de carga industrial.',

      srv_1_tag: 'PROCURA & BROKERAGE GLOBAL',
      srv_1_title: 'Procura y Corretaje (Brokerage) Industrial',
      srv_1_desc:
        'Búsqueda, evaluación y negociación directa con fabricantes y distribuidores autorizados a nivel mundial.',

      srv_2_tag: 'REPUESTOS & COMPONENTES',
      srv_2_title: 'Suministro de Repuestos y Componentes',
      srv_2_desc:
        'Abastecimiento de piezas mecánicas, eléctricas, electrónicas, hidráulicas, neumáticas y consumibles de alta rotación o difícil ubicación.',

      srv_3_tag: 'MATERIA PRIMA INDUSTRIAL',
      srv_3_title: 'Abastecimiento de Materia Prima',
      srv_3_desc:
        'Gestión de compra de insumos esenciales para líneas de producción y manufactura.',

      srv_4_tag: 'LOGÍSTICA INTERNACIONAL',
      srv_4_title: 'Logística Internacional y Consolidación',
      srv_4_desc:
        'Coordinación de fletes aéreos y marítimos, consolidación de carga, embalaje industrial y gestión documental para exportación e importación.',

      purpose_eyebrow: '03 / Propósito Corporativo',
      purpose_title: 'Precisión operativa impulsada por visión de largo plazo.',
      mission_tag: '03.1 / Misión',
      mission_heading: 'Soluciones ágiles para la continuidad productiva',
      mission_text:
        'Brindar soluciones ágiles, confiables y rentables en el suministro y logística de repuestos y materia prima industrial, conectando a nuestros clientes con los mejores fabricantes y mercados globales para garantizar la continuidad y eficiencia de sus procesos productivos.',
      vision_tag: '03.2 / Visión',
      vision_heading: 'El aliado estratégico líder en América',
      vision_text:
        'Consolidarnos como el aliado estratégico líder en procura y logística industrial en América, reconocidos por nuestra capacidad de respuesta, excelencia operativa, transparencia comercial y compromiso con el crecimiento sostenido de nuestros clientes.',
      panorama_left: 'CONSOLIDACIÓN · EMBALAJE INDUSTRIAL · EXPORTACIÓN E IMPORTACIÓN',
      panorama_right: 'VN TRADING AND LOGISTICS, LLC',

      values_eyebrow: '04 / Valores Corporativos',
      values_title: 'Principios que respaldan cada operación.',
      val_1_title: 'Agilidad y Eficiencia',
      val_1_desc: 'Entendemos el costo de una parada de planta; respondemos con rapidez y precisión.',
      val_2_title: 'Confiabilidad',
      val_2_desc: 'Cumplimos con los tiempos de entrega, especificaciones técnicas y estándares de calidad acordados.',
      val_3_title: 'Transparencia',
      val_3_desc: 'Construimos relaciones comerciales a largo plazo basadas en la ética y la claridad en cada operación.',
      val_4_title: 'Enfoque en Soluciones',
      val_4_desc: 'Nos adaptamos a los requerimientos específicos de cada industria y proyecto.',

      contact_eyebrow: '05 / Atención Directa & Cotizaciones',
      contact_title: 'Asegure hoy su abastecimiento industrial.',
      contact_lead:
        'Comparta su requerimiento de repuestos, materia prima o coordinación logística. Nuestro equipo evalúa disponibilidad global y responde con prioridad operativa.',
      contact_entity_label: 'Razón Social',
      contact_entity_val: 'VN Trading and Logistics, LLC',
      contact_scope_label: 'Alcance Operativo',
      contact_scope_val: 'Procura Global · Logística Aérea y Marítima · Las Américas',
      contact_priority_label: 'Atención de Emergencias',
      contact_priority_val: 'Respuesta ágil para paradas de planta y piezas de difícil ubicación',

      form_name: 'Nombre completo',
      form_name_ph: 'Ej. Carlos Mendoza',
      form_company: 'Empresa / Planta',
      form_company_ph: 'Ej. Industrias del Pacífico',
      form_email: 'Correo corporativo',
      form_email_ph: 'nombre@empresa.com',
      form_phone: 'Teléfono / WhatsApp',
      form_service: 'Tipo de requerimiento',
      form_srv_1: 'Procura y Corretaje (Brokerage) Industrial',
      form_srv_2: 'Suministro de Repuestos y Componentes',
      form_srv_3: 'Abastecimiento de Materia Prima',
      form_srv_4: 'Logística Internacional y Consolidación',
      form_details: 'Especificaciones, Part Number o urgencia',
      form_details_ph: 'Indique fabricante, número de parte, cantidades o destino de entrega...',
      form_note: 'Sin compromiso · Confidencialidad comercial garantizada',
      form_submit: 'Preparar Solicitud',

      success_badge: 'Solicitud Lista para Envío',
      success_title: 'Resumen de cotización generado',
      success_copy: 'Copiar resumen',
      success_copied: '¡Copiado!',
      success_email: 'Enviar por correo',
      success_reset: 'Nueva consulta',

      footer_tagline: 'Procura Internacional, Corretaje (Brokerage) y Logística Industrial. Enlace estratégico entre fabricantes globales y su operación.',
      footer_rights: 'VN Trading and Logistics, LLC · Todos los derechos reservados.',
      footer_sub: 'Industrial Brokerage & Global Supply Chain Solutions'
    },
    en: {
      page_title: 'VN Trading and Logistics, LLC — International Procurement, Industrial Brokerage & Logistics',
      nav_about: 'About Us',
      nav_services: 'Services',
      nav_purpose: 'Mission & Vision',
      nav_values: 'Values',
      nav_cta: 'Request Quote',

      hero_eyebrow: 'VN TRADING AND LOGISTICS, LLC  ·  THE AMERICAS',
      hero_line_1: 'International Procurement,',
      hero_line_2: 'Industrial Brokerage &',
      hero_line_3: 'End-to-End Logistics.',
      hero_lead:
        'We act as a strategic link between global manufacturers and industrial operations, ensuring the timely, competitive, and secure sourcing of critical supplies.',
      hero_cta_primary: 'Request a Quote',
      hero_cta_secondary: 'Explore Services',
      pillar_1: 'Global Sourcing & Brokerage',
      pillar_2: 'Spare Parts & Raw Materials',
      pillar_3: 'Air & Ocean Freight',
      scroll_label: 'Scroll',

      ticker_1: 'International Procurement',
      ticker_2: 'Industrial Brokerage',
      ticker_3: 'Critical Spare Parts & Components',
      ticker_4: 'Raw Materials Sourcing',
      ticker_5: 'Air & Ocean Freight',
      ticker_6: 'Cargo Consolidation',

      about_eyebrow: '01 / Company Profile',
      about_title: 'Uninterrupted operational continuity for your plant.',
      about_p1:
        'VN Trading and Logistics, LLC is a company specializing in industrial brokerage, international procurement, and end-to-end logistics management of spare parts, components, and raw materials for the broader industrial sector.',
      about_p2:
        'We act as a strategic link between global manufacturers and industrial operations, optimizing every stage of the supply chain. Backed by an international network of trusted suppliers and logistics operators, we ensure the timely, competitive, and secure sourcing of critical supplies—enabling manufacturing plants and enterprises to maintain uninterrupted operational continuity.',
      about_meta_1_label: 'Strategic Reach',
      about_meta_1_val: 'Global Manufacturers → The Americas',
      about_meta_2_label: 'Core Focus',
      about_meta_2_val: 'Critical Supplies & End-to-End Logistics',
      about_plaque_code: 'STRATEGIC LINK',
      about_plaque_text: 'Timely, competitive, and secure sourcing from premier global manufacturers to your facility.',

      services_eyebrow: '02 / Core Services',
      services_title: 'Four pillars optimizing every stage of your supply chain.',
      services_note:
        'From direct vendor negotiation with authorized manufacturers to global cargo consolidation and export/import documentation.',

      srv_1_tag: 'GLOBAL PROCUREMENT & BROKERAGE',
      srv_1_title: 'Industrial Procurement & Brokerage',
      srv_1_desc:
        'Sourcing, vendor vetting, and direct negotiation with global manufacturers and authorized distributors.',

      srv_2_tag: 'SPARE PARTS & COMPONENTS',
      srv_2_title: 'Spare Parts & Components Supply',
      srv_2_desc:
        'Sourcing of mechanical, electrical, electronic, hydraulic, and pneumatic parts, as well as high-turnover or hard-to-find consumables.',

      srv_3_tag: 'RAW MATERIALS SOURCING',
      srv_3_title: 'Raw Materials Sourcing',
      srv_3_desc:
        'Purchasing management of essential raw inputs for production lines and manufacturing operations.',

      srv_4_tag: 'INTERNATIONAL LOGISTICS',
      srv_4_title: 'International Logistics & Consolidation',
      srv_4_desc:
        'Coordination of air and ocean freight, cargo consolidation, industrial packaging, and export/import documentation management.',

      purpose_eyebrow: '03 / Corporate Purpose',
      purpose_title: 'Operational precision guided by long-term vision.',
      mission_tag: '03.1 / Mission',
      mission_heading: 'Agile solutions for production continuity',
      mission_text:
        'To deliver agile, reliable, and cost-effective solutions in the procurement and logistics of industrial spare parts and raw materials, connecting our clients with premier global manufacturers and markets to ensure the continuity and efficiency of their production processes.',
      vision_tag: '03.2 / Vision',
      vision_heading: 'The leading strategic partner across the Americas',
      vision_text:
        "To establish ourselves as the leading strategic partner in industrial procurement and logistics across the Americas, recognized for our responsiveness, operational excellence, commercial transparency, and commitment to our clients' sustained growth.",
      panorama_left: 'CARGO CONSOLIDATION · INDUSTRIAL PACKAGING · EXPORT & IMPORT',
      panorama_right: 'VN TRADING AND LOGISTICS, LLC',

      values_eyebrow: '04 / Corporate Values',
      values_title: 'Principles that govern every operation.',
      val_1_title: 'Agility & Efficiency',
      val_1_desc: 'We understand the true cost of plant downtime; we respond with speed and precision.',
      val_2_title: 'Reliability',
      val_2_desc: 'We honor agreed delivery schedules, technical specifications, and strict quality standards.',
      val_3_title: 'Transparency',
      val_3_desc: 'We build long-term business relationships grounded in ethics and clarity across every transaction.',
      val_4_title: 'Solution-Oriented Approach',
      val_4_desc: 'We tailor our sourcing and logistics strategies to the specific requirements of each industry and project.',

      contact_eyebrow: '05 / Direct Inquiry & RFQ',
      contact_title: 'Secure your industrial supply chain today.',
      contact_lead:
        'Share your spare parts, raw materials, or freight consolidation requirements. Our team vets global availability and responds with operational urgency.',
      contact_entity_label: 'Corporate Entity',
      contact_entity_val: 'VN Trading and Logistics, LLC',
      contact_scope_label: 'Operational Scope',
      contact_scope_val: 'Global Sourcing · Air & Ocean Freight · The Americas',
      contact_priority_label: 'Emergency Priority',
      contact_priority_val: 'Rapid response for plant downtime and hard-to-find components',

      form_name: 'Full name',
      form_name_ph: 'e.g. Alex Carter',
      form_company: 'Company / Plant',
      form_company_ph: 'e.g. Pacific Manufacturing Corp.',
      form_email: 'Corporate email',
      form_email_ph: 'name@company.com',
      form_phone: 'Phone / WhatsApp',
      form_service: 'Requirement type',
      form_srv_1: 'Industrial Procurement & Brokerage',
      form_srv_2: 'Spare Parts & Components Supply',
      form_srv_3: 'Raw Materials Sourcing',
      form_srv_4: 'International Logistics & Consolidation',
      form_details: 'Technical specs, Part Number or urgency',
      form_details_ph: 'Include manufacturer, part number, quantities, or destination port...',
      form_note: 'No obligation · Commercial confidentiality guaranteed',
      form_submit: 'Prepare Inquiry',

      success_badge: 'Inquiry Ready to Send',
      success_title: 'Quote summary generated',
      success_copy: 'Copy summary',
      success_copied: 'Copied!',
      success_email: 'Send via email',
      success_reset: 'New inquiry',

      footer_tagline: 'International Procurement, Industrial Brokerage & End-to-End Logistics. Strategic link between global manufacturers and your operations.',
      footer_rights: 'VN Trading and Logistics, LLC · All rights reserved.',
      footer_sub: 'Industrial Brokerage & Global Supply Chain Solutions'
    }
  };

  let currentLang = 'es';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     2. Intro Curtain Choreography
     ------------------------------------------------------------------------ */
  const introCurtain = document.getElementById('intro-curtain');

  function triggerPageReady() {
    if (introCurtain) {
      introCurtain.classList.add('is-done');
      window.setTimeout(() => {
        introCurtain.setAttribute('aria-hidden', 'true');
        introCurtain.style.display = 'none';
      }, 950);
    }
    document.body.classList.add('is-ready');
  }

  if (prefersReducedMotion) {
    triggerPageReady();
  } else {
    window.addEventListener('DOMContentLoaded', () => {
      window.setTimeout(triggerPageReady, 680);
    });
    // Fallback safety
    window.setTimeout(triggerPageReady, 1500);
  }

  /* ------------------------------------------------------------------------
     3. 60fps Scroll Engine: Progress Bar, Sticky Header, Parallax, Active Nav
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress-bar');
  const heroImg = document.getElementById('hero-img');
  const panoramaImg = document.getElementById('panorama-img');
  const navLinks = Array.from(document.querySelectorAll('.nav-desktop .nav-link'));
  const trackedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  let ticking = false;

  function onScrollFrame() {
    ticking = false;
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 48);
    }

    // Subtle GPU-accelerated parallax (disabled under reduced motion)
    if (!prefersReducedMotion) {
      if (heroImg && scrollY < window.innerHeight * 1.2) {
        const shift = scrollY * 0.16;
        heroImg.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.02)`;
      }

      if (panoramaImg) {
        const rect = panoramaImg.parentElement.getBoundingClientRect();
        const vh = window.innerHeight;
        if (rect.top < vh && rect.bottom > 0) {
          const ratio = (vh - rect.top) / (vh + rect.height);
          const offset = (ratio - 0.5) * 44;
          panoramaImg.style.transform = `translate3d(0, ${(-10 + offset * 0.25).toFixed(2)}%, 0)`;
        }
      }
    }

    // Active section indicator in header
    const probeY = scrollY + window.innerHeight * 0.34;
    let activeId = '';
    for (const sec of trackedSections) {
      if (probeY >= sec.offsetTop) {
        activeId = `#${sec.id}`;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === activeId);
    });
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(onScrollFrame);
        ticking = true;
      }
    },
    { passive: true }
  );
  onScrollFrame();

  /* ------------------------------------------------------------------------
     4. Scroll Reveal Observer (Text Staggers & Curtain Image Unmasking)
     ------------------------------------------------------------------------ */
  const revealNodes = document.querySelectorAll('[data-reveal], .curtain-frame');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    revealNodes.forEach((node) => observer.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     5. Interactive Services Split Showcase (Crossfading Photographic Stage)
     ------------------------------------------------------------------------ */
  const serviceItems = Array.from(document.querySelectorAll('.service-item'));
  const stageSlides = Array.from(document.querySelectorAll('.stage-slide'));
  const stageTagEl = document.getElementById('stage-tag');
  const stageStepEl = document.getElementById('stage-step');
  let activeServiceIndex = 0;

  function activateService(index) {
    activeServiceIndex = index;
    serviceItems.forEach((item, idx) => {
      const isActive = idx === index;
      item.classList.toggle('is-active', isActive);
      item.setAttribute('aria-expanded', String(isActive));
    });
    stageSlides.forEach((slide, idx) => {
      slide.classList.toggle('is-active', idx === index);
    });
    if (stageTagEl) {
      const key = `srv_${index + 1}_tag`;
      stageTagEl.setAttribute('data-i18n', key);
      stageTagEl.textContent = I18N[currentLang][key] || '';
    }
    if (stageStepEl) {
      stageStepEl.textContent = `0${index + 1} / 04`;
    }
  }

  serviceItems.forEach((item, index) => {
    item.addEventListener('mouseenter', () => {
      if (window.innerWidth > 1080) activateService(index);
    });
    item.addEventListener('click', () => activateService(index));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateService(index);
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Magnetic CTA Micro-Interaction (Fine Pointer Only)
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    const magnetics = document.querySelectorAll('[data-magnetic]');
    magnetics.forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Seamless ES / EN Language Switcher
     ------------------------------------------------------------------------ */
  const langButtons = Array.from(document.querySelectorAll('[data-lang-btn]'));

  function applyLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = I18N[lang].page_title;

    document.body.classList.add('is-lang-switching');

    window.setTimeout(() => {
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (I18N[lang][key] !== undefined) {
          el.textContent = I18N[lang][key];
        }
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (I18N[lang][key] !== undefined) {
          el.setAttribute('placeholder', I18N[lang][key]);
        }
      });

      langButtons.forEach((btn) => {
        const isCurrent = btn.getAttribute('data-lang-btn') === lang;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-pressed', String(isCurrent));
      });

      activateService(activeServiceIndex);
      document.body.classList.remove('is-lang-switching');
    }, 120);
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang-btn');
      if (targetLang !== currentLang) {
        applyLanguage(targetLang);
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Emergency RFQ Form (Instant Summary, Copy & Mailto Dispatch)
     ------------------------------------------------------------------------ */
  const rfqForm = document.getElementById('rfq-form');
  const rfqSuccess = document.getElementById('rfq-success');
  const summaryBox = document.getElementById('rfq-summary');
  const copyBtn = document.getElementById('rfq-copy-btn');
  const mailtoBtn = document.getElementById('rfq-mailto-btn');
  const resetBtn = document.getElementById('rfq-reset-btn');
  let lastSummaryText = '';

  if (rfqForm && rfqSuccess && summaryBox) {
    rfqForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('rfq-name');
      const company = document.getElementById('rfq-company');
      const email = document.getElementById('rfq-email');
      const phone = document.getElementById('rfq-phone');
      const service = document.getElementById('rfq-service');
      const details = document.getElementById('rfq-details');

      let valid = true;
      [name, email, details].forEach((input) => {
        const empty = !input.value.trim();
        const badEmail = input === email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
        const invalid = empty || badEmail;
        input.classList.toggle('is-invalid', invalid);
        if (invalid) valid = false;
      });

      if (!valid) return;

      const selectedServiceText = service.options[service.selectedIndex].text;
      const isEn = currentLang === 'en';
      const phoneVal = phone ? phone.value.trim() : '';

      lastSummaryText = isEn
        ? [
            'RFQ — VN Trading and Logistics, LLC',
            `Name: ${name.value.trim()}`,
            `Company: ${company.value.trim() || 'N/A'}`,
            `Email: ${email.value.trim()}`,
            ...(phoneVal ? [`Phone / WhatsApp: ${phoneVal}`] : []),
            `Service: ${selectedServiceText}`,
            `Details: ${details.value.trim()}`
          ].join('\n')
        : [
            'SOLICITUD DE COTIZACIÓN — VN Trading and Logistics, LLC',
            `Nombre: ${name.value.trim()}`,
            `Empresa: ${company.value.trim() || 'N/A'}`,
            `Correo: ${email.value.trim()}`,
            ...(phoneVal ? [`Teléfono / WhatsApp: ${phoneVal}`] : []),
            `Servicio: ${selectedServiceText}`,
            `Detalles: ${details.value.trim()}`
          ].join('\n');

      summaryBox.textContent = lastSummaryText;

      if (mailtoBtn) {
        const subject = encodeURIComponent(
          (isEn ? 'RFQ Inquiry: ' : 'Solicitud de Cotización: ') + selectedServiceText
        );
        const body = encodeURIComponent(lastSummaryText);
        mailtoBtn.setAttribute('href', `mailto:sales@vntradinglogistics.com?subject=${subject}&body=${body}`);
      }

      rfqForm.style.display = 'none';
      rfqSuccess.classList.add('is-visible');
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        if (!lastSummaryText) return;
        const label = copyBtn.querySelector('span');
        const originalKey = 'success_copy';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(lastSummaryText).catch(() => {});
        }
        if (label) {
          label.textContent = I18N[currentLang].success_copied;
          window.setTimeout(() => {
            label.textContent = I18N[currentLang][originalKey];
          }, 2000);
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        rfqForm.reset();
        rfqForm.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
        rfqSuccess.classList.remove('is-visible');
        rfqForm.style.display = 'flex';
      });
    }
  }
})();
