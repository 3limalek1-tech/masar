/* مسار — بيانات الجامعات والخطة (كل معلومة من صفحة رسمية، بتاريخ تحقق مكتوب) */
window.CHECKED = '27 ديسمبر 2026';

window.SCHOOLS = [
{
  id:'amherst', ar:'أمهرست', en:'Amherst College', place:'أمهرست، ماساتشوستس',
  dl:'2027-01-05', dlNote:'آخر موعد للتقديم (Regular Decision)',
  aid:'2027-01-15', aidNote:'آخر موعد لملف المساعدة المالية (CSS Profile + IDOC)',
  tests:'اختياري — SAT/ACT مش مطلوب',
  eng:'مطلوب إلا لو آخر سنتين دراسية كانت بالإنجليزي. مدرستك أمريكية، فأنت غالباً معفي — أكّد من أسئلة Amherst في Common App.',
  fee:'75$ أو طلب إعفاء من Common App أو Amherst Quick Pass',
  recs:'توصية الـcounselor + توصيتين من مدرسين',
  extra:['need-blind للطلاب الدوليين وبيغطي 100% من الاحتياج','بتقبلك first-year لو تنازلت عن كريديت جامعة النهضة','قرار القبول حوالي 20 مارس'],
  status:'open', why:'أقوى خيار متاح: مش بياخد باله من قدرتك على الدفع، وبيغطي الاحتياج كامل.',
  src:[{t:'المواعيد',u:'https://www.amherst.edu/admission/apply/firstyear/calendar_deadlines'},{t:'الطلاب الدوليون',u:'https://www.amherst.edu/admission/apply/international'},{t:'المساعدة المالية',u:'https://www.amherst.edu/offices/financialaid/firstyear_transfer/applying'}]
},
{
  id:'grinnell', ar:'جرينيل', en:'Grinnell College', place:'جرينيل، آيوا',
  dl:'2027-01-15', dlNote:'آخر موعد للتقديم (Regular Decision) — وفيه ED II في 5 يناير',
  aid:'2027-01-15', aidNote:'نفس موعد التقديم — CSS Profile أو نموذج Grinnell الخاص',
  tests:'اختياري — بس لازم تعلن هل هتبعته ولا لأ قبل الموعد',
  eng:'مطلوب TOEFL/IELTS/Duolingo لو لغتك الأم مش إنجليزي أو مدرستك مش إنجليزي — حالتك غالباً محتاجة اختبار. محتاج تأكيد.',
  fee:'مجاني — مفيش رسوم تقديم',
  recs:'تقييمين من مدرسين + توصية الـcounselor + Secondary School Report',
  extra:['بيغطي 100% من الاحتياج بمنح وشغل جزئي — مش قروض','first-year لو أكملت ترمين أو أقل في النهضة','قرار بحلول آخر مارس / أول أبريل','سؤال قصير اختياري 200–450 كلمة بيقوّي الطلب'],
  status:'open', why:'أسهل طريق ورقي: مفيش رسوم، وموعده 15 يناير، وبيغطي الاحتياج بمنح.',
  src:[{t:'المتطلبات والمواعيد',u:'https://www.grinnell.edu/admission/apply/first-year/requirements'},{t:'الطلاب الدوليون',u:'https://www.grinnell.edu/admission/apply/international'},{t:'المساعدة المالية',u:'https://www.grinnell.edu/admission/financial-aid/apply-aid/prospective-students'}]
},
{
  id:'williams', ar:'ويليامز', en:'Williams College', place:'ويليامزتاون، ماساتشوستس',
  dl:'2027-01-04', dlNote:'آخر موعد للتقديم (Regular Decision)',
  aid:null, aidNote:'مفيش ملف منفصل — بتعلن احتياجك على طلب التقديم، وبعدين يبعتوا التعليمات لو اتقبلت',
  tests:'اختياري — SAT/ACT مش مطلوب',
  eng:'مش إلزامي — «بنشجعك» تبعته لو مش لغتك الأم',
  fee:'65$ أو إعفاء (تختاره من قسم Williams في Common App)',
  recs:'counselor + مدرسين اتنين + transcript + midyear report',
  extra:['بيغطي 100% من الاحتياج بمنح من غير قروض ولا work-study إلزامي','لو أكملت سنة كاملة في النهضة بتتحول transfer','قرار بحلول 1 أبريل','مفيش interviews'],
  status:'check', why:'متاح بشرط: لازم تخرج من النهضة قبل ما تكمل سنة كاملة (الترم التاني يبدأ 6 فبراير).',
  src:[{t:'الصفحة الرسمية',u:'https://admission.williams.edu/apply/first-year/'},{t:'الطلاب الدوليون',u:'https://admission.williams.edu/apply/international/'}]
},
{
  id:'pomona', ar:'بومونا', en:'Pomona College', place:'كليرمونت، كاليفورنيا',
  dl:'2027-01-08', dlNote:'آخر موعد للتقديم (Regular Decision)',
  aid:null, aidNote:'محتاج تأكيد من صفحة المساعدة المالية — بيستخدم نموذج خاص بيه بعد التقديم',
  tests:'اختياري — SAT/ACT مش مطلوب',
  eng:'مطلوب بس لو مدرستك مش إنجليزي — مدرستك أمريكية، فغالباً مش مطلوب',
  fee:'إعفاء رسوم عن طريق Pomona Access Pass',
  recs:'counselor + توصيتين من مدرسين',
  extra:['بيغطي 100% من الاحتياج ومن غير قروض','بيدفع متوسط مساعدة ~74 ألف دولار للسنة للطلاب الدوليين','الطلاب المسجلين في جامعة بيتعاملوا transfer — محتاج تأكيد لحالتك','قرار بحلول 1 أبريل'],
  status:'check', why:'كل حاجة كويسة، بس قاعدة التصنيف (transfer) محتاجة تأكيد قبل ما تدفع وقتك.',
  src:[{t:'المواعيد',u:'https://www.pomona.edu/admissions/paths-apply'},{t:'الطلاب الدوليون',u:'https://www.pomona.edu/admissions/apply/international-applicants'}]
}

,
{
  id:'princeton', ar:'برينستون', en:'Princeton University', place:'برينستون، نيوجيرسي',
  dl:'2027-01-01', dlNote:'آخر موعد للتقديم (Regular Decision)',
  aid:'2027-02-01', aidNote:'آخر موعد لملف المساعدة المالية',
  tests:'اختياري لخريف 2027 — بس بيرجع إلزامي من دورة 2028',
  eng:'TOEFL أو IELTS Academic أو PTE — Duolingo مش مذكور عندهم لدورة Regular Decision. وغالباً معفي بدبلومتك الأمريكية — أكّد منهم الأول.',
  fee:'في إعفاء رسوم — اطلبه من القسم الخاص ببرينستون في Common App',
  recs:'counselor + تقييمين من مدرسين + School Report + transcript',
  extra:['مطلوب graded written paper: ورقة امتحان اتصلحت واتصححت','need-blind للطلاب الدوليين وبيغطي 100% من الاحتياج','طريق الـtransfer شبه مقفول عليه','قرار آخر مارس'],
  status:'check', why:'أقرب موعد (1 يناير) — ينفع بس محتاج ورقة امتحان مصححة وتأكيد إنك first-year.',
  src:[{t:'المواعيد',u:'https://admission.princeton.edu/apply/application-dates-deadlines'},{t:'سياسة الاختبارات',u:'https://admission.princeton.edu/apply/standardized-testing'}]
},
{
  id:'swarthmore', ar:'سوارثمور', en:'Swarthmore College', place:'سوارثمور، بنسلفانيا',
  dl:'2027-01-04', dlNote:'آخر موعد للتقديم (Regular Decision)',
  aid:null, aidNote:'مش متاح للtransfer الدولي',
  tests:'اختياري — مش مطلوب',
  eng:'محتاج تأكيد من صفحة الطلاب الدوليين',
  fee:'60$ أو إعفاء (SwatPass)',
  recs:'counselor + توصيتين من مدرسين + midyear grades',
  extra:['أي حد درس في جامعة بيتعامل transfer','الـtransfer الدولي مش بياخد مساعدة مالية خالص','interviews اختيارية','قرار بحلول 1 أبريل'],
  status:'blocked', why:'transfer + مفيش مساعدة مالية للtransfer الدولي: مش خيار واقعي لو محتاج فلوس.',
  src:[{t:'المواد والمواعيد',u:'https://www.swarthmore.edu/admissions-aid/application-materials-deadlines'},{t:'المساعدة للدوليين',u:'https://www.swarthmore.edu/financial-aid/international-students'}]
},
{
  id:'reed', ar:'ريد', en:'Reed College', place:'بورتلاند، أوريغون',
  dl:'2027-01-15', dlNote:'آخر موعد للتقديم (Regular Decision)',
  aid:null, aidNote:'محتاج تأكيد — المساعدة للtransfer الدولي محدودة وتنافسية',
  tests:'مش مطلوب — SAT/ACT مش بتُستخدم في التقييم أصلاً',
  eng:'محتاج تأكيد من صفحة الطلاب الدوليين',
  fee:'محتاج تأكيد من الصفحة الرسمية',
  recs:'counselor + تقييمين من مدرسين + Reed writing supplement',
  extra:['مطلوب ترانسكريبت رسمي من كل جامعة دخلتها — يعني جامعة النهضة كمان','بيتعامل معاك transfer','قرار بحلول 1 أبريل'],
  status:'blocked', why:'transfer + مساعدة محدودة: يتقدّم بس لو ظهر مصدر فلوس تاني.',
  src:[{t:'كيف تتقدم',u:'https://www.reed.edu/admission-aid/how-to-apply/first-year.html'},{t:'مواعيد المساعدة',u:'https://www.reed.edu/admission-aid/costs-and-financial-aid/financial-aid/dates-and-deadlines.html'}]
},
{
  id:'carleton', ar:'كارلتون', en:'Carleton College', place:'نورثفيلد، مينيسوتا',
  dl:'2027-01-15', dlNote:'آخر موعد للتقديم (Regular Decision)',
  aid:'2027-01-15', aidNote:'نفس موعد التقديم',
  tests:'محتاج تأكيد من صفحة القبول',
  eng:'محتاج تأكيد',
  fee:'محتاج تأكيد',
  recs:'محتاج تأكيد',
  extra:['بيتعامل معاك transfer لأنك سجلت في جامعة بعد الثانوية','مساعدة الtransfer الدولي غير معلومة','قرار بحلول 1 أبريل'],
  status:'blocked', why:'transfer + مساعدة غير واضحة: مش أولوية دلوقتي.',
  src:[{t:'المواد والمواعيد',u:'https://www.carleton.edu/admissions/apply/steps/materials/'}]
},
{
  id:'harvard', ar:'هارفارد', en:'Harvard University', place:'كامبريدج، ماساتشوستس',
  dl:'2027-01-01', dlNote:'آخر موعد للتقديم (Regular Decision) — 11:59 بتوقيتك',
  aid:null, aidNote:'محتاج تأكيد من صفحة المساعدة المالية',
  tests:'إلزامي SAT/ACT (أو بديل استثنائي زي AP أو IB أو نتيجة امتحان قومي)',
  eng:'محتاج تأكيد',
  fee:'95$ أو إعفاء',
  recs:'counselor + تقييمين من مدرسين + Midyear Report',
  extra:['5 أسئلة قصيرة إلزامية، 150 كلمة لكل واحد','مش مسموح تتنازل عن كريديت جامعة دخلتها بعد الثانوية','بيغطي الاحتياج كامل لو اتقبلت'],
  status:'blocked', why:'بيطلب SAT/ACT إلزامي — ومفيش نتيجة عندك.',
  src:[{t:'الطلاب الجدد',u:'https://college.harvard.edu/admissions/apply/application-timeline'}]
},
{
  id:'yale', ar:'ييل', en:'Yale University', place:'نيو هيفن، كونيتيكت',
  dl:'2027-01-02', dlNote:'آخر موعد للتقديم (Regular Decision)',
  aid:null, aidNote:'محتاج تأكيد',
  tests:'إلزامي SAT/ACT',
  eng:'محتاج تأكيد',
  fee:'محتاج تأكيد',
  recs:'School Report + transcript + توصيات',
  extra:['بيغطي الاحتياج كامل لو اتقبلت'],
  status:'blocked', why:'بيطلب SAT/ACT إلزامي — مقفول من غير نتيجة.',
  src:[{t:'التقديم',u:'https://admissions.yale.edu/first-year-application-process'}]
},
{
  id:'brown', ar:'براون', en:'Brown University', place:'بروفيدنس، رود آيلاند',
  dl:'2027-01-05', dlNote:'آخر موعد للتقديم (Regular Decision) — 11:59 بتوقيتك',
  aid:null, aidNote:'محتاج تأكيد',
  tests:'إلزامي SAT/ACT (بيرجع إلزامي من دورة 2024-25)',
  eng:'محتاج تأكيد',
  fee:'محتاج تأكيد',
  recs:'محتاج تأكيد',
  extra:['بيغطي الاحتياج كامل لو اتقبلت'],
  status:'blocked', why:'بيطلب SAT/ACT إلزامي — مقفول من غير نتيجة.',
  src:[{t:'Regular Decision',u:'https://admission.brown.edu/first-year/regular-decision'}]
},
{
  id:'dartmouth', ar:'دارتموث', en:'Dartmouth College', place:'هانوفر، نيوهامبشير',
  dl:'2027-01-01', dlNote:'آخر موعد للتقديم (Regular Decision) — 11:59 بتوقيتك',
  aid:null, aidNote:'محتاج تأكيد',
  tests:'إلزامي — بس بره أمريكا ينفع تعوّضه بنتيجة امتحان قومي رسمي (مش متأكد إن EST مقبول)',
  eng:'محتاج تأكيد',
  fee:'محتاج تأكيد',
  recs:'محتاج تأكيد',
  extra:['بيغطي الاحتياج كامل لو اتقبلت','مكتب القبول مقفول من 23 ديسمبر لـ3 يناير'],
  status:'check', why:'ينفع نظرياً بنتيجة امتحان قومي، بس ده محتاج رد رسمي منهم قبل ما تعتمد عليه.',
  src:[{t:'سياسة الاختبارات',u:'https://admissions.dartmouth.edu/apply/testing-policy'},{t:'المواعيد',u:'https://admissions.dartmouth.edu/glossary-term/application-deadline'}]
}
];

