/**
 * Portfolio - Main Entry Point
 * Works with file:// and local server (no ES modules required)
 */

// ===== Config (inline for compatibility) =====
const CONFIG = {
    profile: { email: 'bittar.work@gmail.com' },
    emailjs: { serviceId: 'service_demtupw', templateId: 'template_ewrpd6m' },
    typingTitles: ['Software Engineer', 'Product Builder', 'Founder, Deltra Academy', 'Technical Instructor'],
    typingTitlesAr: ['مهندس برمجيات', 'بنّاء منتجات', 'مؤسس دلتر أكاديمي', 'مدرب تقني'],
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
        'hero.role': 'مؤسس دلتر أكاديمي · مدرب تقني',
        'hero.description': 'أصمم الأنظمة وأبنيها وأشغّلها لحل مسائل عمل حقيقية، من منصة أكاديمية إلى أنظمة ذكاء محلية للعمل اليومي.',
        'hero.btn.work': 'أعمالي',
        'hero.btn.cv': 'تحميل السيرة',
        'hero.btn.contact': 'تواصل معي',
        'hero.step1': 'أفهم',
        'hero.step2': 'أصمم',
        'hero.step3': 'أبني',
        'hero.step4': 'أشغّل',

        // About
        'about.subtitle': 'تعرّف عليّ أكثر',
        'about.title': 'عني',
        'about.badge': 'سنوات خبرة',
        'about.card1.title': 'التعليم',
        'about.card1.p': 'بكالوريوس هندسة تقنية المعلومات',
        'about.card1.span': 'الجامعة الافتراضية السورية',
        'about.card2.title': 'الخبرة',
        'about.card2.p': 'منذ 2021',
        'about.card2.span': 'منتجات وعملاء وتدريس',
        'about.card3.title': 'المنتج',
        'about.card3.p': 'دلتر أكاديمي',
        'about.card3.span': 'أسستها وبنيتها وأشغّلها',
        'about.text1': 'أنا <strong>مهندس برمجيات</strong> آخذ مسألة العمل من التصميم إلى التنفيذ والنشر ثم الصيانة.',
        'about.text2': 'أوضح مثال هو <strong>دلتر أكاديمي</strong>، المعهد الذي أسسته. بنيت نظام التعلم والقبول والصفوف المباشرة والمالية والنشر، وما زلت أديره.',
        'about.text3': 'أدرّس أيضاً. المسار الموثق هو برنامج ويب من <strong>85 ساعة</strong> في HTML وCSS وJavaScript وReact وNode.js، مع نيوهورايزونز سوريا وC-Edvisor ومؤسسة الآغا خان والأونروا. سيرتي تسجّل حوالي 750 طالباً عبر هذه البرامج.',
        'about.highlight1': 'أنظمة أدوار وسجلات تدقيق ونماذج PostgreSQL',
        'about.highlight2': 'نماذج لغة محلية وتفريغ صوت لمسارات عمل حقيقية',
        'about.highlight3': 'Docker وLinux ومسار نشر على VPS أصونه بنفسي',
        'about.highlight4': 'تدريس نفس مسار الويب الذي أستخدمه لشحن المنتجات',
        'about.btn.cv': 'تحميل السيرة الذاتية',
        'about.btn.contact': 'تواصل معي',

        // Skills
        'skills.subtitle': 'خبراتي',
        'skills.title': 'المهارات التقنية',
        'skills.cat1': 'هندسة الواجهة',
        'skills.cat2': 'الخادم والبيانات',
        'skills.cat3': 'الذكاء والأتمتة',
        'skills.cat4': 'البنية التحتية',
        'skills.where.deltra': 'دلتر أكاديمي',
        'skills.where.both': 'المنتجات والواجهات الأقدم',
        'skills.where.local': 'المساعد المحلي',
        'skills.where.earlier': 'واجهات عامة أقدم',
        'skills.where.bakery': 'تطبيق المخبز، قيد البناء',
        'skills.where.optional': 'اختياري عند وجود مفتاح',
        'skills.stack': 'مجموعتي التقنية',
        'skills.level.expert': 'خبير',
        'skills.level.advanced': 'متقدم',
        'skills.level.intermediate': 'متوسط',

        // Projects
        'projects.subtitle': 'أعمالي',
        'projects.title': 'المشاريع المميزة',
        'projects.description': 'منتجات أشغّلها، وأنظمة تبقى على جهاز محلي، وأعمال أقدم موضّحة بهذه الصفة.',
        'projects.filter.all': 'الكل',
        'projects.filter.product': 'منتجات',
        'projects.filter.ai': 'ذكاء',
        'projects.filter.progress': 'قيد البناء',
        'projects.filter.demo': 'عروض',
        'projects.filter.earlier': 'أقدم',
        'projects.search': 'ابحث في المشاريع',
        'projects.empty': 'لا مشاريع تطابق هذا التصفية.',
        'projects.case': 'دراسة الحالة',
        'projects.deltra.type': 'منصة تعليم',
        'projects.deltra.status': 'أسستها وأشغّلها',
        'projects.deltra.desc': 'نظام تشغيل الأكاديمية التي أسستها. التعلم والقبول والصفوف المباشرة والتقييم والمالية والموقع العام، بنيتها وأصونها.',
        'projects.ai.name': 'خدمة عملاء بالذكاء',
        'projects.ai.type': 'مساعد حجز',
        'projects.ai.status': 'يعمل محلياً',
        'projects.ai.desc': 'مسار واحد لواتساب وإنستغرام وماسنجر. نموذج محلي يجمع الحجز والسعر بالليرة السورية. المشرف يؤكد. الصور غير مفهومة.',
        'projects.life.type': 'مساعد مالي شخصي',
        'projects.life.status': 'أداة شخصية',
        'projects.life.desc': 'بوت تيليغرام خاص. النص العربي أو الرسالة الصوتية تصبح سطراً في Excel للدخل والصرف والديون وميزانية الشهر. النموذج يعمل على جهازي.',
        'projects.gofast.type': 'تاكسي وتوصيل',
        'projects.gofast.status': 'قيد البناء',
        'projects.gofast.desc': 'بناء مشترك لدمشق. أملك مسار المطعم والسائق. طلب تاكسي الزبون وقبول المطعم موجودان. التتبع الحي ولوحة الإدارة غير موجودين.',
        'projects.emp.type': 'سجلات العاملين',
        'projects.emp.status': 'عرض للملف المهني',
        'projects.emp.desc': 'حضور وعقود وسحوبات مواد وأجر محسوب من الساعات، مع استيراد حضور ZKTeco. المستودع يقدّمه كعرض مفصّل، لا كمنتج مكتمل.',
        'projects.auto.name': 'سوق قطع السيارات',
        'projects.auto.type': 'عرض تجارة إلكترونية',
        'projects.auto.desc': 'واجهة متجر عامة بتكامل OpenAI. المستودع يقول إنها عرض للملف المهني وليست جاهزة للإنتاج.',
        'projects.bakery.name': 'توزيع المخبز',
        'projects.bakery.type': 'تشغيل',
        'projects.bakery.desc': 'طلبات وأرصدة محلات ومرتجعات وشاشة هاتف للموزّع. مبني من أوراق جولات حقيقية. غير منشور، ولا عرض عام.',
        'projects.earlier.type': 'مستودع أقدم',
        'projects.earlier.status': 'مصدر عام',
        'projects.altro.desc': 'مستودع أقدم للموارد البشرية والحضور. أبقيه كتاريخ للمصدر، لا كمنتج أشغّله اليوم.',
        'projects.blue.desc': 'تطبيق طلبات خدمة مياه للسعودية: React وNode.js وMongoDB ولوحة إدارة. مصدر عام، ولا أدّعي هنا أنه نظام إنتاج.',
        'projects.eco.desc': 'تطبيق إعادة تدوير لطلبات الاستلام ومزادات المواد. مصدر عام من مرحلة أقدم.',
        'projects.cta.text': 'تريد رؤية المزيد؟',
        'projects.cta.btn': 'عرض كل المشاريع على GitHub',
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
        'exp.deltra.title': 'مؤسس ومهندس برمجيات',
        'exp.deltra.company': 'دلتر أكاديمي — دمشق',
        'exp.deltra.date': '2026 — حتى الآن',
        'exp.deltra.l1': 'أسست الأكاديمية وبنيت المنصة التي تدير القبول والدفعات والصفوف المباشرة والاختبارات والشهادات والمالية.',
        'exp.deltra.l2': 'أشحن تطبيق الويب والواجهة البرمجية وقاعدة البيانات والنشر على VPS بنفسي.',
        'exp.deltra.l3': 'أدرّس تطوير الويب بالتوازي، بما فيه مسار 85 ساعة في HTML وCSS وJavaScript وReact وNode.js.',
        'exp.job1.title': 'أخصائي أنظمة إدارية',
        'exp.job1.company': 'RQT — دمشق',
        'exp.job1.date': 'نيسان 2024 — كانون الأول 2025',
        'exp.job1.l1': 'شغّلت نظام المستودعات والتوزيع، ونظام الرواتب والحضور الموصول بخمسة أجهزة بيومترية.',
        'exp.job1.l2': 'أدرت منصة طلبات خدمة آنية وصلاحيات المستخدمين ومسارات العمل.',
        'exp.job2.title': 'مدرب تطوير الويب',
        'exp.job2.company': 'مؤسسات متعددة',
        'exp.job2.date': 'فبراير 2024 - حتى الآن',
        'exp.job2.l1': '<strong>نيوهورايزونز سوريا</strong> (شباط 2024 — حتى الآن) و<strong>C-Edvisor</strong> (تموز 2024 — حتى الآن): مسار 85 ساعة في HTML وCSS وJavaScript وReact وNode.js.',
        'exp.job2.l2': '<strong>مؤسسة الآغا خان</strong> (تشرين الأول 2024 — نيسان 2025): دورتان مكثفتان.',
        'exp.job2.l3': '<strong>الأونروا</strong> (تشرين الأول 2025): ندوات وورش عملية.',
        'exp.job2.l4': 'سيرتي تسجّل حوالي 750 طالباً عبر هذه البرامج، ومتابعة بأن حوالي 80 وجدوا عملاً.',
        'exp.job3.title': 'مطور ويب / متخصص تجارة إلكترونية',
        'exp.job3.company': 'Concept Art Digital Agency - دمشق',
        'exp.job3.date': 'أكتوبر 2023 - أبريل 2024',
        'exp.job3.l1': 'طورت وخصصت متاجر إلكترونية باستخدام Salla وWordPress',
        'exp.job3.l2': 'بنيت مواقع ثابتة ومبنية على React لعملاء متنوعين',
        'exp.job3.l3': 'نفذت صفحات هبوط تسويقية مع تركيز على الأداء',
        'exp.job3.l4': 'تعاونت مع فرق التسويق لتحسين تجربة المستخدم ورفع معدل التحويل',
        'exp.job4.title': 'مهندس برمجيات مستقل',
        'exp.job4.company': 'دمشق، وعملاء عن بعد',
        'exp.job4.date': '2021 — حتى الآن',
        'exp.job4.l1': 'أنظمة متكاملة منذ 2022، منها منصة الأكاديمية وأدوات لعملاء في سوريا والسعودية.',
        'exp.job4.l2': 'المستودعات العامة الأقدم تغطي سجلات العاملين وطلبات المياه وإعادة التدوير وعرض قطع السيارات.',
        'exp.edu.title': 'بكالوريوس هندسة تقنية المعلومات',
        'exp.edu.company': 'الجامعة الافتراضية السورية - دمشق',
        'exp.edu.l1': 'هندسة البرمجيات وقواعد البيانات وتقنيات الويب.',
        'exp.edu.l2': 'وثيقة الشهادة لم تصدر بعد.',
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
        'footer.brand': 'مهندس برمجيات. مؤسس دلتر أكاديمي. مدرب تقني.',
        'footer.quickLinks': 'روابط سريعة',
        'footer.contact': 'تواصل',
        'footer.social': 'التواصل الاجتماعي',
        'footer.copy': '© 2026 محمد أسامة بيطار. جميع الحقوق محفوظة.',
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

    document.querySelectorAll('[data-en]').forEach((el) => {
        const value = isAr ? el.getAttribute('data-ar') : el.getAttribute('data-en');
        if (value) el.textContent = value;
    });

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
    const storedTheme = localStorage.getItem('theme');
    const preferredTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const currentTheme = storedTheme || preferredTheme;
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
    if (!document.getElementById('particles-js')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const color = CONFIG.particlesColor || '#6366f1';
    particlesJS('particles-js', {
        particles: {
            number: { value: 36, density: { enable: true, value_area: 900 } },
            color: { value: color },
            shape: { type: 'circle', stroke: { width: 0, color: '#000000' } },
            opacity: { value: 0.35, random: false, anim: { enable: false } },
            size: { value: 3, random: true, anim: { enable: false } },
            line_linked: { enable: true, distance: 150, color: color, opacity: 0.4, width: 1 },
            move: { enable: true, speed: 1.1, direction: 'none', random: false, straight: false, out_mode: 'out', bounce: false },
        },
        interactivity: {
            detect_on: 'canvas',
            events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: false, mode: 'push' }, resize: true },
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
        const arabicUi = window._i18nLang === 'ar';
        if (submitBtn.querySelector('span')) submitBtn.querySelector('span').textContent = arabicUi ? 'جارٍ الإرسال...' : 'Sending...';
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
                showNotification(arabicUi ? 'وصلت الرسالة. سأعود إليك.' : "Message sent successfully! I'll get back to you soon.", 'success');
                contactForm.reset();
            } else {
                const mailtoLink = 'mailto:' + CONFIG.profile.email + '?subject=' + encodeURIComponent(formData.subject) + '&body=' + encodeURIComponent('From: ' + formData.from_name + ' (' + formData.from_email + ')\n\n' + formData.message);
                window.location.href = mailtoLink;
                showNotification(arabicUi ? 'جارٍ فتح بريدك...' : 'Opening your email client...', 'success');
            }
        } catch (error) {
            console.error('Email send error:', error);
            showNotification(arabicUi ? 'تعذر الإرسال. سأفتح بريدك.' : 'Failed to send via form. Opening email client...', 'error');
            const mailtoLink = 'mailto:' + CONFIG.profile.email + '?subject=' + encodeURIComponent(formData.subject) + '&body=' + encodeURIComponent('From: ' + formData.from_name + ' (' + formData.from_email + ')\n\n' + formData.message);
            setTimeout(function () { window.location.href = mailtoLink; }, 2000);
        } finally {
            submitBtn.disabled = false;
            if (submitBtn.querySelector('span')) submitBtn.querySelector('span').textContent = originalText;
            if (submitBtn.querySelector('i')) submitBtn.querySelector('i').className = 'fas fa-paper-plane';
        }
    });
};

// ===== Project filters =====
const initProjectFilters = () => {
    const grid = document.querySelector('.projects-grid');
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll('[data-kind]'));
    const buttons = Array.from(document.querySelectorAll('.filter-btn'));
    const search = document.getElementById('projectSearch');
    const empty = document.getElementById('projectsEmpty');
    let filter = 'all';

    const apply = () => {
        const query = (search && search.value ? search.value : '').trim().toLowerCase();
        let shown = 0;
        cards.forEach((card) => {
            const kinds = (card.dataset.kind || '').split(/\s+/);
            const haystack = ((card.dataset.search || '') + ' ' + card.textContent).toLowerCase();
            const kindOk = filter === 'all' || kinds.indexOf(filter) !== -1;
            const textOk = !query || haystack.indexOf(query) !== -1;
            const visible = kindOk && textOk;
            card.hidden = !visible;
            if (visible) shown += 1;
        });
        if (empty) empty.hidden = shown !== 0;
    };

    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            filter = button.dataset.filter || 'all';
            buttons.forEach((item) => {
                const active = item === button;
                item.classList.toggle('is-active', active);
                item.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
            apply();
        });
    });
    if (search) search.addEventListener('input', apply);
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
initProjectFilters();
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
