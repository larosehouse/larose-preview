/* SIZE-CALC-START — حاسبة مقاس حافظة السجادة
   العميل بيكتب عرض وطول الأوضة بالمتر، وإحنا بنطلعله أكبر مقاس حافظة بيسيب 60-75 سم من كل ناحية. */
(function () {
    var box = document.querySelector('[data-size-calc]');
    if (!box) { return; }

    var form = box.querySelector('.sc-form');
    var out = box.querySelector('.sc-out');
    var resEl = box.querySelector('.sc-res');
    var noteEl = box.querySelector('.sc-note');
    var errEl = box.querySelector('.sc-err');
    var priceEl = box.querySelector('.sc-price');
    var waEl = box.querySelector('.sc-wa');

    /* مقاسات حافظات 7D وأسعارها — نفس اللي على صفحة المنتج p-35 */
    var SIZES = [
        { w: 200, l: 400, label: '٢ × ٤ متر', price: 850 },
        { w: 200, l: 300, label: '٢ × ٣ متر', price: 620 },
        { w: 100, l: 400, label: '١ × ٤ متر', price: 390 },
        { w: 160, l: 220, label: '١٦٠ × ٢٢٠ سم', price: 480 },
        { w: 100, l: 300, label: '١ × ٣ متر', price: 350 },
        { w: 100, l: 200, label: '١ × ٢ متر', price: 300 }
    ];
    var CLEAR = 1.2;   /* أقل مسافة نسيبها: 60 سم من كل ناحية */

    var WA_BASE = 'https://wa.me/201144302173?text=';

    function num(v) {
        var n = parseFloat(String(v).replace(/[٠-٩]/g, function (d) {
            return String(d.charCodeAt(0) - 0x0660);
        }).replace(',', '.'));
        return isFinite(n) ? n : NaN;
    }
    function cm(m) { return Math.round(m * 100); }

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
        var pick = null, small = false;

        for (var i = 0; i < SIZES.length; i++) {
            var s = SIZES[i];
            if (s.w <= roomW - CLEAR * 100 && s.l <= roomL - CLEAR * 100) {
                pick = s;
                break;
            }
        }
        if (!pick) {
            pick = SIZES[SIZES.length - 1];
            small = true;
        }

        resEl.innerHTML =
            '<span class="sc-res-l">المقاس المناسب لأوضتك</span>' +
            '<b class="sc-size">' + pick.label + '</b>' +
            '<span class="sc-tag">حافظة سجادة</span>';

        if (small) {
            noteEl.textContent = 'أوضتك صغيرة على المقاسات الأكبر، وده أصغر مقاس عندنا.';
        } else {
            noteEl.textContent = 'بنسيب من 60 لـ75 سم من كل ناحية، والمقاس ده أكبر مقاس بيسيب المسافة دي في أوضتك.';
        }

        priceEl.textContent = pick.price + ' جنيه';
        waEl.setAttribute('href', WA_BASE + encodeURIComponent(
            'السلام عليكم، عايز أطلب حافظة سجادة مقاس ' + pick.label + '.'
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
