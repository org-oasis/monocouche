export const languages = {
  fr: "Français",
  ar: "العربية",
} as const;

export const defaultLang = "fr" as const;

export type Lang = keyof typeof languages;

export const rtlLangs: readonly Lang[] = ["ar"];

export const ui = {
  fr: {
    "site.name": "Touche Monocouche",
    "site.tagline": "Monocouche, plâtre, maçonnerie | Travaux sérieux",
    "site.description":
      "Façade monocouche, plâtre projeté et maçonnerie chef de chantier partout en Algérie. Devis rapide, travail propre, délais respectés.",

    "nav.home": "Accueil",
    "nav.services": "Services",
    "nav.realisations": "Réalisations",
    "nav.about": "À propos",
    "nav.contact": "Contact",
    "nav.quote": "Devis gratuit",

    "services.masonry": "Maçonnerie & Chef de chantier",
    "services.facade": "Façade monocouche",
    "services.plaster": "Plâtre projeté",

    "hero.eyebrow": "Artisan BTP · toute l'Algérie",
    "hero.title": "Des travaux sérieux, livrés à temps.",
    "hero.subtitle":
      "Façade monocouche, plâtre projeté, maçonnerie gros œuvre. Basé à Ferdjioua (Mila), intervention dans toutes les wilayas.",
    "hero.cta.primary": "Demander un devis",
    "hero.cta.secondary": "Voir nos services",

    "trust.response": "Réponse sous 24 h",
    "trust.quote": "Devis ferme et détaillé",
    "trust.deadline": "Délai respecté",
    "trust.clean": "Chantier propre",

    "cta.whatsapp": "WhatsApp",
    "cta.call": "Appeler",

    "footer.rights": "Tous droits réservés",
    "footer.made": "Basé à Ferdjioua, Mila",

    "lang.switch": "Changer la langue",
    "lang.current": "Français",

    "process.eyebrow": "Notre processus",
    "process.title": "De votre appel à la livraison : transparence à chaque étape.",
    "process.subtitle":
      "Un process en 8 étapes pensé pour répondre aux vraies peurs du marché : pas de devis flou, pas d'acompte disproportionné, pas de chef absent.",

    "process.s1.title": "Premier contact",
    "process.s1.body":
      "Vous nous joignez par WhatsApp, appel ou email. Nous écoutons votre projet et fixons un rendez-vous.",
    "process.s1.badge": "Réponse sous 24 h",

    "process.s2.title": "Visite technique gratuite",
    "process.s2.body":
      "Déplacement sur site pour relevés, prise de photos et discussion des attentes. Aucun engagement, aucun frais.",
    "process.s2.badge": "100% gratuit",

    "process.s3.title": "Devis détaillé",
    "process.s3.body":
      "Document écrit, chiffré au m², matériaux précisés, délai estimé. Remis sous 48 à 72 h après la visite.",
    "process.s3.badge": "Valable 30 jours",

    "process.s4.title": "Validation & acompte raisonnable",
    "process.s4.body":
      "Discussion ouverte pour ajuster périmètre et budget. Acompte plafonné à 30% au démarrage, jamais plus.",
    "process.s4.badge": "Acompte ≤ 30 %",

    "process.s5.title": "Planning & démarrage daté",
    "process.s5.body":
      "Date de début fixée par écrit, équipe nommée, matériaux commandés. Aucun délai flottant.",
    "process.s5.badge": "Date fixe",

    "process.s6.title": "Exécution supervisée",
    "process.s6.body":
      "Chef de chantier présent chaque jour, photos régulières envoyées, chantier rangé chaque soir.",
    "process.s6.badge": "Chef présent",

    "process.s7.title": "Livraison & contrôle client",
    "process.s7.body":
      "Visite finale point par point avec vous. Réserves corrigées avant solde. Satisfaction d'abord.",
    "process.s7.badge": "Solde à réception",

    "process.s8.title": "Garantie & SAV",
    "process.s8.body":
      "Facture officielle remise. Retouches sous garantie, reprise en cas de désordre constaté.",
    "process.s8.badge": "Facture + garantie",

    "reassure.eyebrow": "Nos engagements",
    "reassure.title": "4 promesses écrites, tenues sur chaque chantier.",
    "reassure.contract.title": "Contrat écrit",
    "reassure.contract.body":
      "Aucun acompte versé sans contrat signé et tamponné. Vos droits noir sur blanc.",
    "reassure.firm.title": "Devis ferme",
    "reassure.firm.body":
      "Le prix annoncé est le prix facturé. Zéro dérive, zéro supplément surprise.",
    "reassure.photos.title": "Photos régulières",
    "reassure.photos.body":
      "Mises à jour photo chaque semaine, même quand vous êtes à l'étranger.",
    "reassure.guarantee.title": "Garantie écrite",
    "reassure.guarantee.body":
      "Cloquage, fissure, décollement : on revient corriger à nos frais.",

    "faq.eyebrow": "Questions fréquentes",
    "faq.title": "Ce que les clients nous demandent avant de signer.",

    "faq.q1": "Combien coûte la façade monocouche au m² en Algérie ?",
    "faq.a1":
      "Selon la finition (grattée, frottassée, structurée) et l'accessibilité du chantier, comptez 1 800 à 2 900 DA/m² enduit posé. Le devis final précise matériau, surface nette et échafaudage.",

    "faq.q2": "Quelle garantie si la façade cloque dans un an ?",
    "faq.a2":
      "Garantie écrite de 2 ans sur tenue de l'enduit. En cas de cloquage, fissure ou décollement lié à la pose, nous revenons réparer à nos frais.",

    "faq.q3": "Pourquoi payer plus qu'un maçon du quartier ?",
    "faq.a3":
      "Parce que vous payez un devis ferme, une équipe stable, une facture officielle, et un chef qui reste jusqu'à la livraison. Le prix bas cache souvent des dérives coûteuses.",

    "faq.q4": "Travaillez-vous avec la diaspora ?",
    "faq.a4":
      "Oui. Photos et vidéos hebdomadaires envoyées par WhatsApp, visio-inspection possible, paiement par virement international accepté.",

    "faq.q5": "Quel acompte demandez-vous ?",
    "faq.a5":
      "20 à 30 % maximum au démarrage, jamais plus. Le solde se libère en phases visibles sur chantier.",

    "faq.q6": "Combien de temps pour une façade de 150 m² ?",
    "faq.a6":
      "5 à 8 jours ouvrés en équipe complète, selon météo, hauteur et finition retenue. Planning détaillé fourni avec le devis.",

    "faq.q7": "Faites-vous aussi le plâtre projeté intérieur ?",
    "faq.a7":
      "Oui. Offre combinée façade extérieure + plâtre intérieur possible, avec remise volume.",

    "faq.q8": "Intervenez-vous dans ma wilaya ?",
    "faq.a8":
      "Nous intervenons dans les 48 wilayas depuis notre base de Ferdjioua (Mila). Consultez la page de votre wilaya ou contactez-nous directement.",

    "srv.facade.h1": "Façade monocouche : un seul passage, finition durable.",
    "srv.facade.intro":
      "L'enduit monocouche projeté à la machine combine imperméabilité, teinte dans la masse et finition décorative en une seule application. Résultat : une façade nette, résistante aux intempéries algériennes, livrée en quelques jours.",
    "srv.facade.benefit1.title": "Teinte dans la masse",
    "srv.facade.benefit1.body":
      "Plus de 40 teintes disponibles (ocre, sable, blanc chaux, anthracite). La couleur traverse l'enduit : aucun risque de décoloration partielle.",
    "srv.facade.benefit2.title": "Résistant intempéries",
    "srv.facade.benefit2.body":
      "Testé contre pluie battante, vent et UV du climat méditerranéen. Hydrofuge de masse, sans peinture supplémentaire.",
    "srv.facade.benefit3.title": "Rendu rapide",
    "srv.facade.benefit3.body":
      "Application machine 3 à 5 fois plus rapide qu'un enduit traditionnel. Façade complète en une semaine en moyenne.",
    "srv.facade.benefit4.title": "Finitions multiples",
    "srv.facade.benefit4.body":
      "Grattée, frottassée, structurée, taloche : choix selon rendu esthétique souhaité, budget et exposition.",

    "srv.masonry.h1": "Maçonnerie & chef de chantier : un seul interlocuteur, du premier coup de pelle à la remise des clés.",
    "srv.masonry.intro":
      "Prise en charge complète du gros œuvre : fondations, élévation, dalles, escaliers, cloisons. Un chef de chantier nommé reste sur place chaque jour. Vous avez un seul contact, un seul responsable, un seul engagement.",
    "srv.masonry.benefit1.title": "Chef dédié présent",
    "srv.masonry.benefit1.body":
      "Un chef de chantier nommément identifié, joignable directement, présent sur site chaque jour ouvré.",
    "srv.masonry.benefit2.title": "Équipe stable",
    "srv.masonry.benefit2.body":
      "Pas de rotation d'ouvriers inconnus. Même équipe du début à la fin, formée et encadrée.",
    "srv.masonry.benefit3.title": "Planning tenu",
    "srv.masonry.benefit3.body":
      "Calendrier écrit, jalons chiffrés, pénalités de retard acceptées en contrat pour les chantiers pro.",
    "srv.masonry.benefit4.title": "Traçabilité matériaux",
    "srv.masonry.benefit4.body":
      "Bons de livraison partagés, ciment et fer conformes, stock anticipé pour éviter toute pénurie de rupture.",

    "srv.plaster.h1": "Plâtre projeté : des murs parfaitement lisses, prêts à peindre.",
    "srv.plaster.intro":
      "Application machine du plâtre pour murs et plafonds intérieurs. Rendu uniforme sans raccords visibles, séchage rapide, économies de peinture et d'apprêt. Idéal neuf et rénovation.",
    "srv.plaster.benefit1.title": "Surface impeccable",
    "srv.plaster.benefit1.body":
      "Finition lissée mécaniquement, sans relief ni ondulation. Prêt à recevoir peinture ou papier peint.",
    "srv.plaster.benefit2.title": "Pose rapide",
    "srv.plaster.benefit2.body":
      "Jusqu'à 150 m² de mur traités par jour par équipe. 3 à 5 fois plus rapide que l'enduit manuel.",
    "srv.plaster.benefit3.title": "Moins de matériau gâché",
    "srv.plaster.benefit3.body":
      "Dosage machine précis, perte réduite. Vous ne payez que la surface réellement traitée.",
    "srv.plaster.benefit4.title": "Chantier propre",
    "srv.plaster.benefit4.body":
      "Protection meubles et sols systématique, nettoyage en fin de journée. Vous pouvez continuer à vivre sur place.",

    "srv.useCases.title": "Cas d'usage typiques",
    "srv.faq.title": "Questions fréquentes sur ce service",
    "srv.cta.title": "Prêt à avancer sur votre projet ?",
    "srv.cta.body":
      "Envoyez-nous vos plans ou photos via WhatsApp, nous revenons vers vous sous 24 h avec une pré-estimation.",
    "srv.cta.primary": "Demander un devis",
    "srv.cta.secondary": "Voir notre processus",

    "contact.h1": "Demander un devis",
    "contact.intro":
      "Décrivez votre projet, envoyez photos ou plans. Nous répondons sous 24 h, visite gratuite sous 7 jours.",
    "contact.form.name": "Nom complet",
    "contact.form.phone": "Téléphone ou WhatsApp",
    "contact.form.email": "Email",
    "contact.form.wilaya": "Wilaya du chantier",
    "contact.form.service": "Service souhaité",
    "contact.form.service.placeholder": "Sélectionnez un service",
    "contact.form.message": "Décrivez votre projet",
    "contact.form.message.placeholder":
      "Surface approximative, état actuel, délai souhaité, budget estimé…",
    "contact.form.submit": "Envoyer ma demande",
    "contact.form.submitting": "Envoi en cours…",
    "contact.form.success": "Merci ! Nous vous recontactons sous 24 h.",
    "contact.form.error":
      "Une erreur est survenue. Contactez-nous directement sur WhatsApp.",
    "contact.form.whatsapp.fallback":
      "Ou écrivez-nous directement sur WhatsApp :",

    "wilaya.h1.facade": "Façade monocouche à {wilaya}",
    "wilaya.h1.generic": "Artisan BTP à {wilaya}",
    "wilaya.intro":
      "Nous intervenons à {wilaya} et dans toutes les communes environnantes. Équipe déployée sous 7 jours depuis notre base de Ferdjioua (Mila).",
    "wilaya.whyUs": "Pourquoi choisir Touche Monocouche à {wilaya}",
    "wilaya.coverage.title": "Communes couvertes",
    "wilaya.coverage.body":
      "Nous intervenons dans l'ensemble des communes de {wilaya}. Contactez-nous pour vérifier votre zone.",
    "wilaya.cta": "Obtenir un devis à {wilaya}",

    "about.h1": "L'artisan derrière Touche Monocouche.",
    "about.intro":
      "Basés à Ferdjioua (Mila), nous concentrons notre savoir-faire sur trois métiers : la façade monocouche, le plâtre projeté, la maçonnerie chef de chantier. Pas de dispersion : trois métiers, un seul standard.",

    "realisations.h1": "Chantiers livrés",
    "realisations.intro":
      "Galerie de réalisations à venir. Vous pouvez demander à voir nos derniers chantiers par WhatsApp.",
  },
  ar: {
    "site.name": "لمسة مونوكوش",
    "site.tagline": "مونوكوش، جبس مرشوش، بناء | أشغال جادة",
    "site.description":
      "واجهات مونوكوش، جبس مرشوش وبناء تحت إشراف رئيس ورشة في كامل التراب الجزائري. تسعيرة سريعة، عمل نظيف، احترام الآجال.",

    "nav.home": "الرئيسية",
    "nav.services": "الخدمات",
    "nav.realisations": "الإنجازات",
    "nav.about": "من نحن",
    "nav.contact": "اتصل بنا",
    "nav.quote": "طلب تسعيرة",

    "services.masonry": "البناء وإدارة الورشة",
    "services.facade": "واجهة مونوكوش",
    "services.plaster": "جبس مرشوش",

    "hero.eyebrow": "حرفي بناء · كامل الجزائر",
    "hero.title": "أشغال جادة، تُسلَّم في وقتها.",
    "hero.subtitle":
      "واجهات مونوكوش، جبس مرشوش، بناء وأعمال الهيكل. المقر في فرجيوة (ميلة)، التدخل في جميع الولايات.",
    "hero.cta.primary": "اطلب تسعيرة",
    "hero.cta.secondary": "اكتشف خدماتنا",

    "trust.response": "رد خلال 24 ساعة",
    "trust.quote": "تسعيرة واضحة ومفصّلة",
    "trust.deadline": "احترام الآجال",
    "trust.clean": "ورشة نظيفة",

    "cta.whatsapp": "واتساب",
    "cta.call": "اتصال",

    "footer.rights": "جميع الحقوق محفوظة",
    "footer.made": "المقر بفرجيوة، ولاية ميلة",

    "lang.switch": "تغيير اللغة",
    "lang.current": "العربية",

    "process.eyebrow": "مراحل العمل",
    "process.title": "من أول اتصال إلى التسليم: شفافية في كل خطوة.",
    "process.subtitle":
      "ثماني مراحل واضحة صُمّمت للإجابة عن المخاوف الحقيقية في السوق: لا تسعيرة غامضة، لا تسبيق مبالغ فيه، لا غياب لرئيس الورشة.",

    "process.s1.title": "أول اتصال",
    "process.s1.body":
      "تتواصلون معنا عبر واتساب أو الهاتف أو البريد الإلكتروني. نستمع للمشروع ونحدد موعدًا.",
    "process.s1.badge": "رد خلال 24 ساعة",

    "process.s2.title": "زيارة تقنية مجانية",
    "process.s2.body":
      "ننتقل إلى الموقع لأخذ القياسات والصور ومناقشة التوقعات. دون أي التزام أو رسوم.",
    "process.s2.badge": "مجانية 100٪",

    "process.s3.title": "تسعيرة مفصّلة",
    "process.s3.body":
      "وثيقة مكتوبة، سعر للمتر المربع، المواد محددة، والمدة مقدّرة. تُسلَّم خلال 48 إلى 72 ساعة.",
    "process.s3.badge": "صالحة 30 يوماً",

    "process.s4.title": "المصادقة وتسبيق معقول",
    "process.s4.body":
      "نقاش مفتوح لضبط النطاق والميزانية. التسبيق لا يتجاوز 30٪ عند الانطلاق، أبداً أكثر.",
    "process.s4.badge": "تسبيق ≤ 30٪",

    "process.s5.title": "برنامج وانطلاق محدد",
    "process.s5.body":
      "تاريخ انطلاق مكتوب، فريق مُعيَّن بالاسم، طلبات المواد منظمة. لا مواعيد ضبابية.",
    "process.s5.badge": "تاريخ ثابت",

    "process.s6.title": "تنفيذ تحت الإشراف",
    "process.s6.body":
      "رئيس الورشة حاضر كل يوم، صور يومية تُرسَل، وترتيب الورشة في نهاية كل مساء.",
    "process.s6.badge": "رئيس ورشة حاضر",

    "process.s7.title": "التسليم والفحص معكم",
    "process.s7.body":
      "جولة نهائية نقطة بنقطة معكم. تصحيح التحفظات قبل تسوية الحساب. رضاكم أولاً.",
    "process.s7.badge": "التسوية عند التسلم",

    "process.s8.title": "الضمان والمتابعة",
    "process.s8.body":
      "فاتورة رسمية مُسلَّمة. ترميمات تحت الضمان، وتدخل فوري عند أي خلل مُلاحظ.",
    "process.s8.badge": "فاتورة + ضمان",

    "reassure.eyebrow": "تعهداتنا",
    "reassure.title": "أربع وعود مكتوبة، تُحترَم في كل ورشة.",
    "reassure.contract.title": "عقد مكتوب",
    "reassure.contract.body":
      "لا تسبيق دون عقد موقَّع ومختوم. حقوقكم مكتوبة بالأسود على الأبيض.",
    "reassure.firm.title": "تسعيرة نهائية",
    "reassure.firm.body":
      "السعر المعلن هو السعر المفوتَر. لا انحراف، ولا زيادة مفاجئة.",
    "reassure.photos.title": "صور دورية",
    "reassure.photos.body":
      "تحديثات مصوَّرة كل أسبوع، حتى وأنتم خارج البلاد.",
    "reassure.guarantee.title": "ضمان مكتوب",
    "reassure.guarantee.body":
      "تفقّع، شقوق، انفصال: نعود لإصلاحها على نفقتنا.",

    "faq.eyebrow": "الأسئلة الشائعة",
    "faq.title": "ما يسألنا عنه الزبائن قبل التوقيع.",

    "faq.q1": "كم يكلّف المتر المربع من المونوكوش في الجزائر؟",
    "faq.a1":
      "حسب التشطيب (مكشوط، مصقول، منقوش) وسهولة الوصول إلى الورشة، احسبوا ما بين 1800 و2900 د.ج للمتر المربع. التسعيرة النهائية توضّح المواد والمساحة الصافية والسقالات.",

    "faq.q2": "ما الضمان إذا تفقّعت الواجهة بعد سنة؟",
    "faq.a2":
      "ضمان مكتوب لمدة سنتين على متانة الطلاء. في حال التفقّع أو التشقّق أو الانفصال الناتج عن التنفيذ، نعود لإصلاحه على نفقتنا.",

    "faq.q3": "لماذا ندفع أكثر من بنّاء الحي؟",
    "faq.a3":
      "لأنكم تدفعون مقابل تسعيرة نهائية، فريق ثابت، فاتورة رسمية، ورئيس ورشة يبقى حتى التسليم. السعر المنخفض يخفي غالبًا انحرافات مكلفة.",

    "faq.q4": "هل تعملون مع الجالية المقيمة بالخارج؟",
    "faq.a4":
      "نعم. صور ومقاطع أسبوعية عبر واتساب، معاينة عن بُعد ممكنة، وقبول الدفع بالتحويل الدولي.",

    "faq.q5": "ما قيمة التسبيق المطلوب؟",
    "faq.a5":
      "20 إلى 30٪ كحد أقصى عند الانطلاق، لا أكثر. الرصيد يُدفع على مراحل واضحة في الورشة.",

    "faq.q6": "كم يستغرق إنجاز واجهة 150 م²؟",
    "faq.a6":
      "من 5 إلى 8 أيام عمل بفريق كامل، حسب الطقس والارتفاع والتشطيب المختار. مخطط مفصّل يُرفق مع التسعيرة.",

    "faq.q7": "هل تنجزون الجبس المرشوش داخليًا أيضًا؟",
    "faq.a7":
      "نعم. يمكن الجمع بين واجهة خارجية + جبس داخلي بعرض موحّد مع تخفيض على الحجم.",

    "faq.q8": "هل تتدخّلون في ولايتي؟",
    "faq.a8":
      "نتدخّل في 48 ولاية انطلاقًا من مقرنا بفرجيوة (ميلة). راجعوا صفحة ولايتكم أو تواصلوا معنا مباشرة.",

    "srv.facade.h1": "واجهة مونوكوش: تمريرة واحدة، تشطيب يدوم.",
    "srv.facade.intro":
      "يجمع المونوكوش المرشوش آليًا بين الصدّ للرطوبة، واللون في العجينة، والتشطيب الجمالي في تطبيق واحد. النتيجة: واجهة نظيفة، مقاومة للطقس الجزائري، تُسلَّم خلال أيام.",
    "srv.facade.benefit1.title": "لون في العجينة",
    "srv.facade.benefit1.body":
      "أكثر من 40 لونًا متاحًا (ترابي، رملي، أبيض كلسي، فحمي). اللون يعبُر كامل السمك: لا خطر للتغيّر الجزئي.",
    "srv.facade.benefit2.title": "مقاوم للطقس",
    "srv.facade.benefit2.body":
      "مختبَر ضد المطر والرياح والأشعة فوق البنفسجية المتوسطية. صدّ للمياه في العجينة، دون طلاء إضافي.",
    "srv.facade.benefit3.title": "تنفيذ سريع",
    "srv.facade.benefit3.body":
      "التطبيق الآلي أسرع من 3 إلى 5 مرات مقارنة بالطلاء التقليدي. واجهة كاملة في أسبوع كمعدّل.",
    "srv.facade.benefit4.title": "تشطيبات متعدّدة",
    "srv.facade.benefit4.body":
      "مكشوط، مصقول، منقوش، مملَّس: الاختيار حسب الجمال والميزانية والتعرّض.",

    "srv.masonry.h1": "البناء وإدارة الورشة: محاور واحد من أول لبنة إلى تسليم المفاتيح.",
    "srv.masonry.intro":
      "تكفّل كامل بأعمال الهيكل: الأساسات، الرفع، البلاطات، الأدراج، الحيطان الفاصلة. رئيس ورشة مُعيَّن يبقى في الموقع كل يوم. محاور واحد، مسؤول واحد، التزام واحد.",
    "srv.masonry.benefit1.title": "رئيس ورشة حاضر",
    "srv.masonry.benefit1.body":
      "رئيس ورشة معروف بالاسم، يمكن التواصل معه مباشرة، حاضر في الموقع كل يوم عمل.",
    "srv.masonry.benefit2.title": "فريق ثابت",
    "srv.masonry.benefit2.body":
      "لا دوران لعمّال مجهولين. نفس الفريق من البداية إلى النهاية، مُدرَّب ومُؤطَّر.",
    "srv.masonry.benefit3.title": "برنامج محترَم",
    "srv.masonry.benefit3.body":
      "مخطط مكتوب، مراحل مُسعَّرة، وبنود تأخير مقبولة ضمن العقود المهنية.",
    "srv.masonry.benefit4.title": "تتبّع المواد",
    "srv.masonry.benefit4.body":
      "وصولات تسليم مشتركة، إسمنت وحديد مطابقان، ومخزون مسبَق لتفادي أي انقطاع.",

    "srv.plaster.h1": "جبس مرشوش: جدران ملساء تمامًا، جاهزة للطلاء.",
    "srv.plaster.intro":
      "رشّ آلي للجبس على الجدران والأسقف الداخلية. نتيجة موحَّدة بلا وصلات ظاهرة، جفاف سريع، ووفر في الطلاء والتمهيد. مناسب للجديد والتجديد.",
    "srv.plaster.benefit1.title": "سطح مثالي",
    "srv.plaster.benefit1.body":
      "تشطيب مصقول آليًا، بلا بروز ولا تموّج. جاهز لاستقبال الطلاء أو ورق الجدران.",
    "srv.plaster.benefit2.title": "تنفيذ سريع",
    "srv.plaster.benefit2.body":
      "حتى 150 م² من الجدران يوميًا لكل فريق. أسرع من 3 إلى 5 مرات من الرشّ اليدوي.",
    "srv.plaster.benefit3.title": "أقل هدر للمواد",
    "srv.plaster.benefit3.body":
      "جرعات آلية دقيقة، فاقد منخفض. لا تدفعون إلا المساحة المعالَجة فعلًا.",
    "srv.plaster.benefit4.title": "ورشة نظيفة",
    "srv.plaster.benefit4.body":
      "حماية منتظمة للأثاث والأرضيات، تنظيف في نهاية اليوم. يمكنكم المكوث في المكان.",

    "srv.useCases.title": "حالات استعمال نموذجية",
    "srv.faq.title": "أسئلة شائعة حول هذه الخدمة",
    "srv.cta.title": "جاهزون للمضيّ في مشروعكم؟",
    "srv.cta.body":
      "أرسلوا إلينا المخططات أو الصور عبر واتساب، نرد خلال 24 ساعة بتقدير أوّلي.",
    "srv.cta.primary": "اطلب تسعيرة",
    "srv.cta.secondary": "شاهد مراحلنا",

    "contact.h1": "طلب تسعيرة",
    "contact.intro":
      "صفوا مشروعكم، أرسلوا صورًا أو مخططات. نرد خلال 24 ساعة، وزيارة مجانية خلال 7 أيام.",
    "contact.form.name": "الاسم الكامل",
    "contact.form.phone": "الهاتف أو الواتساب",
    "contact.form.email": "البريد الإلكتروني",
    "contact.form.wilaya": "ولاية الورشة",
    "contact.form.service": "الخدمة المطلوبة",
    "contact.form.service.placeholder": "اختاروا خدمة",
    "contact.form.message": "صفوا مشروعكم",
    "contact.form.message.placeholder":
      "مساحة تقريبية، الحالة الحالية، المهلة المطلوبة، الميزانية المقدَّرة…",
    "contact.form.submit": "إرسال الطلب",
    "contact.form.submitting": "جارٍ الإرسال…",
    "contact.form.success": "شكرًا! سنتواصل معكم خلال 24 ساعة.",
    "contact.form.error":
      "حدث خطأ. تواصلوا معنا مباشرة عبر الواتساب.",
    "contact.form.whatsapp.fallback":
      "أو راسلونا مباشرة على الواتساب:",

    "wilaya.h1.facade": "واجهة مونوكوش في {wilaya}",
    "wilaya.h1.generic": "حرفي بناء في {wilaya}",
    "wilaya.intro":
      "نتدخّل في {wilaya} وجميع البلديات المحيطة. فريق جاهز خلال 7 أيام انطلاقًا من مقرنا بفرجيوة (ميلة).",
    "wilaya.whyUs": "لماذا تختارون لمسة مونوكوش في {wilaya}",
    "wilaya.coverage.title": "البلديات المغطَّاة",
    "wilaya.coverage.body":
      "نتدخّل في كامل بلديات ولاية {wilaya}. تواصلوا معنا للتأكد من تغطية منطقتكم.",
    "wilaya.cta": "احصل على تسعيرة في {wilaya}",

    "about.h1": "الحرفي وراء لمسة مونوكوش.",
    "about.intro":
      "انطلاقًا من فرجيوة (ميلة)، نركّز خبرتنا على ثلاث مهن: واجهة المونوكوش، الجبس المرشوش، البناء وإدارة الورشة. لا تشتّت: ثلاث مهن، معيار واحد.",

    "realisations.h1": "الأشغال المُنجَزة",
    "realisations.intro":
      "معرض الإنجازات قيد التحضير. يمكنكم طلب الاطلاع على آخر ورشاتنا عبر واتساب.",
  },
} as const;

export type TranslationKey = keyof (typeof ui)[typeof defaultLang];
