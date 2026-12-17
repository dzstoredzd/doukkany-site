/* /receipt/: the words in Arabic (standard, like the app), French and English.
 * Every language must have the same keys (tests/receipt.test.js). */
(function (root) {
  'use strict';
  var TEXT = {
    ar: {
      pageTitle: 'إرسال إثبات الدفع · Doukkany',
      loading: 'نبحث عن طلبك…',
      formT: 'أرسل إثبات الدفع',
      lead: { baridimob: 'أضف صورة شاشة نجاح التحويل أو ملف PDF للوصل، ثم أرسله.', ccp: 'صوّر وصل البريد بوضوح، ثم أرسل الصورة.' },
      again: 'لم نجد دفعتك بعد. السبب مكتوب في التطبيق على الحاسوب. أرسل إثباتًا آخر واضحًا.',
      order: 'الطلب',
      kind: { phone: 'نسخة الهاتف', pc: 'الحاسوب فقط', pc_phone: 'الحاسوب + الهاتف' },
      method: { baridimob: 'الدفع عبر BaridiMob', ccp: 'الدفع عبر البريد CCP' },
      currency: 'دج',
      phone: 'رقم هاتفك',
      phoneHint: 'نتصل بك على هذا الرقم إذا احتجنا إليك في هذا الطلب.',
      phoneMissing: 'اكتب رقم هاتفك.',
      phoneBad: 'رقم غير صحيح. اكتب 10 أرقام تبدأ بـ 05 أو 06 أو 07.',
      pickFile: 'اختر صورة من الهاتف', pickCam: 'صوّر الوصل الآن', pickPdf: 'اختر ملف PDF',
      picOk: 'أُضيفت الصورة. يمكنك تغييرها.', pdfOk: 'أُضيف ملف PDF. يمكنك تغييره.', units: ['KB', 'MB'], picAlt: 'صورة إثبات الدفع',
      picMissing: 'أضف إثبات الدفع أولًا.',
      picPreparing: 'نجهّز إثبات الدفع…',
      send: 'أرسل إثبات الدفع', sending: 'جارٍ الإرسال…', sendingHint: 'لا تغلق هذه الصفحة حتى يصل الإثبات.',
      privacy: 'نستعمل إثبات الدفع للتحقق من دفعك فقط.', privacyLink: 'سياسة الخصوصية',
      doneT: 'وصلنا إثبات الدفع', doneD: 'ارجع الآن إلى التطبيق على الحاسوب، فهناك تتابع طلبك. يمكنك إغلاق هذه الصفحة.',
      another: 'أرسل إثباتًا آخر',
      retry: 'حاول مرة أخرى', wa: 'تحدّث معنا على واتساب',
      waText: 'السلام عليكم، أريد إرسال إثبات الدفع لرخصة Doukkany. الطلب: {ref}', waTextNoRef: 'السلام عليكم، أريد إرسال إثبات الدفع لرخصة Doukkany.',
      // Under the form: the buyer can press "send" again.
      err: {
        picture: 'لم نتمكن من قراءة هذه الصورة. اختر صورة أخرى، أو التقط صورة للشاشة.',
        pdfBig: 'ملف PDF كبير جدًا. أرسل صورة للشاشة بدلًا منه.',
        pdfBad: 'تعذّرت قراءة هذا الملف على أنه PDF. اختر ملف PDF آخر، أو أرسل صورة للشاشة.',
        phone: 'لم يُقبل رقم الهاتف. تحقق منه ثم أرسل من جديد.',
        rate: 'محاولات كثيرة. انتظر قليلًا ثم أرسل من جديد. الإثبات ما زال هنا.',
        offline: 'انقطع الاتصال بالإنترنت. تحقق منه ثم أرسل من جديد. لن يصل الإثبات مرتين.',
        server: 'الخدمة لا تجيب الآن. أرسل من جديد بعد قليل. لن يصل الإثبات مرتين.'
      },
      // A full screen: [title, what to do].
      stop: {
        expired: ['انتهت صلاحية هذا الرابط', 'ارجع إلى التطبيق على الحاسوب، واعرض رمز QR جديدًا، ثم امسحه بهاتفك.'],
        badlink: ['هذا الرابط لا يعمل', 'ارجع إلى التطبيق على الحاسوب، واعرض رمز QR جديدًا، ثم امسحه بهاتفك.'],
        closed: ['لا يمكن إرسال إثبات لهذا الطلب', 'ارجع إلى التطبيق على الحاسوب لترى حالة طلبك. إذا كنت قد دفعت، تحدّث معنا على واتساب.'],
        cancelled: ['أُلغي هذا الطلب', 'ارجع إلى التطبيق على الحاسوب وابدأ من جديد. إذا كنت قد دفعت، تحدّث معنا على واتساب.'],
        received: ['وجدنا دفعتك', 'لا حاجة إلى إثبات آخر. ارجع إلى التطبيق على الحاسوب.'],
        rate: ['محاولات كثيرة', 'انتظر قليلًا ثم حاول مرة أخرى.'],
        offline: ['لا يوجد اتصال بالإنترنت', 'تحقق من الإنترنت في هاتفك ثم حاول مرة أخرى.'],
        server: ['الخدمة لا تجيب الآن', 'حاول مرة أخرى بعد قليل.']
      }
    },
    fr: {
      pageTitle: 'Envoyer le reçu · Doukkany',
      loading: 'Nous cherchons votre commande…',
      formT: 'Envoyer le reçu',
      lead: { baridimob: 'Ajoutez la capture d’écran du virement réussi, ou le reçu en PDF, puis envoyez.', ccp: 'Prenez une photo nette du reçu de la poste, puis envoyez-la.' },
      again: 'Nous n’avons pas encore trouvé votre paiement. La raison est écrite dans l’application sur l’ordinateur. Envoyez un autre reçu bien lisible.',
      order: 'Commande',
      kind: { phone: 'Version téléphone', pc: 'Ordinateur seul', pc_phone: 'Ordinateur + téléphone' },
      method: { baridimob: 'Paiement par BaridiMob', ccp: 'Paiement par CCP (poste)' },
      currency: 'DA',
      phone: 'Votre numéro de téléphone',
      phoneHint: 'Nous vous appelons à ce numéro si besoin pour cette commande.',
      phoneMissing: 'Écrivez votre numéro de téléphone.',
      phoneBad: 'Numéro incorrect. Écrivez 10 chiffres qui commencent par 05, 06 ou 07.',
      pickFile: 'Choisir une photo du téléphone', pickCam: 'Photographier le reçu', pickPdf: 'Choisir un fichier PDF',
      picOk: 'Photo ajoutée. Vous pouvez la changer.', pdfOk: 'Fichier PDF ajouté. Vous pouvez le changer.', units: ['Ko', 'Mo'], picAlt: 'Photo du reçu',
      picMissing: 'Ajoutez d’abord le reçu.',
      picPreparing: 'Nous préparons le reçu…',
      send: 'Envoyer le reçu', sending: 'Envoi en cours…', sendingHint: 'Ne fermez pas cette page avant la fin de l’envoi.',
      privacy: 'Le reçu sert seulement à vérifier votre paiement.', privacyLink: 'Confidentialité',
      doneT: 'Votre reçu est bien arrivé', doneD: 'Revenez maintenant à l’application sur l’ordinateur pour suivre votre commande. Vous pouvez fermer cette page.',
      another: 'Envoyer un autre reçu',
      retry: 'Réessayer', wa: 'Nous écrire sur WhatsApp',
      waText: 'Bonjour, je veux envoyer le reçu de paiement de ma licence Doukkany. Commande : {ref}', waTextNoRef: 'Bonjour, je veux envoyer le reçu de paiement de ma licence Doukkany.',
      err: {
        picture: 'Nous ne pouvons pas lire cette photo. Choisissez-en une autre, ou faites une capture d’écran.',
        pdfBig: 'Ce PDF est trop lourd. Envoyez plutôt une capture d’écran.',
        pdfBad: 'Nous ne pouvons pas lire ce fichier comme un PDF. Choisissez un autre PDF, ou envoyez une capture d’écran.',
        phone: 'Le numéro de téléphone n’a pas été accepté. Vérifiez-le, puis envoyez de nouveau.',
        rate: 'Trop d’essais. Attendez un peu, puis envoyez de nouveau. Votre reçu est toujours ici.',
        offline: 'La connexion internet a été coupée. Vérifiez-la, puis envoyez de nouveau. Le reçu n’arrivera pas deux fois.',
        server: 'Le service ne répond pas pour le moment. Envoyez de nouveau dans un instant. Le reçu n’arrivera pas deux fois.'
      },
      stop: {
        expired: ['Ce lien a expiré', 'Revenez à l’application sur l’ordinateur, affichez un nouveau code QR, puis scannez-le avec votre téléphone.'],
        badlink: ['Ce lien ne marche pas', 'Revenez à l’application sur l’ordinateur, affichez un nouveau code QR, puis scannez-le avec votre téléphone.'],
        closed: ['Cette commande n’accepte plus de reçu', 'Revenez à l’application sur l’ordinateur pour voir où en est votre commande. Si vous avez déjà payé, écrivez-nous sur WhatsApp.'],
        cancelled: ['Cette commande est annulée', 'Revenez à l’application sur l’ordinateur et recommencez. Si vous avez déjà payé, écrivez-nous sur WhatsApp.'],
        received: ['Nous avons trouvé votre paiement', 'Pas besoin d’un autre reçu. Revenez à l’application sur l’ordinateur.'],
        rate: ['Trop d’essais', 'Attendez un peu, puis réessayez.'],
        offline: ['Pas de connexion internet', 'Vérifiez internet sur votre téléphone, puis réessayez.'],
        server: ['Le service ne répond pas', 'Réessayez dans un instant.']
      }
    },
    en: {
      pageTitle: 'Send the receipt · Doukkany',
      loading: 'Looking for your order…',
      formT: 'Send the receipt',
      lead: { baridimob: 'Add the screenshot of the successful transfer, or the PDF receipt, then send it.', ccp: 'Take a clear photo of the post office receipt, then send it.' },
      again: 'We did not find your payment yet. The reason is written in the app on the computer. Send another clear receipt.',
      order: 'Order',
      kind: { phone: 'Phone version', pc: 'Computer only', pc_phone: 'Computer + phone' },
      method: { baridimob: 'Payment by BaridiMob', ccp: 'Payment by CCP (post office)' },
      currency: 'DA',
      phone: 'Your phone number',
      phoneHint: 'We call this number if we need you for this order.',
      phoneMissing: 'Type your phone number.',
      phoneBad: 'Wrong number. Type 10 digits starting with 05, 06 or 07.',
      pickFile: 'Choose a picture from the phone', pickCam: 'Take a photo of the receipt', pickPdf: 'Choose a PDF file',
      picOk: 'Picture added. You can change it.', pdfOk: 'PDF file added. You can change it.', units: ['KB', 'MB'], picAlt: 'Receipt picture',
      picMissing: 'Add the receipt first.',
      picPreparing: 'Preparing the receipt…',
      send: 'Send the receipt', sending: 'Sending…', sendingHint: 'Do not close this page until the receipt arrives.',
      privacy: 'We use the receipt only to check your payment.', privacyLink: 'Privacy policy',
      doneT: 'We got your receipt', doneD: 'Now go back to the app on the computer to follow your order. You can close this page.',
      another: 'Send another receipt',
      retry: 'Try again', wa: 'Talk to us on WhatsApp',
      waText: 'Hello, I want to send the payment receipt for my Doukkany licence. Order: {ref}', waTextNoRef: 'Hello, I want to send the payment receipt for my Doukkany licence.',
      err: {
        picture: 'We cannot read this picture. Choose another one, or take a screenshot.',
        pdfBig: 'This PDF is too big. Send a screenshot instead.',
        pdfBad: 'We cannot read this file as a PDF. Choose another PDF, or send a screenshot.',
        phone: 'The phone number was not accepted. Check it, then send again.',
        rate: 'Too many tries. Wait a little, then send again. Your receipt is still here.',
        offline: 'The internet connection was cut. Check it, then send again. The receipt will not arrive twice.',
        server: 'The service is not answering now. Send again in a moment. The receipt will not arrive twice.'
      },
      stop: {
        expired: ['This link has expired', 'Go back to the app on the computer, show a new QR code, then scan it with your phone.'],
        badlink: ['This link does not work', 'Go back to the app on the computer, show a new QR code, then scan it with your phone.'],
        closed: ['This order takes no more receipts', 'Go back to the app on the computer to see your order. If you already paid, talk to us on WhatsApp.'],
        cancelled: ['This order was cancelled', 'Go back to the app on the computer and start again. If you already paid, talk to us on WhatsApp.'],
        received: ['We found your payment', 'No other receipt is needed. Go back to the app on the computer.'],
        rate: ['Too many tries', 'Wait a little, then try again.'],
        offline: ['No internet connection', 'Check the internet on your phone, then try again.'],
        server: ['The service is not answering', 'Try again in a moment.']
      }
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = TEXT;
  else root.DK_RECEIPT_TEXT = TEXT;
})(this);
