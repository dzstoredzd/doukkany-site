/* The 25 Doukkany video lessons: one list for every page (learn, start).
 * "Doukkany on PC" YouTube playlist, in its order (`videos`), and the phone playlist (`phone`).
 * Row: [video id, Arabic title, French title, English title, length in seconds, category].
 * The category is sent with tutorial_clicked (tutorial_category). */
(function (root) {
  'use strict';
  var LESSONS = {
    playlistId: 'PLATmdIDov8C4',
    videos: [
      ['l487p3PcKrs', 'أول تشغيل لدكّاني على الحاسوب', 'Premier lancement de Doukkany sur PC', 'First start of Doukkany on PC', 56, 'getting_started'],
      ['knj8FTLcriI', 'الإضافة السريعة للسلعة', 'Ajout rapide d’un produit', 'Quick add of a product', 50, 'products'],
      ['hwXBqgD0qFU', 'إضافة سلعة بالتفصيل', 'Ajouter un produit en détail', 'Add a product in detail', 61, 'products'],
      ['UiLl3WZe_iM', 'ترتيب السلع في فئات', 'Classer les produits par catégories', 'Sort products into categories', 46, 'products'],
      ['HBxeKBFIpbY', 'البيع خطوة بخطوة', 'Vendre étape par étape', 'Selling step by step', 46, 'selling'],
      ['USUIhjNc9wo', 'البيع بالدَّين', 'Vendre à crédit', 'Selling on credit', 49, 'credit'],
      ['cWWeTfazA_Y', 'البيع بتخفيض', 'Vendre avec une remise', 'Selling with a discount', 49, 'selling'],
      ['BecQxkCCNUo', 'البيع بقارئ الباركود', 'Vendre avec le lecteur de code-barres', 'Selling with a barcode scanner', 45, 'selling'],
      ['GYOgSPXsGNA', 'اختصارات لوحة المفاتيح', 'Raccourcis clavier', 'Keyboard shortcuts', 46, 'selling'],
      ['Qfl7T7-zdTM', 'عدة زبائن في وقت واحد', 'Plusieurs clients en même temps', 'Several customers at once', 45, 'selling'],
      ['nX568wrdneU', 'طابعة الإيصالات', 'Imprimante de tickets', 'Receipt printer', 45, 'printing'],
      ['oJIMUt0StMM', 'دفتر الدَّين', 'Carnet de crédit', 'Credit book', 45, 'credit'],
      ['MtRhQZSqdRw', 'إضافة عامل وصلاحياته', 'Ajouter un employé et ses droits', 'Add a staff member and their permissions', 48, 'staff'],
      ['SzjTHiWUKCY', 'الصندوق: الفتح والإغلاق', 'La caisse : ouverture et fermeture', 'Cash drawer: opening and closing', 48, 'cash'],
      ['zj5Wp16lGYE', 'حاسوب ثانٍ وهاتف في المحل', 'Un 2e ordinateur et un téléphone dans le magasin', 'A second computer and a phone in the shop', 52, 'devices'],
      ['bxlT8DnAFWY', 'التقارير والربح', 'Rapports et bénéfice', 'Reports and profit', 45, 'reports'],
      ['qDGltZh8WuM', 'تسجيل وصول السلعة', 'Enregistrer l’arrivée de marchandise', 'Recording new stock', 42, 'stock'],
      ['vgzS9v2wLVw', 'تنبيهات المخزون والصلاحية', 'Alertes de stock et de péremption', 'Stock and expiry alerts', 52, 'stock'],
      ['IXEpl-ptxuE', 'إرجاع سلعة', 'Retour d’un produit', 'Returning a product', 45, 'selling'],
      ['NriEqQDR_D8', 'طباعة الملصقات', 'Impression d’étiquettes', 'Printing labels', 41, 'printing'],
      ['C_tN8K8XnAc', 'استيراد السلع من Excel', 'Importer les produits depuis Excel', 'Import products from Excel', 37, 'products'],
      ['EH5Sdd2-Ueg', 'سعر التجزئة وسعر الجملة', 'Prix de détail et prix de gros', 'Retail and wholesale prices', 34, 'products'],
      ['sFtffw9oHFw', 'التصليحات والخدمات', 'Réparations et services', 'Repairs and services', 39, 'services'],
      ['h4q0r4vEIJg', 'نقاط الوفاء والعروض', 'Points de fidélité et offres', 'Loyalty points and offers', 38, 'loyalty'],
      ['72vZnHe9ay4', 'النسخة الاحتياطية', 'Sauvegarde', 'Backup', 48, 'backup']
    ],
    // The 25 phone lessons, "Doukkany on the phone" playlist, in its order (same row shape).
    // Only the learn page shows them (PC / phone switch); other pages keep using `videos` (PC).
    phone: {
      playlistId: 'PLL5qsqd7c8HY',
      videos: [
        ['E8PO3zqu0XU', 'أول تشغيل لدكّاني على الهاتف', 'Premier lancement de Doukkany sur téléphone', 'First start of Doukkany on the phone', 52, 'getting_started'],
        ['l6Y-sQxImD0', 'التنقّل في التطبيق والأزرار السفلية', 'Naviguer dans l’application et les boutons du bas', 'Moving around the app and the bottom buttons', 50, 'getting_started'],
        ['d5T4kTOqpzo', 'ربط الهاتف بحاسوب المحل', 'Relier le téléphone au PC du magasin', 'Link the phone to the shop PC', 59, 'devices'],
        ['raQNKFedSQA', 'الإضافة السريعة للسلعة بالكاميرا', 'Ajout rapide d’un produit avec la caméra', 'Quick add of a product with the camera', 50, 'products'],
        ['EMdOLxjCJ7c', 'البيع خطوة بخطوة', 'Vendre étape par étape', 'Selling step by step', 52, 'selling'],
        ['y9tGfo0cBi4', 'البيع بكاميرا الهاتف', 'Vendre avec la caméra du téléphone', 'Selling with the phone camera', 47, 'selling'],
        ['Rj7ExvsLiN0', 'البيع بالدَّين', 'Vendre à crédit', 'Selling on credit', 49, 'credit'],
        ['G7Pe5kenM8g', 'دفتر الدَّين', 'Carnet de crédit', 'Credit book', 60, 'credit'],
        ['kndevXfNcew', 'البيع بتخفيض', 'Vendre avec une remise', 'Selling with a discount', 46, 'selling'],
        ['551Y6ll-ayI', 'عدة زبائن في وقت واحد', 'Plusieurs clients en même temps', 'Several customers at once', 44, 'selling'],
        ['mOYGBfgVBGU', 'طابعة البلوتوث وإرسال الوصل', 'Imprimante Bluetooth et envoi du ticket', 'Bluetooth printer and sending the receipt', 55, 'printing'],
        ['8FLz1hgwUxA', 'إرجاع سلعة', 'Retour d’un produit', 'Returning a product', 52, 'selling'],
        ['AKy64oeuvFg', 'ترتيب السلع في فئات', 'Classer les produits par catégories', 'Sort products into categories', 47, 'products'],
        ['ZaNEmV08Fuw', 'إضافة سلعة بالتفصيل', 'Ajouter un produit en détail', 'Add a product in detail', 65, 'products'],
        ['PSu5hBQckkA', 'تسجيل وصول السلعة', 'Enregistrer l’arrivée de marchandise', 'Recording new stock', 50, 'stock'],
        ['3FLnqpLjQEs', 'تنبيهات المخزون والصلاحية', 'Alertes de stock et de péremption', 'Stock and expiry alerts', 50, 'stock'],
        ['WZGsBapBcvg', 'الصندوق: الفتح والإغلاق', 'La caisse : ouverture et fermeture', 'Cash drawer: opening and closing', 48, 'cash'],
        ['Lzn2m6rh-tw', 'ملخص اليوم وإشعار كل صباح', 'Résumé du jour et notification du matin', 'Today’s summary and the morning notification', 50, 'reports'],
        ['jyVHUSYzwNY', 'التقارير والربح', 'Rapports et bénéfice', 'Reports and profit', 49, 'reports'],
        ['YyOcOHUqXzc', 'النسخة الاحتياطية على Google Drive', 'Sauvegarde sur Google Drive', 'Backup on Google Drive', 52, 'backup'],
        ['Fjxm3E4TodI', 'إضافة عامل وصلاحياته', 'Ajouter un employé et ses droits', 'Add a staff member and their permissions', 54, 'staff'],
        ['GNHiUP-UAs0', 'طباعة الملصقات', 'Impression d’étiquettes', 'Printing labels', 45, 'printing'],
        ['eZgdOLhN0_E', 'سعر التجزئة وسعر الجملة', 'Prix de détail et prix de gros', 'Retail and wholesale prices', 49, 'products'],
        ['mnn0N9B9Anw', 'التصليحات والخدمات', 'Réparations et services', 'Repairs and services', 54, 'services'],
        ['WihTg6cyzic', 'نقاط الوفاء والعروض', 'Points de fidélité et offres', 'Loyalty points and offers', 51, 'loyalty']
      ]
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = LESSONS;
  else root.DK_LESSONS = LESSONS;
})(this);