window.PLAN = [
 {id:'p1', date:'2026-12-27', t:'حدّد تصنيفك: طالب جديد ولا تحويل؟', d:'دي أهم خطوة. اقرأ ملاحظة كل جامعة في تاب الجامعات، واكتب قرارك في ملفك. جامعات بتقبلك طالب جديد (أمهرست، جرينيل) وجامعات لأ (سوارثمور، ريد، كارلتون).', tag:'قرار'},
 {id:'p2', date:'2026-12-27', t:'اختار 6 جامعات بس', d:'5 أو 6 طلبات بجودة أعلى من 12 طلب ناقص. الأولوية: أمهرست، جرينيل، ويليامز، بومونا، برينستون.', tag:'قرار'},
 {id:'p3', date:'2026-12-28', t:'افتح Common App وابدأ My Colleges', d:'commonapp.org — الحساب مجاني. ضيف الجامعات اللي اخترتها في تبويب My Colleges.', tag:'تنفيذ'},
 {id:'p4', date:'2026-12-28', t:'اطلب من مدرستك الـtranscript الرسمي', d:'كلّم الـcounselor: transcript رسمي + School Report. لو المدرسة بطيئة، ده اللي بيأخر الطلبات أكتر من أي حاجة.', tag:'مدرسة'},
 {id:'p5', date:'2026-12-28', t:'اطلب توصيتين من مدرسين', d:'اختار مدرس رياضة ومدرس علوم. ابعتلهم: سيرتك + إنك بتقدم أمريكا + إيه اللي عايزهم يكتبوه (دقتك، فضولك، شغلك بره الحصة).', tag:'مدرسة'},
 {id:'p6', date:'2026-12-29', t:'اكتب مسودة المقال الشخصي (650 كلمة)', d:'برومبت 1 أو 6. اكتب عن حاجة حقيقية حصلت — مش عن «حلمك». أول مسودة مش لازم تكون حلوة.', tag:'كتابة'},
 {id:'p7', date:'2026-12-30', t:'راجع المقال مع حد بيقرأ إنجليزي', d:'مدرس إنجليزي أو صاحبك اللي إنجليزيته أحسن. المطلوب: هل الفكرة واضحة من أول قراءة؟', tag:'كتابة'},
 {id:'p8', date:'2026-12-30', t:'املأ الأنشطة (10 خانات، 150 حرف)', d:'سكينة، نغم، راسخ، Space Apps، الكلية، أي شغل أو تطوّع. اكتب فعل + دور + أثر.', tag:'تنفيذ'},
 {id:'p9', date:'2026-12-31', t:'جهّز ورقة امتحان مصححة لبرينستون', d:'Princeton بيطلب graded written paper. ورقة إنجليزي أو أي essay اتصلح واتحط عليه درجة.', tag:'مستند'},
 {id:'p10', date:'2026-12-31', t:'اتأكد من إعفاء اختبار الإنجليزي — متدفعش قبل رد', d:'أمهرست بيعفي لو آخر سنتين دراسيتين بالإنجليزي (وأنت كده)، وبومونا مش بيطلبه لو المدرسة إنجليزي. برينستون بيقبل TOEFL أو IELTS Academic أو PTE — مفيش Duolingo عنده. فالصح: ابعت للجامعات تسأل عن الإعفاء بدبلومتك الأمريكية قبل ما تدفع في أي اختبار مش مطلوب أصلاً.', tag:'سؤال'},
 {id:'p11', date:'2027-01-01', t:'آخر موعد: برينستون + هارفارد + دارتموث', d:'لو مش هتقدم لهم، متقلقش — دول اللي موعدهم بدري. لو هتقدم، لازم الطلب يتبعت النهاردة 11:59 بتوقيتك.', tag:'موعد'},
 {id:'p12', date:'2027-01-02', t:'آخر موعد: ييل', d:'ييل بيطلب SAT/ACT — متقدمش عليه من غير نتيجة.', tag:'موعد'},
 {id:'p13', date:'2027-01-04', t:'آخر موعد: ويليامز + سوارثمور', d:'ويليامز أهمهم. سوارثمور مش بياخد transfer دولي بمساعدة.', tag:'موعد'},
 {id:'p14', date:'2027-01-05', t:'آخر موعد: أمهرست + براون', d:'أمهرست هو أقوى خيار متاح — لو هتقدم على حاجة واحدة، دي هي.', tag:'موعد'},
 {id:'p15', date:'2027-01-05', t:'جرينيل ED II (اختياري)', d:'ED II ملزم لو اتقبلت. لو مش متأكد إنك عايزها، استنى RD في 15 يناير.', tag:'موعد'},
 {id:'p16', date:'2027-01-08', t:'آخر موعد: بومونا', d:'بومونا بتستخدم نموذج مساعدة خاص بيها بعد التقديم.', tag:'موعد'},
 {id:'p17', date:'2027-01-15', t:'آخر موعد: جرينيل + ريد + كارلتون + ملف مساعدة أمهرست', d:'جرينيل أهمهم. وملف مساعدة أمهرست لازم يتسلم النهاردة.', tag:'موعد'},
 {id:'p18', date:'2027-01-15', t:'CSS Profile بيرجع يشتغل — املأه فوراً', d:'College Board قال إنه هيفتح 15 يناير على منصة جديدة، والرسوم waived لكل الطلبة. لو جامعة طالباه، املأه أول ما يفتح.', tag:'مالي'},
 {id:'p18b', date:'2027-01-08', t:'اطلب تمديد مكتوب لمكتب المساعدة المالية', d:'أمهرست وجرينيل موعد ملف المساعدة عندهم 15 يناير — ونفس يوم رجوع CSS Profile. ابعت إيميل لمكتب المساعدة المالية في الاتنين: اشرح إن المنصة كانت مقفولة، واطلب تأكيد مكتوب إنهم هيقبلوا الملف متأخر. ردهم المكتوب هو اللي يحميك، مش كلام عام على موقعهم.', tag:'مالي'},
 {id:'p19', date:'2027-01-20', t:'تابع الـportals', d:'كل جامعة بتفتح portal. اتأكد إن كل مستند وصل: transcript، توصيات، نتائج، ملف مالي.', tag:'متابعة'},
 {id:'p20', date:'2027-01-31', t:'كلّم الـcounselor عن الـmidyear report', d:'الترم الأول بيخلص فبراير. الجامعات بتطلب درجات الترم الأول بعد التقديم — جهّزها بدري.', tag:'مدرسة'}
];

