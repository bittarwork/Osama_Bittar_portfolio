/**
 * Portfolio - Main Entry Point
 * Works with file:// and local server (no ES modules required)
 */

// ===== Config (inline for compatibility) =====
const CONFIG = {
    profile: { email: 'bittar.work@gmail.com' },
    emailjs: { serviceId: 'service_demtupw', templateId: 'template_ewrpd6m' },
    typingTitles: ['Full Stack Developer', 'MERN Stack Specialist', 'Backend Architect', 'ERP Systems Expert', 'Web Development Instructor'],
    typingTitlesAr: ['مطور Full Stack', 'متخصص MERN Stack', 'مهندس Backend', 'خبير أنظمة ERP', 'مدرب تطوير الويب'],
    particlesColor: '#6366f1',
};

// ===== i18n Translations =====
const TRANSLATIONS = {
    ar: {
        // Navigation
        'nav.home': 'الرئيسية',
        'nav.about': 'عني',
        'nav.skills': 'المهارات',
        'nav.projects': 'المشاريع',
        'nav.experience': 'الخبرة',
        'nav.contact': 'تواصل',

        // Hero
        'hero.greeting': 'مرحباً، أنا',
        'hero.description': 'متخصص في بناء أنظمة ERP على مستوى المؤسسات، ولوحات التحكم الإدارية، والتطبيقات المتكاملة باستخدام MERN Stack. أحوّل متطلبات الأعمال المعقدة إلى حلول برمجية أنيقة وجاهزة للإنتاج.',
        'hero.btn.work': 'أعمالي',
        'hero.btn.contact': 'تواصل معي',

        // About
        'about.subtitle': 'تعرّف عليّ أكثر',
        'about.title': 'عني',
        'about.badge': 'سنوات خبرة',
        'about.card1.title': 'التعليم',
        'about.card1.p': 'بكالوريوس هندسة تقنية المعلومات',
        'about.card1.span': 'الجامعة الافتراضية السورية',
        'about.card2.title': 'الخبرة',
        'about.card2.p': '+4 سنوات احترافية',
        'about.card2.span': 'تطوير Full Stack',
        'about.card3.title': 'المشاريع',
        'about.card3.p': '+15 مشروع منجز',
        'about.card3.span': 'أنظمة مؤسسية',
        'about.text1': 'أنا <strong>مطور Full Stack</strong> بخبرة 4 سنوات عملية في تصميم وتسليم تطبيقات ويب احترافية باستخدام MERN Stack.',
        'about.text2': 'تخصصي في بناء <strong>أنظمة ERP على مستوى المؤسسات</strong>، ولوحات التحكم الإدارية، والبنى التحتية للخوادم القابلة للتوسع. أتخصص في تحويل متطلبات الأعمال المعقدة إلى حلول برمجية آمنة وقابلة للصيانة.',
        'about.text3': 'بالإضافة إلى التطوير، أنا شغوف بـ<strong>التدريس والإرشاد</strong>. دربت أكثر من 50 طالباً عبر مؤسسات متعددة تشمل New Horizons وAga Khan Foundation وUNRWA، مساعداً إياهم في بناء مشاريع حقيقية والدخول إلى سوق التقنية.',
        'about.highlight1': 'خبير في تصميم RESTful API وتوثيق JWT',
        'about.highlight2': 'متخصص في أنظمة التحكم بالوصول المبني على الأدوار (RBAC)',
        'about.highlight3': 'أساس متين في معمارية MVC وأنماط التصميم',
        'about.highlight4': 'خبرة في التطبيقات الآنية باستخدام Socket.io',
        'about.btn.cv': 'تحميل السيرة الذاتية',
        'about.btn.contact': 'تواصل معي',

        // Skills
        'skills.subtitle': 'خبراتي',
        'skills.title': 'المهارات التقنية',
        'skills.cat1': 'تطوير الواجهة الأمامية',
        'skills.cat2': 'تطوير الواجهة الخلفية',
        'skills.cat3': 'الأدوات والتقنيات',
        'skills.stack': 'مجموعتي التقنية',
        'skills.level.expert': 'خبير',
        'skills.level.advanced': 'متقدم',
        'skills.level.intermediate': 'متوسط',

        // Projects
        'projects.subtitle': 'أعمالي',
        'projects.title': 'المشاريع المميزة',
        'projects.description': 'عرض لتطبيقات وأنظمة على مستوى المؤسسات قمت ببنائها',
        'projects.p1.type': 'نظام ERP',
        'projects.p1.desc': 'نظام شامل لإدارة حضور الموظفين وعقودهم مع تكامل بصمة الإصبع. يشمل حسابات الرواتب وإدارة الورديات ولوحات التقارير التفصيلية.',
        'projects.p1.f1': 'تكامل البصمة البيومترية',
        'projects.p1.f2': 'رواتب آلية',
        'projects.p2.type': 'إدارة الموارد البشرية',
        'projects.p2.desc': 'منصة ذكية لإدارة الموارد البشرية والحضور لبيئات العمل الحديثة. تشمل إدارة الإجازات وتتبع الأداء وبوابة خدمة ذاتية للموظفين مع تحليلات متقدمة.',
        'projects.p2.f1': 'تحليلات متقدمة',
        'projects.p2.f2': 'إدارة الأدوار',
        'projects.p3.type': 'منصة خدمات',
        'projects.p3.desc': 'نظام آني لإدارة المياه في المملكة العربية السعودية. يبسّط طلبات الصيانة الطارئة وحلول توريد المياه البديلة مع وظائف التجارة الإلكترونية.',
        'projects.p3.f1': 'تتبع في الوقت الفعلي',
        'projects.p3.f2': 'تكامل التجارة الإلكترونية',
        'projects.p4.type': 'سوق إلكتروني',
        'projects.p4.desc': 'سوق إلكتروني مبتكر لإعادة التدوير يربط البائعين بالمشترين. يشمل جدولة الاستلام المتنقل والمزادات الإلكترونية للمواد المعاد تدويرها وتتبع الأثر البيئي.',
        'projects.p4.f1': 'نظام المزادات',
        'projects.p4.f2': 'جدولة الاستلام',
        'projects.p5.name': 'نظام إدارة المخبز',
        'projects.p5.type': 'حل تجاري',
        'projects.p5.desc': 'حل شامل لإدارة المخابز يغطي المخزون والتخطيط الإنتاجي وتتبع المبيعات وطلبات العملاء. يشمل تكامل POS وميزات التقارير اليومية.',
        'projects.p5.f1': 'إدارة المخزون',
        'projects.p5.f2': 'نقطة البيع (POS)',
        'projects.p6.name': 'نظام ERP مخصص',
        'projects.p6.type': 'حل مؤسسي',
        'projects.p6.desc': 'نظام ERP احترافي لإدارة المستودعات والتوزيع. يشمل مخزون متعدد المستودعات وإدارة الموردين والطلب الآلي والتقارير الشاملة.',
        'projects.p6.f1': 'متعدد المستودعات',
        'projects.p6.f2': 'تقارير متقدمة',
        'projects.cta.text': 'تريد رؤية المزيد؟',
        'projects.cta.btn': 'عرض كل المشاريع على GitHub',

        // Experience
        'exp.subtitle': 'مسيرتي',
        'exp.title': 'الخبرة والتعليم',
        'exp.job1.title': 'مطور Full Stack',
        'exp.job1.company': 'RQT - دمشق، سوريا',
        'exp.job1.date': 'أبريل 2024 - ديسمبر 2025',
        'exp.job1.l1': 'صممت وطورت نظام ERP مخصصاً لإدارة المستودعات والتوزيع',
        'exp.job1.l2': 'بنيت نظام مراقبة حضور الموظفين والرواتب مع تكامل الأجهزة البيومترية (5 أجهزة مسح)',
        'exp.job1.l3': 'طورت منصة إدارة طلبات الخدمة الآنية لشركة صيانة مياه سعودية',
        'exp.job1.l4': 'نفذت نظام تجارة إلكترونية متكامل داخل منصة الخدمة',
        'exp.job1.l5': 'طبقت معمارية MVC لضمان قابلية التوسع وسهولة الصيانة',
        'exp.job2.title': 'مدرب تطوير الويب',
        'exp.job2.company': 'مؤسسات متعددة',
        'exp.job2.date': 'فبراير 2024 - حتى الآن',
        'exp.job2.l1': '<strong>New Horizons Syria:</strong> قدمت أكثر من 15 دورة احترافية في React وPHP وتطوير Full Stack',
        'exp.job2.l2': '<strong>مؤسسة آغا خان (AKDN):</strong> أجريت معسكرَين تدريبيَين مكثفَين لأكثر من 50 طالباً',
        'exp.job2.l3': '<strong>UNRWA:</strong> قدمت ندوات ورش عمل تقنية في تقنيات الويب',
        'exp.job2.l4': '<strong>منصة C-Edvisor:</strong> وفرت برامج تدريب عبر الإنترنت والحضور',
        'exp.job2.l5': 'أشرفت على مشاريع التخرج والتحضير المهني لدخول سوق العمل',
        'exp.job3.title': 'مطور ويب / متخصص تجارة إلكترونية',
        'exp.job3.company': 'Concept Art Digital Agency - دمشق',
        'exp.job3.date': 'أكتوبر 2023 - أبريل 2024',
        'exp.job3.l1': 'طورت وخصصت متاجر إلكترونية باستخدام Salla وWordPress',
        'exp.job3.l2': 'بنيت مواقع ثابتة ومبنية على React لعملاء متنوعين',
        'exp.job3.l3': 'نفذت صفحات هبوط تسويقية مع تركيز على الأداء',
        'exp.job3.l4': 'تعاونت مع فرق التسويق لتحسين تجربة المستخدم ورفع معدل التحويل',
        'exp.job4.title': 'صاحب عمل',
        'exp.job4.company': 'عمل حر - دمشق',
        'exp.job4.date': 'ديسمبر 2020 - حتى الآن',
        'exp.job4.l1': 'أدرت جميع عمليات الأعمال والشؤون المالية وخدمة العملاء',
        'exp.job4.l2': 'تعاملت مع الميزانية وإدارة الموردين والقرارات التشغيلية اليومية',
        'exp.job4.l3': 'طورت عمليات الأعمال وتحسين سير العمل',
        'exp.edu.title': 'بكالوريوس هندسة تقنية المعلومات',
        'exp.edu.company': 'الجامعة الافتراضية السورية - دمشق',
        'exp.edu.l1': 'تركيز على هندسة البرمجيات وقواعد البيانات وتقنيات الويب',
        'exp.edu.l2': 'أنجزت مشاريع تشمل تصميم الأنظمة وتطوير التطبيقات',
        'exp.edu.l3': 'أساس متين في الخوارزميات وهياكل البيانات ومعمارية البرمجيات',
        'exp.certs.title': 'الشهادات',
        'exp.certs.c1.name': 'هندسة البرمجيات',
        'exp.certs.c2.name': 'تطوير البرمجيات مفتوحة المصدر',
        'exp.certs.c3.name': 'Python للجميع',
        'exp.certs.c4.name': 'قواعد بيانات Oracle SQL',
        'exp.certs.c5.name': 'الاختراق الأخلاقي',
        'exp.certs.viewBtn': 'عرض الشهادة',

        // Contact
        'contact.subtitle': 'تواصل معي',
        'contact.title': 'اتصل بي',
        'contact.description': 'دعنا نناقش مشروعك أو فرصتك',
        'contact.email': 'البريد الإلكتروني',
        'contact.phone': 'الهاتف',
        'contact.whatsapp': 'محادثة على واتساب',
        'contact.telegram': 'محادثة على تيليغرام',
        'contact.location': 'الموقع',
        'contact.locationVal': 'دمشق، سوريا',
        'contact.website': 'الموقع الإلكتروني',
        'contact.follow': 'تابعني',
        'contact.form.name': 'اسمك',
        'contact.form.namePH': 'محمد أحمد',
        'contact.form.email': 'بريدك الإلكتروني',
        'contact.form.subject': 'الموضوع',
        'contact.form.subjectPH': 'نقاش مشروع',
        'contact.form.message': 'الرسالة',
        'contact.form.messagePH': 'أخبرني عن مشروعك...',
        'contact.form.send': 'إرسال الرسالة',

        // Footer
        'footer.brand': 'مطور Full Stack متخصص في MERN Stack والأنظمة المؤسسية',
        'footer.quickLinks': 'روابط سريعة',
        'footer.contact': 'تواصل',
        'footer.social': 'التواصل الاجتماعي',
        'footer.copy': '© 2026 أسامة بطار. جميع الحقوق محفوظة.',
    }
};

