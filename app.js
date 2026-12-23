const letters = ["A", "B", "C", "D"];

const sections = [
  {
    id: "reading",
    title: "Reading Comprehension",
    arabic: "القطعة",
    shortTitle: "Reading",
    icon: "📖",
    instructions: "Read the passage, then answer the questions. · اقرئي القطعة ثم أجيبي عن الأسئلة.",
    weight: 1,
    materials: [{
      title: "Symbiosis",
      english: `For animals in the wild, each day is a struggle to survive. They must continually search for food, while
at the same time keeping themselves safe from predators. Some animals have learned that teaming up
with another animal makes the struggle to find food, shelter, and safety a bit easier.
This kind of special relationship in which animals depend upon each other is called symbiosis

One of the most visually surprising examples of symbiosis occurs between the fearsome African
crocodile andthe small plover bird. When a plover is nearby, a crocodile will open its long, sharp-toothed
jaws to invited inside. You might assume that the plover would quickly reject this invitation and fly off. Yet
surprisingly, the plover does hop inside.

Perhaps even more amazingly, the crocodile, normally known for its aggression, does not snap its
mouth shut and have the plover for a snack. Instead , it remains still, not closing its mouth until the
plover leaves. How can this strange behavior be explained? The answer is symbiosis. The plover picks
out the smallpieces of meat stuck between the crocodile's teeth. In doing so, it cleans the crocodile's
teeth, which preventsit from getting infections. Because the crocodile can not clean its own teeth, it
depends on the plover to perform this service. In return, the crocodile provides an easy meal for the
plover.`,
      arabic: `تواجه الحيوانات البرية كل يوم صعوبة في البقاء على قيد الحياة. فهي تبحث باستمرار عن الطعام وتحمي نفسها من الحيوانات المفترسة. وقد تعلمت بعض الحيوانات أن التعاون مع حيوان آخر يجعل العثور على الطعام والمأوى والأمان أسهل قليلاً. تُسمى هذه العلاقة الخاصة التي يعتمد فيها الحيوانان أحدهما على الآخر «التكافل».

ومن الأمثلة المدهشة على التكافل العلاقة بين التمساح الأفريقي المخيف وطائر الزقزاق الصغير. عندما يقترب الطائر، يفتح التمساح فكيه الطويلين ذوي الأسنان الحادة ليدعوه إلى الداخل. وقد تتوقع أن يرفض الطائر الدعوة ويطير بعيداً، لكنه يقفز إلى الداخل.

والأكثر إدهاشاً أن التمساح لا يغلق فمه ليأكل الطائر، بل يبقى ساكناً حتى يغادر الطائر. يلتقط الطائر قطع اللحم الصغيرة العالقة بين أسنان التمساح وينظفها، مما يحميها من الالتهابات. ولأن التمساح لا يستطيع تنظيف أسنانه بنفسه، فهو يعتمد على الطائر. وفي المقابل، يوفر التمساح للطائر وجبة سهلة.`
    }],
    questions: [
      { n: 1, prompt: "In the wild, animals struggle each day to …", ar: "في البرية، تكافح الحيوانات كل يوم من أجل أن…", choices: [["perform", "تؤدي"], ["survive", "تنجو"], ["die", "تموت"], ["run", "تركض"]], answer: 1, explanation: "توضح القطعة أن الحيوانات تكافح من أجل البقاء على قيد الحياة؛ لذلك الإجابة هي survive." },
      { n: 2, prompt: "The word symbiosis in the passage means animals …", ar: "تعني كلمة symbiosis في القطعة أن الحيوانات…", choices: [["fighting each other", "تتقاتل فيما بينها"], ["depending on each other", "يعتمد بعضها على بعض"], ["living alone", "تعيش منفردة"], ["escaping together", "تهرب معاً"]], answer: 1, explanation: "ورد في القطعة أن التكافل علاقة يعتمد فيها الحيوانان أحدهما على الآخر." },
      { n: 3, prompt: "The two animals that are mentioned as an example of symbiosis are …", ar: "الحيوانان المذكوران مثالاً على التكافل هما…", choices: [["Lion and zebra", "أسد وحمار وحشي"], ["Elephant and monkey", "فيل وقرد"], ["Fish and shark", "سمكة وقرش"], ["Crocodile and plover bird", "تمساح وطائر الزقزاق"]], answer: 3, explanation: "تذكر القطعة التمساح الأفريقي وطائر الزقزاق مثالاً على التكافل." },
      { n: 4, prompt: "When a plover is nearby, a crocodile will open its long, sharp-toothed jaws to …", ar: "عندما يقترب طائر الزقزاق، يفتح التمساح فكيه الطويلين ذوي الأسنان الحادة لكي…", choices: [["eat it", "يأكله"], ["invite it inside", "يدعوه إلى الداخل"], ["perform the show", "يقدم عرضاً"], ["dance", "يرقص"]], answer: 1, explanation: "يفتح التمساح فمه ليدعو الطائر إلى الداخل كي ينظف أسنانه." },
      { n: 5, prompt: "Predators are …", ar: "الحيوانات المفترسة هي…", choices: [["wild animals", "حيوانات برية"], ["kinds of birds", "أنواع من الطيور"], ["tiny insects", "حشرات صغيرة"], ["pets", "حيوانات أليفة"]], answer: 0, explanation: "الحيوانات المفترسة تصطاد حيوانات أخرى، وهي من الحيوانات البرية." },
      { n: 6, prompt: "Some animals team up with other animals to make their lives more fun.", ar: "تتعاون بعض الحيوانات مع حيوانات أخرى لتجعل حياتها أكثر متعة.", choices: [["True", "صحيح"], ["False", "خطأ"]], answer: 1, explanation: "خطأ. تتعاون الحيوانات لتسهيل العثور على الطعام والمأوى والأمان، وليس لجعل الحياة أكثر متعة." },
      { n: 7, prompt: "Symbiosis between animals must occur in the same species.", ar: "يجب أن يحدث التكافل بين حيوانات من النوع نفسه.", choices: [["True", "صحيح"], ["False", "خطأ"]], answer: 1, explanation: "خطأ. مثال القطعة يوضح التكافل بين نوعين مختلفين: التمساح وطائر الزقزاق." },
      { n: 8, prompt: "The fearsome African crocodile always eats the plover.", ar: "يأكل التمساح الأفريقي المخيف طائر الزقزاق دائماً.", choices: [["True", "صحيح"], ["False", "خطأ"]], answer: 1, explanation: "خطأ. يبقى التمساح ساكناً ويسمح للطائر بتنظيف أسنانه، ثم يحصل الطائر على الطعام." }
    ]
  },
  {
    id: "composition",
    title: "Composition",
    arabic: "التعبير",
    shortTitle: "Composition",
    icon: "✍️",
    instructions: "Choose the correct word to complete each essay. · اختاري الكلمة الصحيحة لإكمال كل موضوع.",
    weight: 1,
    materials: [
      {
        exercise: "A- Choose the correct answer for the following essay about Sheikh Suliman Alrajhi:",
        title: "Influential People",
        english: `Sheikh Suliman bin AbdulAziz Al-Rajhi is the world renowned (9)……………………. He was born in
(10)…………… in (11)…………………… . He began his business by (12)………………….. money for piligrims. In 1970
, he helped migrant workers from different places to send their (13)…………………… home. He established
Alrajhi Bank ,which is now the world's biggest (14)……………….. lender.

Sheikh Suliman Alrajhi is also chairman of the National (15)……………………… Development Company
and founder of the Al-Watania agricultural projects. In 2009, he established the Sulaiman Al-Rajhi
University , in May 2011, he announced that he was donating most of his $7.7 billion fortune to
(16)…………..He got King Faisal International Prize for Service to Islam in 2012.`,
        arabic: `الشيخ سليمان بن عبدالعزيز الراجحي شخصية مشهورة عالمياً (9) _____. وُلد عام (10) _____ في (11) _____. بدأ أعماله من خلال (12) _____ المال للحجاج. وفي عام 1970، ساعد العمال المهاجرين من أماكن مختلفة على إرسال (13) _____ إلى عائلاتهم. وأسّس مصرف الراجحي، الذي يُعد الآن أكبر جهة إقراض (14) _____ في العالم.

كما يرأس الشيخ سليمان الراجحي الشركة الوطنية للتنمية (15) _____، وهو مؤسس مشاريع الوطنية الزراعية. وفي عام 2009 أسس جامعة سليمان الراجحي. وفي مايو 2011 أعلن أنه سيتبرع بمعظم ثروته البالغة 7.7 مليار دولار إلى (16) _____. وحصل على جائزة الملك فيصل لخدمة الإسلام عام 2012.`
      },
      {
        exercise: "B- Choose the correct answer for the following essay about Sheikh Suliman Alrajhi:",
        title: "Friendship",
        english: `Friendship is important because it teaches us a great deal about (17)………….. We learn so many
lessons from friendship which we won’t find (18)…………………... You learn to love someone other than
your (19)………………. You know how to (20)………………. yourself in front of friends.

Friendship never leaves us in (21)……………….. times. Through friendship, you learn how to
(22)……………… people. Friendship also teaches us to trust(23)……………………… . Friends help us
feel(24)…………….. when we face difficulties.`,
        arabic: `الصداقة مهمة لأنها تعلمنا الكثير عن (17) _____. نتعلم من الصداقة دروساً كثيرة لا نجدها (18) _____. نتعلم أن نحب أشخاصاً غير (19) _____. ونعرف كيف (20) _____ أنفسنا أمام الأصدقاء.

لا تتركنا الصداقة في الأوقات (21) _____. ومن خلالها نتعلم كيف (22) _____ الناس. كما تعلمنا الصداقة أن نثق بـ(23) _____. ويساعدنا الأصدقاء على الشعور بأننا (24) _____ عندما نواجه الصعوبات.`
      }
    ],
    questions: [
      { n: 9, prompt: "Sheikh Suliman bin AbdulAziz Al-Rajhi is the world renowned (9) …", ar: "الشيخ سليمان بن عبدالعزيز الراجحي مشهور عالمياً بأنه…", choices: [["athlete", "رياضي"], ["philanthropist", "فاعل خير"], ["artist", "فنان"]], answer: 1, explanation: "الإجابة philanthropist، أي فاعل خير؛ فالفقرة تذكر تبرعه بمعظم ثروته للأعمال الخيرية." },
      { n: 10, prompt: "He was born in (10) …", ar: "وُلد عام…", choices: [["1929", "١٩٢٩"], ["1970", "١٩٧٠"], ["2012", "٢٠١٢"]], answer: 0, explanation: "تذكر إجابة الاختبار أن سنة ميلاده 1929." },
      { n: 11, prompt: "He was born in (11) …", ar: "وُلد في…", choices: [["Makkah", "مكة"], ["AlQassim", "القصيم"], ["Abha", "أبها"]], answer: 1, explanation: "المكان الصحيح في مفتاح الإجابة هو AlQassim (القصيم)." },
      { n: 12, prompt: "He began his business by (12) … money for pilgrims.", ar: "بدأ أعماله من خلال… المال للحجاج.", choices: [["borrowing", "اقتراض"], ["changing", "صرف"], ["saving", "ادخار"]], answer: 1, explanation: "الإجابة changing money؛ أي صرف العملات للحجاج." },
      { n: 13, prompt: "He helped migrant workers from different places to send their (13) … home.", ar: "ساعد العمال المهاجرين على إرسال… إلى عائلاتهم.", choices: [["letters", "رسائلهم"], ["earnings", "أجورهم"], ["clothes", "ملابسهم"]], answer: 1, explanation: "earnings تعني الأجور أو الأرباح، وهي التي يرسلها العمال إلى عائلاتهم." },
      { n: 14, prompt: "Alrajhi Bank is now the world's biggest (14) … lender.", ar: "يُعد مصرف الراجحي أكبر جهة إقراض… في العالم.", choices: [["international", "دولية"], ["Islamic", "إسلامية"], ["private", "خاصة"]], answer: 1, explanation: "الإجابة Islamic lender؛ أي جهة إقراض إسلامية." },
      { n: 15, prompt: "He is chairman of the National (15) … Development Company.", ar: "يرأس الشركة الوطنية للتنمية…", choices: [["Industrial", "الصناعية"], ["Agricultural", "الزراعية"], ["Educational", "التعليمية"]], answer: 1, explanation: "الاسم الوارد هو National Agricultural Development Company، أي الشركة الوطنية للتنمية الزراعية." },
      { n: 16, prompt: "He announced that he was donating most of his fortune to (16) …", ar: "أعلن أنه سيتبرع بمعظم ثروته لـ…", choices: [["charity", "الأعمال الخيرية"], ["business", "الأعمال التجارية"], ["tourism", "السياحة"]], answer: 0, explanation: "charity تعني الأعمال الخيرية، وهذا يوافق معنى التبرع بالثروة." },
      { n: 17, prompt: "Friendship is important because it teaches us a great deal about (17) …", ar: "الصداقة مهمة لأنها تعلمنا الكثير عن…", choices: [["money", "المال"], ["life", "الحياة"], ["sports", "الرياضة"]], answer: 1, explanation: "التعبير الصحيح هو learn about life؛ أي نتعلم عن الحياة." },
      { n: 18, prompt: "We learn so many lessons from friendship which we won't find (18) …", ar: "نتعلم من الصداقة دروساً كثيرة لن نجدها…", choices: [["in history books", "في كتب التاريخ"], ["anywhere else", "في أي مكان آخر"], ["during vacations", "أثناء الإجازات"]], answer: 1, explanation: "anywhere else تعني في أي مكان آخر، وهي تكمل معنى الجملة." },
      { n: 19, prompt: "You learn to love someone other than your (19) …", ar: "تتعلم أن تحب شخصاً غير…", choices: [["teachers", "معلميك"], ["family", "عائلتك"], ["neighbors", "جيرانك"]], answer: 1, explanation: "المعنى: تتعلم أن تحب شخصاً غير أفراد عائلتك." },
      { n: 20, prompt: "You know how to (20) … yourself in front of friends.", ar: "تعرف كيف… نفسك أمام الأصدقاء.", choices: [["compete with", "تتنافس مع"], ["be", "تكون"], ["fight", "تتشاجر مع"]], answer: 1, explanation: "الإجابة be لتكوين التعبير be yourself؛ أي كن على طبيعتك." },
      { n: 21, prompt: "Friendship never leaves us in (21) … times.", ar: "لا تتركنا الصداقة في الأوقات…", choices: [["exciting", "المثيرة"], ["bad", "السيئة"], ["long", "الطويلة"]], answer: 1, explanation: "bad times تعني الأوقات الصعبة أو السيئة." },
      { n: 22, prompt: "Through friendship, you learn how to (22) … people.", ar: "من خلال الصداقة، تتعلم كيف… الناس.", choices: [["ignore", "تتجاهل"], ["understand", "تفهم"], ["confuse", "تحيّر"]], answer: 1, explanation: "understand people تعني فهم الناس، وهو ما نتعلمه من الصداقة." },
      { n: 23, prompt: "Friendship also teaches us to trust (23) …", ar: "تعلمنا الصداقة أيضاً أن نثق بـ…", choices: [["machines", "الآلات"], ["animals", "الحيوانات"], ["others", "الآخرين"]], answer: 2, explanation: "الإجابة others؛ أي أن نثق بالآخرين." },
      { n: 24, prompt: "Friends help us feel (24) … when we face difficulties.", ar: "يساعدنا الأصدقاء على الشعور بأننا… عندما نواجه الصعوبات.", choices: [["lonely", "وحيدون"], ["supported", "مدعومون"], ["bored", "ملولون"]], answer: 1, explanation: "supported تعني مدعومين أو مساندين، وهذا يناسب وقت الصعوبات." }
    ]
  },
  {
    id: "grammar",
    title: "Grammar",
    arabic: "القواعد",
    shortTitle: "Grammar",
    icon: "🧩",
    instructions: "Choose the correct answer. · اختاري الإجابة الصحيحة.",
    weight: 0.5,
    questions: [
      { n: 25, prompt: "A: Would you like … cup of tea? B: Sure. I would love one.", ar: "أ: هل ترغبين في… كوب من الشاي؟ ب: بالتأكيد، أود ذلك.", choices: [["other", "آخر (قبل اسم جمع)"], ["others", "آخرون"], ["another", "كوب آخر"], ["one", "واحد"]], answer: 2, explanation: "نستخدم another مع اسم مفرد معدود بمعنى «واحد آخر»: another cup." },
      { n: 26, prompt: "We … enjoy that party last night.", ar: "لقد… بالحفلة الليلة الماضية.", choices: [["do", "فعل مساعد للحاضر"], ["does", "فعل مساعد للمفرد"], ["did", "فعل مساعد للماضي"], ["doesn't", "لا يفعل"]], answer: 2, explanation: "وجود last night يدل على الماضي؛ نستخدم did للتوكيد، ثم يأتي الفعل الأساسي enjoy." },
      { n: 27, prompt: "We … swim in the pond, but now it's too polluted.", ar: "كنا… في البركة، لكنها الآن ملوثة جداً.", choices: [["used to", "اعتدنا أن"], ["use to", "نستخدم أن"], ["using", "نستخدم"], ["am used to", "معتاد على"]], answer: 0, explanation: "used to + الفعل الأساسي تصف عادة كانت تحدث في الماضي ولم تعد تحدث الآن." },
      { n: 28, prompt: "How … have you worked at the hotel? B: For three months.", ar: "منذ كم… تعمل في الفندق؟ ب: منذ ثلاثة أشهر.", choices: [["much", "كثير (لغير المعدود)"], ["many", "كثير (للجمع المعدود)"], ["long", "مدة"], ["often", "كم مرة"]], answer: 2, explanation: "نسأل عن مدة الزمن بعبارة How long؛ والإجابة For three months تؤكد ذلك." },
      { n: 29, prompt: "2027, he will have been … for40 years.", ar: "في عام 2027، سيكون قد أمضى… لمدة 40 عاماً.", choices: [["teaching", "التدريس"], ["teach", "يدرّس"], ["teaches", "يدرّس (للمفرد)"], ["taught", "درّس"]], answer: 0, explanation: "بعد will have been نستخدم الفعل مع ing في زمن المستقبل التام المستمر: will have been teaching." },
      { n: 30, prompt: "A: … is your friend from? B: He's from Jeddah.", ar: "أ: من… صديقك؟ ب: إنه من جدة.", choices: [["What", "ماذا"], ["When", "متى"], ["Why", "لماذا"], ["Where", "أين"]], answer: 3, explanation: "نسأل عن المكان باستخدام Where: Where is your friend from?" },
      { n: 31, prompt: "… ice and vapor are states of water.", ar: "… الثلج وبخار الماء حالتان للماء.", choices: [["Either", "إما"], ["Neither", "لا هذا ولا ذاك"], ["Both", "كلتا"], ["Not only", "ليس فقط"]], answer: 2, explanation: "Both تعني «كلاهما»، وتستخدم هنا للحديث عن الثلج وبخار الماء معاً." },
      { n: 32, prompt: "Goldfish are … than clownfish.", ar: "أسماك الزينة الذهبية… من أسماك المهرج.", choices: [["small", "صغيرة"], ["smaller", "أصغر"], ["smallest", "الأصغر"], ["more small", "أكثر صغيراً"]], answer: 1, explanation: "وجود than يتطلب صيغة المقارنة؛ وصيغة مقارنة small هي smaller." },
      { n: 33, prompt: "Have you … flown in a helicopter?", ar: "هل سبق أن سافرت بطائرة مروحية؟", choices: [["since", "منذ"], ["for", "لمدة"], ["yet", "حتى الآن"], ["ever", "سبق أن"]], answer: 3, explanation: "نستخدم ever في سؤال عن تجربة حدثت في أي وقت حتى الآن: Have you ever…?" },
      { n: 34, prompt: "This dress is … amazing.", ar: "هذا الفستان مذهل…", choices: [["very", "جداً"], ["absolutely", "بشكل مطلق"], ["highly", "بدرجة عالية"], ["much", "كثيراً"]], answer: 1, explanation: "نستخدم absolutely مع صفة قوية مثل amazing: absolutely amazing." },
      { n: 35, prompt: "Neither Ali … his brother is very tall.", ar: "لا علي… أخوه طويل جداً.", choices: [["or", "أو"], ["and", "و"], ["nor", "ولا"], ["but also", "بل أيضاً"]], answer: 2, explanation: "التركيب الصحيح هو neither … nor، أي «لا… ولا»." },
      { n: 36, prompt: "We have worked on this project … three months.", ar: "نعمل على هذا المشروع… ثلاثة أشهر.", choices: [["for", "لمدة"], ["since", "منذ نقطة زمنية"], ["yet", "حتى الآن"], ["ever", "سبق أن"]], answer: 0, explanation: "نستخدم for مع مدة زمنية مثل three months، ونستخدم since مع بداية محددة." },
      { n: 37, prompt: "By October, I will have … my project.", ar: "بحلول أكتوبر، سأكون قد… مشروعي.", choices: [["finish", "أنهي"], ["finished", "أنهيت"], ["finishes", "ينهي"], ["finishing", "منهياً"]], answer: 1, explanation: "صيغة المستقبل التام هي will have + التصريف الثالث: will have finished." },
      { n: 38, prompt: "I would prefer … rather than watch TV.", ar: "أفضل أن… بدلاً من مشاهدة التلفاز.", choices: [["read", "أقرأ"], ["reads", "يقرأ"], ["to read", "أن أقرأ"], ["reading", "القراءة"]], answer: 2, explanation: "نستخدم would prefer + to + الفعل الأساسي: would prefer to read." },
      { n: 39, prompt: "I'm not very good at …", ar: "لست ماهراً جداً في…", choices: [["cook", "أطبخ"], ["cooks", "يطبخ"], ["cooked", "طبخ"], ["cooking", "الطبخ"]], answer: 3, explanation: "يأتي الفعل بعد حرف الجر at بصيغة ing؛ لذلك نقول good at cooking." },
      { n: 40, prompt: "If it …, the match will be cancelled.", ar: "إذا…، ستُلغى المباراة.", choices: [["rain", "تمطر"], ["rains", "تمطر (مع it)"], ["rained", "أمطرت"], ["raining", "تمطر (ing)"]], answer: 1, explanation: "في الجملة الشرطية الأولى نستخدم المضارع البسيط بعد if؛ ومع it نضيف s: rains." }
    ]
  },
  {
    id: "vocabulary",
    title: "Vocabulary",
    arabic: "الكلمات",
    shortTitle: "Vocabulary",
    icon: "🌱",
    instructions: "Choose the correct answer. · اختاري الإجابة الصحيحة.",
    weight: 0.5,
    questions: [
      { n: 41, prompt: "We should … the work between us so that we work faster.", ar: "ينبغي أن… العمل بيننا كي نعمل بسرعة أكبر.", choices: [["save", "نوفر"], ["divide up", "نقسم"], ["be fair", "نكون منصفين"], ["argue", "نتجادل"]], answer: 1, explanation: "divide up تعني يقسّم؛ أي نقسم العمل بيننا." },
      { n: 42, prompt: "Majed Ahmed Abdullah is … Even children today have heard his name.", ar: "ماجد أحمد عبدالله شخصية…؛ حتى الأطفال اليوم سمعوا باسمه.", choices: [["aviation", "الطيران"], ["legendary", "أسطورية / مشهورة جداً"], ["devoted", "مخلص"], ["extensive", "واسعة"]], answer: 1, explanation: "legendary تعني مشهوراً جداً أو أسطورياً، وهذا يناسب كون الجميع قد سمع باسمه." },
      { n: 43, prompt: "The charity I donate to helps to build schools in … areas.", ar: "تساعد الجمعية التي أتبرع لها في بناء مدارس في مناطق…", choices: [["prominent", "بارزة"], ["cash", "نقدية"], ["impoverished", "فقيرة"], ["excelled", "متفوقة"]], answer: 2, explanation: "impoverished تعني فقيرة؛ فتُبنى المدارس في المناطق الفقيرة." },
      { n: 44, prompt: "Drive someone crazy means …", ar: "يعني التعبير drive someone crazy…", choices: [["kind", "لطيف"], ["greatly annoy", "يزعج كثيراً"], ["agree with", "يوافق"], ["satisfy", "يرضي"]], answer: 1, explanation: "drive someone crazy تعبير يعني إزعاج شخص كثيراً أو دفعه إلى الجنون." },
      { n: 45, prompt: "People are … to advertisement wherever they go.", ar: "يتعرض الناس… للإعلانات أينما ذهبوا.", choices: [["exposed", "معرّضون"], ["beat it", "اهرب"], ["max out", "يصل إلى الحد الأقصى"], ["intended", "مقصود"]], answer: 0, explanation: "exposed to تعني معرّضاً لـ؛ أي يتعرض الناس للإعلانات." },
      { n: 46, prompt: "Why not go with the flow means …", ar: "يعني التعبير go with the flow…", choices: [["expensive", "مكلف"], ["carrying", "حمل"], ["accept things", "تقبّل الأمور كما تسير"], ["leave", "غادر"]], answer: 2, explanation: "go with the flow تعبير يعني تقبّل الأمور ومسايرتها كما تحدث." },
      { n: 47, prompt: "A cameraman's job is to … the scenes on film.", ar: "وظيفة مصور الأفلام أن… المشاهد على الفيلم.", choices: [["abrupt", "مفاجئ"], ["capture", "يسجل / يلتقط"], ["untimely", "في وقت غير مناسب"], ["animated", "متحرك"]], answer: 1, explanation: "capture the scenes تعني يلتقط أو يسجل المشاهد." },
      { n: 48, prompt: "Toy Story and The Lion King are two examples of … film.", ar: "فيلما Toy Story وThe Lion King مثالان على الأفلام…", choices: [["animated", "الكرتونية / المتحركة"], ["delusion", "الوهم"], ["prestigious", "المرموقة"], ["conspiracy", "المؤامرة"]], answer: 0, explanation: "animated film تعني فيلم رسوم متحركة." },
      { n: 49, prompt: "Hard to swallow means not easy to …", ar: "يعني التعبير hard to swallow أن الشيء يصعب…", choices: [["forget", "نسيانه"], ["believe", "تصديقه"], ["think", "التفكير فيه"], ["judge", "الحكم عليه"]], answer: 1, explanation: "hard to swallow تعبير مجازي يعني صعب التصديق أو القبول." },
      { n: 50, prompt: "No sweat means …", ar: "يعني التعبير no sweat…", choices: [["difficult", "صعب"], ["hard", "شاق"], ["unable to", "غير قادر على"], ["no problem", "لا مشكلة / سهل"]], answer: 3, explanation: "no sweat تعبير غير رسمي معناه «لا مشكلة» أو أن الأمر سهل." },
      { n: 51, prompt: "You can … the coffee and get fresh juice.", ar: "يمكنك أن… القهوة وتحصل على عصير طازج.", choices: [["read", "تقرأ"], ["check", "تفحص"], ["see", "ترى"], ["ditch", "تترك / تستغني عن"]], answer: 3, explanation: "ditch تعني يترك أو يستغني عن؛ أي اترك القهوة واختر العصير." },
      { n: 52, prompt: "The teacher always … her students for their hard work.", ar: "دائماً ما… المعلمة طلابها على عملهم الجاد.", choices: [["revenge", "تنتقم"], ["praise", "تمدح"], ["extracted", "استخرجت"], ["solitary", "منفرد"]], answer: 1, explanation: "praise تعني يمدح أو يثني؛ فالمعلمة تمدح الطلاب على اجتهادهم." },
      { n: 53, prompt: "The museum has … objects that cannot be replaced.", ar: "يحتوي المتحف على مقتنيات… لا يمكن تعويضها.", choices: [["consecutive", "متتالية"], ["invaluable", "قيّمة جداً"], ["tiny", "صغيرة جداً"], ["expected", "متوقعة"]], answer: 1, explanation: "invaluable تعني قيّمة جداً ولا تقدر بثمن، وتناسب مقتنيات لا يمكن استبدالها." },
      { n: 54, prompt: "I like this … of makeup.", ar: "أحب هذا… من مستحضرات التجميل.", choices: [["brand", "العلامة التجارية"], ["logo", "الشعار"], ["sale", "التخفيض"], ["formula", "التركيبة"]], answer: 0, explanation: "brand تعني علامة تجارية؛ أي أحب هذه العلامة من مستحضرات التجميل." },
      { n: 55, prompt: "Businessman and … Suliman AlRajhi gives millions of dollars to charities each year.", ar: "رجل الأعمال وفاعل الخير سليمان الراجحي يقدم ملايين الدولارات للجمعيات الخيرية كل عام.", choices: [["dentist", "طبيب أسنان"], ["philanthropist", "فاعل خير"], ["teacher", "معلم"], ["tailor", "خياط"]], answer: 1, explanation: "philanthropist تعني فاعل خير أو محسناً، وهو ما يناسب تبرعه للجمعيات." },
      { n: 56, prompt: "That film is very … It shows the same place over and over.", ar: "هذا الفيلم… جداً؛ فهو يعرض المكان نفسه مراراً.", choices: [["feminine", "أنثوي"], ["repetitive", "متكرر"], ["content", "راضٍ / محتوى"], ["masculine", "ذكوري"]], answer: 1, explanation: "repetitive تعني متكرراً، وتناسب عرض المكان نفسه مراراً." }
    ]
  }
];