window.PROMPTS = [
 {id:1, en:'Some students have a background, identity, interest, or talent that is so meaningful they believe their application would be incomplete without it. If this sounds like you, then please share your story.', ar:'في طلبة عندهم خلفية أو هوية أو اهتمام أو موهبة لدرجة إن الطلب يبقى ناقص من غيرها. لو ده ينطبق عليك، احكي حكايتك.',
  q:['إيه الحاجة اللي من غيرها الطلب مش بيكمّل صورتك؟','إمتى أول مرة حسّيت إنها جزء منك؟','إيه اللي عملته بسببها — مش إيه اللي حلمت بيه؟']},
 {id:2, en:'The lessons we take from obstacles we encounter can be fundamental to later success. Recount a time when you faced a challenge, setback, or failure. How did it affect you, and what did you learn from the experience?', ar:'الدروس اللي بناخدها من العقبات بتغيّر اللي بعده. احكي مرة واجهت فيها تحدي أو فشل. أثّر فيك إزاي، وإيه اللي اتعلمته؟',
  q:['إيه أصعب حاجة حصلت في آخر سنتين؟','إيه اللي عملته بعدها بالظبط؟','إيه اللي اتغيّر في طريقة تفكيرك؟']},
 {id:3, en:'Reflect on a time when you questioned or challenged a belief or idea. What prompted your thinking? What was the outcome?', ar:'احكي مرة سألت أو اعترضت على فكرة أو معتقد. إيه اللي خلاك تفكر كده؟ وإيه اللي حصل؟',
  q:['إيه الفكرة اللي كنت مقتنع بيها وبعدين شككت فيها؟','إيه اللي خلاك تشك؟','إيه اللي عملته بعد ما شككت؟']},
 {id:4, en:'Reflect on something that someone has done for you that has made you happy or thankful in a surprising way. How has this gratitude affected or motivated you?', ar:'احكي عن حاجة حد عملها لك خلتك سعيد أو شاكر بشكل مفاجئ. الامتنان ده أثّر فيك أو حرّكك إزاي؟',
  q:['مين عمل حاجة صغيرة غيّرت يومك؟','ليه كانت مفاجئة؟','إيه اللي عملته بعدها؟']},
 {id:5, en:'Discuss an accomplishment, event, or realization that sparked a period of personal growth and a new understanding of yourself or others.', ar:'اتكلم عن إنجاز أو موقف أو لحظة فهم خلتك تكبر وتفهم نفسك أو غيرك بشكل جديد.',
  q:['إيه اللحظة اللي حسّيت بعدها إنك اتغيرت؟','إيه اللي فهمته عن نفسك؟','إيه اللي عملته بعد الفهم ده؟']},
 {id:6, en:'Describe a topic, idea, or concept you find so engaging that it makes you lose all track of time. Why does it captivate you? What or who do you turn to when you want to learn more?', ar:'اوصف موضوع أو فكرة بتشغلك لدرجة إنك بتنسى الوقت. ليه بتجذبك؟ وتروح لمين أو لإيه لما تحب تعرف أكتر؟',
  q:['إيه الحاجة اللي بتذاكرها من غير ما حد يطلب منك؟','إيه السؤال اللي مش لاقي إجابته؟','بتتعلم منه إزاي دلوقتي (كتاب، فيديو، كود)؟']},
 {id:7, en:'Share an essay on any topic of your choice. It can be one you have already written, one that responds to a different prompt, or one of your own design.', ar:'اكتب في أي موضوع تختاره — حتى لو كتبته قبل كده أو على برومبت تاني.',
  q:['إيه الحكاية اللي عايز تقولها ومش لاقي لها برومبت؟','إيه اللي هيفضل في دماغ اللي بيقرأ بعد ما يخلص؟']}
];