// ===== Language Toggle =====
const initLanguage = () => {
    const langToggle = document.getElementById('langToggle');
    if (!langToggle) return;

    // Load saved language or default to English
    const savedLang = localStorage.getItem('lang') || 'en';
    applyLanguage(savedLang);

    langToggle.addEventListener('click', () => {
        const currentLang = document.documentElement.getAttribute('lang') || 'en';
        const newLang = currentLang === 'en' ? 'ar' : 'en';
        applyLanguage(newLang);
        localStorage.setItem('lang', newLang);
    });
};

// Cache of original English text indexed by i18n key
const _enCache = {};
const _enPlaceholderCache = {};

const cacheEnglish = () => {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (_enCache[key] === undefined) _enCache[key] = el.innerHTML;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (_enPlaceholderCache[key] === undefined) _enPlaceholderCache[key] = el.getAttribute('placeholder');
    });
};

const applyLanguage = (lang) => {
    const langToggle = document.getElementById('langToggle');
    const isAr = lang === 'ar';

    // Cache English values before first translation
    cacheEnglish();

    // Set document direction and lang attribute
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', isAr ? 'rtl' : 'ltr');

    // Toggle button label
    if (langToggle) {
        langToggle.querySelector('.lang-icon').textContent = isAr ? 'EN' : 'ع';
        langToggle.setAttribute('aria-label', isAr ? 'Switch to English' : 'التبديل إلى العربية');
    }

    if (isAr) {
        // Apply Arabic translations
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            const translation = TRANSLATIONS.ar[key];
            if (translation !== undefined) el.innerHTML = translation;
        });

        // Apply Arabic placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            const key = el.getAttribute('data-i18n-placeholder');
            const translation = TRANSLATIONS.ar[key];
            if (translation !== undefined) el.setAttribute('placeholder', translation);
        });
    } else {
        // Restore cached English text
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (_enCache[key] !== undefined) el.innerHTML = _enCache[key];
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (_enPlaceholderCache[key] !== undefined) el.setAttribute('placeholder', _enPlaceholderCache[key]);
        });
    }

    // Signal language to typing animation
    window._i18nLang = lang;
};