const answers = new Map();
let activeSectionId = sections[0].id;

const tabsElement = document.querySelector("#section-tabs");
const contentElement = document.querySelector("#section-content");
const progressCount = document.querySelector("#progress-count");
const progressFill = document.querySelector("#progress-fill");
const progressBar = document.querySelector("#progress-bar");
const progressMessage = document.querySelector("#progress-message");
const totalQuestions = sections.reduce((total, section) => total + section.questions.length, 0);
const allQuestions = sections.flatMap((section) => section.questions.map((question) => ({ ...question, section })));
document.querySelector("#total-count").textContent = String(totalQuestions);
progressBar.setAttribute("aria-valuemax", String(totalQuestions));

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function answeredCount(section) {
  return section.questions.reduce((count, question) => count + (answers.has(question.n) ? 1 : 0), 0);
}

function renderProgress() {
  const count = answers.size;
  progressCount.textContent = String(count);
  progressFill.style.width = `${(count / totalQuestions) * 100}%`;
  progressBar.setAttribute("aria-valuenow", String(count));
  progressMessage.textContent = count === totalQuestions
    ? "Amazing work — every question answered!"
    : count >= 28 ? "You’re making wonderful progress!"
      : count > 0 ? "Keep going, you’re doing great!"
        : "A fresh start is a great start!";
}

