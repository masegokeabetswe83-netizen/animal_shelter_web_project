document.addEventListener('DOMContentLoaded', function () {
    updateFooterYear();
    highlightCurrentPage();
    initializeScrollToTop();
    initializeGalleryCards();
    initializeScrollReveal();
    initializeLightbox();
    initializeTabs();
    initializeAccordion();
    initializeModal();
    initializeMap();
    initializeFormValidation('enquiry-form');
    initializeFormValidation('contact-form');
    initializeFormValidation('newsletter-form');
    attachCtaButton();
});

function attachCtaButton() {
    const cta = document.querySelector('.cta-button');
    if (!cta) {
        return;
    }

    cta.addEventListener('click', event => {
        if (cta.closest('form')) {
            return;
        }

        event.preventDefault();
        const newsletterSection = document.querySelector('.newsletter-section');
        if (newsletterSection) {
            newsletterSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

function updateFooterYear() {
    const footerYear = document.getElementById('footer-year');
    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }
}

function highlightCurrentPage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.navigation a');

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        }
    });
}

function initializeTabs() {
    const tabs = document.querySelectorAll('.tab-button');
    const panels = document.querySelectorAll('.tab-panel');

    if (!tabs.length || !panels.length) {
        return;
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(item => {
                item.setAttribute('aria-selected', 'false');
                item.classList.remove('active-tab');
            });
            panels.forEach(panel => panel.classList.remove('visible'));

            const targetId = tab.getAttribute('aria-controls');
            const targetPanel = document.getElementById(targetId);

            tab.setAttribute('aria-selected', 'true');
            tab.classList.add('active-tab');
            if (targetPanel) {
                targetPanel.classList.add('visible');
            }
        });
    });
}

function initializeAccordion() {
    const toggles = document.querySelectorAll('.accordion-toggle');
    if (!toggles.length) {
        return;
    }

    toggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
            const panel = toggle.nextElementSibling;

            toggle.setAttribute('aria-expanded', String(!isExpanded));
            if (panel) {
                panel.style.maxHeight = !isExpanded ? `${panel.scrollHeight}px` : '0';
            }
        });
    });
}

function initializeModal() {
    const modal = document.getElementById('service-modal');
    const openButtons = document.querySelectorAll('.modal-open');
    const closeButton = modal ? modal.querySelector('.modal-close') : null;

    if (!modal || !closeButton || !openButtons.length) {
        return;
    }

    const openModal = () => {
        modal.classList.add('visible');
        modal.setAttribute('aria-hidden', 'false');
    };

    const closeModal = () => {
        modal.classList.remove('visible');
        modal.setAttribute('aria-hidden', 'true');
    };

    openButtons.forEach(button => button.addEventListener('click', openModal));
    closeButton.addEventListener('click', closeModal);
    modal.addEventListener('click', event => {
        if (event.target === modal) {
            closeModal();
        }
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && modal.classList.contains('visible')) {
            closeModal();
        }
    });
}

function initializeMap() {
    const mapContainer = document.getElementById('shelter-map');
    if (!mapContainer || typeof L === 'undefined') {
        return;
    }

    const map = L.map(mapContainer).setView([-25.95, 28.25], 10);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 18,
    }).addTo(map);

    const locations = [
        {
            name: 'SPCA Centurion',
            lat: -25.8486315,
            lng: 28.2227223,
            description: 'Centurion shelter and adoption centre.',
        },
        {
            name: 'Benoni SPCA',
            lat: -26.1780578,
            lng: 28.2867547,
            description: 'Benoni branch with volunteer opportunities.',
        },
    ];

    const markers = locations.map(loc => {
        const marker = L.marker([loc.lat, loc.lng]).addTo(map);
        marker.bindPopup(`<strong>${loc.name}</strong><br>${loc.description}`);
        return marker;
    });

    const buttons = document.querySelectorAll('.location-card');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const lat = parseFloat(button.dataset.lat);
            const lng = parseFloat(button.dataset.lng);
            const name = button.dataset.name;
            if (!Number.isNaN(lat) && !Number.isNaN(lng)) {
                map.flyTo([lat, lng], 13, { duration: 1.2 });
                const matchingMarker = markers.find(marker => marker.getLatLng().lat === lat && marker.getLatLng().lng === lng);
                if (matchingMarker) {
                    matchingMarker.openPopup();
                }
            }
        });
    });
}

function initializeScrollToTop() {
    const button = document.createElement('button');
    button.className = 'scroll-to-top';
    button.type = 'button';
    button.title = 'Scroll to top';
    button.innerHTML = '↑ Top';
    button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    document.body.appendChild(button);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            button.classList.add('visible');
        } else {
            button.classList.remove('visible');
        }
    });
}

