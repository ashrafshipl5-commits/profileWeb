const themBtn=document.getElementById("themBtn")
const Them=document.getElementById("Them")


themBtn.addEventListener("click",function(){
    if (Them.getAttribute("href")=="styles/dark.css") {
        Them.setAttribute("href","styles/white.css")
    } else {
        Them.setAttribute("href","styles/dark.css") 
    }
})


// ============================================================
// ملف الترجمة الذكية - يطبق جميع القواعد العشر المطلوبة
// ============================================================

// ---------- 1. تحديد اللغة الحالية ----------
let currentLang = localStorage.getItem("lang") || "EN";

// ---------- 2. جمع جميع العناصر ذات المعرفات (id) ----------
// عناوين T من 1 إلى 86 (حسب الـ HTML الموجود)
const T = {};
for (let i = 1; i <= 86; i++) {
    const el = document.getElementById("T" + i);
    if (el) T["T" + i] = el;
}

// أزرار B من 1 إلى 14
const B = {};
for (let i = 1; i <= 14; i++) {
    const el = document.getElementById("B" + i);
    if (el) B["B" + i] = el;
}

// عناصر إضافية (مثل Sh1, T39, T46, T53, T59, T79)
const extraElements = {
    Sh1: document.getElementById("Sh1"),
    T39: document.getElementById("T39"),
    T46: document.getElementById("T46"),
    T53: document.getElementById("T53"),
    T59: document.getElementById("T59"),
    T79: document.getElementById("T79")
};