// ===== Preloader =====
const initPreloader = () => {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('fade-out');
            setTimeout(() => { preloader.style.display = 'none'; }, 500);
        }, 1000);
    });
};

// ===== Theme Toggle =====
const initTheme = () => {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);

    const updateThemeIcon = () => {
        const icon = themeToggle.querySelector('i');
        const theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    };
    updateThemeIcon();

    themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const newTheme = current === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon();
    });
};

// ===== Navigation =====
const activateNavLink = () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    sections.forEach((section) => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const link = document.querySelector('.nav-link[href*="' + sectionId + '"]');
        if (!link) return;
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
};

const initNavigation = () => {
    const body = document.body;
    const navbar = document.getElementById('navbar');
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollTop = document.getElementById('scrollTop');

    if (!navbar || !navMenu || !hamburger) return;

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            body.style.overflow = 'auto';
        });
    });

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 100) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
        if (scrollTop) {
            if (currentScroll > 300) scrollTop.classList.add('visible');
            else scrollTop.classList.remove('visible');
        }
    });

    if (scrollTop) {
        scrollTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
};

// ===== Typing Animation =====
const initTyping = () => {
    const typingText = document.getElementById('typingText');
    if (!typingText) return;

    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 150;

    const getCurrentTitles = () => {
        return (window._i18nLang === 'ar' ? CONFIG.typingTitlesAr : CONFIG.typingTitles) || ['Full Stack Developer'];
    };

    const typeTitle = () => {
        const titles = getCurrentTitles();
        // Keep titleIndex in range if language switched and arrays differ in length
        if (titleIndex >= titles.length) titleIndex = 0;
        const currentTitle = titles[titleIndex];
        if (isDeleting) {
            typingText.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 75;
        } else {
            typingText.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 150;
        }
        if (!isDeleting && charIndex === currentTitle.length) {
            isDeleting = true;
            typingSpeed = 2000;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            typingSpeed = 500;
        }
        setTimeout(typeTitle, typingSpeed);
    };
    setTimeout(typeTitle, 1000);
};

