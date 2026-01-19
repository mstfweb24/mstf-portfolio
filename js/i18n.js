/* ============================================
   MSTF Graphics Portfolio - i18n (Internationalization)
   ============================================ */

const i18n = {
    currentLang: 'el',
    translations: {},

    // Initialize i18n
    init: function() {
        this.loadSavedLanguage();
        this.loadTranslations();
        this.bindLanguageButtons();
        this.checkUrlHash();
    },

    // Load saved language from localStorage
    loadSavedLanguage: function() {
        const savedLang = localStorage.getItem('mstf-lang');
        if (savedLang && ['el', 'tr', 'en', 'bg'].includes(savedLang)) {
            this.currentLang = savedLang;
        }
    },

    // Check URL hash for language
    checkUrlHash: function() {
        const hash = window.location.hash.slice(1);
        if (['el', 'tr', 'en', 'bg'].includes(hash)) {
            this.currentLang = hash;
            this.setLanguage(hash);
        }
    },

    // Load all translations
    loadTranslations: function() {
        // Embedded translations for faster loading
        this.translations = {
            el: {
                nav: {
                    home: "Αρχική",
                    services: "Υπηρεσίες",
                    portfolio: "Portfolio",
                    about: "Σχετικά",
                    contact: "Επικοινωνία"
                },
                hero: {
                    title1: "Επαγγελματικός",
                    title2: "Γραφικός & Web Design",
                    subtitle: "15+ χρόνια εμπειρίας • Κομοτηνή, Ελλάδα",
                    btn1: "Δείτε τη Δουλειά μου",
                    btn2: "Επικοινωνήστε",
                    scroll: "Κύλιση"
                },
                services: {
                    title: "Υπηρεσίες",
                    subtitle: "Ολοκληρωμένες λύσεις σχεδιασμού για την επιχείρησή σας",
                    logo: {
                        title: "Σχεδιασμός Logo",
                        desc: "Μοναδικά και αξέχαστα λογότυπα που αντιπροσωπεύουν την ταυτότητα της επιχείρησής σας."
                    },
                    signage: {
                        title: "Ταμπέλες & Επιγραφές",
                        desc: "Εντυπωσιακές ταμπέλες καταστημάτων και επιγραφές οχημάτων."
                    },
                    cards: {
                        title: "Επαγγελματικές Κάρτες",
                        desc: "Επαγγελματικές κάρτες και πλήρης εταιρική ταυτότητα."
                    },
                    brochures: {
                        title: "Φυλλάδια & Καταλόγοι",
                        desc: "Ελκυστικά φυλλάδια και καταλόγοι προϊόντων για την προώθησή σας."
                    },
                    web: {
                        title: "Web Design",
                        desc: "Σύγχρονες και λειτουργικές ιστοσελίδες που προσελκύουν πελάτες."
                    },
                    print: {
                        title: "Εκτυπωμένα Προϊόντα",
                        desc: "Προσωποποιημένα δώρα, ρούχα με εκτύπωση και διαφημιστικά είδη."
                    }
                },
                portfolio: {
                    title: "Portfolio",
                    subtitle: "Επιλεγμένα έργα από τη συλλογή μου",
                    filter: {
                        all: "Όλα",
                        logo: "Logo",
                        signage: "Ταμπέλες",
                        web: "Web",
                        print: "Εκτύπωση",
                        corporate: "Εταιρική"
                    },
                    items: {
                        logo1: "Εταιρικό Logo",
                        logo1desc: "Σχεδιασμός λογοτύπου",
                        sign1: "Ταμπέλα Καταστήματος",
                        sign1desc: "Εξωτερική επιγραφή",
                        web1: "Εταιρική Ιστοσελίδα",
                        web1desc: "Web design & development",
                        card1: "Επαγγελματικές Κάρτες",
                        card1desc: "Εκτύπωση offset",
                        corp1: "Εταιρική Ταυτότητα",
                        corp1desc: "Πλήρες πακέτο branding",
                        logo2: "Μοντέρνο Logo",
                        logo2desc: "Minimalist design",
                        broch1: "Εταιρικό Φυλλάδιο",
                        broch1desc: "Τριπτύχο φυλλάδιο",
                        vehicle1: "Γράφημα Οχήματος",
                        vehicle1desc: "Full vehicle wrap",
                        web2: "E-commerce Site",
                        web2desc: "Online κατάστημα"
                    }
                },
                about: {
                    title: "Σχετικά με Εμένα",
                    role: "Γραφίστας & Web Designer",
                    desc: "Με πάνω από 15 χρόνια εμπειρίας στον χώρο του γραφικού σχεδιασμού και της κατασκευής ιστοσελίδων, προσφέρω ολοκληρωμένες λύσεις για επιχειρήσεις κάθε μεγέθους. Από το κατάστημά μου στο κέντρο της Κομοτηνής, εξυπηρετώ πελάτες σε όλη την Ελλάδα και το εξωτερικό.",
                    badge: "Χρόνια Εμπειρίας",
                    stats: {
                        years: "Χρόνια",
                        projects: "Έργα",
                        clients: "Πελάτες"
                    },
                    store: {
                        title: "MSTF Graphics & Store",
                        location: "Κέντρο Κομοτηνής, Ελλάδα",
                        btn: "Επισκεφθείτε το Κατάστημα"
                    }
                },
                contact: {
                    title: "Επικοινωνία",
                    subtitle: "Ας συνεργαστούμε για το επόμενο project σας",
                    phone: "Τηλέφωνο",
                    address: "Διεύθυνση",
                    addressText: "Κέντρο Κομοτηνής<br>Ροδόπη, Ελλάδα",
                    cta: {
                        title: "Έτοιμοι να Ξεκινήσουμε;",
                        desc: "Στείλτε μου μήνυμα και θα επικοινωνήσω μαζί σας το συντομότερο δυνατό.",
                        btn: "Στείλτε Μήνυμα"
                    }
                },
                footer: {
                    rights: "Με επιφύλαξη παντός δικαιώματος."
                }
            },

            tr: {
                nav: {
                    home: "Ana Sayfa",
                    services: "Hizmetler",
                    portfolio: "Portfolyo",
                    about: "Hakkımda",
                    contact: "İletişim"
                },
                hero: {
                    title1: "Profesyonel",
                    title2: "Grafik & Web Tasarım",
                    subtitle: "15+ Yıl Deneyim • Gümülcine, Yunanistan",
                    btn1: "Çalışmalarımı İncele",
                    btn2: "İletişime Geç",
                    scroll: "Kaydır"
                },
                services: {
                    title: "Hizmetler",
                    subtitle: "İşletmeniz için kapsamlı tasarım çözümleri",
                    logo: {
                        title: "Logo Tasarımı",
                        desc: "İşletmenizin kimliğini yansıtan özgün ve akılda kalıcı logolar."
                    },
                    signage: {
                        title: "Tabela & Cephe",
                        desc: "Etkileyici mağaza tabelaları ve araç giydirme."
                    },
                    cards: {
                        title: "Kartvizit",
                        desc: "Profesyonel kartvizitler ve tam kurumsal kimlik."
                    },
                    brochures: {
                        title: "Broşür & Katalog",
                        desc: "Tanıtımınız için çekici broşürler ve ürün katalogları."
                    },
                    web: {
                        title: "Web Tasarım",
                        desc: "Müşteri çeken modern ve işlevsel web siteleri."
                    },
                    print: {
                        title: "Baskılı Ürünler",
                        desc: "Kişiselleştirilmiş hediyeler, baskılı giysiler ve promosyon ürünleri."
                    }
                },
                portfolio: {
                    title: "Portfolyo",
                    subtitle: "Koleksiyonumdan seçme çalışmalar",
                    filter: {
                        all: "Tümü",
                        logo: "Logo",
                        signage: "Tabela",
                        web: "Web",
                        print: "Baskı",
                        corporate: "Kurumsal"
                    },
                    items: {
                        logo1: "Kurumsal Logo",
                        logo1desc: "Logo tasarımı",
                        sign1: "Mağaza Tabelası",
                        sign1desc: "Dış cephe tabelası",
                        web1: "Kurumsal Web Sitesi",
                        web1desc: "Web tasarım & geliştirme",
                        card1: "Kartvizitler",
                        card1desc: "Ofset baskı",
                        corp1: "Kurumsal Kimlik",
                        corp1desc: "Tam branding paketi",
                        logo2: "Modern Logo",
                        logo2desc: "Minimalist tasarım",
                        broch1: "Kurumsal Broşür",
                        broch1desc: "Üç katlı broşür",
                        vehicle1: "Araç Giydirme",
                        vehicle1desc: "Tam araç kaplama",
                        web2: "E-ticaret Sitesi",
                        web2desc: "Online mağaza"
                    }
                },
                about: {
                    title: "Hakkımda",
                    role: "Grafik Tasarımcı & Web Tasarımcı",
                    desc: "15 yılı aşkın grafik tasarım ve web sitesi geliştirme deneyimim ile her ölçekteki işletmeye kapsamlı çözümler sunuyorum. Gümülcine şehir merkezindeki mağazamdan Yunanistan geneli ve yurtdışındaki müşterilere hizmet veriyorum.",
                    badge: "Yıl Deneyim",
                    stats: {
                        years: "Yıl",
                        projects: "Proje",
                        clients: "Müşteri"
                    },
                    store: {
                        title: "MSTF Graphics & Store",
                        location: "Gümülcine Merkez, Yunanistan",
                        btn: "Mağazayı Ziyaret Et"
                    }
                },
                contact: {
                    title: "İletişim",
                    subtitle: "Bir sonraki projeniz için birlikte çalışalım",
                    phone: "Telefon",
                    address: "Adres",
                    addressText: "Gümülcine Merkez<br>Rodop, Yunanistan",
                    cta: {
                        title: "Başlamaya Hazır mısınız?",
                        desc: "Bana mesaj gönderin, en kısa sürede size dönüş yapacağım.",
                        btn: "Mesaj Gönder"
                    }
                },
                footer: {
                    rights: "Tüm hakları saklıdır."
                }
            },

            en: {
                nav: {
                    home: "Home",
                    services: "Services",
                    portfolio: "Portfolio",
                    about: "About",
                    contact: "Contact"
                },
                hero: {
                    title1: "Professional",
                    title2: "Graphic & Web Design",
                    subtitle: "15+ Years Experience • Komotini, Greece",
                    btn1: "View My Work",
                    btn2: "Get in Touch",
                    scroll: "Scroll"
                },
                services: {
                    title: "Services",
                    subtitle: "Complete design solutions for your business",
                    logo: {
                        title: "Logo Design",
                        desc: "Unique and memorable logos that represent your business identity."
                    },
                    signage: {
                        title: "Signs & Signage",
                        desc: "Impressive store signs and vehicle wraps."
                    },
                    cards: {
                        title: "Business Cards",
                        desc: "Professional business cards and complete corporate identity."
                    },
                    brochures: {
                        title: "Brochures & Catalogs",
                        desc: "Attractive brochures and product catalogs for your promotion."
                    },
                    web: {
                        title: "Web Design",
                        desc: "Modern and functional websites that attract customers."
                    },
                    print: {
                        title: "Printed Products",
                        desc: "Personalized gifts, printed apparel and promotional items."
                    }
                },
                portfolio: {
                    title: "Portfolio",
                    subtitle: "Selected works from my collection",
                    filter: {
                        all: "All",
                        logo: "Logo",
                        signage: "Signage",
                        web: "Web",
                        print: "Print",
                        corporate: "Corporate"
                    },
                    items: {
                        logo1: "Corporate Logo",
                        logo1desc: "Logo design",
                        sign1: "Store Signage",
                        sign1desc: "Exterior signage",
                        web1: "Corporate Website",
                        web1desc: "Web design & development",
                        card1: "Business Cards",
                        card1desc: "Offset printing",
                        corp1: "Corporate Identity",
                        corp1desc: "Full branding package",
                        logo2: "Modern Logo",
                        logo2desc: "Minimalist design",
                        broch1: "Corporate Brochure",
                        broch1desc: "Trifold brochure",
                        vehicle1: "Vehicle Graphics",
                        vehicle1desc: "Full vehicle wrap",
                        web2: "E-commerce Site",
                        web2desc: "Online store"
                    }
                },
                about: {
                    title: "About Me",
                    role: "Graphic Designer & Web Designer",
                    desc: "With over 15 years of experience in graphic design and website development, I offer comprehensive solutions for businesses of all sizes. From my store in the center of Komotini, I serve clients throughout Greece and abroad.",
                    badge: "Years Experience",
                    stats: {
                        years: "Years",
                        projects: "Projects",
                        clients: "Clients"
                    },
                    store: {
                        title: "MSTF Graphics & Store",
                        location: "Komotini Center, Greece",
                        btn: "Visit the Store"
                    }
                },
                contact: {
                    title: "Contact",
                    subtitle: "Let's work together on your next project",
                    phone: "Phone",
                    address: "Address",
                    addressText: "Komotini Center<br>Rhodope, Greece",
                    cta: {
                        title: "Ready to Start?",
                        desc: "Send me a message and I'll get back to you as soon as possible.",
                        btn: "Send Message"
                    }
                },
                footer: {
                    rights: "All rights reserved."
                }
            },

            bg: {
                nav: {
                    home: "Начало",
                    services: "Услуги",
                    portfolio: "Портфолио",
                    about: "За мен",
                    contact: "Контакт"
                },
                hero: {
                    title1: "Професионален",
                    title2: "Графичен & Уеб Дизайн",
                    subtitle: "15+ години опит • Комотини, Гърция",
                    btn1: "Вижте работата ми",
                    btn2: "Свържете се",
                    scroll: "Превъртете"
                },
                services: {
                    title: "Услуги",
                    subtitle: "Цялостни дизайнерски решения за вашия бизнес",
                    logo: {
                        title: "Дизайн на Лого",
                        desc: "Уникални и запомнящи се лога, които представят идентичността на вашия бизнес."
                    },
                    signage: {
                        title: "Табели & Надписи",
                        desc: "Впечатляващи магазинни табели и надписи за превозни средства."
                    },
                    cards: {
                        title: "Визитни Картички",
                        desc: "Професионални визитни картички и пълна корпоративна идентичност."
                    },
                    brochures: {
                        title: "Брошури & Каталози",
                        desc: "Атрактивни брошури и продуктови каталози за вашата промоция."
                    },
                    web: {
                        title: "Уеб Дизайн",
                        desc: "Модерни и функционални уебсайтове, които привличат клиенти."
                    },
                    print: {
                        title: "Печатни Продукти",
                        desc: "Персонализирани подаръци, дрехи с печат и рекламни материали."
                    }
                },
                portfolio: {
                    title: "Портфолио",
                    subtitle: "Избрани работи от моята колекция",
                    filter: {
                        all: "Всички",
                        logo: "Лого",
                        signage: "Табели",
                        web: "Уеб",
                        print: "Печат",
                        corporate: "Корпоративен"
                    },
                    items: {
                        logo1: "Корпоративно Лого",
                        logo1desc: "Дизайн на лого",
                        sign1: "Магазинна Табела",
                        sign1desc: "Външен надпис",
                        web1: "Корпоративен Уебсайт",
                        web1desc: "Уеб дизайн & разработка",
                        card1: "Визитни Картички",
                        card1desc: "Офсетов печат",
                        corp1: "Корпоративна Идентичност",
                        corp1desc: "Пълен брандинг пакет",
                        logo2: "Модерно Лого",
                        logo2desc: "Минималистичен дизайн",
                        broch1: "Корпоративна Брошура",
                        broch1desc: "Тристранна брошура",
                        vehicle1: "Графика за Автомобил",
                        vehicle1desc: "Пълно облепване",
                        web2: "E-commerce Сайт",
                        web2desc: "Онлайн магазин"
                    }
                },
                about: {
                    title: "За Мен",
                    role: "Графичен Дизайнер & Уеб Дизайнер",
                    desc: "С над 15 години опит в графичния дизайн и разработката на уебсайтове, предлагам цялостни решения за бизнеси от всякакъв размер. От магазина ми в центъра на Комотини обслужвам клиенти в цяла Гърция и чужбина.",
                    badge: "Години Опит",
                    stats: {
                        years: "Години",
                        projects: "Проекта",
                        clients: "Клиента"
                    },
                    store: {
                        title: "MSTF Graphics & Store",
                        location: "Център на Комотини, Гърция",
                        btn: "Посетете Магазина"
                    }
                },
                contact: {
                    title: "Контакт",
                    subtitle: "Нека работим заедно по вашия следващ проект",
                    phone: "Телефон",
                    address: "Адрес",
                    addressText: "Център на Комотини<br>Родопи, Гърция",
                    cta: {
                        title: "Готови да Започнете?",
                        desc: "Изпратете ми съобщение и ще се свържа с вас възможно най-скоро.",
                        btn: "Изпратете Съобщение"
                    }
                },
                footer: {
                    rights: "Всички права запазени."
                }
            }
        };

        // Apply current language
        this.setLanguage(this.currentLang);
    },

    // Get nested translation
    getTranslation: function(key) {
        const keys = key.split('.');
        let value = this.translations[this.currentLang];

        for (const k of keys) {
            if (value && value[k]) {
                value = value[k];
            } else {
                return key;
            }
        }

        return value;
    },

    // Set language
    setLanguage: function(lang) {
        if (!this.translations[lang]) return;

        this.currentLang = lang;
        localStorage.setItem('mstf-lang', lang);

        // Update HTML lang attribute
        document.documentElement.lang = lang;

        // Update all elements with data-i18n attribute
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = this.getTranslation(key);

            if (translation) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = translation;
                } else {
                    el.innerHTML = translation;
                }
            }
        });

        // Update active language button
        const langBtns = document.querySelectorAll('.lang-btn');
        langBtns.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });

        // Update URL hash
        window.location.hash = lang;
    },

    // Bind language buttons
    bindLanguageButtons: function() {
        const langBtns = document.querySelectorAll('.lang-btn');
        langBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const lang = btn.getAttribute('data-lang');
                this.setLanguage(lang);
            });
        });
    }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', function() {
    i18n.init();
});
