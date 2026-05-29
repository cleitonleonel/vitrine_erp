document.addEventListener('DOMContentLoaded', () => {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
        }, 800);
    });
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const iconMenu = mobileToggle.querySelector('.icon-menu');
    const iconClose = mobileToggle.querySelector('.icon-close');
    const navLinks = document.querySelectorAll('.nav-link');
    function toggleMenu() {
        navMenu.classList.toggle('active');
        iconMenu.classList.toggle('hidden');
        iconClose.classList.toggle('hidden');
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }
    mobileToggle.addEventListener('click', toggleMenu);
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });
    const themeToggle = document.getElementById('theme-toggle');
    const iconDark = themeToggle.querySelector('.theme-icon-dark');
    const iconLight = themeToggle.querySelector('.theme-icon-light');
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeUI(savedTheme);
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeUI(newTheme);
    });
    function updateThemeUI(theme) {
        if (theme === 'light') {
            iconDark.classList.add('hidden');
            iconLight.classList.remove('hidden');
        } else {
            iconLight.classList.add('hidden');
            iconDark.classList.remove('hidden');
        }
    }
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });
    revealElements.forEach(element => {
        revealOnScroll.observe(element);
    });
    const statsSection = document.querySelector('.beneficios-section');
    const statValues = document.querySelectorAll('.stat-value');
    const progressBars = document.querySelectorAll('.progress-bar-fill');
    let animatedStats = false;
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animatedStats) {
                animateStats();
                fillProgressBars();
                animatedStats = true;
            }
        });
    }, { threshold: 0.3 });
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
    function animateStats() {
        statValues.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const isNegative = stat.textContent.startsWith('-');
            const prefix = isNegative ? '-' : '+';
            const suffix = '%';
            let count = 0;
            const duration = 2000;
            const speed = duration / target;
            const counter = setInterval(() => {
                count++;
                stat.textContent = `${prefix}${count}${suffix}`;
                if (count >= Math.abs(target)) {
                    stat.textContent = `${prefix}${Math.abs(target)}${suffix}`;
                    clearInterval(counter);
                }
            }, Math.max(speed, 15));
        });
    }
    function fillProgressBars() {
        progressBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width;
        });
    }
    const track = document.getElementById('carousel-track');
    const slides = Array.from(track.children);
    const nextBtn = document.getElementById('carousel-next');
    const prevBtn = document.getElementById('carousel-prev');
    const dotsContainer = document.getElementById('carousel-dots');
    track.style.width = `${slides.length * 100}%`;
    slides.forEach(slide => {
        slide.style.width = `${100 / slides.length}%`;
    });
    dotsContainer.innerHTML = '';
    slides.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.setAttribute('data-index', index);
        dotsContainer.appendChild(dot);
    });
    const dots = Array.from(dotsContainer.children);
    let currentSlideIndex = 0;
    function updateCarousel(targetIndex) {
        track.style.transform = `translateX(-${targetIndex * (100 / slides.length)}%)`;
        slides.forEach((slide, index) => {
            if (index === targetIndex) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });
        dots.forEach((dot, index) => {
            if (index === targetIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
        currentSlideIndex = targetIndex;
    }
    nextBtn.addEventListener('click', () => {
        let targetIndex = currentSlideIndex + 1;
        if (targetIndex >= slides.length) targetIndex = 0;
        updateCarousel(targetIndex);
    });
    prevBtn.addEventListener('click', () => {
        let targetIndex = currentSlideIndex - 1;
        if (targetIndex < 0) targetIndex = slides.length - 1;
        updateCarousel(targetIndex);
    });
    dotsContainer.addEventListener('click', e => {
        const targetDot = e.target.closest('.dot');
        if (!targetDot) return;
        const targetIndex = parseInt(targetDot.getAttribute('data-index'), 10);
        updateCarousel(targetIndex);
    });
    let autoPlayInterval = setInterval(() => {
        let targetIndex = currentSlideIndex + 1;
        if (targetIndex >= slides.length) targetIndex = 0;
        updateCarousel(targetIndex);
    }, 6000);
    const carouselContainer = document.querySelector('.carousel-container');
    carouselContainer.addEventListener('mouseenter', () => {
        clearInterval(autoPlayInterval);
    });
    carouselContainer.addEventListener('mouseleave', () => {
        autoPlayInterval = setInterval(() => {
            let targetIndex = currentSlideIndex + 1;
            if (targetIndex >= slides.length) targetIndex = 0;
            updateCarousel(targetIndex);
        }, 6000);
    });
    const slideTerminals = document.querySelectorAll('.terminal-window.mini');
    carouselContainer.addEventListener('mousemove', (e) => {
        const activeSlide = slides[currentSlideIndex];
        const activeTerminal = activeSlide.querySelector('.terminal-window.mini');
        if (!activeTerminal) return;
        const rect = carouselContainer.getBoundingClientRect();
        const mouseX = e.clientX - rect.left - rect.width / 2;
        const mouseY = e.clientY - rect.top - rect.height / 2;
        activeTerminal.style.transform = `translateX(${mouseX * -0.02}px) translateY(${mouseY * -0.02}px) rotateX(${mouseY * 0.015}deg) rotateY(${mouseX * -0.015}deg) scale(1.02)`;
        activeTerminal.style.transition = 'none';
    });
    carouselContainer.addEventListener('mouseleave', () => {
        slideTerminals.forEach(term => {
            term.style.transform = 'translateX(0px) translateY(0px) rotateX(0deg) rotateY(0deg) scale(1)';
            term.style.transition = 'transform var(--transition-normal)';
        });
    });
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            });
            if (!isOpen) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });
    const form = document.getElementById('contact-form');
    const formAlert = document.getElementById('form-alert');
    const submitBtn = document.getElementById('submit-btn');
    const phoneInput = document.getElementById('telefone');
    phoneInput.addEventListener('input', (e) => {
        let x = e.target.value.replace(/\D/g, '').match(/(\d{0,2})(\d{0,5})(\d{0,4})/);
        e.target.value = !x[2] ? x[1] : '(' + x[1] + ') ' + x[2] + (x[3] ? '-' + x[3] : '');
    });
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
        const nome = document.getElementById('nome');
        if (nome.value.trim().length < 3) {
            nome.closest('.form-group').classList.add('invalid');
            isValid = false;
        } else {
            nome.closest('.form-group').classList.remove('invalid');
        }
        const empresa = document.getElementById('empresa');
        if (empresa.value.trim().length < 2) {
            empresa.closest('.form-group').classList.add('invalid');
            isValid = false;
        } else {
            empresa.closest('.form-group').classList.remove('invalid');
        }
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value.trim())) {
            email.closest('.form-group').classList.add('invalid');
            isValid = false;
        } else {
            email.closest('.form-group').classList.remove('invalid');
        }
        const telefone = document.getElementById('telefone');
        const digits = telefone.value.replace(/\D/g, '');
        if (digits.length < 10 || digits.length > 11) {
            telefone.closest('.form-group').classList.add('invalid');
            isValid = false;
        } else {
            telefone.closest('.form-group').classList.remove('invalid');
        }
        if (isValid) {
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <div class="loader-spinner" style="width: 20px; height: 20px; border-width: 2px; margin-bottom: 0; display: inline-block;"></div>
                <span>Processando...</span>
            `;
            setTimeout(() => {
                formAlert.className = 'form-alert success';
                formAlert.innerHTML = `
                    <i data-lucide="check-circle-2"></i>
                    <span>Solicitação enviada com sucesso! Um consultor entrará em contato em até 24h.</span>
                `;
                formAlert.classList.remove('hidden');
                form.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }
                document.getElementById('contato').scrollIntoView({ behavior: 'smooth' });
                setTimeout(() => {
                    formAlert.classList.add('hidden');
                }, 8000);
            }, 2000);
        } else {
            formAlert.className = 'form-alert error';
            formAlert.innerHTML = `
                <i data-lucide="alert-triangle"></i>
                <span>Por favor, corrija os campos marcados em vermelho.</span>
            `;
            formAlert.classList.remove('hidden');
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }
    });
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
});
