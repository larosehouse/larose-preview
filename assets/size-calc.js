/* SIZE-CALC-START — حاسبة مقاس السجاد
   العميل بيكتب عرض وطول الأوضة بالمتر، وإحنا بنطلعله أقرب مقاس معتاد بنعمله حسب الطلب.
   القاعدة: بنسيب من 60 لـ75 سم من كل ناحية، يعني السجادة أصغر من الأوضة بـ1.2 لـ1.5 متر. */
(function () {
    var box = document.querySelector('[data-size-calc]');
    if (!box) { return; }

    var form = box.querySelector('.sc-form');
    var out = box.querySelector('.sc-out');
    var resEl = box.querySelector('.sc-res');
    var noteEl = box.querySelector('.sc-note');
    var errEl = box.querySelector('.sc-err');
    var waEl = box.querySelector('.sc-wa');
    var customEl = box.querySelector('.sc-custom');

    /* المقاسات المعتادة اللي بنعملها حسب الطلب (سم) */
    var SIZES = [
        { w: 160, l: 230, names: ['صالون صغير', 'أوضة نوم'] },
        { w: 200, l: 300, names: ['صالون متوسط', 'سفرة'] },
        { w: 240, l: 320, names: ['صالون كبير'] }
    ];
    /* أصغر سجادة متاحة للشراء على طول */
    var READY = { w: 120, l: 66, names: ['أصغر مقاس متاح'] };

    var CLEAR = 1.2;    /* أقل مسافة نسيبها: 60 سم من كل ناحية */
    var GAP_MAX = 1.5;  /* أكبر مسافة: 75 سم من كل ناحية */
    var WA_BASE = 'https://wa.me/201144302173?text=';

    function num(v) {
        var n = parseFloat(String(v).replace(/[٠-٩]/g, function (d) {
            return String(d.charCodeAt(0) - 0x0660);
        }).replace(',', '.'));
        return isFinite(n) ? n : NaN;
    }
    function cm(m) { return Math.round(m * 100); }
    function sizeHtml(s) { return '<bdi dir="ltr">' + s.w + ' × ' + s.l + '</bdi>'; }

    function fail(msg) {
        errEl.textContent = msg;
        errEl.hidden = false;
        out.hidden = true;
    }

    function run() {
        var w = num(form.elements.w.value);
        var l = num(form.elements.l.value);

        if (!isFinite(w) || !isFinite(l) || w <= 0 || l <= 0) {
            fail('اكتب عرض وطول الأوضة بالمتر الأول.');
            return;
        }
        if (w > 20 || l > 20) {
            fail('اكتب المقاس بالمتر، مثال: 4 (مش 400).');
            return;
        }
        if (w < 1 || l < 1) {
            fail('المقاس صغير أوي، اتأكد إنك كاتبه بالمتر.');
            return;
        }

        var roomW = cm(w), roomL = cm(l);
        var pick = null, mode = 'normal';

        for (var i = 0; i < SIZES.length; i++) {
            var s = SIZES[i];
            if (s.w <= roomW - CLEAR * 100 && s.l <= roomL - CLEAR * 100) { pick = s; }
        }
        if (!pick) {
            if (roomW >= SIZES[0].w && roomL >= SIZES[0].l) {
                pick = SIZES[0];
                mode = 'small';
            } else {
                pick = READY;
                mode = 'tiny';
            }
        }

        resEl.innerHTML =
            '<span class="sc-res-l">المقاس المناسب لأوضتك</span>' +
            '<b class="sc-size">' + sizeHtml(pick) + ' سم</b>' +
            '<span class="sc-tag">' + pick.names.join(' أو ') + '</span>';

        var restW = roomW - pick.w, restL = roomL - pick.l;
        if (mode === 'tiny') {
            noteEl.innerHTML = 'أوضتك أصغر من مقاساتنا المعتادة (أصغر مقاس بنعمله ' +
                sizeHtml(SIZES[0]) + ' سم)، فالأنسب ليك السجاد المتاح على طول تحت.';
        } else if (mode === 'small') {
            noteEl.innerHTML = 'أوضتك صغيرة، وأصغر مقاس بنعمله ' + sizeHtml(SIZES[0]) +
                ' سم هو الأنسب ليها.';
        } else if (pick === SIZES[SIZES.length - 1] && (restW > GAP_MAX * 100 || restL > GAP_MAX * 100)) {
            noteEl.textContent = 'ده أكبر مقاس بنعمله، ولسه بيسيب مسافة حلوة حوالين السجادة في أوضتك.';
        } else {
            noteEl.textContent = 'بنسيب من 60 لـ75 سم من كل ناحية، والمقاس ده أقرب مقاس معتاد لمقاس أوضتك.';
        }

        customEl.hidden = (mode === 'tiny');
        waEl.setAttribute('href', WA_BASE + encodeURIComponent(
            'السلام عليكم، عايز سجادة مقاس ' + pick.w + ' × ' + pick.l + ' سم حسب الطلب.'
        ));

        errEl.hidden = true;
        errEl.textContent = '';
        out.hidden = false;
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        run();
    });
})();
/* SIZE-CALC-END */
