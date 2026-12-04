/* SPORT NUTRITION & PERFORMANCE PRO - inline SVG diagrams (offline, no images, no green)
   Each figure is drawn in code: Arabic labels, dark theme colours, no external files. */
var FIGS = {

L15:'<div class="card"><b>أنظمة الطاقة الثلاثة وزمن كل واحد</b>'+
'<svg direction="ltr" viewBox="0 0 340 170" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="أنظمة الطاقة الثلاثة">'+
'<text x="330" y="16" text-anchor="end" fill="#f5b942" font-size="12">الزمن بالثواني</text>'+
'<line x1="20" y1="150" x2="320" y2="150" stroke="#27396f" stroke-width="1"/>'+
'<rect x="20" y="30" width="34" height="26" rx="4" fill="#ff6b6b"/>'+
'<text x="37" y="48" text-anchor="middle" fill="#101a38" font-size="11">0-10</text>'+
'<text x="64" y="48" fill="#eef2ff" font-size="12">فوسفات الكرياتين: انفجار قصير جدا</text>'+
'<rect x="20" y="70" width="86" height="26" rx="4" fill="#f5b942"/>'+
'<text x="63" y="88" text-anchor="middle" fill="#101a38" font-size="11">10-120</text>'+
'<text x="116" y="88" fill="#eef2ff" font-size="12">التحلل السكري: جهد عالٍ متكرر</text>'+
'<rect x="20" y="110" width="300" height="26" rx="4" fill="#6cb6ff"/>'+
'<text x="170" y="128" text-anchor="middle" fill="#101a38" font-size="11">120 ثانية وأكثر</text>'+
'<text x="320" y="128" text-anchor="end" fill="#101a38" font-size="11">الأكسدة الهوائية</text>'+
'<text x="330" y="166" text-anchor="end" fill="#9fb0d8" font-size="10">الشدة العالية تستخدم الأنظمة السريعة، والزمن الطويل يستخدم الهوائي</text>'+
'</svg></div>',

L2:'<div class="card"><b>إعادة تعبئة الجليكوجين بعد تمرين شاق</b>'+
'<svg direction="ltr" viewBox="0 0 340 180" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="إعادة تعبئة الجليكوجين">'+
'<line x1="30" y1="140" x2="320" y2="140" stroke="#27396f"/>'+
'<line x1="30" y1="140" x2="30" y2="30" stroke="#27396f"/>'+
'<text x="34" y="26" fill="#9fb0d8" font-size="10">نسبة المخزون</text>'+
'<polyline points="30,120 90,95 150,70 210,45 290,32" fill="none" stroke="#f5b942" stroke-width="3"/>'+
'<circle cx="30" cy="120" r="4" fill="#ff6b6b"/><circle cx="90" cy="95" r="4" fill="#f5b942"/>'+
'<circle cx="150" cy="70" r="4" fill="#f5b942"/><circle cx="210" cy="45" r="4" fill="#f5b942"/>'+
'<circle cx="290" cy="32" r="4" fill="#6cb6ff"/>'+
'<text x="34" y="156" fill="#9fb0d8" font-size="10">مباشرة</text>'+
'<text x="96" y="156" fill="#9fb0d8" font-size="10">ساعتان</text>'+
'<text x="156" y="156" fill="#9fb0d8" font-size="10">6 ساعات</text>'+
'<text x="212" y="156" fill="#9fb0d8" font-size="10">12 ساعة</text>'+
'<text x="276" y="156" fill="#9fb0d8" font-size="10">24 ساعة</text>'+
'<text x="320" y="176" text-anchor="end" fill="#eef2ff" font-size="10">أسرع تعويض في أول ساعتين: 1.0-1.2 جم/كجم/ساعة</text>'+
'</svg></div>',

L6:'<div class="card"><b>خطة الترطيب حول التمرين</b>'+
'<svg direction="ltr" viewBox="0 0 340 150" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="خطة الترطيب">'+
'<line x1="20" y1="80" x2="320" y2="80" stroke="#27396f" stroke-width="2"/>'+
'<circle cx="45" cy="80" r="7" fill="#6cb6ff"/><circle cx="130" cy="80" r="7" fill="#6cb6ff"/>'+
'<circle cx="215" cy="80" r="7" fill="#f5b942"/><circle cx="295" cy="80" r="7" fill="#f5b942"/>'+
'<text x="45" y="60" text-anchor="middle" fill="#eef2ff" font-size="11">قبل 3 ساعات</text>'+
'<text x="45" y="104" text-anchor="middle" fill="#9fb0d8" font-size="10">اشرب تدريجيا</text>'+
'<text x="130" y="60" text-anchor="middle" fill="#eef2ff" font-size="11">قبل 30 دقيقة</text>'+
'<text x="130" y="104" text-anchor="middle" fill="#9fb0d8" font-size="10">كوب إلى كوبين</text>'+
'<text x="215" y="60" text-anchor="middle" fill="#eef2ff" font-size="11">أثناء التمرين</text>'+
'<text x="215" y="104" text-anchor="middle" fill="#9fb0d8" font-size="10">150-250 مل كل 15-20 د</text>'+
'<text x="295" y="60" text-anchor="middle" fill="#eef2ff" font-size="11">بعد التمرين</text>'+
'<text x="295" y="104" text-anchor="middle" fill="#9fb0d8" font-size="10">1.25-1.5 لتر/كجم مفقود</text>'+
'<text x="320" y="136" text-anchor="end" fill="#9fb0d8" font-size="10">قِس عرقك بالوزن قبل وبعد، ولا تشرب ماء فقط في الجهد الطويل</text>'+
'</svg></div>',

L7:'<div class="card"><b>النوافذ الثلاث حول التمرين</b>'+
'<svg direction="ltr" viewBox="0 0 340 165" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="نوافذ التغذية">'+
'<rect x="20" y="30" width="95" height="60" rx="8" fill="#172652" stroke="#6cb6ff"/>'+
'<text x="67" y="52" text-anchor="middle" fill="#6cb6ff" font-size="12">قبل التمرين</text>'+
'<text x="67" y="70" text-anchor="middle" fill="#eef2ff" font-size="10">كارب + قليل دهون</text>'+
'<text x="67" y="84" text-anchor="middle" fill="#9fb0d8" font-size="10">3-4 ساعات</text>'+
'<rect x="123" y="30" width="95" height="60" rx="8" fill="#172652" stroke="#f5b942"/>'+
'<text x="170" y="52" text-anchor="middle" fill="#f5b942" font-size="12">أثناء التمرين</text>'+
'<text x="170" y="70" text-anchor="middle" fill="#eef2ff" font-size="10">30-60 جم كارب/ساعة</text>'+
'<text x="170" y="84" text-anchor="middle" fill="#9fb0d8" font-size="10">+ سوائل</text>'+
'<rect x="226" y="30" width="95" height="60" rx="8" fill="#172652" stroke="#ff6b6b"/>'+
'<text x="273" y="52" text-anchor="middle" fill="#ff6b6b" font-size="12">بعد التمرين</text>'+
'<text x="273" y="70" text-anchor="middle" fill="#eef2ff" font-size="10">20-40 جم بروتين</text>'+
'<text x="273" y="84" text-anchor="middle" fill="#9fb0d8" font-size="10">+ كارب سريع</text>'+
'<text x="320" y="118" text-anchor="end" fill="#eef2ff" font-size="11">الهدف: وقود متاح، ثم إمداد مستمر، ثم إصلاح وتعويض</text>'+
'<text x="320" y="140" text-anchor="end" fill="#9fb0d8" font-size="10">لا وجبة ثقيلة في آخر 30 دقيقة قبل الجهد</text>'+
'</svg></div>'
};

