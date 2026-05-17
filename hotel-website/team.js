// ============================================================
// Luxe Hotel — Team Page JS
// GSAP animations, filter, search, profile modal
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

    /* ----------------------------------------------------------
       TEAM DATA — matches the HTML cards by data-id
    ---------------------------------------------------------- */
    const teamData = {
        1: {
            name: 'James Harrington',
            role: 'General Manager',
            dept: 'Leadership',
            img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80',
            bio: 'James Harrington brings over 20 years of luxury hospitality leadership to Luxe Hotel. Having managed 5-star properties across Europe and Asia, he joined Luxe in 2015 with a clear vision: to create a hotel experience that feels both world-class and deeply personal. Under his leadership, Luxe has won the Best Luxury Hotel award three consecutive years.',
            exp: '20 years',
            guests: '50,000+',
            awards: '12',
            skills: ['Strategic Leadership', 'Revenue Management', 'Guest Experience', 'Team Development', 'Brand Management'],
            email: 'james@luxehotel.com',
            linkedin: '#', twitter: '#'
        },
        2: {
            name: 'Sophia Laurent',
            role: 'Director of Operations',
            dept: 'Leadership',
            img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80',
            bio: 'Sophia Laurent is the operational backbone of Luxe Hotel. With a background in luxury hotel management from the École Hôtelière de Lausanne, she oversees all departments to ensure seamless, 5-star service delivery. Her meticulous attention to detail and calm leadership style have made her an indispensable part of the Luxe family.',
            exp: '15 years',
            guests: '35,000+',
            awards: '8',
            skills: ['Operations Management', 'Quality Assurance', 'Staff Training', 'Process Optimization', 'Budget Planning'],
            email: 'sophia@luxehotel.com',
            linkedin: '#', twitter: '#'
        },
        3: {
            name: 'Marco Rossi',
            role: 'Executive Chef',
            dept: 'Culinary',
            img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=500&q=80',
            bio: 'Chef Marco Rossi trained under Michelin-starred mentors in Milan and Paris before bringing his extraordinary culinary vision to Luxe Hotel. His menus blend classical European techniques with local Pakistani ingredients, creating a dining experience that is both globally sophisticated and locally rooted. His restaurant has been rated the best in Peshawar for three consecutive years.',
            exp: '18 years',
            guests: '80,000+',
            awards: '15',
            skills: ['Mediterranean Cuisine', 'Continental Cooking', 'Menu Development', 'Kitchen Management', 'Food Presentation'],
            email: 'marco@luxehotel.com',
            linkedin: '#', instagram: '#'
        },
        4: {
            name: 'Aisha Rahman',
            role: 'Head Concierge',
            dept: 'Hospitality',
            img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=80',
            bio: 'Aisha Rahman is the heart of Luxe Hotel\'s guest experience. Born and raised in Peshawar, her encyclopedic knowledge of the city and its culture allows her to craft truly unique local experiences for every guest. She speaks five languages and has been recognized by the International Concierge Institute for her exceptional service.',
            exp: '10 years',
            guests: '25,000+',
            awards: '6',
            skills: ['Guest Relations', 'Local Knowledge', 'Multilingual (5 languages)', 'Event Planning', 'Problem Solving'],
            email: 'aisha@luxehotel.com',
            linkedin: '#', twitter: '#'
        },
        5: {
            name: 'Elena Vasquez',
            role: 'Spa Director',
            dept: 'Wellness',
            img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80',
            bio: 'Elena Vasquez is a certified wellness expert and holistic therapist who has designed spa programs for luxury resorts across Southeast Asia and the Middle East. At Luxe, she has created a sanctuary of calm that offers over 30 unique treatments. Her signature "Luxe Renewal" package has been featured in Condé Nast Traveller.',
            exp: '12 years',
            guests: '20,000+',
            awards: '9',
            skills: ['Holistic Therapy', 'Aromatherapy', 'Hydrotherapy', 'Wellness Program Design', 'Staff Training'],
            email: 'elena@luxehotel.com',
            linkedin: '#', instagram: '#'
        },
        6: {
            name: 'David Kim',
            role: 'Chief of Security',
            dept: 'Operations',
            img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80',
            bio: 'David Kim brings military-grade security expertise to Luxe Hotel. With a background in executive protection and a decade of experience in luxury hospitality security, he has built a discreet, professional security operation that ensures every guest feels completely safe without ever feeling watched. His team operates 24/7 with zero incidents in 5 years.',
            exp: '14 years',
            guests: '45,000+',
            awards: '4',
            skills: ['Security Management', 'Risk Assessment', 'CCTV Operations', 'Emergency Response', 'Team Leadership'],
            email: 'david@luxehotel.com',
            linkedin: '#', twitter: '#'
        },
        7: {
            name: 'Sarah Mitchell',
            role: 'Guest Relations Manager',
            dept: 'Hospitality',
            img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80',
            bio: 'Sarah Mitchell has an extraordinary gift for making guests feel seen and valued. She personally oversees the welcome and farewell experience for every VIP guest and manages the hotel\'s loyalty program. Her innovative "Personalized Stay" initiative — where rooms are customized based on guest preferences — has become a signature Luxe experience.',
            exp: '8 years',
            guests: '30,000+',
            awards: '7',
            skills: ['VIP Guest Management', 'Loyalty Programs', 'Personalization', 'Complaint Resolution', 'CRM Systems'],
            email: 'sarah@luxehotel.com',
            linkedin: '#', instagram: '#'
        },
        8: {
            name: 'Yuki Tanaka',
            role: 'Pastry Chef',
            dept: 'Culinary',
            img: 'https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?auto=format&fit=crop&w=500&q=80',
            bio: 'Yuki Tanaka is a pastry artist whose creations are as beautiful as they are delicious. Trained in Tokyo and Paris, she brings a unique East-meets-West philosophy to her desserts. Her signature chocolate sculptures and seasonal tasting menus have earned Luxe\'s restaurant international recognition and a feature in the World\'s 50 Best Restaurants guide.',
            exp: '11 years',
            guests: '40,000+',
            awards: '11',
            skills: ['Pastry Arts', 'Chocolate Work', 'Sugar Sculpture', 'Bread Baking', 'Menu Innovation'],
            email: 'yuki@luxehotel.com',
            linkedin: '#', instagram: '#'
        },
        9: {
            name: 'Omar Hassan',
            role: 'Valet & Transport Manager',
            dept: 'Operations',
            img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80',
            bio: 'Omar Hassan manages Luxe Hotel\'s fleet of luxury vehicles and a team of 15 valet professionals. His department is often the first and last impression guests have of Luxe, and he takes that responsibility seriously. Under his management, guest satisfaction scores for arrival and departure experiences have reached an all-time high of 98%.',
            exp: '9 years',
            guests: '55,000+',
            awards: '3',
            skills: ['Fleet Management', 'Valet Operations', 'Customer Service', 'Logistics', 'Team Coordination'],
            email: 'omar@luxehotel.com',
            linkedin: '#', twitter: '#'
        }
    };

    /* ----------------------------------------------------------
       PRELOADER
    ---------------------------------------------------------- */
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            if (preloader) {
                preloader.style.opacity = '0';
                setTimeout(() => { preloader.style.display = 'none'; }, 500);
            }
        }, 800);
    });

    /* ----------------------------------------------------------
       CUSTOM CURSOR
    ---------------------------------------------------------- */
    const cursorDot     = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');
    if (cursorDot && cursorOutline) {
        window.addEventListener('mousemove', (e) => {
            cursorDot.style.left = `${e.clientX}px`;
            cursorDot.style.top  = `${e.clientY}px`;
            cursorOutline.animate(
                { left: `${e.clientX}px`, top: `${e.clientY}px` },
                { duration: 500, fill: 'forwards' }
            );
        });
        document.querySelectorAll('a, button, .team-card, .filter-btn').forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
        });
    }

    /* ----------------------------------------------------------
       DARK MODE TOGGLE
    ---------------------------------------------------------- */
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        if (localStorage.getItem('luxe-theme') === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            if (icon) icon.classList.replace('fa-moon', 'fa-sun');
        }
        themeToggle.addEventListener('click', () => {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            if (isDark) {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('luxe-theme', 'light');
                if (icon) icon.classList.replace('fa-sun', 'fa-moon');
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('luxe-theme', 'dark');
                if (icon) icon.classList.replace('fa-moon', 'fa-sun');
            }
        });
    }

    /* ----------------------------------------------------------
       STICKY HEADER
    ---------------------------------------------------------- */
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (header) header.classList.toggle('scrolled', window.scrollY > 50);
    });

    /* ----------------------------------------------------------
       MOBILE MENU
    ---------------------------------------------------------- */
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav           = document.querySelector('nav');
    const navOverlay    = document.getElementById('nav-overlay');

    function openMobileNav() {
        if (!nav) return;
        nav.classList.add('active');
        if (navOverlay) navOverlay.classList.add('active');
        if (mobileMenuBtn) mobileMenuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        document.body.style.overflow = 'hidden';
    }

    function closeMobileNav() {
        if (!nav) return;
        nav.classList.remove('active');
        if (navOverlay) navOverlay.classList.remove('active');
        if (mobileMenuBtn) mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        document.body.style.overflow = '';
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            nav.classList.contains('active') ? closeMobileNav() : openMobileNav();
        });
    }
    if (navOverlay) navOverlay.addEventListener('click', closeMobileNav);
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', closeMobileNav);
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav && nav.classList.contains('active')) closeMobileNav();
    });

    /* ----------------------------------------------------------
       HERO SLIDER
    ---------------------------------------------------------- */
    const heroSlides = document.querySelectorAll('.team-hero-slide');
    let currentSlide = 0;
    if (heroSlides.length > 1) {
        setInterval(() => {
            heroSlides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % heroSlides.length;
            heroSlides[currentSlide].classList.add('active');
        }, 5000);
    }

    /* ----------------------------------------------------------
       GSAP ANIMATIONS
    ---------------------------------------------------------- */
    gsap.registerPlugin(ScrollTrigger);

    // Hero content
    gsap.fromTo('.team-hero-label',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.3, ease: 'power3.out' }
    );
    gsap.fromTo('.team-hero-title',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: 'power3.out' }
    );
    gsap.fromTo('.team-hero-sub',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.8, ease: 'power3.out' }
    );
    gsap.fromTo('.team-hero-stats',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 1.1, ease: 'power3.out' }
    );

    // Team cards scroll animation
    function animateCards() {
        const visibleCards = document.querySelectorAll('.team-card:not(.hidden)');
        gsap.fromTo(visibleCards,
            { y: 60, opacity: 0 },
            {
                y: 0, opacity: 1,
                duration: 0.7,
                stagger: 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.team-grid',
                    start: 'top 85%',
                    once: true
                }
            }
        );
    }
    animateCards();

    // Join section
    gsap.fromTo('.join-team-content',
        { y: 50, opacity: 0 },
        {
            y: 0, opacity: 1, duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: '.join-team-section', start: 'top 80%', once: true }
        }
    );

    /* ----------------------------------------------------------
       FILTER BUTTONS
    ---------------------------------------------------------- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const teamCards  = document.querySelectorAll('.team-card');
    const noResults  = document.getElementById('no-results');

    function applyFilters() {
        const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
        const searchTerm   = (document.getElementById('team-search')?.value || '').toLowerCase().trim();

        let visibleCount = 0;

        teamCards.forEach(card => {
            const category = card.dataset.category || '';
            const text     = card.textContent.toLowerCase();

            const matchesFilter = activeFilter === 'all' || category === activeFilter;
            const matchesSearch = !searchTerm || text.includes(searchTerm);

            if (matchesFilter && matchesSearch) {
                card.classList.remove('hidden');
                card.style.opacity = '0';
                gsap.to(card, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', delay: visibleCount * 0.06 });
                visibleCount++;
            } else {
                card.classList.add('hidden');
            }
        });

        if (noResults) noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            applyFilters();
        });
    });

    /* ----------------------------------------------------------
       SEARCH
    ---------------------------------------------------------- */
    const searchInput = document.getElementById('team-search');
    const searchClear = document.getElementById('search-clear');

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            if (searchClear) searchClear.style.display = searchInput.value ? 'block' : 'none';
            applyFilters();
        });
    }

    if (searchClear) {
        searchClear.addEventListener('click', () => {
            if (searchInput) searchInput.value = '';
            searchClear.style.display = 'none';
            applyFilters();
        });
    }

    /* ----------------------------------------------------------
       PROFILE MODAL
    ---------------------------------------------------------- */
    const modalOverlay = document.getElementById('profile-modal');
    const modalContent = document.getElementById('profile-modal-content');
    const closeModalBtn = document.getElementById('close-profile-modal');

    function openModal(id) {
        const data = teamData[id];
        if (!data || !modalContent) return;

        const socialLinks = [
            data.linkedin ? `<a href="${data.linkedin}" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>` : '',
            data.twitter  ? `<a href="${data.twitter}"  aria-label="Twitter"><i class="fa-brands fa-twitter"></i></a>`   : '',
            data.instagram? `<a href="${data.instagram}" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>` : '',
        ].filter(Boolean).join('');

        const skillTags = data.skills.map(s => `<span class="modal-skill-tag">${s}</span>`).join('');

        modalContent.innerHTML = `
            <div class="modal-profile-header">
                <img src="${data.img}" alt="${data.name}" class="modal-profile-img">
                <div class="modal-profile-info">
                    <h2>${data.name}</h2>
                    <p class="modal-profile-role"><i class="fa-solid fa-briefcase"></i> ${data.role}</p>
                    <span class="modal-profile-dept">${data.dept}</span>
                </div>
            </div>
            <div class="modal-profile-body">
                <div class="modal-stats">
                    <div class="modal-stat">
                        <span class="modal-stat-num">${data.exp}</span>
                        <span class="modal-stat-label">Experience</span>
                    </div>
                    <div class="modal-stat">
                        <span class="modal-stat-num">${data.guests}</span>
                        <span class="modal-stat-label">Guests Served</span>
                    </div>
                    <div class="modal-stat">
                        <span class="modal-stat-num">${data.awards}</span>
                        <span class="modal-stat-label">Awards</span>
                    </div>
                </div>
                <h4>About</h4>
                <p>${data.bio}</p>
                <h4>Specializations</h4>
                <div class="modal-skills">${skillTags}</div>
                <div class="modal-social-row">
                    ${socialLinks}
                    <a href="mailto:${data.email}" class="modal-contact-btn">
                        <i class="fa-solid fa-envelope"></i> Send Email
                    </a>
                </div>
            </div>
        `;

        modalOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modalOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    // Open on "View Profile" click
    document.querySelectorAll('.view-profile-btn').forEach(btn => {
        btn.addEventListener('click', () => openModal(parseInt(btn.dataset.id)));
    });

    // Close button
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);

    // Close on overlay click
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });
    }

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

});
