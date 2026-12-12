// tree.spaceradar.ai/stop/?t=<token>&l=<lang>: the link at the foot of every Christmas card by mail. One button stops
// cards to that address for good (POST /postcards/stop, accounts trees.py); the page never learns the address.
(function () {
  var W = {
    en: ['Stop Christmas cards', 'Press the button and nobody can send you a card from the Space Christmas Tree again.', 'Stop cards to me', 'Done. You will not get cards from the tree again.', 'This link is not complete. Open it again from the card.', 'Something went wrong. Try again in a moment.'],
    es: ['Detener las tarjetas de Navidad', 'Pulsa el botón y nadie podrá volver a enviarte una tarjeta desde el Árbol de Navidad espacial.', 'No quiero más tarjetas', 'Hecho. No recibirás más tarjetas del árbol.', 'Este enlace no está completo. Ábrelo de nuevo desde la tarjeta.', 'Algo ha fallado. Inténtalo de nuevo en un momento.'],
    fr: ['Arrêter les cartes de Noël', 'Appuie sur le bouton et personne ne pourra plus t’envoyer de carte depuis le Sapin de Noël spatial.', 'Ne plus recevoir de cartes', 'C’est fait. Tu ne recevras plus de cartes du sapin.', 'Ce lien est incomplet. Ouvre-le à nouveau depuis la carte.', 'Un problème est survenu. Réessaie dans un instant.'],
    de: ['Weihnachtskarten abbestellen', 'Drück den Knopf, und niemand kann dir mehr eine Karte vom Weltraum-Weihnachtsbaum schicken.', 'Keine Karten mehr', 'Erledigt. Du bekommst keine Karten vom Baum mehr.', 'Dieser Link ist nicht vollständig. Öffne ihn noch einmal aus der Karte.', 'Etwas ist schiefgegangen. Versuch es gleich noch einmal.'],
    pt: ['Parar os cartões de Natal', 'Toque no botão e ninguém poderá mais te enviar um cartão da Árvore de Natal espacial.', 'Não quero mais cartões', 'Pronto. Você não vai receber mais cartões da árvore.', 'Este link está incompleto. Abra de novo pelo cartão.', 'Algo deu errado. Tente de novo em instantes.'],
    ru: ['Отключить открытки', 'Нажмите кнопку, и никто больше не сможет отправить вам открытку с космической ёлки.', 'Больше не присылать', 'Готово. Открыток с ёлки больше не будет.', 'Ссылка неполная. Откройте её ещё раз из открытки.', 'Что-то пошло не так. Попробуйте чуть позже.'],
    uk: ['Вимкнути листівки', 'Натисніть кнопку, і ніхто більше не зможе надіслати вам листівку з космічної ялинки.', 'Більше не надсилати', 'Готово. Листівок з ялинки більше не буде.', 'Посилання неповне. Відкрийте його ще раз з листівки.', 'Щось пішло не так. Спробуйте трохи згодом.'],
    ar: ['إيقاف بطاقات عيد الميلاد', 'اضغط الزر ولن يستطيع أحد أن يرسل إليك بطاقة من شجرة عيد الميلاد الفضائية بعد الآن.', 'أوقف البطاقات', 'تم. لن تصلك بطاقات من الشجرة بعد الآن.', 'هذا الرابط غير مكتمل. افتحه مرة أخرى من البطاقة.', 'حدث خطأ. حاول مرة أخرى بعد قليل.'],
    he: ['הפסקת כרטיסי ברכה', 'לחצו על הכפתור ואף אחד לא יוכל לשלוח לכם עוד כרטיס מעץ חג המולד החללי.', 'לא לשלוח לי כרטיסים', 'בוצע. לא יגיעו אליכם עוד כרטיסים מהעץ.', 'הקישור לא שלם. פתחו אותו שוב מהכרטיס.', 'משהו השתבש. נסו שוב בעוד רגע.'],
    hi: ['क्रिसमस कार्ड बंद करें', 'बटन दबाएं, फिर कोई भी आपको स्पेस क्रिसमस ट्री से कार्ड नहीं भेज पाएगा।', 'मुझे कार्ड न भेजें', 'हो गया। अब आपको ट्री से कार्ड नहीं आएंगे।', 'यह लिंक अधूरा है। कार्ड से इसे फिर खोलें।', 'कुछ गड़बड़ हुई। थोड़ी देर में फिर कोशिश करें।'],
    zh: ['停止接收圣诞贺卡', '点击按钮后，任何人都无法再从太空圣诞树给你寄贺卡。', '不再接收贺卡', '完成。你不会再收到圣诞树寄来的贺卡。', '这个链接不完整。请从贺卡里重新打开。', '出了点问题，请稍后再试。']
  };
  var q = new URLSearchParams(location.search);
  var lang = W[q.get('l')] ? q.get('l') : 'en';
  var w = W[lang];
  var t = q.get('t') || '';
  var root = document.getElementById('stop');
  if (!root) return;
  document.documentElement.lang = lang;
  if (lang === 'ar' || lang === 'he') document.documentElement.dir = 'rtl';
  var h = root.querySelector('h1'), p = root.querySelector('p'), b = root.querySelector('button'), s = root.querySelector('[role=status]');
  h.textContent = w[0]; p.textContent = w[1]; b.querySelector('span').textContent = w[2];
  if (!t) { b.hidden = true; s.textContent = w[4]; return; }
  b.hidden = false;
  b.addEventListener('click', function () {
    b.disabled = true;
    fetch('https://account.spaceradar.ai/v1/api/postcards/stop', { method: 'POST', credentials: 'omit', headers: { 'x-sr': '1', 'content-type': 'application/json' }, body: JSON.stringify({ t: t }) })
      .then(function (r) { if (!r.ok) throw new Error(String(r.status)); b.hidden = true; s.textContent = w[3]; })
      .catch(function () { b.disabled = false; s.textContent = w[5]; });
  });
})();