FIGS.L1='<div class="card"><b>طبق اللاعب: كيف نقسم الوجبة</b>'+
'<svg direction="ltr" viewBox="0 0 340 200" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="طبق اللاعب">'+
'<circle cx="110" cy="100" r="70" fill="none" stroke="#27396f" stroke-width="2"/>'+
'<path d="M110 30 A70 70 0 0 0 110 170 Z" fill="#6cb6ff" opacity="0.85"/>'+
'<path d="M110 30 A70 70 0 0 1 180 100 L110 100 Z" fill="#f5b942" opacity="0.9"/>'+
'<path d="M180 100 A70 70 0 0 1 110 170 L110 100 Z" fill="#ff6b6b" opacity="0.85"/>'+
'<text x="215" y="60" fill="#6cb6ff" font-size="12">نصف: خضار وفاكهة</text>'+
'<text x="215" y="88" fill="#f5b942" font-size="12">ربع: نشويات</text>'+
'<text x="215" y="116" fill="#ff6b6b" font-size="12">ربع: بروتين</text>'+
'<text x="215" y="144" fill="#eef2ff" font-size="12">+ ماء مع كل وجبة</text>'+
'<text x="215" y="170" fill="#9fb0d8" font-size="10">أيام الجهد العالي: نشويات أكثر</text>'+
'</svg></div>';