window.SUPPLEMENTS = [
 {school:'أمهرست', note:'مفيش سؤال كتابة إلزامي — فيه كتابة اختيارية لو حبيت.'},
 {school:'جرينيل', note:'سؤال قصير اختياري 200–450 كلمة عن إزاي خلفيتك تساعدك تنجح في مجتمع متنوّع. موصى بيه.'},
 {school:'ويليامز', note:'مفيش supplement إلزامي. ممكن تبعت ورقة أكاديمية اختيارية.'},
 {school:'بومونا', note:'أسئلة قصيرة خاصة ببومونا — راجع صفحتها الرسمية للأطوال.'},
 {school:'برينستون', note:'مطلوب graded written paper (ورقة امتحان مصححة) + أسئلة برينستون الخاصة.'},
 {school:'هارفارد', note:'5 أسئلة قصيرة إلزامية، 150 كلمة لكل واحد.'},
 {school:'براون', note:'أسئلة قصيرة خاصة ببراون — راجع صفحتها الرسمية.'}
];

window.ADVICE = [
 {k:'bad', t:'مفيش حاجة تضمن القبول — ولا تطبيق ولا مستشار', d:'الجامعات دي من أصعب جامعات العالم في القبول، والطلاب الدوليين اللي بيطلبوا مساعدة كاملة بيتنافسوا على عدد صغير جداً من الأماكن. أي حد يقولك «مضمون» بيبيعك وهم. اللي بيتعمل: أقصى تحسين واقعي + تنظيم + تقديم في الوقت.'},
 {k:'info', t:'التصنيف (first-year ولا transfer) أهم من كل حاجة تانية', d:'لأنك سجلت في جامعة النهضة بعد الثانوية، جامعات كتير هتعاملك transfer. والtransfer الدولي: مساعدة مالية مقفولة أو محدودة، وأماكن قليلة. أمهرست وجرينيل بس هما اللي بيقبلوك first-year مع تسجيلك الحالي. لو عايز ويليامز أو بومونا أو برينستون first-year، لازم تكون أكملت أقل من سنة كاملة — يعني قرارك عن الترم التاني (يبدأ 6 فبراير) بيحدد ده.'},
 {k:'ok', t:'أقوى حاجة في ملفك مش درجاتك — دي 3 تطبيقات شغالة', d:'سكينة ونغم وراسخ تطبيقات حقيقية ناس بتستخدمها، كتبتها بنفسك وأنت لسه بتتعلم. ده بالظبط اللي الجامعات بتدور عليه: حد بيعمل حاجة مش بس بيذاكر. اكتبها في الأنشطة وفي المقال.'},
 {k:'warn', t:'EST بتاعك مش مهم للجامعات الأمريكية', d:'درجة 1000 في EST بتاعة الجامعات المصرية، ومحدش في أمريكا بيقراها. متضيّعش وقتك في تحسينها ومتذكرها في الطلب. اللي بيفرق: GPA 3.96، والمقال، والتوصيات.'},
 {k:'warn', t:'الاختبار هو اللي بيقفل بعض الجامعات', d:'هارفارد وييل وبراون ودارتموث بيطلبوا SAT/ACT إلزامي. من غير نتيجة، الطلب ناقص. أمهرست وجرينيل وويليامز وبومونا وبرينستون اختياري لخريف 2027 — فخليك فيهم.'},
 {k:'bad', t:'المواعيد هي الخطر الحقيقي', d:'أقرب موعد 1 يناير (برينستون). النهاردة 27 ديسمبر — يعني 5 أيام. مش هتلحق 12 جامعة، وهتلحق 5 أو 6 لو بدأت حالاً. طلب متأخر = صفر، مش ضعيف.'},
 {k:'info', t:'المساعدة المالية بتتطلب وقت التقديم — مش بعدين', d:'لو ما طلبتش مساعدة في الطلب، مش هتقدر تطلبها بعد كده في معظم الجامعات دي. وكلها بتغطي 100% من الاحتياج لو اتقبلت — بس لازم تعلن إنك محتاج.'},
 {k:'warn', t:'CSS Profile واقف لحد 15 يناير', d:'College Board عندها مشكلة أمنية والمنصة مقفولة. بيقولوا هتفتح 15 يناير على منصة جديدة، والرسوم waived. College Board بتقول إنها بتتواصل مع الجامعات وبتشجعهم يدّوا مرونة — ده طلب مش ضمان. عشان كده اطلب تمديد مكتوب من مكتب المساعدة المالية في أمهرست وجرينيل، لأن موعد المساعدة عندهم 15 يناير نفسه. سجّل في إيميلك، واملأه أول ما يفتح.'},
 {k:'ok', t:'الإنجليزي: مدرستك أمريكية، وده بيفيدك', d:'أمهرست بيعفي من اختبار الإنجليزي لو آخر سنتين دراسيتين بالإنجليزي — وأنت كده. جرينيل ممكن يطلب Duolingo على أي حال (لغتك الأم عربي). اسألهم قبل ما تدفع.'},
 {k:'info', t:'مفيش مشكلة إن إنجليزيك المحكي ضعيف', d:'الطلب مكتوب، والقراءة والكتابة هي اللي بتتحسب. مفيش interviews في ويليامز، وسوارثمور اختياري. متخليش ده يوقفك.'},
 {k:'bad', t:'خطة بديلة لازم تكون موجودة', d:'لو مفيش قبول بمساعدية كاملة في 2027، الخيارات الواقعية: تكمل في النهضة وتقدّم transfer بعد سنتين بدرجات قوية، أو سنة تحضيرية/كلية بمصاريف أقل. التطبيق ده بيساعدك تجرب الطريق الأول بجدية — مش بيوعدك إنه هيحصل.'}
];