function renderTabs() {
  tabsElement.innerHTML = sections.map((section) => {
    const selected = section.id === activeSectionId;
    return `<button class="section-tab" type="button" role="tab" id="tab-${section.id}" aria-controls="section-content" aria-selected="${selected}" data-section="${section.id}">
      <span class="tab-progress">${answeredCount(section)}/${section.questions.length}</span>
      <span class="tab-emoji" aria-hidden="true">${section.icon}</span>
      <span class="tab-title">${escapeHtml(section.shortTitle)}</span>
      <span class="tab-ar" lang="ar" dir="rtl">${escapeHtml(section.arabic)}</span>
    </button>`;
  }).join("");
}

function renderMaterials(section) {
  if (!section.materials) return "";
  return section.materials.map((material) => `<article class="material-card">
    ${material.exercise ? `<p class="material-instruction">${escapeHtml(material.exercise)}</p>` : ""}
    <h4 class="material-title">${escapeHtml(material.title)}</h4>
    <p class="material-text">${escapeHtml(material.english)}</p>
    <p class="material-text material-translation" lang="ar" dir="rtl">${escapeHtml(material.arabic)}</p>
  </article>`).join("");
}

function renderQuestion(question) {
  const selected = answers.get(question.n);
  const options = question.choices.map(([english, arabic], index) => {
    const isCorrect = selected !== undefined && index === question.answer;
    const isIncorrect = selected === index && selected !== question.answer;
    const classes = ["answer-option", isCorrect ? "is-correct" : "", isIncorrect ? "is-incorrect" : ""].filter(Boolean).join(" ");
    const status = isCorrect ? " — correct" : isIncorrect ? " — your answer, incorrect" : "";
    return `<button type="button" class="${classes}" data-question="${question.n}" data-choice="${index}" aria-pressed="${selected === index}" aria-label="${escapeHtml(letters[index])}: ${escapeHtml(english)}${status}">
      <span class="choice-letter" aria-hidden="true">${letters[index]}</span>
      <span class="choice-copy"><span>${escapeHtml(english)}</span><span class="choice-ar" lang="ar" dir="rtl">${escapeHtml(arabic)}</span></span>
    </button>`;
  }).join("");
  const feedback = selected === undefined ? "" : `<p class="feedback${selected !== question.answer ? " is-wrong" : ""}" role="status">
    <strong>${selected === question.answer ? "Correct! أحسنتِ!" : "Not quite — try another answer. حاولي مرة أخرى."}</strong>
    ${escapeHtml(question.explanation)}
  </p>`;
  return `<article class="question-card" id="question-${question.n}">
    <div class="question-topline">
      <span class="question-number">${question.n}</span>
      <h4 class="question-prompt">${escapeHtml(question.prompt)}</h4>
    </div>
    <p class="question-ar" lang="ar" dir="rtl">${escapeHtml(question.ar)}</p>
    <div class="answer-list">${options}</div>
    ${feedback}
  </article>`;
}