FIGS.L4='<div class="card"><b>حدود الدهون اليومية حسب منظمة الصحة العالمية</b>'+
'<svg direction="ltr" viewBox="0 0 340 180" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="حدود الدهون">'+
'<text x="20" y="28" fill="#eef2ff" font-size="12">إجمالي الدهون</text>'+
'<rect x="20" y="34" width="300" height="16" rx="8" fill="#172652" stroke="#27396f"/>'+
'<rect x="20" y="34" width="90" height="16" rx="8" fill="#6cb6ff"/>'+
'<text x="326" y="28" text-anchor="end" fill="#6cb6ff" font-size="11">أقل من 30% من الطاقة</text>'+
'<text x="20" y="72" fill="#eef2ff" font-size="12">الدهون المشبعة</text>'+
'<rect x="20" y="78" width="300" height="16" rx="8" fill="#172652" stroke="#27396f"/>'+
'<rect x="20" y="78" width="30" height="16" rx="8" fill="#f5b942"/>'+
'<text x="326" y="72" text-anchor="end" fill="#f5b942" font-size="11">أقل من 10%</text>'+
'<text x="20" y="116" fill="#eef2ff" font-size="12">الدهون المتحولة</text>'+
'<rect x="20" y="122" width="300" height="16" rx="8" fill="#172652" stroke="#27396f"/>'+
'<rect x="20" y="122" width="8" height="16" rx="4" fill="#ff6b6b"/>'+
'<text x="326" y="116" text-anchor="end" fill="#ff6b6b" font-size="11">أقل من 1%</text>'+
'<text x="326" y="164" text-anchor="end" fill="#9fb0d8" font-size="10">النوع والكمية أهم من إلغاء الدهون</text>'+
'</svg></div>';

FIGS.L11='<div class="card"><b>ترتيب الدليل في المكملات</b>'+
'<svg direction="ltr" viewBox="0 0 340 180" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="ترتيب الدليل">'+
'<rect x="40" y="22" width="260" height="34" rx="6" fill="#172652" stroke="#ff6b6b"/>'+
'<text x="170" y="44" text-anchor="middle" fill="#ff6b6b" font-size="11">مواد تُباع بكلام كبير ودليل صغير</text>'+
'<rect x="26" y="64" width="288" height="34" rx="6" fill="#172652" stroke="#f5b942"/>'+
'<text x="170" y="86" text-anchor="middle" fill="#f5b942" font-size="11">مواد لها دليل وجرعة محددة</text>'+
'<rect x="12" y="106" width="316" height="34" rx="6" fill="#172652" stroke="#6cb6ff"/>'+
'<text x="170" y="128" text-anchor="middle" fill="#6cb6ff" font-size="11">الطعام أولا: احتياجك اليومي من الأكل</text>'+
'<text x="326" y="166" text-anchor="end" fill="#9fb0d8" font-size="10">الأساس عريض، والقمة ضيقة: المكمل إضافة لا أساس</text>'+
'</svg></div>';

FIGS.L12='<div class="card"><b>مقارنة مصادر الحديد والكالسيوم (لكل 100 جرام، USDA)</b>'+
'<svg direction="ltr" viewBox="0 0 340 200" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="مصادر الحديد والكالسيوم">'+
'<text x="326" y="16" text-anchor="end" fill="#f5b942" font-size="12">حديد (ملجم)</text>'+
'<text x="326" y="34" text-anchor="end" fill="#eef2ff" font-size="10">عدس مطبوخ 3.33</text>'+
'<rect x="186" y="38" width="100" height="10" rx="5" fill="#f5b942"/>'+
'<text x="326" y="52" text-anchor="end" fill="#eef2ff" font-size="10">سبانخ نيئة 2.71</text>'+
'<rect x="206" y="56" width="80" height="10" rx="5" fill="#f5b942"/>'+
'<text x="326" y="70" text-anchor="end" fill="#eef2ff" font-size="10">لحم مفروم 2.24</text>'+
'<rect x="222" y="74" width="64" height="10" rx="5" fill="#f5b942"/>'+
'<text x="326" y="104" text-anchor="end" fill="#6cb6ff" font-size="12">كالسيوم (ملجم)</text>'+
'<text x="326" y="122" text-anchor="end" fill="#eef2ff" font-size="10">موتزاريلا 782</text>'+
'<rect x="66" y="126" width="220" height="10" rx="5" fill="#6cb6ff"/>'+
'<text x="326" y="140" text-anchor="end" fill="#eef2ff" font-size="10">فيتا 493</text>'+
'<rect x="146" y="144" width="140" height="10" rx="5" fill="#6cb6ff"/>'+
'<text x="326" y="158" text-anchor="end" fill="#eef2ff" font-size="10">لبن كامل 113</text>'+
'<rect x="266" y="162" width="32" height="10" rx="5" fill="#6cb6ff"/>'+
'<text x="326" y="190" text-anchor="end" fill="#9fb0d8" font-size="10">الحديد النباتي يُمتص أفضل مع فيتامين C، وأقل مع الشاي</text>'+
'</svg></div>';