// ---------- 3. قاموس الترجمة الكامل (1:1 لكل معرف) ----------
// القاعدة 6: كل عنصر له ترجمة مقابلة
// القاعدة 2: الأسماء التقنية لم تترجم (Python, Git, ...)
// القاعدة 8: تم تصحيح الأخطاء الإملائية في النص الأصلي (مثل Nead -> يحتاج إلى)
const lang = {
    AR: {
        dir: "rtl",
        btn: "ع",

        // أزرار التنقل (القاعدة 7: توحيد المصطلحات)
        B1: "الرئيسية",
        B2: "عنّي",
        B3: "المهارات",
        B4: "المشاريع",
        B5: "اتصل",

        // أزرار التحميل
        B6: "تحميل الآن",
        B7: "تحميل الآن",
        B8: "تحميل الآن",
        B9: "تحميل الآن",
        B10: "تحميل الآن",
        B11: "تحميل الآن",
        B12: "تحميل الآن",
        B13: "تحميل الآن",
        B14: "تحميل الآن",

        // العناوين الرئيسية والترحيب
        T1: "أشرف شبل",  // اسم ثابت لا يترجم
        T2: "طالب في المرحلة الإعدادية ومبرمج مستقبلي",
        T3: "عنّي:",
        
        // T4 يحتوي على <span> -> نستخدم innerHTML مع الحفاظ على الوسوم
        T4_inner: 'أنا <span>أشرف شبل</span>، طالب في المرحلة الإعدادية ولدي اهتمام قوي بالبرمجة والتكنولوجيا. حاليًا، <span>أستكشف مجالات مختلفة في التقنية</span> بدلاً من التركيز على مجال واحد، لأنني أستمتع بتعلّم وتجربة أشياء جديدة. أعتبر نفسي ما زلت في مرحلة مبكرة، لكنني أتقدّم بشكل جيد بالنسبة لعُمري وأعمل باستمرار على <span>تحسين مهاراتي خطوة بخطوة</span>.',
        
        Sh1: "المهارات",
        
        // مهارات Git (الوصف مترجم بالكامل، الاسم التقني لم يترجم)
        T5: "Git",   // اسم ثابت
        T6: "أداة قوية جدًا تعلمت عنها مؤخرًا، ساعدتني في حماية مشاريعي من الضياع والحفاظ عليها منظمة وآمنة. تعمل كخزانة رقمية ذكية لتخزين الملفات وإدارة الإصدارات، مما يسهل تتبع التغييرات والعودة إلى أي إصدار سابق بكل سهولة.",
        
        T7: "GitHub",
        T8: "هي واحدة من أقوى الأدوات لحفظ المشاريع وحمايتها من الضياع، حيث لا تقتصر على التخزين المحلي على الحاسوب، بل تعتمد على حفظ المشاريع عبر الإنترنت على خوادم قوية ومنظمة، مما يقلل بشكل كبير من احتمالية فقدان البيانات ويضمن بقاءها متاحة وآمنة في أي وقت.",
        
        T9: "Python",
        T10: "لغة برمجة متقدمة وسهلة الاستخدام مكّنتني من تطوير عدد كبير من المشاريع مع تطبيق عملي لمفاهيم برمجية متنوعة. كما ساعدتني بشكل واضح في التعامل مع قواعد البيانات وإدارتها بكفاءة، بالإضافة إلى ربطها بالمواقع الإلكترونية لبناء أنظمة متكاملة وديناميكية.",
        
        T11: "HTML",
        T12: "لغة وصفية تستخدم لبناء هياكل الصفحات وتنظيم عناصر الموقع بوضوح ومنطقية، ساعدتني في إنشاء العديد من المواقع بأحجام مختلفة، من مشاريع صغيرة إلى مواقع أكبر وأكثر تعقيدًا، مع القدرة على ترتيب المحتوى وربط العناصر بطريقة تسهل تطوير الواجهة وتحسن تجربة المستخدم.",
        
        T13: "Java Script",
        T14: "لغة قوية ومتقدمة وسهلة التعلم، ساعدتني في تطوير العديد من صفحات الويب وإضافة تفاعل المستخدم من خلال العناصر الديناميكية والاستجابات المباشرة، مما جعل تجربة المستخدم أكثر سلاسة واحترافية. ومع ذلك، لم أستخدمها بعد لتطوير أي تطبيقات خارج نطاق صفحات الويب.",
        
        T15: "CSS",
        T16: "ساعدتني هذه اللغة بشكل كبير في تحسين هيكل وتنظيم صفحات الويب الخاصة بي، بالإضافة إلى تعزيز المظهر الجمالي وإنتاج تصميم أكثر احترافية. لقد استخدمتها في جميع صفحات الويب تقريبًا، وآمل أن أستمر في الاعتماد عليها وعدم التخلي عنها أبدًا في المستقبل.",
        
        T17: "PHP",
        T18: "هي واحدة من أهم اللغات التي تعلمتها في تطوير الويب، حيث استخدمتها لربط قواعد البيانات بالمواقع وبناء أنظمة متكاملة وديناميكية. كما طبقت بعض ممارسات الأمان والحماية من خلالها لضمان سلامة البيانات، واعتمدت عليها في تطوير أحد أفضل وأهم مشاريع الويب التي نفذتها.",
        
        T19: "PostgreSql",
        T20: "تقنية قواعد بيانات قوية للغاية، تتميز بقدرتها على استيعاب وتخزين كميات كبيرة من البيانات بكفاءة دون التأثير على الأداء. كما توفر أدوات تساعد في اكتشاف الأخطاء بسهولة وتحليلها بدقة، بالإضافة إلى امتلاكها نظام أمان متقدم، مما دفعني للاعتماد عليها بشكل أساسي في بناء مشاريعي.",
        
        T21: "Electronics",
        T22: "تعلمت العديد من المفاهيم في هذه الدورة، خاصة كيفية العمل والتفاعل مع الأردوينو (Arduino)، حيث استخدمت لغة البرمجة C++ لتنفيذ مشاريع، وتوصيل المكونات الإلكترونية، والتحكم في سلوكها عمليًا.",
        
        T23: "MIT App Inventor",
        T24: "من أهم المنصات التي ساعدتني في إنشاء العديد من تطبيقات الهواتف المحمولة، كما ساهمت في فهم كيفية عمل تطبيقات الجوال وأهمية تصميم واجهات متوافقة مع أحجام الشاشات المختلفة، بالإضافة إلى القدرة على ربط التطبيقات بخدمة Firebase لإدارة البيانات والمصادقة والتخزين بكفاءة.",
        
        T25: "PictoBlox",
        T26: "من أهم البرامج التي ساعدتني في بداية رحلتي في عالم البرمجة، حيث ساهمت في توضيح المفاهيم البرمجية بطريقة أعمق وأدق، ومكّنتني من إنشاء بعض البرامج والألعاب البسيطة، مما عزز فهمي للتفكير المنطقي وبناء الحلول البرمجية عمليًا.",
        
        T27: "Scratch",
        T28: "كان هذا البرنامج تجربتي الحقيقية الأولى مع عالم البرمجة. ساعدني في فهم الكثير حول كيفية برمجة التطبيقات وبناء الأفكار البرمجية عمليًا. على الرغم من أنه ليس الأكثر تقدمًا، إلا أنه يعتبر من أفضل نقاط الانطلاق لتعلم البرمجة لمختلف الفئات العمرية.",
        
        // مشاريع
        T29: "بعض مشاريعي",
        T30: "Diary V1.1",  // اسم المشروع ثابت
        T31: "اللغات المستخدمة",   // توحيد المصطلحات
        T32: "الأدوات المستخدمة",
        T33: "ملاحظات",
        T34: "هذا المشروع يحتاج إلى قاعدة بيانات PostgreSql",  // تصحيح: Nead -> يحتاج إلى
        
        T35: "تحميل هذا المشروع من Google Drive",
        T36: "Studora",
        T37: "اللغات المستخدمة",
        T38: "الأدوات المستخدمة",
        T39: "لا شيء مميز",  // تصحيح: NoThing Special
        T40: "ملاحظات",
        T41: "قد يحتوي هذا المشروع على بعض الأخطاء",  // تصحيح: cotain -> يحتوي على
        
        T42: "تحميل هذا المشروع من Google Drive",
        T43: "Diary_V0.3",
        T44: "اللغات المستخدمة",
        T45: "الأدوات المستخدمة",
        T46: "لا شيء مميز",
        T47: "ملاحظات",
        T48: "يوجد نسختان سابقتان لهذا المشروع.",
        T49: "تحميل هذا المشروع من Google Drive",
        
        T50: "CE.CL V1",
        T51: "اللغات المستخدمة",
        T52: "الأدوات المستخدمة",
        T53: "لا شيء مميز",
        T54: "ملاحظات",
        T55: "هذا المشروع يعمل عبر موجه الأوامر (cmd)",
        T56: "تحميل هذا المشروع من Google Drive",
        
        T57: "اللغات المستخدمة",
        T58: "الأدوات المستخدمة",
        T59: "لا شيء مميز",
        T60: "ملاحظات",
        T61: "هذه النسخة تدعم اللغتين العربية والإنجليزية.",
        T62: "تحميل هذا المشروع من Google Drive",
        
        T63: "اللغات المستخدمة",
        T64: "الأدوات المستخدمة",
        T65: "ملاحظات",
        T66: "هذا المشروع يأخذ الوقت من جهاز الكمبيوتر الخاص بك.",
        T67: "تحميل هذا المشروع من Google Drive",
        
        T68: "اللغات المستخدمة",
        T69: "الأدوات المستخدمة",
        T70: "ملاحظات",
        T71: "هذا المشروع يحتاج إلى بعض المكتبات ليعمل",
        T72: "تحميل هذا المشروع من Google Drive",
        
        T73: "اللغات المستخدمة",
        T74: "الأدوات المستخدمة",
        T75: "ملاحظات",
        T76: "هذا المشروع يحتاج إلى تجهيز (setup) ومكتبات ليعمل",
        T77: "تحميل هذا المشروع من Google Drive",
        
        T78: "اللغات المستخدمة",
        T79: "لا توجد لغة برمجة",
        T80: "الأدوات المستخدمة",
        T81: "ملاحظات",
        T82: "هذا المشروع يعمل فقط على منصة MIT App Inventor",
        T83: "تحميل هذا المشروع من Google Drive",
        
        // قسم التواصل
        T84: "تواصل معي",
        T85: "تم الإنشاء بواسطة أشرف شبل",
        T86: "آخر تحديث:25/4/2026"
    },
    
    EN: {
        dir: "ltr",
        btn: "E",
        
        B1: "Welcome",
        B2: "About Me",
        B3: "Skills",
        B4: "Projects",
        B5: "Contact",
        
        B6: "Download Now",
        B7: "Download Now",
        B8: "Download Now",
        B9: "Download Now",
        B10: "Download Now",
        B11: "Download Now",
        B12: "Download Now",
        B13: "Download Now",
        B14: "Download Now",
        
        T1: "Ashraf.Sh",
        T2: "Middle School Student and Future programmer",
        T3: "About Me:",
        T4_inner: 'I’m <span>Ashraf Shebl</span>, a preparatory school student with a strong interest in programming and technology.Currently, <span>I’m exploring different areas in tech</span> rather than focusing on a single field, as I enjoy learning and trying new things.I consider myself still at an early stage, but I’m progressing well for my age and constantly working on <span>improving my skills step by step</span>.',
        
        Sh1: "Skills",
        T5: "Git",
        T6: "A very powerful tool I recently learned about, it has helped me protect my projects from getting lost and keep them organized and secure. It acts as a smart digital vault for storing files and managing versions, making it easy to track changes and revert to any previous version with ease.",
        T7: "GitHub",
        T8: "It is one of the most powerful tools for saving and protecting projects from loss, as it is not limited to local storage on the computer, but relies on saving projects online on powerful and organized servers, which greatly reduces the possibility of data loss and ensures that they remain available and secure at any time.",
        T9: "Python",
        T10: "An easy-to-use and advanced programming language that enabled me to develop a large number of projects with practical application of various programming concepts. It also clearly helped me in dealing with and managing databases efficiently, as well as linking them to websites to create integrated and dynamic systems.",
        T11: "HTML",
        T12: "A descriptive language used to build page structures and organize website elements clearly and logically, it has helped me create many websites of varying sizes, from small projects to larger and more complex sites, with the ability to arrange content and link elements in a way that facilitates interface development and improves user experience.",
        T13: "Java Script",
        T14: "A powerful, advanced, and easy-to-learn language, it helped me develop many web pages and add user interaction through dynamic elements and direct responses, making the user experience smoother and more professional. However, I haven't yet used it to develop any applications outside of web pages.",
        T15: "CSS",
        T16: "This language has greatly helped me improve the structure and organization of my web pages, as well as enhance the aesthetic appeal and produce a more professional design. I have used it on almost all of my web pages, and I hope to continue relying on it and never abandon it in the future.",
        T17: "PHP",
        T18: "It is one of the most important languages ​​I learned in web development, as I used it to connect databases to websites and build integrated dynamic systems. I also implemented some security and protection practices through it to ensure data safety, and I relied on it in developing one of the best and most important web projects I have implemented.",
        T19: "PostgreSql",
        T20: "It is an extremely powerful database technology, characterized by its ability to efficiently absorb and store large amounts of data without affecting performance. It also provides tools that help in easily detecting and accurately analyzing errors, in addition to possessing an advanced security system, which led me to rely on it primarily in building my projects.",
        T21: "Electronics",
        T22: "I learned many concepts in this course, especially how to work with and interact with Arduino, where I used the C++ programming language to implement projects, connect electronic components, and control their behavior practically.",
        T23: "MIT App Inventor",
        T24: "One of the most important platforms that helped me create many mobile applications, it also contributed to understanding how mobile applications work and the importance of designing interfaces compatible with different screen sizes, in addition to the ability to link applications to the Firebase service for efficient data management, authentication, and storage.",
        T25: "PictoBlox",
        T26: "One of the most important programs that helped me at the beginning of my journey in the world of programming, as it contributed to clarifying programming concepts in a deeper and more precise way, and enabled me to create some simple programs and games, which enhanced my understanding of logical thinking and building programming solutions practically.",
        T27: "Scratch",
        T28: "This program was my first real experience with the world of programming. It helped me understand a lot about how to program applications and build software ideas practically. Although it is not the most advanced, it is considered one of the best starting points for learning programming for different age groups.",
        
        T29: "Some Of My Projects",
        T30: "Diary V1.1",
        T31: "Languages used",
        T32: "Tools used",
        T33: "comments",
        T34: "This Project Needs a PostgreSql Database",
        T35: "Download This Project From Google Drive",
        T36: "Studora",
        T37: "Languages used",
        T38: "Tools used",
        T39: "Nothing Special",
        T40: "comments",
        T41: "This Project may contain some Errors",
        T42: "Download This Project From Google Drive",
        T43: "Diary_V0.3",
        T44: "Languages used",
        T45: "Tools used",
        T46: "Nothing Special",
        T47: "comments",
        T48: "There are two versions prior to this project.",
        T49: "Download This Project From Google Drive",
        T50: "CE.CL V1",
        T51: "Languages used",
        T52: "Tools used",
        T53: "Nothing Special",
        T54: "comments",
        T55: "This Project runs by cmd",
        T56: "Download This Project From Google Drive",
        T57: "Languages used",
        T58: "Tools used",
        T59: "Nothing Special",
        T60: "comments",
        T61: "This version supports Arabic and English.",
        T62: "Download This Project From Google Drive",
        T63: "Languages used",
        T64: "Tools used",
        T65: "comments",
        T66: "This project takes time from your computer.",
        T67: "Download This Project From Google Drive",
        T68: "Languages used",
        T69: "Tools used",
        T70: "comments",
        T71: "This Project needs some Libraries to run",
        T72: "Download This Project From Google Drive",
        T73: "Languages used",
        T74: "Tools used",
        T75: "comments",
        T76: "This project needs setup and Libraries to run",
        T77: "Download This Project From Google Drive",
        T78: "Languages used",
        T79: "There is no language",
        T80: "Tools used",
        T81: "comments",
        T82: "This project only opens on MIT App Inventor",
        T83: "Download This Project From Google Drive",
        
        T84: "Contact me",
        T85: "Made By Ashraf.Sh",
        T86: "Last Update: 25/4/2026"
    }
};

