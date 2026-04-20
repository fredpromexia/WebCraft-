// ===== MOBILE NAVIGATION =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Fermer le menu au clic sur un lien
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ===== FAQ ACCORDION =====
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Fermer tous les autres
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Ouvrir celui-ci s'il n'était pas actif
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// ===== SÉLECTION DE PACK =====
document.querySelectorAll('.pack-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const pack = this.dataset.pack;
        const message = `Bonjour, je suis intéressé par le Pack ${pack}. Pouvez-vous m'en dire plus ?`;
        const whatsappUrl = `https://wa.me/24244449496?text=${encodeURIComponent(message)}`;
        
        // Redirection vers WhatsApp
        window.open(whatsappUrl, '_blank');
    });
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData.entries());
        
        // Afficher loading
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
        submitBtn.disabled = true;
        
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            
            const result = await response.json();
            
            if (response.ok) {
                formMessage.className = 'form-message success';
                formMessage.textContent = 'Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.';
                contactForm.reset();
                
                // Redirection WhatsApp optionnelle
                const whatsappMsg = `Nouveau contact de ${data.nom} - ${data.whatsapp} - ${data.message}`;
                const whatsappUrl = `https://wa.me/24244449496?text=${encodeURIComponent(whatsappMsg)}`;
                
                setTimeout(() => {
                    if (confirm('Voulez-vous aussi nous contacter directement sur WhatsApp ?')) {
                        window.open(whatsappUrl, '_blank');
                    }
                }, 1000);
            } else {
                throw new Error(result.message || 'Erreur lors de l\'envoi');
            }
        } catch (error) {
            formMessage.className = 'form-message error';
            formMessage.textContent = 'Erreur lors de l\'envoi. Veuillez réessayer ou nous contacter directement sur WhatsApp.';
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Masquer le message après 5 secondes
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }
    });
}

// ===== SMOOTH SCROLL POUR LIENS ANCRES =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===== ANIMATION AU SCROLL =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer les éléments animés
document.querySelectorAll('.pourquoi-card, .step, .temoignage-card, .faq-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// ===== STICKY NAVBAR BACKGROUND =====
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
        navbar.style.boxShadow = '0 4px 6px -1px rgb(0 0 0 / 0.1)';
    } else {
        navbar.style.background = '#FFFFFF';
        navbar.style.backdropFilter = 'none';
        navbar.style.boxShadow = '0 1px 2px 0 rgb(0 0 0 / 0.05)';
    }
});

// ===== COMPTEUR DE VISITES =====
if (!localStorage.getItem('visitCounted')) {
    localStorage.setItem('visitCounted', 'true');
}

// ===== DÉTECTION MOBILE POUR WHATSAPP =====
const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
if (isMobile) {
    document.querySelectorAll('.btn').forEach(btn => {
        btn.style.padding = '14px 24px';
    });
}

console.log('✅ WebAfricaPro - Site chargé avec succès !');