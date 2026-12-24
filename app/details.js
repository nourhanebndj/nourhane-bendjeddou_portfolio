// Explication de chaque projet. La clé est le nom exact du projet dans data.js.
// type et text : une version par langue. stack : technologies affichées sous le texte.
export const details = {
  "Olten Agency": {
    stack: ["React", "Vite", "JavaScript"],
    type: { en: "Digital agency", fr: "Agence digitale", ar: "وكالة رقمية" },
    text: {
      en: "Website of a French digital and IT agency. It presents six areas of expertise, from website creation to security, the agency's projects and a quote request, in French and English, with a light and dark mode.",
      fr: "Site d'une agence digitale et informatique française. Il présente six expertises, de la création de sites à la sécurité, les projets de l'agence et une demande de devis, en français et en anglais, avec un mode clair et un mode sombre.",
      ar: "موقع وكالة رقمية ومعلوماتية فرنسية. يعرض ستة مجالات خبرة، من إنشاء المواقع إلى الأمن، إضافة إلى مشاريع الوكالة وطلب عرض سعر، بالفرنسية والإنجليزية، مع وضع فاتح ووضع داكن.",
    },
  },
  "Carrosse VTC": {
    stack: ["WordPress", "Elementor", "Blocksy"],
    type: { en: "Private driver", fr: "Chauffeur privé", ar: "سائق خاص" },
    text: {
      en: "Website for a private driver service in Lyon. Visitors discover the services, from airport and station transfers to ski resorts and hire by the hour or day, then request a quote.",
      fr: "Site d'un service de chauffeur privé à Lyon. Les visiteurs découvrent les prestations, des transferts gares et aéroports aux stations de ski et à la mise à disposition, puis demandent un devis.",
      ar: "موقع لخدمة سائق خاص في مدينة ليون. يكتشف الزوار الخدمات، من النقل إلى المطار والمحطات إلى منتجعات التزلج والحجز بالساعة أو باليوم، ثم يطلبون عرض سعر.",
    },
  },
  "Hacking Company": {
    stack: ["WordPress", "Elementor", "Blocksy"],
    type: { en: "Cybersecurity", fr: "Cybersécurité", ar: "الأمن السيبراني" },
    text: {
      en: "Corporate website for a cybersecurity and ethical hacking firm based in Geneva, Algiers and Lyon. A pixel-style identity carries its expertise, its solutions for companies and institutions, and its research work.",
      fr: "Site institutionnel d'une société de cybersécurité et de hacking éthique présente à Genève, Alger et Lyon. Une identité au style pixel met en valeur ses expertises, ses solutions pour entreprises et institutions, et sa recherche.",
      ar: "موقع مؤسسي لشركة أمن سيبراني واختراق أخلاقي حاضرة في جنيف والجزائر وليون. هوية بصرية بأسلوب البكسل تبرز خبراتها وحلولها للشركات والمؤسسات وأعمالها البحثية.",
    },
  },
  "E-sciences Lab": {
    stack: ["Next.js", "React"],
    type: { en: "Education platform", fr: "Plateforme éducative", ar: "منصة تعليمية" },
    text: {
      en: "A digital lab notebook for practical biology classes in higher education. It covers a session from preparation to final report, with automatic calculations and graphs, live monitoring for teachers and an offline mode.",
      fr: "Un cahier de laboratoire numérique pour les travaux pratiques de biologie dans le supérieur. Il couvre la séance de la préparation au rapport final, avec calculs et graphiques automatiques, suivi en temps réel pour l'enseignant et mode hors ligne.",
      ar: "دفتر مخبر رقمي للأعمال التطبيقية في البيولوجيا بالتعليم العالي. يغطي الحصة من التحضير إلى التقرير النهائي، مع حسابات ورسوم بيانية تلقائية، ومتابعة فورية للأستاذ، ووضع للعمل دون اتصال.",
    },
  },
  "Live in Qatar": {
    stack: ["WordPress", "Elementor", "TranslatePress"],
    type: { en: "Relocation services", fr: "Expatriation", ar: "خدمات الانتقال" },
    text: {
      en: "Bilingual French and English website for a service that helps people move to Qatar. It explains the support offered step by step: housing and vehicle, residency, and company formation.",
      fr: "Site bilingue français et anglais d'un service qui accompagne l'installation au Qatar. Il explique l'accompagnement étape par étape : logement et véhicule, résidence, et création d'entreprise.",
      ar: "موقع ثنائي اللغة، بالفرنسية والإنجليزية، لخدمة ترافق الراغبين في الانتقال إلى قطر. يشرح المرافقة خطوة بخطوة: السكن والسيارة، والإقامة، وتأسيس الشركات.",
    },
  },
  KhidmaCar: {
    stack: ["Laravel", "PHP", "MySQL"],
    type: { en: "Classified ads", fr: "Petites annonces", ar: "إعلانات مبوبة" },
    text: {
      en: "A classified ads platform for cars in Algeria: rental, sale, oil change, repair and car wash. Users create an account, post their ads and search by category, province and town.",
      fr: "Une plateforme d'annonces automobiles en Algérie : location, vente, vidange, réparation et lavage. Les utilisateurs créent un compte, déposent leurs annonces et cherchent par catégorie, wilaya et commune.",
      ar: "منصة إعلانات للسيارات في الجزائر: كراء وبيع وتغيير الزيت وتصليح وغسيل. ينشئ المستخدمون حسابًا وينشرون إعلاناتهم ويبحثون حسب الفئة والولاية والبلدية.",
    },
  },
  "Megusta Market": {
    stack: ["WordPress", "WooCommerce", "Elementor", "WoodMart"],
    type: { en: "E-commerce", fr: "E-commerce", ar: "متجر إلكتروني" },
    text: {
      en: "Online grocery store with more than 1,000 products and snacks from around the world. Customers browse by aisle, follow the promotions and order with home delivery and cash on delivery.",
      fr: "Épicerie en ligne avec plus de 1 000 produits et des snacks du monde entier. Les clients parcourent les rayons, suivent les promotions et commandent avec livraison à domicile et paiement à la livraison.",
      ar: "بقالة إلكترونية تضم أكثر من 1000 منتج ووجبات خفيفة من مختلف أنحاء العالم. يتصفح الزبائن الأقسام ويتابعون العروض ويطلبون مع التوصيل إلى المنزل والدفع عند الاستلام.",
    },
  },
  Ayanelle: {
    stack: ["WordPress", "WooCommerce", "Elementor", "Blocksy"],
    type: { en: "Fashion store", fr: "Boutique de mode", ar: "متجر أزياء" },
    text: {
      en: "Online store for a women's fashion brand offering dresses, corsets, sets and accessories. A soft, elegant design highlights the collections, the offer of the day and the promotions.",
      fr: "Boutique en ligne d'une marque de mode féminine : robes, corsets, ensembles et accessoires. Un design doux et élégant met en avant les collections, l'offre du jour et les promotions.",
      ar: "متجر إلكتروني لعلامة أزياء نسائية: فساتين وكورسيهات وأطقم وإكسسوارات. تصميم ناعم وأنيق يبرز المجموعات وعرض اليوم والتخفيضات.",
    },
  },
  "Nemora Dynamics": {
    stack: ["WordPress", "Elementor", "TranslatePress"],
    type: { en: "Consulting firm", fr: "Cabinet de conseil", ar: "مكتب استشارات" },
    text: {
      en: "Bilingual website for a strategy and development consulting firm. A sober navy and gold design presents its approach, its services and answers to common questions.",
      fr: "Site bilingue d'un cabinet de conseil en stratégie et développement. Un design sobre, bleu nuit et doré, présente son approche, ses services et les réponses aux questions fréquentes.",
      ar: "موقع ثنائي اللغة لمكتب استشارات في الاستراتيجية والتطوير. تصميم رصين بالأزرق الداكن والذهبي يعرض منهجه وخدماته وإجابات عن الأسئلة الشائعة.",
    },
  },
  "Endgame Dynamics": {
    stack: ["WordPress", "Elementor", "TranslatePress"],
    type: { en: "B2B auto parts", fr: "Pièces auto B2B", ar: "قطع غيار للشركات" },
    text: {
      en: "Website for a car parts supplier in Luxembourg serving garages, resellers and fleets. It presents the ranges, from lighting to tyres and repair kits, in French and English.",
      fr: "Site d'un fournisseur de pièces automobiles au Luxembourg pour garages, revendeurs et flottes. Il présente les gammes, de l'éclairage aux pneumatiques et aux kits de réparation, en français et en anglais.",
      ar: "موقع لمورّد قطع غيار السيارات في لوكسمبورغ موجّه إلى الورشات والموزعين وأساطيل المركبات. يعرض التشكيلات، من الإنارة إلى الإطارات وأطقم التصليح، بالفرنسية والإنجليزية.",
    },
  },
  "VIXY PRO": {
    stack: ["WordPress", "WooCommerce", "Elementor"],
    type: { en: "Beauty brand", fr: "Marque de beauté", ar: "علامة تجميل" },
    text: {
      en: "Website for a brand of semi-permanent makeup pigments. A minimalist, premium design showcases the collections and gives professionals and distributors a direct way to get in touch.",
      fr: "Site d'une marque de pigments pour maquillage semi-permanent. Un design minimaliste et haut de gamme met en valeur les collections et facilite le contact avec les professionnels et les distributeurs.",
      ar: "موقع لعلامة أصباغ خاصة بالمكياج شبه الدائم. تصميم بسيط وراقٍ يبرز المجموعات ويسهّل التواصل مع المهنيين والموزعين.",
    },
  },
  "Nos étoiles du savoir": {
    stack: ["WordPress", "WooCommerce", "Elementor"],
    type: { en: "Charity", fr: "Association", ar: "جمعية خيرية" },
    text: {
      en: "Website for a charity that supports women's access to education. It explains the mission and lets visitors become members or donate, once or every month, with an amount of their choice.",
      fr: "Site d'une association qui soutient l'accès des femmes à l'éducation. Il explique la mission et permet de devenir membre ou de faire un don, ponctuel ou mensuel, du montant de son choix.",
      ar: "موقع لجمعية تدعم حصول النساء على التعليم. يشرح رسالتها ويتيح الانضمام إليها أو التبرع، مرة واحدة أو شهريًا، بالمبلغ الذي يختاره الزائر.",
    },
  },
  KeyLux: {
    stack: ["WordPress", "WooCommerce"],
    type: { en: "E-commerce", fr: "E-commerce", ar: "متجر إلكتروني" },
    text: {
      en: "Online store for software: antivirus, VPN, office and PDF tools. Clear categories, a prominent search bar and a wishlist help customers find the right product quickly.",
      fr: "Boutique en ligne de logiciels : antivirus, VPN, bureautique et outils PDF. Des catégories claires, une recherche bien visible et une liste d'envies aident à trouver vite le bon produit.",
      ar: "متجر إلكتروني للبرمجيات: مضادات الفيروسات وVPN وبرامج المكتب وأدوات PDF. فئات واضحة وشريط بحث بارز وقائمة أمنيات تساعد على إيجاد المنتج المناسب بسرعة.",
    },
  },
  "Luxury Makeup": {
    stack: ["WordPress", "WooCommerce", "Elementor", "Astra"],
    type: { en: "Beauty store", fr: "Boutique beauté", ar: "متجر تجميل" },
    text: {
      en: "Online beauty store selling makeup, perfume, skincare and gift sets. It highlights new arrivals and promotions, with delivery across Algeria and cash on delivery.",
      fr: "Boutique de beauté en ligne : maquillage, parfums, soins et coffrets. Elle met en avant les nouveautés et les promotions, avec livraison partout en Algérie et paiement à la livraison.",
      ar: "متجر تجميل إلكتروني: مكياج وعطور وعناية بالبشرة وعلب هدايا. يبرز المنتجات الجديدة والتخفيضات، مع التوصيل إلى كل أنحاء الجزائر والدفع عند الاستلام.",
    },
  },
  BelfortDzair: {
    stack: ["WordPress", "WooCommerce", "Elementor", "WoodMart"],
    type: { en: "E-commerce", fr: "E-commerce", ar: "متجر إلكتروني" },
    text: {
      en: "Online store for mobile phone spare parts and accessories in Algeria. The menu sorts products by brand, and the mobile version keeps search, cart and account within reach.",
      fr: "Boutique en ligne de pièces détachées et d'accessoires pour téléphones en Algérie. Le menu classe les produits par marque, et la version mobile garde recherche, panier et compte à portée de main.",
      ar: "متجر إلكتروني لقطع غيار الهواتف ولواحقها في الجزائر. ترتّب القائمة المنتجات حسب العلامة، وتُبقي نسخة الهاتف البحث والسلة والحساب في متناول اليد.",
    },
  },
  "Codevia Agency": {
    stack: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    type: { en: "Landing page", fr: "Landing page", ar: "صفحة هبوط" },
    text: {
      en: "Landing page for a web and mobile development agency. Built from reusable components, it combines smooth animations, a testimonial carousel, a contact form and a WhatsApp button.",
      fr: "Landing page d'une agence de développement web et mobile. Construite avec des composants réutilisables, elle réunit animations fluides, carrousel de témoignages, formulaire de contact et bouton WhatsApp.",
      ar: "صفحة هبوط لوكالة تطوير ويب وجوال. بُنيت بمكوّنات قابلة لإعادة الاستخدام، وتجمع بين حركات سلسة وشريط آراء العملاء ونموذج تواصل وزر واتساب.",
    },
  },
  "Donation Website": {
    stack: ["Laravel", "PHP", "Tailwind CSS", "PayPal"],
    type: { en: "Donation platform", fr: "Plateforme de dons", ar: "منصة تبرعات" },
    text: {
      en: "A web platform to collect donations online through PayPal. Donors give in a few steps on any device, while administrators track donations and generate reports.",
      fr: "Une plateforme web pour collecter des dons en ligne avec PayPal. Les donateurs donnent en quelques étapes sur tous les appareils, et les administrateurs suivent les dons et génèrent des rapports.",
      ar: "منصة ويب لجمع التبرعات عبر الإنترنت باستخدام PayPal. يتبرع المستخدمون في خطوات قليلة من أي جهاز، ويتابع المشرفون التبرعات وينشئون التقارير.",
    },
  },
  Blogger: {
    stack: ["Laravel", "PHP", "Tailwind CSS"],
    type: { en: "Travel blog", fr: "Blog de voyage", ar: "مدونة سفر" },
    text: {
      en: "A travel and culture blog with its own dashboard. Administrators manage articles, categories and accounts; readers share posts on social networks, and SEO tags are generated for each article.",
      fr: "Un blog de voyage et de culture avec son propre tableau de bord. Les administrateurs gèrent articles, catégories et comptes ; les lecteurs partagent sur les réseaux, et les balises SEO sont générées pour chaque article.",
      ar: "مدونة سفر وثقافة مع لوحة تحكم خاصة. يدير المشرفون المقالات والفئات والحسابات، ويشارك القراء المقالات على الشبكات الاجتماعية، وتُنشأ وسوم SEO لكل مقال.",
    },
  },
  MedApp: {
    stack: ["Flutter", "Firebase", "Google Maps"],
    type: { en: "Health app", fr: "Application santé", ar: "تطبيق صحي" },
    text: {
      en: "A mobile app that makes medical care easier to reach in Algeria. Users locate doctors, pharmacies and laboratories, book appointments and check medicine availability, in French, English and Arabic.",
      fr: "Une application mobile qui facilite l'accès aux soins en Algérie. L'utilisateur localise médecins, pharmacies et laboratoires, prend rendez-vous et vérifie la disponibilité des médicaments, en français, anglais et arabe.",
      ar: "تطبيق جوال يسهّل الوصول إلى الرعاية الطبية في الجزائر. يحدد المستخدم مواقع الأطباء والصيدليات والمخابر، ويحجز المواعيد ويتحقق من توفر الأدوية، بالعربية والفرنسية والإنجليزية.",
    },
  },
  Astrolabs: {
    stack: ["React Native", "Expo", "Firebase", "PayPal"],
    type: { en: "Therapy app", fr: "Application de thérapie", ar: "تطبيق علاج نفسي" },
    text: {
      en: "A mobile app that connects users with therapists. It brings together service requests with photos, messaging, appointment tracking, articles and payment by PayPal.",
      fr: "Une application mobile qui met en relation utilisateurs et thérapeutes. Elle réunit demandes de service avec photos, messagerie, suivi des rendez-vous, articles et paiement par PayPal.",
      ar: "تطبيق جوال يربط المستخدمين بالمعالجين. يجمع بين طلبات الخدمة المرفقة بالصور والمراسلة ومتابعة المواعيد والمقالات والدفع عبر PayPal.",
    },
  },
  "San Francisco Salaries": {
    stack: ["Python", "Pandas", "Matplotlib"],
    type: { en: "Data analysis", fr: "Analyse de données", ar: "تحليل بيانات" },
    text: {
      en: "Analysis of the salaries of San Francisco city employees. The notebook explores pay distribution, the highest and lowest paid jobs, and how salaries change over the years.",
      fr: "Analyse des salaires des employés de la ville de San Francisco. Le notebook explore la répartition des rémunérations, les métiers les mieux et les moins payés, et l'évolution des salaires au fil des ans.",
      ar: "تحليل رواتب موظفي مدينة سان فرانسيسكو. يستكشف الدفتر توزيع الأجور والوظائف الأعلى والأدنى أجرًا وتطور الرواتب عبر السنوات.",
    },
  },
  "Startup Expansion": {
    stack: ["Python", "Pandas", "Power BI", "Excel"],
    type: { en: "Dashboard", fr: "Tableau de bord", ar: "لوحة بيانات" },
    text: {
      en: "Study of a startup's expansion across the United States. Sales, profit and marketing spend are compared by state and city, then presented in an interactive Power BI dashboard.",
      fr: "Étude de l'expansion d'une startup aux États-Unis. Ventes, profits et dépenses marketing sont comparés par État et par ville, puis présentés dans un tableau de bord Power BI interactif.",
      ar: "دراسة لتوسع شركة ناشئة في الولايات المتحدة. تُقارن المبيعات والأرباح ونفقات التسويق حسب الولاية والمدينة، ثم تُعرض في لوحة Power BI تفاعلية.",
    },
  },
};
