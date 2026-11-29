/* Doukkany /start/v2/: the words (Arabic: Algerian Darija, the owner's own words from the
 * 2026-11-28 pictures, owner: "Yes, Darija"; French). 2026-11-29: the review's words (problems,
 * price screen, trust bar, how to pay, Windows check).
 * {x} = a value filled by the page. Prices never live here (../../js/offer.js). */
(function (root) {
  'use strict';
  var T = {
    ar: {
      title: 'ابدا مع دكّاني',
      back: 'رجوع', next: 'كمّل', yes: 'إيه', no: 'لا', da: 'دج',
      stepOf: 'المرحلة {n} من {t}',

      merchantQ: 'هل أنت تاجر؟',
      merchantYes: 'نعم، عندي محل',
      merchantSoon: 'راني نحضّر باش نفتح محل',
      merchantExplore: 'حاب غير نكتشف البرنامج',

      activityQ: 'ما نوع نشاطك التجاري؟',
      act: {
        grocery: 'مواد غذائية', clothes: 'ملابس وأحذية', phones: 'هواتف وإكسسوارات',
        cosmetics: 'مواد التجميل', autoparts: 'قطع الغيار', bakery: 'مخبزة',
        services: 'خدمات', other: 'نشاط آخر'
      },

      painsQ: 'هل تواجه هذي المشاكل في محلك؟',
      painsSub: 'تقدر تختار أكثر من إجابة',
      // The merchant's own words (2026-11-29 review).
      pain: {
        profit: 'نبيع النهار كامل وما نعرفش شحال ربحت', stockout: 'ما نفيقش بالسلعة حتى تخلص',
        credit: 'نسجل الكريدي في الكراس وننسى الحساب', slow: 'نضيع وقت نحسب الأسعار والباقي',
        topprofit: 'ما نعرفش واش من سلعة راهي تربحني أكثر', away: 'ما نعرفش واش تباع كي نكون غايب',
        organize: 'حاب ننظم محلي ونخدم بطريقة احترافية'
      },
      painsNext: 'واصل',
      painsNone: 'ما عنديش هذي المشاكل',


      benefitsQ: 'هكذا يقدر دكاني يعاونك!',
      benefitsBtn: 'شوف النسخة المناسبة لمحلك',
      feat: {
        profit: ['اعرف شحال ربحت اليوم', 'ملخص اليوم يعطيك المبيعات والربح، بلا حسابات.'],
        stock: ['تحكم في المخزون', 'تشوف شحال باقي من كل سلعة.'],
        credit: ['ما تنساش ديون الزبائن', 'تعرف شكون عليه وشحال، وتبعثلو تذكير في واتساب.'],
        barcode: ['بيع أسرع', 'بالباركود السلعة تدخل في ثانية، والبرنامج يحسب المجموع والباقي وحدو.'],
        topprofit: ['اعرف واش من سلعة تربحك أكثر', 'تقرير «المنتجات الأكثر ربحًا» يوريلك وين راه الربح.'],
        away: ['اعرف واش تباع وانت غايب', 'كل بيعة تتسجل بالوقت، وفي العشية تغلق الصندوق وتعرف إذا كاين نقص.'],
        cash: ['تحكم في الصندوق', 'تفتح الصندوق الصباح وتغلقو العشية، وتعرف إذا كاين نقص.'],
        lowstock: ['تنبيه قبل ما تكمل السلعة', 'تشوف شحال باقي من كل سلعة، والبرنامج ينبهك باش تعاود تشري في الوقت.'],
        expiry: ['تنبيه قبل ما تفوت الصلاحية', 'تعرف السلع اللي قربت صلاحيتها تفوت.'],
        discount: ['تخفيضات وعروض', 'تخفيض على الفاتورة ولا على السلعة.'],
        repairs: ['تابع كل تصليح', 'رقم التصليح وحالتو، وتطبع ورقة التصليح.'],
        loyalty: ['نقاط الوفاء', 'الزبون يجمع النقاط ويرجعلك.'],
        search: ['تلقى السلعة في ثانية', 'بحث بالاسم، بالمرجع ولا بالباركود.']
      },

      shotCap: 'صورة حقيقية من دكّاني',

      // Trust bar (2026-11-29 review): only true things; never made-up reviews or customer counts.
      trust: { dz: 'برنامج جزائري', offline: 'يخدم بلا أنترنت', help: 'مساعدة في واتساب' },

      deviceQ: 'بأي جهاز تحب تخدم؟',
      devPc: 'حاسوب', devPcD: 'Windows',
      devPhone: 'هاتف', devPhoneD: 'Android',
      devBoth: 'حاسوب وهاتف معًا',
      bothPhoneT: 'تطبيق الهاتف مجاني مع الحاسوب',
      bothPhoneD: 'ثبّت البرنامج في الحاسوب الأول، من بعد ثبّت التطبيق في هاتف Android واربطو بالحاسوب في نفس Wi‑Fi تاع المحل.',

      appPc: 'البرنامج', appPhone: 'التطبيق',
      giftN: 'هدية {n}:', giftOne: 'هدية:',
      giftApp: 'تطبيق هاتف مُرافق',
      giftCourse: 'دروس فيديو مجانية', giftCourseN: '{n} درس فيديو مجاني',
      giftD: 'تتعلم تخدم ب{app} خطوة بخطوة',

      // Price screen (2026-11-29 review): what the offer gives first, then the price.
      priceTop: 'العرض المناسب لنشاطك',
      priceQ: 'كلش اللي تحتاجو باش تسيّر محلك',
      version: { pc: 'نسخة الحاسوب', phone: 'نسخة الهاتف' },
      payOnce: 'تخلّص مرة وحدة برك',
      once: 'تفعيل مدى الحياة لحاسوب واحد، بلا اشتراك',
      oncePhone: 'تفعيل مدى الحياة لهاتف واحد، بلا اشتراك',
      includes: ['تسيير المبيعات والمخزون', 'متابعة الأرباح وديون الزبائن', 'البيع بالباركود وطباعة الوصل', 'يخدم بلا أنترنت (الأنترنت غير مرة وحدة للتفعيل)'],
      // In the WhatsApp order only: the PC offer is 'pc_phone' (PC + phone app), never a PC-only code.
      waPlan: { pc: 'حاسوب واحد + تطبيق الهاتف', phone: 'هاتف Android واحد' },
      tryBtn: 'نجرّب {days} يوم مجانا',
      tryNote: 'بلا ما تخلّص والو، وتقرر من بعد',
      buyBtn: 'نشري دركا',

      trialQ: 'حمّل دكّاني وجرّبو {days} يوم مجانا',
      buyQ: 'اشري دكّاني',
      buySteps: [
        'ابعثلنا في واتساب ولا عيّطلنا.',
        'تخلّص ببريدي موب ولا CCP، وتبعثلنا صورة الوصل.',
        'نبعثولك كود التفعيل، وتكتبو في {app}.'
      ],
      buyWa: 'اطلب في واتساب', buyCall: 'عيّطلنا',
      buyWaText: 'السلام عليكم، حاب نشري دكّاني: {plan} بـ {price} دج. نشاطي: {act}. الدفع: بريدي موب ولا CCP.',

      // Delivery or WhatsApp (owner, 2026-11-28, like /start/)
      payQ: 'كيفاش تحب تشري؟',
      // The choice is how to pay (2026-11-29 review), not "delivery or WhatsApp".
      payCodT: 'الدفع عند الاستلام', payCodD: 'نبعثولك فلاشة دكّاني لدارك، وتخلّص كي توصلك.',
      payCodPrice: '{total} دج', payCodNote: 'السعر فيه التوصيل للدار ({delivery} دج)',
      payWaT: 'تخلّص دركا ببريدي موب ولا CCP', payWaD: 'كود التفعيل يجيك في واتساب. بلا فلاشة وبلا توصيل.',
      payWaPrice: '{total} دج', payWaNote: 'بلا مصاريف التوصيل',
      paySafe: 'ما تبعث لحتى واحد الرقم السري ولا الكود تاع البطاقة. حنا ما نطلبوهمش.',
      winQ: 'الحاسوب تاعك فيه Windows 10 ولا أحدث، 64 بت؟',
      win_yes: 'إيه', win_no: 'لا', win_unknown: 'ما نعرفش',
      winUnknownOk: 'عادي: تقدر تكمّل الطلب، ونتأكدو معاك في التيليفون قبل ما نبعثو الفلاشة.',
      // How to check the PC (2026-11-29 review). Windows words are shown in French and Arabic:
      // most shop PCs in Algeria are in French.
      winHowT: 'كيفاش نعرف؟ (دقيقة وحدة)',
      winHow: [
        'في الحاسوب، اضغط بالزر اليمين تاع الفأرة على زر Windows اللي في الشريط لتحت.',
        'اختار «Système» (ولا «النظام»).',
        'شوف السطرين هذوما:'
      ],
      winHowEx: 'مثال',
      // ⁦…⁩ keep each Latin piece in one block inside the Arabic line.
      winHowOk: 'إذا شفت ⁦Windows 10⁩ ولا ⁦Windows 11⁩، وشفت ⁦64 bits⁩، البرنامج يخدم في حاسوبك.',
      winNoText: 'دكّاني للحاسوب يخدم غير على Windows 10 ولا أحدث، 64 بت. تقدر تاخذ عرض الهاتف، ولا كلّمنا ونشوفو معاك.',
      toPhoneOffer: 'نشوف عرض الهاتف',
      errWin: 'جاوب على السؤال هذا باش نعرفو إذا البرنامج يخدم في الحاسوب تاعك.',
      detailsTitle: 'وين نبعثولك الفلاشة؟',
      fName: 'الاسم واللقب', fPhone: 'رقم الهاتف', fPhonePh: '05 / 06 / 07',
      fWilaya: 'الولاية', fCommune: 'البلدية', fChoose: 'اختار…', fLoading: 'راهي تحمّل…',
      fWilayaFirst: 'اختار الولاية قبل', fOtherCommune: 'بلديتي ماهيش في القائمة', fOtherPh: 'اكتب اسم البلدية',
      errName: 'اكتب الاسم واللقب.', errPhone: 'اكتب رقم الهاتف باش نعيطولك.',
      errPhoneBad: 'الرقم لازم يبدا بـ 05، 06 ولا 07 وفيه 10 أرقام.',
      errWilaya: 'اختار الولاية.', errCommune: 'اختار البلدية.',
      fieldName: { win: 'سؤال Windows', name: 'الاسم', phone: 'رقم الهاتف', wilaya: 'الولاية', commune: 'البلدية' },
      fixMissing: 'باقي: {fields}', sep: '، ',
      codBtn: 'أكّد الطلب — {total} دج', codSending: 'راه يتبعث…',
      codFail: 'ما قدرناش نبعثو الطلب. معلوماتك مازالها هنا: عاود، ولا',
      codFailWa: 'ابعثو في واتساب',
      codNextTitle: 'واش يصرا من بعد؟',
      codNext: [
        'نعيطولك باش نأكدو الطلب.',
        'نوجدو الفلاشة ونبعثوها لدارك.',
        'تخلّص كي توصلك.',
        'تركّب دكّاني من الفلاشة وتفعّل الرخصة (أنترنت مرة وحدة برك).'
      ],
      codWaText: 'السلام عليكم، حاب نطلب دكّاني (فلاشة USB) ونخلّص كي توصلني.\nالعرض: {plan}\nالسعر: {total} دج (فيها التوصيل {delivery} دج)\nالنشاط: {act}\nالحاسوب Windows 10+ 64 بت: {win}\n\nالاسم: {name}\nالهاتف: {phone}\nالولاية: {wilaya}\nالبلدية: {commune}',
      codDoneT: 'طلبك وصلنا ✅',
      codDoneD: 'نعيطولك على {phone} باش نأكدو الطلب. ما تخلّص والو دركا: تخلّص كي توصلك الفلاشة.',
      refLabel: 'رقم الطلب:',
      codWaitTry: 'حتى توصلك الفلاشة، جرّب دكّاني مجانا',
      afterOrder: 'السلام عليكم، بعثت طلب دكّاني من الموقع. رقم الطلب: {ref}',
      buyDlTitle: 'حمّل {app} دركا، باش تكتب فيه الكود',

      winHere: 'حمّل البرنامج للحاسوب', winHereD: 'Windows 10 وما فوق · 64 بت',
      winHelp: 'إذا خرجتلك رسالة Windows الزرقاء: اضغط «مزيد من المعلومات» من بعد «التشغيل على أي حال».',
      winSendT: 'راك في الهاتف، والبرنامج تاع الحاسوب',
      winSendD: 'ابعث الرابط لروحك، من بعد حلّو في حاسوب Windows.',
      copy: 'انسخ الرابط', copied: 'الرابط تنسخ', sendWa: 'ابعثو لروحك في واتساب', sendMail: 'ابعثو في الإيميل',
      mailSubject: 'رابط تحميل دكّاني للحاسوب',
      mailBody: 'حل هذا الرابط في حاسوب Windows باش تحمّل دكّاني:\n{url}',
      winShareText: 'رابط تحميل دكّاني للحاسوب: {url}',
      playHere: 'حمّل التطبيق من Google Play',
      playIosT: 'التطبيق غير لهواتف Android',
      playIosD: 'ما يخدمش في iPhone. حل الرابط في هاتف Android، ولا اختار الحاسوب.',
      playSendT: 'حل هذا الرابط في هاتفك Android',
      playShareText: 'رابط تطبيق دكّاني: {url}',
      openPlay: 'حل Google Play',
      lessonsTitle: 'الدروس السريعة كاينين داخل دكّاني',
      lessonsPc: 'في الحاسوب: اضغط «تعلّم استعمال البرنامج» (أيقونة يوتيوب الحمراء) في الشريط اللي الفوق.',
      lessonsPhone: 'في الهاتف: اضغط أيقونة يوتيوب الحمراء في الشريط اللي الفوق.',
      help: 'تحتاج مساعدة؟ ابعثلنا في واتساب',
      helpText: 'السلام عليكم، نحتاج مساعدة باش نحمّل دكّاني.',
      restart: 'ابدا من جديد'
    },

    fr: {
      title: 'Commencer avec Doukkany',
      back: 'Retour', next: 'Suivant', yes: 'Oui', no: 'Non', da: 'DA',
      stepOf: 'Étape {n} sur {t}',

      merchantQ: 'Êtes-vous commerçant ?',
      merchantYes: 'Oui, j’ai un magasin',
      merchantSoon: 'Je prépare l’ouverture d’un magasin',
      merchantExplore: 'Je veux juste découvrir le logiciel',

      activityQ: 'Quel est votre type de commerce ?',
      act: {
        grocery: 'Alimentation', clothes: 'Vêtements et chaussures', phones: 'Téléphones et accessoires',
        cosmetics: 'Cosmétiques', autoparts: 'Pièces détachées', bakery: 'Boulangerie',
        services: 'Services', other: 'Autre commerce'
      },

      painsQ: 'Avez-vous ces problèmes dans votre magasin ?',
      painsSub: 'Vous pouvez choisir plusieurs réponses',
      pain: {
        profit: 'Je vends toute la journée sans savoir combien j’ai gagné', stockout: 'Je remarque la rupture quand le produit est déjà fini',
        credit: 'Je note le crédit dans un cahier et j’oublie les comptes', slow: 'Je perds du temps à calculer les prix et la monnaie',
        topprofit: 'Je ne sais pas quel produit me rapporte le plus', away: 'Je ne sais pas ce qui a été vendu quand je suis absent',
        organize: 'Je veux organiser mon magasin et travailler comme un pro'
      },
      painsNext: 'Continuer',
      painsNone: 'Je n’ai pas ces problèmes',


      benefitsQ: 'Voici comment Doukkany peut vous aider !',
      benefitsBtn: 'Voir la version adaptée à votre magasin',
      feat: {
        profit: ['Sachez combien vous avez gagné aujourd’hui', 'Le résumé du jour donne les ventes et le bénéfice, sans calcul.'],
        stock: ['Maîtrisez votre stock', 'La quantité qui reste pour chaque produit.'],
        credit: ['N’oubliez plus les dettes des clients', 'Qui vous doit et combien, et un rappel par WhatsApp.'],
        barcode: ['Vendez plus vite', 'Au code-barres, le produit entre en une seconde ; le total et la monnaie sont calculés pour vous.'],
        topprofit: ['Sachez quel produit rapporte le plus', 'Le rapport « Produits les plus rentables » montre où est le bénéfice.'],
        away: ['Sachez ce qui s’est vendu en votre absence', 'Chaque vente est enregistrée avec l’heure, et le soir la fermeture de caisse montre s’il manque de l’argent.'],
        cash: ['Maîtrisez la caisse', 'Ouverture le matin, fermeture le soir, et vous voyez s’il manque de l’argent.'],
        lowstock: ['Alerte avant la rupture', 'Vous voyez ce qui reste de chaque produit, et une alerte vous dit de racheter à temps.'],
        expiry: ['Alerte avant la péremption', 'Vous voyez les produits qui vont bientôt périmer.'],
        discount: ['Remises et promotions', 'Sur le ticket ou sur un produit.'],
        repairs: ['Le suivi des réparations', 'Numéro, état, et fiche de réparation imprimée.'],
        loyalty: ['Points de fidélité', 'Le client cumule des points et revient.'],
        search: ['Un produit trouvé en une seconde', 'Par nom, référence ou code-barres.']
      },

      shotCap: 'Vraie capture de Doukkany',

      trust: { dz: 'Logiciel algérien', offline: 'Marche sans internet', help: 'Aide sur WhatsApp' },

      deviceQ: 'Sur quel appareil voulez-vous travailler ?',
      devPc: 'Ordinateur', devPcD: 'Windows',
      devPhone: 'Téléphone', devPhoneD: 'Android',
      devBoth: 'Ordinateur et téléphone ensemble',
      bothPhoneT: 'L’application téléphone est offerte avec le PC',
      bothPhoneD: 'Installez d’abord le logiciel sur le PC, puis l’application sur un téléphone Android, reliée au PC sur le même Wi‑Fi du magasin.',

      appPc: 'le logiciel', appPhone: 'l’application',
      giftN: 'Cadeau {n} :', giftOne: 'Cadeau :',
      giftApp: 'une application téléphone compagnon',
      giftCourse: 'des leçons vidéo gratuites', giftCourseN: '{n} leçons vidéo gratuites',
      giftD: 'Pour apprendre {app} pas à pas',

      priceTop: 'L’offre adaptée à votre commerce',
      priceQ: 'Tout ce qu’il faut pour gérer votre magasin',
      version: { pc: 'Version PC', phone: 'Version téléphone' },
      payOnce: 'Vous payez une seule fois',
      once: 'Activation à vie pour un PC, sans abonnement',
      oncePhone: 'Activation à vie pour un téléphone, sans abonnement',
      includes: ['Gestion des ventes et du stock', 'Suivi des bénéfices et des dettes clients', 'Vente au code-barres et impression du ticket', 'Marche sans internet (internet une seule fois pour l’activation)'],
      waPlan: { pc: 'Un PC + l’application téléphone', phone: 'Un téléphone Android' },
      tryBtn: 'Essayer {days} jours gratuitement',
      tryNote: 'Sans rien payer, vous décidez après',
      buyBtn: 'Acheter maintenant',

      trialQ: 'Téléchargez Doukkany et essayez-le {days} jours gratuitement',
      buyQ: 'Acheter Doukkany',
      buySteps: [
        'Écrivez-nous sur WhatsApp ou appelez-nous.',
        'Vous payez par BaridiMob ou CCP et nous envoyez la photo du reçu.',
        'Nous vous envoyons le code d’activation, à taper dans {app}.'
      ],
      buyWa: 'Commander sur WhatsApp', buyCall: 'Nous appeler',
      buyWaText: 'Bonjour, je veux acheter Doukkany : {plan} à {price} DA. Mon commerce : {act}. Paiement : BaridiMob ou CCP.',

      payQ: 'Comment voulez-vous acheter ?',
      payCodT: 'Paiement à la livraison', payCodD: 'La clé USB Doukkany arrive chez vous, vous payez à la réception.',
      payCodPrice: '{total} DA', payCodNote: 'Livraison à domicile incluse ({delivery} DA)',
      payWaT: 'Payer maintenant par BaridiMob ou CCP', payWaD: 'Le code d’activation arrive sur WhatsApp. Sans clé ni livraison.',
      payWaPrice: '{total} DA', payWaNote: 'Sans frais de livraison',
      paySafe: 'N’envoyez jamais votre code secret ni le code de votre carte. Nous ne les demandons jamais.',
      winQ: 'Votre PC a Windows 10 ou plus récent, 64 bits ?',
      win_yes: 'Oui', win_no: 'Non', win_unknown: 'Je ne sais pas',
      winUnknownOk: 'Pas grave : vous pouvez continuer, on vérifie avec vous au téléphone avant d’envoyer la clé.',
      winHowT: 'Comment le savoir ? (1 minute)',
      winHow: [
        'Sur le PC, faites un clic droit sur le bouton Windows de la barre en bas.',
        'Choisissez « Système ».',
        'Regardez ces deux lignes :'
      ],
      winHowEx: 'Exemple',
      winHowOk: 'Si vous voyez Windows 10 ou Windows 11 et 64 bits, le logiciel marche sur votre PC.',
      winNoText: 'Doukkany pour PC marche seulement sur Windows 10 ou plus récent, 64 bits. Prenez la formule téléphone, ou écrivez-nous pour trouver une solution.',
      toPhoneOffer: 'Voir la formule téléphone',
      errWin: 'Répondez à cette question : elle dit si le logiciel marchera sur votre PC.',
      detailsTitle: 'Où envoyer la clé ?',
      fName: 'Nom et prénom', fPhone: 'Numéro de téléphone', fPhonePh: '05 / 06 / 07',
      fWilaya: 'Wilaya', fCommune: 'Commune', fChoose: 'Choisir…', fLoading: 'Chargement…',
      fWilayaFirst: 'Choisissez d’abord la wilaya', fOtherCommune: 'Ma commune n’est pas dans la liste', fOtherPh: 'Écrivez la commune',
      errName: 'Écrivez votre nom et prénom.', errPhone: 'Écrivez votre numéro pour que nous puissions vous appeler.',
      errPhoneBad: 'Le numéro doit commencer par 05, 06 ou 07 et avoir 10 chiffres.',
      errWilaya: 'Choisissez la wilaya.', errCommune: 'Choisissez la commune.',
      fieldName: { win: 'question Windows', name: 'nom', phone: 'téléphone', wilaya: 'wilaya', commune: 'commune' },
      fixMissing: 'Il manque : {fields}', sep: ', ',
      codBtn: 'Confirmer la commande — {total} DA', codSending: 'Envoi…',
      codFail: 'La commande n’est pas partie. Vos informations sont gardées : réessayez, ou',
      codFailWa: 'envoyez-la sur WhatsApp',
      codNextTitle: 'Et ensuite ?',
      codNext: [
        'Nous vous appelons pour confirmer la commande.',
        'Nous préparons la clé et l’envoyons chez vous.',
        'Vous payez à la réception.',
        'Vous installez Doukkany depuis la clé et activez la licence (internet une seule fois).'
      ],
      codWaText: 'Bonjour, je veux commander Doukkany (clé USB) et payer à la livraison.\nOffre : {plan}\nPrix : {total} DA (livraison {delivery} DA incluse)\nCommerce : {act}\nPC Windows 10+ 64 bits : {win}\n\nNom : {name}\nTéléphone : {phone}\nWilaya : {wilaya}\nCommune : {commune}',
      codDoneT: 'Commande reçue ✅',
      codDoneD: 'Nous vous appelons au {phone} pour confirmer. Rien à payer maintenant : vous payez à la réception de la clé.',
      refLabel: 'Numéro de commande :',
      codWaitTry: 'En attendant la clé, essayez Doukkany gratuitement',
      afterOrder: 'Bonjour, j’ai envoyé une commande Doukkany depuis le site. Numéro : {ref}',
      buyDlTitle: 'Téléchargez {app} maintenant, pour y taper le code',

      winHere: 'Télécharger le logiciel pour PC', winHereD: 'Windows 10 et plus · 64 bits',
      winHelp: 'Si Windows affiche un message bleu : cliquez « Informations complémentaires » puis « Exécuter quand même ».',
      winSendT: 'Vous êtes sur un téléphone, le logiciel est pour PC',
      winSendD: 'Envoyez-vous le lien, puis ouvrez-le sur un PC Windows.',
      copy: 'Copier le lien', copied: 'Lien copié', sendWa: 'Me l’envoyer sur WhatsApp', sendMail: 'L’envoyer par email',
      mailSubject: 'Lien de téléchargement de Doukkany pour PC',
      mailBody: 'Ouvrez ce lien sur un PC Windows pour télécharger Doukkany :\n{url}',
      winShareText: 'Lien de téléchargement de Doukkany pour PC : {url}',
      playHere: 'Télécharger sur Google Play',
      playIosT: 'L’application est pour Android seulement',
      playIosD: 'Elle ne marche pas sur iPhone. Ouvrez le lien sur un téléphone Android, ou choisissez le PC.',
      playSendT: 'Ouvrez ce lien sur votre téléphone Android',
      playShareText: 'Lien de l’application Doukkany : {url}',
      openPlay: 'Ouvrir Google Play',
      lessonsTitle: 'Les leçons rapides sont dans Doukkany',
      lessonsPc: 'Sur PC : cliquez « Apprendre à utiliser le logiciel » (l’icône YouTube rouge) dans la barre du haut.',
      lessonsPhone: 'Sur téléphone : touchez l’icône YouTube rouge dans la barre du haut.',
      help: 'Besoin d’aide ? Écrivez-nous sur WhatsApp',
      helpText: 'Bonjour, j’ai besoin d’aide pour télécharger Doukkany.',
      restart: 'Recommencer'
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else root.DK_V2_TEXT = T;
})(this);
