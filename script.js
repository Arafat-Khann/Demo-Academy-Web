// script.js

document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger-menu');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));

    // 2. Sticky Navbar on Scroll
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Hero Headline Word-by-Word Animation
    const headline = document.getElementById('animated-headline');
    const text = headline.innerText;
    headline.innerHTML = '';
    
    const words = text.split(' ');
    words.forEach((word, index) => {
        const span = document.createElement('span');
        span.classList.add('word');
        span.innerText = word + ' ';
        span.style.animationDelay = `${index * 0.15}s`;
        headline.appendChild(span);
    });

    // 4. Hero Background Geometric Particles
    const particleContainer = document.getElementById('particle-container');
    const numParticles = 15;
    
    for (let i = 0; i < numParticles; i++) {
        const span = document.createElement('span');
        
        // Random style setup
        const size = Math.random() * 40 + 10;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        // Random shape: mix of circles, squares, and rotated squares
        span.style.position = 'absolute';
        span.style.left = `${x}%`;
        span.style.top = `${y}%`;
        span.style.width = `${size}px`;
        span.style.height = `${size}px`;
        span.style.background = i % 2 === 0 ? 'rgba(245, 166, 35, 0.1)' : 'rgba(255, 255, 255, 0.05)';
        span.style.borderRadius = i % 3 === 0 ? '50%' : '5px';
        
        // Custom animation
        span.style.animation = `float ${Math.random() * 10 + 10}s linear infinite alternate`;
        span.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        particleContainer.appendChild(span);
    }
    
    // Inject float keyframes
    const styleSheet = document.createElement('style');
    styleSheet.innerText = `
        @keyframes float {
            0% { transform: translateY(0) rotate(0deg); }
            100% { transform: translateY(-100px) rotate(360deg); }
        }
    `;
    document.head.appendChild(styleSheet);


    // 5. Intersection Observer for Stats Counter
    const statSection = document.getElementById('stats');
    const statNumbers = document.querySelectorAll('.stat-number');
    let counted = false;

    const animateCounters = () => {
        statNumbers.forEach(number => {
            const updateCount = () => {
                const target = +number.getAttribute('data-target');
                const count = +number.innerText;
                
                const speed = 200; // lower is faster
                const inc = target / speed;

                if (count < target) {
                    number.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 20);
                } else {
                    number.innerText = target;
                }
            };
            updateCount();
        });
    };

    const statsObserver = new IntersectionObserver((entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !counted) {
            animateCounters();
            counted = true;
        }
    }, { threshold: 0.5 });
    
    if (statSection) {
        statsObserver.observe(statSection);
    }

    // 6. Testimonial Carousel Auto-Scroll (Vanilla JS)
    const track = document.getElementById('testimonial-track');
    // Clone children to create a seamless infinite scroll feel
    const cards = Array.from(track.children);
    cards.forEach(card => {
        const clone = card.cloneNode(true);
        track.appendChild(clone);
    });

    let scrollPos = 0;
    let autoScrollInterval;
    const speed = 1.5; 
    
    const startScroll = () => {
        autoScrollInterval = requestAnimationFrame(scrollTrack);
    };

    const scrollTrack = () => {
        scrollPos += speed;
        // Reset when half of the track is scrolled (since it's duplicated)
        if (scrollPos >= track.scrollWidth / 2) {
            scrollPos = 0;
        }
        track.style.transform = `translateX(-${scrollPos}px)`;
        autoScrollInterval = requestAnimationFrame(scrollTrack);
    };

    // Pause on hover
    document.querySelector('.carousel-container').addEventListener('mouseenter', () => {
        cancelAnimationFrame(autoScrollInterval);
    });

    document.querySelector('.carousel-container').addEventListener('mouseleave', () => {
        startScroll();
    });

    startScroll();

    // 7. Enroll Form Submission Prevent
    const form = document.getElementById('enroll-form');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            btn.innerText = 'Application Submitted!';
            btn.style.backgroundColor = '#28a745';
            btn.style.color = '#fff';
            
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.backgroundColor = '';
                btn.style.color = '';
                form.reset();
            }, 3000);
        });
    }
});