// ===== Particles.js =====
const initParticles = () => {
    if (typeof particlesJS === 'undefined') return;
    const color = CONFIG.particlesColor || '#6366f1';
    particlesJS('particles-js', {
        particles: {
            number: { value: 80, density: { enable: true, value_area: 800 } },
            color: { value: color },
            shape: { type: 'circle', stroke: { width: 0, color: '#000000' } },
            opacity: { value: 0.5, random: false, anim: { enable: false } },
            size: { value: 3, random: true, anim: { enable: false } },
            line_linked: { enable: true, distance: 150, color: color, opacity: 0.4, width: 1 },
            move: { enable: true, speed: 2, direction: 'none', random: false, straight: false, out_mode: 'out', bounce: false },
        },
        interactivity: {
            detect_on: 'canvas',
            events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' }, resize: true },
            modes: { grab: { distance: 140, line_linked: { opacity: 1 } }, push: { particles_nb: 4 } },
        },
        retina_detect: true,
    });
};

// ===== Skills Animation =====
const animateSkills = () => {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach((bar) => {
        const progress = bar.getAttribute('data-progress');
        const rect = bar.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            bar.style.width = progress + '%';
        }
    });
};

const initSkills = () => {
    window.addEventListener('scroll', animateSkills);
    window.addEventListener('load', animateSkills);
};

