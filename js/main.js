// ======= js/main.js =======

document.addEventListener('DOMContentLoaded', function() {
    // ---------- ELEMENTS ----------
    const header = document.querySelector('.header');
    const topBar = document.querySelector('.top-bar');
    const mainNav = document.querySelector('.main-nav');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');

    // ---------- HERO SLIDER (unchanged) ----------
    const slider = document.getElementById('heroSlider');
    if (slider) {
        const slides = slider.querySelectorAll('.slide');
        const dots = slider.querySelectorAll('.dot');
        const prevBtn = slider.querySelector('.prev-btn');
        const nextBtn = slider.querySelector('.next-btn');
        
        let currentSlide = 0;
        let slideInterval;
        const intervalTime = 5000;
        
        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            slides[index].classList.add('active');
            dots[index].classList.add('active');
            currentSlide = index;
        }
        
        function nextSlide() {
            let next = currentSlide + 1;
            if (next >= slides.length) next = 0;
            showSlide(next);
        }
        
        function prevSlide() {
            let prev = currentSlide - 1;
            if (prev < 0) prev = slides.length - 1;
            showSlide(prev);
        }
        
        function startAutoSlide() {
            slideInterval = setInterval(nextSlide, intervalTime);
        }
        
        function stopAutoSlide() {
            clearInterval(slideInterval);
        }
        
        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', function() {
                prevSlide();
                stopAutoSlide();
                startAutoSlide();
            });
            nextBtn.addEventListener('click', function() {
                nextSlide();
                stopAutoSlide();
                startAutoSlide();
            });
        }
        
        dots.forEach((dot, index) => {
            dot.addEventListener('click', function() {
                showSlide(index);
                stopAutoSlide();
                startAutoSlide();
            });
        });
        
        slider.addEventListener('mouseenter', stopAutoSlide);
        slider.addEventListener('mouseleave', startAutoSlide);
        
        startAutoSlide();
    }

    // ---------- SCROLL EFFECT (fixed navigation + hide top bar) ----------
    function updateNavOnScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled', 'fixed-nav');
            document.body.style.paddingTop = mainNav.offsetHeight + 'px';
        } else {
            header.classList.remove('scrolled', 'fixed-nav');
            document.body.style.paddingTop = '';
        }
    }
    updateNavOnScroll();
    window.addEventListener('scroll', updateNavOnScroll);
    window.addEventListener('resize', function() {
        if (header.classList.contains('fixed-nav')) {
            document.body.style.paddingTop = mainNav.offsetHeight + 'px';
        }
    });

    // ---------- MOBILE MENU (hamburger) ----------
    if (mobileToggle && navMenu) {
        // Toggle menu on hamburger click
        mobileToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            navMenu.classList.toggle('active');

            // Swap icon between ☰ and ✕
            const icon = this.querySelector('i');
            if (icon) {
                if (navMenu.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });

        // Close menu when a link is clicked
        const menuLinks = navMenu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideMenu = navMenu.contains(event.target);
            const isClickOnToggle = mobileToggle.contains(event.target);

            if (!isClickInsideMenu && !isClickOnToggle && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });

        // Close menu on window resize (if screen becomes larger than mobile breakpoint)
        window.addEventListener('resize', function() {
            if (window.innerWidth > 992 && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    }
});

// award section 

// ===== TAB COMPONENT =====
const tabLinks = document.querySelectorAll('.tab-link');
const tabPanes = document.querySelectorAll('.tab-pane');

if (tabLinks.length && tabPanes.length) {
    tabLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            tabLinks.forEach(l => l.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            this.classList.add('active');

            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
}




// FAQ SECTION 
// ===== FAQ ACCORDION =====
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        // Close other items (optional - remove this loop if you want multiple open)
        faqItems.forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
                const otherToggle = otherItem.querySelector('.faq-toggle i');
                if (otherToggle) {
                    otherToggle.className = 'fas fa-plus';
                }
            }
        });

        // Toggle current item
        item.classList.toggle('active');
        
        // Toggle icon
        const icon = item.querySelector('.faq-toggle i');
        if (item.classList.contains('active')) {
            icon.className = 'fas fa-minus';
        } else {
            icon.className = 'fas fa-plus';
        }
    });
});