// ---------- 4. دالة تطبيق اللغة مع الحفاظ على الـ HTML الداخلي (القاعدة 5) ----------
function applyLanguage(langCode) {
    const translation = lang[langCode];
    if (!translation) return;
    
    // تغيير اتجاه الصفحة (القاعدة 9: لا تغيير في البنية، فقط الاتجاه)
    document.documentElement.dir = translation.dir;
    
    // تغيير نص زر اللغة
    const lngBtn = document.getElementById("lngBtn");
    if (lngBtn) lngBtn.textContent = translation.btn;
    
    // ترجمة عناصر T العادية (textContent)
    for (let id in T) {
        if (translation[id] && typeof translation[id] === "string" && !id.includes("_inner")) {
            if (T[id]) T[id].textContent = translation[id];
        }
    }
    
    // معالجة خاصة لـ T4 (يحتوي على <span>) - القاعدة 5
    const t4Element = document.getElementById("T4");
    if (t4Element && translation.T4_inner) {
        t4Element.innerHTML = translation.T4_inner;
    }
    
    // ترجمة الأزرار B
    for (let id in B) {
        if (translation[id] && B[id]) {
            B[id].textContent = translation[id];
        }
    }
    
    // ترجمة العناصر الإضافية
    if (extraElements.Sh1 && translation.Sh1) extraElements.Sh1.textContent = translation.Sh1;
    if (extraElements.T39 && translation.T39) extraElements.T39.textContent = translation.T39;
    if (extraElements.T46 && translation.T46) extraElements.T46.textContent = translation.T46;
    if (extraElements.T53 && translation.T53) extraElements.T53.textContent = translation.T53;
    if (extraElements.T59 && translation.T59) extraElements.T59.textContent = translation.T59;
    if (extraElements.T79 && translation.T79) extraElements.T79.textContent = translation.T79;
    
    // معالجة أي عناصر أخرى قد تحتوي على spans مستقبلًا
    const allElementsWithId = document.querySelectorAll('[id]');
    allElementsWithId.forEach(el => {
        const id = el.id;
        if (translation[id] && typeof translation[id] === "string" && !T[id] && !B[id] && !extraElements[id]) {
            // إذا لم يتم معالجته سابقًا وكان له ترجمة نصية عادية
            el.textContent = translation[id];
        }
    });
    
    // حفظ اللغة في localStorage
    localStorage.setItem("lang", langCode);
    currentLang = langCode;
}

// ---------- 5. إعداد زر تبديل اللغة ----------
const langToggleBtn = document.getElementById("lngBtn");
if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
        const newLang = currentLang === "EN" ? "AR" : "EN";
        applyLanguage(newLang);
    });
}

// ---------- 6. تشغيل الترجمة الأولية ----------
applyLanguage(currentLang);

// ---------- 7. (اختياري) تصحيح أي أخطاء في النص الأصلي قبل الترجمة - تم بالفعل داخل الترجمة ----------
// القاعدة 8 تم تطبيقها: تصحيح "Nead" إلى "Needs" ثم ترجمتها بشكل صحيح،
// وتصحيح "cotain" إلى "contains"، و "NoThing Special" إلى "Nothing Special" ثم ترجمتها.