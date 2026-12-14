(function () {
   function init(box) {
      var text = box.querySelector('.js-clamp__text');
      if (!text) return;

      var moreText = box.dataset.more;
      var lessText = box.dataset.less;

      // Правила из атрибутов data-min-641-lines / data-max-640-lines
      var rules = [];
      Array.prototype.forEach.call(box.attributes, function (attr) {
         var m = attr.name.match(/^data-(min|max)-(\d+)-lines$/);
         if (m) {
            rules.push({
               mq: window.matchMedia('(' + m[1] + '-width:' + m[2] + 'px)'),
               lines: parseInt(attr.value, 10)
            });
         }
      });
      var fallback = parseInt(box.dataset.lines, 10) || 3;

      function currentLines() {
         for (var i = 0; i < rules.length; i++) {
            if (rules[i].mq.matches && rules[i].lines) return rules[i].lines;
         }
         return fallback;
      }

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'js-clamp__btn';
      btn.textContent = moreText;
      btn.setAttribute('aria-expanded', 'false');
      box.appendChild(btn);

      function check() {
         box.style.setProperty('--clamp-lines', currentLines());
         if (box.classList.contains('is-expanded')) return;
         box.classList.toggle('is-clampable', text.scrollHeight > text.clientHeight + 1);
      }

      btn.addEventListener('click', function () {
      var open = box.classList.toggle('is-expanded');
      btn.textContent = open ? lessText : moreText;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');

      if (!open) {
         check();
         // плавно возвращаемся к началу блока, если его верх ушёл выше экрана
         var offset = 100; // отступ сверху, подгоните под высоту фиксированной шапки
         var top = box.getBoundingClientRect().top + window.pageYOffset - offset;
         if (box.getBoundingClientRect().top < offset) {
            window.scrollTo({ top: top, behavior: 'smooth' });
         }
      }
   });

   rules.forEach(function (r) {
      if (r.mq.addEventListener) r.mq.addEventListener('change', check);
      else r.mq.addListener(check);
   });

   if ('ResizeObserver' in window) new ResizeObserver(check).observe(text);
   else window.addEventListener('resize', check);
   if (document.fonts && document.fonts.ready) document.fonts.ready.then(check);
      check();
   }

   function initAll() {
      document.querySelectorAll('.js-clamp').forEach(init);
   }
   if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll);
   else initAll();
})();