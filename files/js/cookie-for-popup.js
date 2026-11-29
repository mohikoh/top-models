document.addEventListener('DOMContentLoaded', () => {
   const COOKIE_NAME = 'age_18_confirmed';
   const COOKIE_DAYS = 7;

   const popup = document.getElementById('18plus');
   const btnYes = document.getElementById('18yes');
   const btnNo = document.getElementById('18no');

   if (!popup) return;

   function setCookie(name, value, days) {
      const date = new Date();
      date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
      const expires = '; expires=' + date.toUTCString();
      // path=/ чтобы кука работала на всех страницах сайта
      document.cookie = `${name}=${encodeURIComponent(value)}${expires}; path=/; SameSite=Lax`;
   }

   function getCookie(name) {
      const target = `${name}=`;
      const parts = document.cookie.split(';');
      for (let i = 0; i < parts.length; i++) {
         let c = parts[i].trim();
         if (c.indexOf(target) === 0) {
         return decodeURIComponent(c.substring(target.length));
         }
      }
      return null;
   }

   function deleteCookie(name) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; SameSite=Lax`;
   }

   function openPopup() {
      popup.classList.add('open');
      document.body.classList.add('lock');
   }

   function closePopup() {
      popup.classList.remove('open');
      document.body.classList.remove('lock');
   }

   // При загрузке страницы проверяем куку
   if (getCookie(COOKIE_NAME) !== '1') {
      openPopup();
   }

   // Подтверждение 18+: сохраняем куку на 7 дней и закрываем попап
   if (btnYes) {
      btnYes.addEventListener('click', (e) => {
         if (!btnYes.getAttribute('href') || btnYes.getAttribute('href') === '#') {
         e.preventDefault();
         }
         setCookie(COOKIE_NAME, '1', COOKIE_DAYS);
         closePopup();
      });
   }

   // Отказ: куку не сохраняем (и чистим старую, если была).
   // Если href="/" — браузер сам сделает переход на главную;
   // если href пустой или "#", просто закроем попап, а при перезагрузке/переходе он откроется снова.
   if (btnNo) {
      btnNo.addEventListener('click', (e) => {
         deleteCookie(COOKIE_NAME);
         const href = btnNo.getAttribute('href');
         if (!href || href === '#') {
         e.preventDefault();
         closePopup();
         }
      });
   }
});