// ===== Notification =====
const showNotification = (message, type) => {
    type = type || 'info';
    const notification = document.createElement('div');
    notification.className = 'notification notification-' + type;
    notification.innerHTML = '<i class="fas fa-' + (type === 'success' ? 'check-circle' : 'exclamation-circle') + '"></i><span>' + message + '</span>';
    notification.style.cssText = 'position:fixed;top:100px;right:20px;background:' + (type === 'success' ? '#10b981' : '#ef4444') + ';color:white;padding:1rem 1.5rem;border-radius:0.75rem;box-shadow:0 10px 25px rgba(0,0,0,0.2);display:flex;align-items:center;gap:1rem;z-index:10000;animation:notificationSlideIn 0.3s ease-out;';
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.style.animation = 'notificationSlideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
};

// Inject notification styles
(function () {
    if (document.getElementById('notification-styles')) return;
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = '@keyframes notificationSlideIn{from{transform:translateX(400px);opacity:0}to{transform:translateX(0);opacity:1}}@keyframes notificationSlideOut{from{transform:translateX(0);opacity:1}to{transform:translateX(400px);opacity:0}}';
    document.head.appendChild(style);
})();

// ===== Contact Form =====
const initContactForm = () => {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('.btn-submit');
        const originalText = submitBtn && submitBtn.querySelector('span') ? submitBtn.querySelector('span').textContent : 'Send Message';

        submitBtn.disabled = true;
        if (submitBtn.querySelector('span')) submitBtn.querySelector('span').textContent = 'Sending...';
        if (submitBtn.querySelector('i')) submitBtn.querySelector('i').className = 'fas fa-spinner fa-spin';

        const formData = {
            from_name: document.getElementById('name').value,
            from_email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value,
            to_email: CONFIG.profile.email,
        };

        try {
            if (typeof emailjs !== 'undefined') {
                await emailjs.send(CONFIG.emailjs.serviceId, CONFIG.emailjs.templateId, formData);
                showNotification("Message sent successfully! I'll get back to you soon.", 'success');
                contactForm.reset();
            } else {
                const mailtoLink = 'mailto:' + CONFIG.profile.email + '?subject=' + encodeURIComponent(formData.subject) + '&body=' + encodeURIComponent('From: ' + formData.from_name + ' (' + formData.from_email + ')\n\n' + formData.message);
                window.location.href = mailtoLink;
                showNotification('Opening your email client...', 'success');
            }
        } catch (error) {
            console.error('Email send error:', error);
            showNotification('Failed to send via form. Opening email client...', 'error');
            const mailtoLink = 'mailto:' + CONFIG.profile.email + '?subject=' + encodeURIComponent(formData.subject) + '&body=' + encodeURIComponent('From: ' + formData.from_name + ' (' + formData.from_email + ')\n\n' + formData.message);
            setTimeout(function () { window.location.href = mailtoLink; }, 2000);
        } finally {
            submitBtn.disabled = false;
            if (submitBtn.querySelector('span')) submitBtn.querySelector('span').textContent = originalText;
            if (submitBtn.querySelector('i')) submitBtn.querySelector('i').className = 'fas fa-paper-plane';
        }
    });
};

// ===== Smooth Scroll =====
const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
};

// ===== Debounce =====
const debounce = function (func, wait) {
    let timeout;
    return function () {
        const args = arguments;
        const later = function () {
            clearTimeout(timeout);
            func.apply(null, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// ===== Initialize =====
initPreloader();
initTheme();
initLanguage();
initNavigation();
initTyping();
initParticles();
initSkills();
initContactForm();
initSmoothScroll();

window.addEventListener('scroll', debounce(function () {
    activateNavLink();
    animateSkills();
}, 10));

// AOS
if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 1000, once: true, offset: 100, easing: 'ease-in-out' });
}

// Konami Code
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;
document.addEventListener('keydown', function (e) {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            showNotification('Konami Code Activated! You found the secret!', 'success');
            document.body.style.animation = 'rainbow 2s infinite';
            konamiIndex = 0;
            const rainbowStyle = document.createElement('style');
            rainbowStyle.textContent = '@keyframes rainbow{0%{filter:hue-rotate(0deg)}100%{filter:hue-rotate(360deg)}}';
            document.head.appendChild(rainbowStyle);
            setTimeout(function () { document.body.style.animation = ''; }, 5000);
        }
    } else {
        konamiIndex = 0;
    }
});