window.DOCS = [
 {id:'d1', g:'المدرسة', t:'Transcript رسمي', d:'من المدرسة، مختوم. أمهرست وويليامز بيقبلوا إرسال من school official.'},
 {id:'d2', g:'المدرسة', t:'School Report', d:'الفورم بتاع Common App — بيملأه الـcounselor.'},
 {id:'d3', g:'المدرسة', t:'توصية الـcounselor', d:'لازم تكون مكتوبة عنك أنت، مش قالب جاهز.'},
 {id:'d4', g:'المدرسة', t:'توصيتين من مدرسين', d:'مدرس رياضة + مدرس علوم. اطلبهم بدري — دي أكتر حاجة بتتأخر.'},
 {id:'d5', g:'المدرسة', t:'Midyear Report', d:'درجات الترم الأول — بتبعت بعد التقديم (فبراير).'},
 {id:'d6', g:'الاختبارات', t:'اختبار إنجليزي (لو الجامعة طالباه)', d:'TOEFL أو IELTS أو PTE حسب الجامعة. اسأل الأول لو الدبلومة الأمريكية معفية — متدفعش قبل رد.'},
 {id:'d7', g:'الاختبارات', t:'Graded written paper', d:'برينستون بس — ورقة امتحان مصححة بدرجة.'},
 {id:'d8', g:'مالي', t:'CSS Profile', d:'مقفول لحد 15 يناير. الرسوم waived.'},
 {id:'d9', g:'مالي', t:'إثبات دخل الأسرة', d:'كشف حساب/إقرار ضريبي/خطاب دخل — حسب اللي الجامعة تطلبه.'},
 {id:'d10', g:'مالي', t:'إعفاء رسوم التقديم', d:'اطلبه في كل جامعة — متدفعش 60-95$ في كل واحدة.'},
 {id:'d11', g:'شخصي', t:'صورة الباسبور', d:'صفحة البيانات، واضحة.'},
 {id:'d12', g:'شخصي', t:'قائمة الأنشطة النهائية', d:'10 خانات، 150 حرف لكل واحدة.'},
 {id:'d13', g:'متابعة', t:'فتح كل الـportals', d:'بعد التقديم، اتأكد إن كل مستند وصل.'}
];

