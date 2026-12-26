document.addEventListener('DOMContentLoaded', () => {
    // 1. Top Scroll Progress Bar
    const progressBar = document.getElementById('scroll-progress');
    const updateScrollProgress = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    };
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();

    // 2. Scroll Pop-Up Animation dengan IntersectionObserver
    const cards = document.querySelectorAll('.reveal-card');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            } else {
                entry.target.classList.remove('is-visible');
            }
        });
    }, observerOptions);

    cards.forEach((card) => observer.observe(card));

    // 3. Active State Navbar Hari (Minggu - Sabtu)
    const dayLinks = document.querySelectorAll('[data-day-link]');
    dayLinks.forEach((link) => {
        link.addEventListener('click', () => {
            dayLinks.forEach((item) => item.classList.remove('is-active'));
            link.classList.add('is-active');
        });
    });

    // 4. Lightbox / Modal Preview Foto
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxLocation = document.getElementById('lightbox-location');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const triggers = document.querySelectorAll('[data-lightbox-trigger]');

    const openLightbox = (trigger) => {
        lightboxImg.src = trigger.dataset.src;
        lightboxImg.alt = trigger.dataset.title;
        lightboxTitle.textContent = trigger.dataset.title;
        lightboxLocation.textContent = trigger.dataset.location;
        lightboxCaption.textContent = trigger.dataset.caption;
        lightbox.classList.add('is-open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        lightbox.classList.remove('is-open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    triggers.forEach((trigger) => {
        trigger.addEventListener('click', () => openLightbox(trigger));
    });

    lightboxClose.addEventListener('click', closeLightbox);

    // Tutup lightbox saat klik area gelap di luar foto
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Tutup lightbox dengan tombol Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
            closeLightbox();
        }
    });
});
