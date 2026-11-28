/* Doukkany /start/v2/: the words (Arabic: Algerian Darija, the owner's own words from the
 * 2026-11-28 pictures, owner: "Yes, Darija"; French).
 * {x} = a value filled by the page. Prices never live here (../../js/offer.js). */
(function (root) {
  'use strict';
  var T = {
    ar: {
      title: 'ابدا مع دكّاني',
      back: 'رجوع', next: 'كمّل', yes: 'إيه', no: 'لا', da: 'دج',
      stepOf: 'المرحلة {n} من {t}',

      merchantQ: 'هل أنت تاجر؟',
      merchantSub: 'دكّاني برنامج وتطبيق باش تسيّر محلك: البيع، السلعة، الديون والربح.',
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
      pain: {
        profit: 'ما نعرفش شحال ربحت اليوم', stockout: 'ما نعرفش واش باقي في المخزون',
        credit: 'ننسى ديون الزبائن', slow: 'نضيع وقت في الحساب والبيع',
        bestsellers: 'صعوبة معرفة السلع الأكثر مبيعًا', away: 'صعوبة مراقبة المحل في غيابي'
      },
      painsNext: 'واصل',
      painsNone: 'ما عنديش هذي المشاكل',


      benefitsQ: 'هكذا يقدر دكاني يعاونك!',
      benefitsBtn: 'شوف النسخة المناسبة لمحلك',
      feat: {
        profit: ['اعرف أرباحك الحقيقية', 'شوف مبيعاتك وأرباحك حسب البيانات المسجلة.'],
        stock: ['تحكم في المخزون', 'اعرف الكميات المتبقية وتنبيهات نقص السلع.'],
        credit: ['ما تنساش ديون الزبائن', 'تعرف شكون عليه وشحال، وتبعثلو تذكير في واتساب.'],
        barcode: ['بيع أسرع', 'بالباركود السلعة تدخل للفاتورة في ثانية، والبرنامج يحسب وحدو.'],
        bestsellers: ['اعرف واش يتباع أكثر', 'تقرير السلع الأكثر مبيعًا، باش تعرف واش تشري أكثر.'],
        cash: ['تحكم في الصندوق', 'تفتح الصندوق الصباح وتغلقو العشية، وتعرف إذا كاين نقص.'],
        lowstock: ['تنبيه قبل ما تكمل السلعة', 'تعاود تشري في الوقت.'],
        expiry: ['تنبيه قبل ما تفوت الصلاحية', 'تعرف السلع اللي قربت صلاحيتها تفوت.'],
        discount: ['تخفيضات وعروض', 'تخفيض على الفاتورة ولا على السلعة.'],
        repairs: ['تابع كل تصليح', 'رقم التصليح وحالتو، وتطبع ورقة التصليح.'],
        loyalty: ['نقاط الوفاء', 'الزبون يجمع النقاط ويرجعلك.'],
        search: ['تلقى السلعة في ثانية', 'بحث بالاسم، بالمرجع ولا بالباركود.']
      },

      deviceQ: 'بأي جهاز تحب تخدم؟',
      devPc: 'حاسوب', devPcD: 'Windows',
      devPhone: 'هاتف', devPhoneD: 'Android',
      devBoth: 'حاسوب وهاتف معًا',
      bothPhoneT: 'تطبيق الهاتف مجاني مع الحاسوب',
      bothPhoneD: 'ثبّت البرنامج في الحاسوب الأول، من بعد ثبّت التطبيق في هاتف Android واربطو بالحاسوب في نفس Wi‑Fi تاع المحل.',

      appPc: 'البرنامج', appPhone: 'التطبيق',
      giftN: 'هدية {n}:', giftOne: 'هدية:',
      giftApp: 'تطبيق هاتف مُرافق',
      giftAppD: 'تطبيق Android يتربط بالحاسوب في نفس Wi‑Fi تاع المحل: تبيع وتشوف السلعة من الهاتف.',
      giftCourse: 'دورة سريعة مجانية',
      giftD: 'فيديوهات قصار داخل {app}، كل فيديو قريب دقيقة: أول تشغيل، كيفاش تزيد سلعة، أول بيعة، وبزاف حوايج أخرين.',

      priceQ: 'سعر {app}',
      once: 'تفعيل مدى الحياة بدون اشتراكات',
      plan: { pc: 'حاسوب واحد', phone: 'هاتف Android واحد' },
      // In the WhatsApp order only: the PC offer is 'pc_phone' (PC + phone app), never a PC-only code.
      waPlan: { pc: 'حاسوب واحد + تطبيق الهاتف', phone: 'هاتف Android واحد' },
      buyOrTry: 'تحب تشري {app} دركا، ولا تجربو {days} يوم مجانا قبل ما تقرر؟',
      tryBtn: 'نجرّب {days} يوم مجانا',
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
      payCodT: 'التوصيل للدار', payCodD: 'نبعثولك فلاشة دكّاني لدارك، وتخلّص كي توصلك.',
      payCodPrice: '{total} دج', payCodNote: 'فيها التوصيل للدار: {delivery} دج',
      payWaT: 'واتساب', payWaD: 'تخلّص ببريدي موب ولا CCP، ونبعثولك الكود في واتساب.',
      payWaPrice: '{total} دج',
      paySafe: 'ما تبعث لحتى واحد الرقم السري ولا الكود تاع البطاقة. حنا ما نطلبوهمش.',
      winQ: 'الحاسوب تاعك فيه Windows 10 ولا أحدث، 64 بت؟',
      win_yes: 'إيه', win_no: 'لا', win_unknown: 'ما نعرفش',
      winUnknownOk: 'عادي: تقدر تكمّل الطلب، ونتأكدو معاك في التيليفون قبل ما نبعثو الفلاشة.',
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
      merchantSub: 'Doukkany est un logiciel et une application pour gérer un magasin : ventes, stock, crédits et bénéfices.',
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
        profit: 'Je ne sais pas combien j’ai gagné aujourd’hui', stockout: 'Je ne sais pas ce qui reste en stock',
        credit: 'J’oublie les dettes des clients', slow: 'Je perds du temps à calculer et à vendre',
        bestsellers: 'Difficile de savoir ce qui se vend le plus', away: 'Difficile de surveiller le magasin en mon absence'
      },
      painsNext: 'Continuer',
      painsNone: 'Je n’ai pas ces problèmes',


      benefitsQ: 'Voici comment Doukkany peut vous aider !',
      benefitsBtn: 'Voir la version adaptée à votre magasin',
      feat: {
        profit: ['Connaissez vos vrais bénéfices', 'Vos ventes et vos bénéfices selon les données enregistrées.'],
        stock: ['Maîtrisez votre stock', 'Les quantités restantes et des alertes de stock bas.'],
        credit: ['N’oubliez plus les dettes des clients', 'Qui vous doit et combien, et un rappel par WhatsApp.'],
        barcode: ['Vendez plus vite', 'Au code-barres, le produit entre sur le ticket en une seconde, le calcul est automatique.'],
        bestsellers: ['Sachez ce qui se vend le plus', 'Le rapport des produits les plus vendus, pour savoir quoi racheter.'],
        cash: ['Maîtrisez la caisse', 'Ouverture le matin, fermeture le soir, et vous voyez s’il manque de l’argent.'],
        lowstock: ['Alerte avant la rupture', 'Vous rachetez au bon moment.'],
        expiry: ['Alerte avant la péremption', 'Vous voyez les produits qui vont bientôt périmer.'],
        discount: ['Remises et promotions', 'Sur le ticket ou sur un produit.'],
        repairs: ['Le suivi des réparations', 'Numéro, état, et fiche de réparation imprimée.'],
        loyalty: ['Points de fidélité', 'Le client cumule des points et revient.'],
        search: ['Un produit trouvé en une seconde', 'Par nom, référence ou code-barres.']
      },

      deviceQ: 'Sur quel appareil voulez-vous travailler ?',
      devPc: 'Ordinateur', devPcD: 'Windows',
      devPhone: 'Téléphone', devPhoneD: 'Android',
      devBoth: 'Ordinateur et téléphone ensemble',
      bothPhoneT: 'L’application téléphone est offerte avec le PC',
      bothPhoneD: 'Installez d’abord le logiciel sur le PC, puis l’application sur un téléphone Android, reliée au PC sur le même Wi‑Fi du magasin.',

      appPc: 'le logiciel', appPhone: 'l’application',
      giftN: 'Cadeau {n} :', giftOne: 'Cadeau :',
      giftApp: 'une application téléphone compagnon',
      giftAppD: 'Application Android reliée au PC sur le même Wi‑Fi du magasin : vendez et voyez le stock depuis le téléphone.',
      giftCourse: 'une formation rapide gratuite',
      giftD: 'De courtes vidéos dans {app}, environ une minute chacune : premier lancement, ajout d’un produit, première vente, et plus.',

      priceQ: 'Prix de {app}',
      once: 'Activation à vie, sans abonnement',
      plan: { pc: 'Un PC', phone: 'Un téléphone Android' },
      waPlan: { pc: 'Un PC + l’application téléphone', phone: 'Un téléphone Android' },
      buyOrTry: 'Voulez-vous acheter {app} maintenant, ou l’essayer {days} jours gratuitement avant de décider ?',
      tryBtn: 'Essayer {days} jours gratuitement',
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
      payCodT: 'Livraison à domicile', payCodD: 'La clé USB Doukkany arrive chez vous, vous payez à la réception.',
      payCodPrice: '{total} DA', payCodNote: 'Livraison à domicile incluse : {delivery} DA',
      payWaT: 'WhatsApp', payWaD: 'Vous payez par BaridiMob ou CCP, le code arrive sur WhatsApp.',
      payWaPrice: '{total} DA',
      paySafe: 'N’envoyez jamais votre code secret ni le code de votre carte. Nous ne les demandons jamais.',
      winQ: 'Votre PC a Windows 10 ou plus récent, 64 bits ?',
      win_yes: 'Oui', win_no: 'Non', win_unknown: 'Je ne sais pas',
      winUnknownOk: 'Pas grave : vous pouvez continuer, on vérifie avec vous au téléphone avant d’envoyer la clé.',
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
