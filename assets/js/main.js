/* ==========================================================================
   ونش الجيزة (سعيد ولعة) - Interactive UI & Dispatch Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');

  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('mobile-open');
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // Mobile dropdown toggle
  const dropdownBtns = document.querySelectorAll('.nav-dropdown-btn');
  dropdownBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      if (window.innerWidth <= 860) {
        e.preventDefault();
        btn.closest('.nav-dropdown').classList.toggle('open');
      }
    });
  });

  // 2. FAQ Accordion (AEO)
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!question || !answer) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach((other) => {
        other.classList.remove('open');
        const otherAns = other.querySelector('.faq-answer');
        if (otherAns) otherAns.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // 3. Quick Dispatch / WhatsApp Request Form
  const dispatchForms = document.querySelectorAll('.js-dispatch-form');
  dispatchForms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('[name="name"]')?.value.trim() || 'عميل';
      const phone = form.querySelector('[name="phone"]')?.value.trim() || '';
      const area = form.querySelector('[name="area"]')?.value.trim() || '';
      const service = form.querySelector('[name="service"]')?.value.trim() || 'إنقاذ وسحب سيارة';
      const notes = form.querySelector('[name="notes"]')?.value.trim() || '';

      const message = [
        '🚨 *طلب ونش إنقاذ سريع - ونش الجيزة*',
        `👤 الاسم: ${name}`,
        `📞 الموبايل: ${phone}`,
        `📍 المنطقة / الموقع: ${area}`,
        `🔧 الخدمة المطلوبة: ${service}`,
        notes ? `📝 تفاصيل إضافية: ${notes}` : ''
      ]
        .filter(Boolean)
        .join('\n');

      // Track Google Ads conversion event if gtag exists
      if (typeof gtag === 'function') {
        gtag('event', 'conversion', {
          send_to: 'AW-17949301734',
          event_category: 'lead',
          event_label: area || 'dispatch_form'
        });
      }

      const waUrl = `https://wa.me/201002587244?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank', 'noopener');

      const redirectPath = form.getAttribute('data-redirect');
      if (redirectPath) {
        window.location.href = redirectPath;
      }
    });
  });

  // 4. Track phone & WhatsApp clicks for Google Ads
  document.querySelectorAll('a[href^="tel:"], a[href*="wa.me"]').forEach((link) => {
    link.addEventListener('click', () => {
      if (typeof gtag === 'function') {
        gtag('event', 'contact_click', {
          event_category: 'engagement',
          event_label: link.getAttribute('href')
        });
      }
    });
  });
});