function renderSection() {
  const section = sections.find((item) => item.id === activeSectionId) ?? sections[0];
  contentElement.setAttribute("role", "tabpanel");
  contentElement.setAttribute("aria-labelledby", `tab-${section.id}`);
  contentElement.innerHTML = `<div class="section-heading">
    <p class="eyebrow">${escapeHtml(section.instructions)}</p>
    <h3>${escapeHtml(section.title)}</h3>
    <p lang="ar" dir="rtl">${escapeHtml(section.arabic)} · ${answeredCount(section)}/${section.questions.length} ${answeredCount(section) === 1 ? "question" : "questions"} answered</p>
  </div>
  ${renderMaterials(section)}
  ${section.questions.map(renderQuestion).join("")}`;
}

function render() {
  renderTabs();
  renderSection();
  renderProgress();
}

function calculateScore() {
  let points = 0;
  let correctCount = 0;
  const breakdown = sections.map((section) => {
    let correct = 0;
    for (const question of section.questions) {
      if (answers.get(question.n) === question.answer) {
        correct += 1;
        correctCount += 1;
        points += section.weight;
      }
    }
    return { section, correct, points: correct * section.weight, total: section.questions.length * section.weight };
  });
  return { points, correctCount, breakdown };
}

function showScore() {
  const { points, correctCount, breakdown } = calculateScore();
  const roundedPoints = Math.round(points * 10) / 10;
  const unanswered = totalQuestions - answers.size;
  const scoreMessage = unanswered > 0
    ? `You’ve answered ${answers.size} of ${totalQuestions}. Keep practicing whenever you like!`
    : points >= 36 ? "Outstanding! You’re wonderfully prepared. رائع، أنتِ مستعدة!"
      : points >= 28 ? "Great effort! Keep reviewing and you’ll shine. عمل رائع!"
        : "Every practice round helps you grow. Try again — you’ve got this! كل محاولة تقرّبك من النجاح.";
  document.querySelector("#score-value").textContent = String(roundedPoints);
  document.querySelector("#score-message").textContent = scoreMessage;
  document.querySelector("#raw-score").textContent = `${correctCount} correct out of ${totalQuestions} questions${unanswered ? ` · ${unanswered} unanswered` : ""}`;
  document.querySelector("#score-breakdown").innerHTML = breakdown.map(({ section, correct, points: sectionPoints, total }) => `
    <div class="score-item"><span>${escapeHtml(section.shortTitle)} · <span lang="ar">${escapeHtml(section.arabic)}</span></span>
    <strong>${correct}/${section.questions.length} · ${sectionPoints}/${total}</strong></div>`).join("");
  document.querySelector("#score-dialog").showModal();
}

tabsElement.addEventListener("click", (event) => {
  const tab = event.target.closest("[data-section]");
  if (!tab) return;
  activeSectionId = tab.dataset.section;
  render();
});

contentElement.addEventListener("click", (event) => {
  const option = event.target.closest("[data-question][data-choice]");
  if (!option) return;
  const questionNumber = Number(option.dataset.question);
  const selectedChoice = Number(option.dataset.choice);
  answers.set(questionNumber, selectedChoice);
  render();
  document.querySelector(`#question-${questionNumber} [data-choice="${selectedChoice}"]`)?.focus({ preventScroll: true });
});

document.querySelector("#restart-button").addEventListener("click", () => {
  answers.clear();
  activeSectionId = sections[0].id;
  render();
  document.querySelector("#review").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#score-button").addEventListener("click", showScore);
document.querySelector("#close-dialog").addEventListener("click", () => document.querySelector("#score-dialog").close());
document.querySelector("#dialog-restart").addEventListener("click", () => {
  document.querySelector("#score-dialog").close();
  answers.clear();
  activeSectionId = sections[0].id;
  render();
  document.querySelector("#review").scrollIntoView({ behavior: "smooth" });
});

render();
