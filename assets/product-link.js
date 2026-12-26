/* PRODUCT-LINK — كل كارت في صفحة المنتجات بيفتح صفحة المنتج بتاعته.
   الضغط على زرار أو سهم جاليري أو سحب الشريط ما بيفتحش الصفحة.
   بالماوس أي كليك على الكارت بيفتح. باللمس: لو الإصبع اتحرك يبقى سحب مش كليك. */
(function () {
    'use strict';
    [].slice.call(document.querySelectorAll('.pcard[id]')).forEach(function (card) {
        card.classList.add('is-tappable');
        card.setAttribute('role', 'link');
        card.tabIndex = 0;
        var x0 = 0, y0 = 0, moved = false, went = false, downAt = 0, ptype = 'mouse';

        function go() {
            if (went) { return; }
            went = true;
            var en = (document.documentElement.getAttribute('lang') || 'ar').toLowerCase().indexOf('en') === 0;
            window.location.href = (en ? '/larose-preview/en/product/' : '/larose-preview/product/') + card.id + '.html';
        }
        function isControl(el) {
            return !!(el && el.closest && el.closest('a,button,select,input,label,option,.pgal-dot,.hsz-b,.ksw,.dthumb,.pgal-nav'));
        }

        card.addEventListener('pointerdown', function (e) {
            x0 = e.clientX; y0 = e.clientY; moved = false;
            downAt = Date.now();
            ptype = e.pointerType || 'mouse';
        }, { passive: true });

        card.addEventListener('pointermove', function (e) {
            if (Math.abs(e.clientX - x0) > 10 || Math.abs(e.clientY - y0) > 10) { moved = true; }
        }, { passive: true });

        card.addEventListener('click', function (e) {
            if (isControl(e.target)) { return; }
            if (moved && ptype !== 'mouse') { return; }
            go();
        });

        /* لو حاجة جوه الكارت منعت الـclick (سحب الجاليري مثلًا)، بنفتح من pointerup */
        card.addEventListener('pointerup', function (e) {
            if (!e.pointerType || e.pointerType !== 'mouse') { return; }
            if (moved || isControl(e.target)) { return; }
            setTimeout(function () {
                if (!went && Date.now() - downAt < 900) { go(); }
            }, 60);
        });

        card.addEventListener('keydown', function (e) {
            if ((e.key === 'Enter' || e.key === ' ') && e.target === card) { e.preventDefault(); go(); }
        });
    });
})();

/* PCARD-RET-JS-START — سطر صغير في الكارت يفتح سياسة الاسترجاع في نافذة */
(function () {
  var en = (document.documentElement.lang || 'ar').toLowerCase().indexOf('en') === 0;
  var TITLE = en ? 'Return & exchange policy' : 'سياسة الاسترجاع والاستبدال';
  var LINK = en ? 'Return & exchange' : 'الاسترجاع والاستبدال';
  var ITEMS = en ? [
    'You can exchange or return the item within 14 days of receiving it, no reason needed, and we refund you.',
    'The item must be in its original condition and packaging.',
    'Custom-sized items made to your order are not returnable.',
    'If the item is faulty or not as described: exchange or full refund within 30 days, shipping on us.',
    'Contact for returns: WhatsApp 0114 430 2173'
  ] : [
    'تقدر تستبدل أو ترجع المنتج خلال ١٤ يوم من يوم ما تستلمه، من غير ما تذكر سبب، ونرجّعلك فلوسك.',
    'المنتج لازم يكون بحالته الأصلية وبتغليفه.',
    'المنتجات المخصصة بمقاسات حسب طلبك مش بترجع.',
    'لو المنتج فيه عيب أو وصل مش زي الوصف: استبدال أو استرداد كامل خلال ٣٠ يوم، والشحن علينا.',
    'للتواصل والاسترجاع: واتساب 0114 430 2173'
  ];

  var modal = null;
  function buildModal() {
    if (modal) { return modal; }
    modal = document.createElement('div');
    modal.className = 'ret-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    var box = document.createElement('div');
    box.className = 'ret-modal__box';
    var h = document.createElement('h3');
    h.textContent = TITLE;
    box.appendChild(h);
    var ul = document.createElement('ul');
    ITEMS.forEach(function (t) {
      var li = document.createElement('li');
      li.textContent = t;
      ul.appendChild(li);
    });
    box.appendChild(ul);
    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'ret-modal__close';
    close.textContent = en ? 'Close' : 'تمام';
    box.appendChild(close);
    modal.appendChild(box);
    document.body.appendChild(modal);
    function hide() { modal.classList.remove('is-open'); }
    close.addEventListener('click', hide);
    modal.addEventListener('click', function (e) { if (e.target === modal) { hide(); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { hide(); } });
    return modal;
  }

  function addLines() {
    [].slice.call(document.querySelectorAll('.pcard-body')).forEach(function (body) {
      if (body.querySelector('.pcard-ret')) { return; }
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'pcard-ret';
      b.textContent = LINK;
      body.appendChild(b);
    });
  }

  addLines();
  var grid = document.querySelector('.grid, #grid, main') || document.body;
  if (window.MutationObserver) {
    new MutationObserver(function () { addLines(); }).observe(grid, { childList: true, subtree: true });
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('.pcard-ret') : null;
    if (!t) { return; }
    e.preventDefault();
    e.stopPropagation();
    buildModal().classList.add('is-open');
  }, true);
})();
/* PCARD-RET-JS-END */
