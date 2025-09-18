document.addEventListener('DOMContentLoaded', () => {
    window.logout = function() {
    localStorage.removeItem('isLoggedIn');
    window.location.href = 'login-and-register.html'; 
};
    const nav = document.querySelector('nav');
    const backToTopBtn = document.getElementById('backToTop');
    const handleScroll = () => {
        if (nav) {
            nav.classList.toggle('scrolled', window.scrollY > 50);
        }
        if (backToTopBtn) {
            backToTopBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
        }
    };
    window.addEventListener('scroll', handleScroll);
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    const targets = document.querySelectorAll('section, .gallery-item');
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('gallery-item')) {
                    const index = Array.from(entry.target.parentNode.children).indexOf(entry.target);
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, index * 200);
                } else {
                    entry.target.classList.add('visible');
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    targets.forEach(el => observer.observe(el));
    const initProductScrollers = () => {
        const productContainers = document.querySelectorAll('.product-container');
        productContainers.forEach(container => {
            const scrollImages = container.querySelector('.scroll-images');
            if (scrollImages) {
                const images = scrollImages.querySelectorAll('img');
                const singleSetHeight = Array.from(images).reduce((total, img) => total + img.offsetHeight + 10, 0) / 2;
                const styleSheet = document.styleSheets[0];
                const keyframesName = `scrollUp-${Math.random().toString(36).substr(2, 9)}`;
                const keyframesRule = `@keyframes ${keyframesName} {
                    0% { transform: translateY(0); }
                    100% { transform: translateY(-${singleSetHeight}px); }
                }`;
                styleSheet.insertRule(keyframesRule, styleSheet.cssRules.length);
                scrollImages.style.animation = `${keyframesName} 20s linear infinite`;
            }
        });
    };
    initProductScrollers();
    const galleryItems = document.querySelectorAll('.latest-work-gallery .gallery-item a');
    const lightbox = document.querySelector('.lightbox');
    const lightboxImage = document.querySelector('.lightbox-image');
    const closeBtn = document.querySelector('.close-btn');
    if (galleryItems.length && lightbox && lightboxImage && closeBtn) {
        galleryItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const imgSrc = item.getAttribute('href');
                lightboxImage.setAttribute('src', imgSrc);
                lightbox.classList.add('active');
            });
        });
        closeBtn.addEventListener('click', () => {
            lightbox.classList.remove('active');
        });
        lightbox.addEventListener('click', (event) => {
            if (event.target === lightbox) {
                lightbox.classList.remove('active');
            }
        });
    }
});