window.QUICK_SCHOOLS = [
 {n:'Bowdoin College', u:'https://www.bowdoin.edu/admissions/'},
 {n:'Colby College', u:'https://www.colby.edu/admissions/'},
 {n:'Hamilton College', u:'https://www.hamilton.edu/admission'},
 {n:'Bates College', u:'https://www.bates.edu/admission/'},
 {n:'Wesleyan University', u:'https://www.wesleyan.edu/admission/'},
 {n:'Vassar College', u:'https://www.vassar.edu/admission/'},
 {n:'Rice University', u:'https://admission.rice.edu/'},
 {n:'University of Notre Dame', u:'https://admissions.nd.edu/'}
];

/* أرقام رسمية من Common Data Set 2025-26 (دورة قبول خريف 2025) */
window.STATS = {
  amherst:    { acc:7.7,  apps:15819, adm:1222, enr:485,  intlApps:6346, intlAdm:92,  needBlind:true,  fullNeed:true,  sat:[null,null], act:[null,null], cds:'https://www.amherst.edu/about/facts/common_data_sets' },
  williams:   { acc:8.6,  apps:15520, adm:1336, enr:567,  intlApps:null, intlAdm:null, needBlind:false, fullNeed:true,  sat:[null,null], act:[null,null], cds:'https://hub.williams.edu/institutional-research/common-data-set/' },
  princeton:  { acc:4.4,  apps:42303, adm:1868, enr:1408, intlApps:10567, intlAdm:241, needBlind:true,  fullNeed:true,  sat:[760,800],  act:[34,35], cds:'https://ir.princeton.edu/other-university-data/common-data-set', avgAid:79320, aidPct:71 },
  pomona:     { acc:7.1, apps:12470, adm:890, enr:421, intlApps:null, intlAdm:null, needBlind:false, fullNeed:true, sat:[null,null], act:[null,null], cds:'https://www.pomona.edu/administration/institutional-research/information-center/common-data-set' },
  grinnell:   { acc:14.5, apps:9758,  adm:1416, enr:null, intlApps:null, intlAdm:null, needBlind:false, fullNeed:true,  sat:[1430,1520], act:[null,null], cds:'https://www.grinnell.edu/about/leadership/offices-services/institutional-effectiveness/common-data-set', aidPct:68 },
  swarthmore: { acc:7.5,  apps:12995, adm:977,  enr:426,  intlApps:null, intlAdm:null, needBlind:false, fullNeed:true,  sat:[null,null], act:[null,null], cds:'https://www.swarthmore.edu/institutional-effectiveness/common-data-set', avgAid:74043, aidPct:56 },
  reed:       { acc:29.2, apps:9606,  adm:2804, enr:342,  intlApps:null, intlAdm:null, needBlind:false, fullNeed:true,  sat:[630,740],  act:[29,34], cds:'https://www.reed.edu/ir/cds/' },
  carleton:   { acc:21.8, apps:6796,  adm:1480, enr:null, intlApps:3290, intlAdm:132, needBlind:false, fullNeed:true,  sat:[720,780],  act:[null,null], cds:'https://www.carleton.edu/institutional-research/common-data-set/', avgAid:66762, aidPct:57 },
  harvard:    { acc:4.2,  apps:47893, adm:2003, enr:1675, intlApps:null, intlAdm:null, needBlind:true,  fullNeed:true,  sat:[730,790],  act:[33,35], cds:'https://oira.harvard.edu/common-data-set', avgAid:72749, aidPct:57 },
  yale:       { acc:4.7,  apps:50264, adm:2387, enr:null, intlApps:null, intlAdm:null, needBlind:true,  fullNeed:true,  sat:[730,780],  act:[null,null], cds:'https://oir.yale.edu/common-data-set', avgAid:73273 },
  brown:      { acc:null, apps:null,  adm:null, enr:null, intlApps:null, intlAdm:null, needBlind:true,  fullNeed:true,  sat:[null,null], act:[null,null], cds:'https://oir.brown.edu/institutional-data/common-data-set' },
  dartmouth:  { acc:6.0,  apps:28230, adm:1699, enr:1205, intlApps:8163, intlAdm:null, needBlind:null,  fullNeed:true,  sat:[720,790],  act:[32,35], cds:'https://www.dartmouth.edu/oir/pdfs/cds_2025-26.pdf', avgAid:71873 }
};

window.STATS_META = {
  cycle: 'Common Data Set 2025-26 — قبول خريف 2025',
  checked: '28 ديسمبر 2026',
  note: 'نسبة القبول = المقبولين ÷ المتقدمين (C1). نسب الدوليين بتتنشر بس في الـCDS اللي فيه تفصيل إقامة.',
  aidNote: 'أرقام المساعدة الدولية من صفحات المساعدة المالية الرسمية للجامعة (ويليامز: ~70% من الدوليين بياخدوا مساعدة بمتوسط >90 ألف. بومونا: 41% بمتوسط ~74 ألف).'
};