function initializeScrollReveal() {
    const reveals = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.2,
        }
    );

    reveals.forEach(element => observer.observe(element));
}

function initializeGalleryCards() {
    const cards = document.querySelectorAll('.pet-card');
    if (!cards.length) {
        return;
    }

    cards.forEach(card => {
        card.addEventListener('click', () => {
            cards.forEach(item => item.classList.remove('selected'));
            card.classList.add('selected');
        });
    });
}

function initializeLightbox() {
    const triggers = document.querySelectorAll('.lightbox-trigger');
    const overlay = document.getElementById('lightbox-overlay');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeButton = document.querySelector('.lightbox-close');

    if (!overlay || !lightboxImage || !lightboxCaption || !closeButton) {
        return;
    }

    triggers.forEach(trigger => {
        trigger.addEventListener('click', event => {
            event.preventDefault();
            const imageUrl = trigger.getAttribute('href');
            const title = trigger.getAttribute('data-title') || '';

            lightboxImage.src = imageUrl;
            lightboxImage.alt = title;
            lightboxCaption.textContent = title;
            overlay.classList.add('visible');
            overlay.setAttribute('aria-hidden', 'false');
        });
    });

    const closeLightbox = () => {
        overlay.classList.remove('visible');
        overlay.setAttribute('aria-hidden', 'true');
        lightboxImage.src = '';
        lightboxCaption.textContent = '';
    };

    closeButton.addEventListener('click', closeLightbox);
    overlay.addEventListener('click', event => {
        if (event.target === overlay) {
            closeLightbox();
        }
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && overlay.classList.contains('visible')) {
            closeLightbox();
        }
    });
}

function initializeFormValidation(formId) {
    const form = document.getElementById(formId);
    if (!form) {
        return;
    }

    const feedback = form.querySelector('.form-feedback');
    if (!feedback) {
        return;
    }

    form.addEventListener('submit', event => {
        event.preventDefault();
        feedback.className = 'form-feedback';
        feedback.textContent = '';

        const formData = new FormData(form);
        const errors = validateForm(form, formData);

        if (errors.length > 0) {
            showFormErrors(feedback, errors, form);
            return;
        }

        submitFormAjax(form, formData, feedback);
    });
}

function validateForm(form, formData) {
    const errors = [];
    const emailPattern = /^\S+@\S+\.\S+$/;

    form.querySelectorAll('[data-required]').forEach(field => {
        field.classList.remove('invalid-field');
        field.removeAttribute('aria-invalid');

        const label = field.getAttribute('data-label') || field.name || 'This field';
        const value = formData.get(field.name);
        const trimmedValue = typeof value === 'string' ? value.trim() : value;

        if (!trimmedValue) {
            errors.push(`${label} is required.`);
            field.classList.add('invalid-field');
            field.setAttribute('aria-invalid', 'true');
            return;
        }

        if (field.type === 'email' && !emailPattern.test(trimmedValue)) {
            errors.push('Please enter a valid email address.');
            field.classList.add('invalid-field');
            field.setAttribute('aria-invalid', 'true');
        }
    });

    return errors;
}

function showFormErrors(feedback, errors, form) {
    feedback.classList.add('error');
    feedback.innerHTML = errors.map(error => `<div>${error}</div>`).join('');
    const firstInvalid = form.querySelector('.invalid-field');
    if (firstInvalid) {
        firstInvalid.focus();
    }
}

function submitFormAjax(form, formData, feedback) {
    const submitButton = form.querySelector('input[type="submit"], button[type="submit"]');
    const originalButtonText = submitButton ? submitButton.textContent : '';

    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';
    }

    const endpoint = form.action && form.action !== '#' ? form.action : '';
    const payload = {};
    formData.forEach((value, key) => {
        payload[key] = value;
    });

    const request = endpoint
        ? fetch(endpoint, {
              method: form.method || 'POST',
              headers: {
                  'Content-Type': 'application/json',
              },
              body: JSON.stringify(payload),
          })
        : new Promise(resolve => setTimeout(() => resolve({ ok: true, json: () => Promise.resolve({ status: 'ok' }) }), 900));

    request
        .then(response => {
            if (!response.ok) {
                throw new Error('Unable to submit form. Please try again later.');
            }
            return typeof response.json === 'function' ? response.json() : response;
        })
        .then(() => {
            feedback.classList.add('success');
            feedback.textContent = form.id === 'newsletter-form' ? 'Subscribed successfully. Thank you!' : 'Thanks! Your message was submitted.';
            form.reset();
        })
        .catch(error => {
            feedback.classList.add('error');
            feedback.textContent = error.message || 'Error submitting the form. Please try again.';
        })
        .finally(() => {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;
            }
        });
}
