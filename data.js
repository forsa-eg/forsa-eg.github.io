/* ============================================================
   بيانات فرص — كل الفرص اللي على الموقع موجودة هنا وبس.
   عشان تضيف فرصة: انسخ القالب اللي تحت، حطه قبل آخر سطر، وغيّر القيم.
   الفرص بتظهر بالأحدث الأول، يعني الفرصة اللي تحت خالص هي اللي بتظهر فوق.

   قالب فرصة واحدة (انسخ من { لـ }):
{
 "id": "english-name-2027",
 "kind": "comp",
 "mode": "offline",
 "field": "med",
 "title": {"ar": "اسم الفرصة بالعربي", "en": "Opportunity name in English"},
 "org": {"ar": "الجهة المنظمة", "en": "Organiser"},
 "place": {"ar": "المكان", "en": "Place"},
 "when": {"ar": "الموعد", "en": "When"},
 "deadline": "2027-01-31",
 "apply": "https://example.com/apply",
 "official": "https://example.com",
 "eligibility": {"ar": "الشروط", "en": "Eligibility"},
 "note": {"ar": "ملاحظة قصيرة", "en": "Short note"}
}

   معنى كل خانة باختصار:
   id: اسم إنجليزي قصير للحالة، حروف صغيرة وأرقام وشُرَط بس، وميتكررش.
   kind: نوع الفرصة: conf مؤتمر / course كورس / event فعالية / comp مسابقة / volunteer تطوع / online أونلاين.
   mode: offline جوه مصر / online أونلاين / hybrid الاتنين.
   field: المجال: med طبي / eng هندسي / ai ذكاء اصطناعي / biz ريادة أعمال / other أخرى.
   title و org و place و when و eligibility و note: كل واحدة بالعربي (ar) والإنجليزي (en).
   deadline: آخر ميعاد بصيغة 2027-01-31، أو null لو مفيش ميعاد.
   apply: لينك التقديم. official: الموقع الرسمي.
   كل فرصة بينها وبين اللي بعدها سطر فيه ===
   لو فرصة فيها غلط، الموقع بيتخطاها وبيكمّل الباقي عادي.
   ============================================================ */
var DATA_TEXT = String.raw`
{
 "id": "isf-peds-hack",
 "kind": "comp",
 "mode": "offline",
 "field": "med",
 "title": {
  "ar": "هاكاثون ابتكارات جراحة الأطفال 2027",
  "en": "Pediatric Surgery Innovation Hackathon 2027"
 },
 "org": {
  "ar": "صندوق رعاية المبتكرين والنوابغ (ISF) مع المؤسسة العلاجية بوزارة الصحة",
  "en": "Innovators Support Fund (ISF) with the Therapeutic Institution at the Ministry of Health"
 },
 "place": {
  "ar": "أكاديمية الأميرة فاطمة، القاهرة",
  "en": "Princess Fatima Academy, Cairo"
 },
 "when": {
  "ar": "النهائيات يومي 14 و15 يناير 2027",
  "en": "Finals on 14 and 15 January 2027"
 },
 "deadline": "2026-12-15",
 "apply": "https://innovators.isf.gov.eg/c0p8r/program/pediatric-surgery-innovation-hackathon-2027",
 "official": "https://innovators.isf.gov.eg/",
 "eligibility": {
  "ar": "طالب أو باحث أو متخصص في الطب أو العلوم أو التكنولوجيا أو ريادة الأعمال. فردي أو فريق.",
  "en": "A student, researcher or specialist in medicine, science, technology or entrepreneurship. Individually or as a team."
 },
 "note": {
  "ar": "التقديم من صفحة البرنامج بعد إنشاء حساب على منصة الصندوق.",
  "en": "Apply from the programme page after creating an account on the fund platform."
 }
}
===
{
 "id": "nti-ai-ambassadors",
 "kind": "course",
 "mode": "online",
 "field": "ai",
 "title": {
  "ar": "برنامج سفراء الذكاء الاصطناعي، المستوى الأساسي",
  "en": "AI Ambassadors Programme, basic level"
 },
 "org": {
  "ar": "المعهد القومي للاتصالات (NTI) مع مهندسون من أجل مصر المستدامة",
  "en": "National Telecommunication Institute (NTI) with Engineers for a Sustainable Egypt"
 },
 "place": {
  "ar": "أونلاين بالكامل",
  "en": "Fully online"
 },
 "when": {
  "ar": "36 ساعة تدريب + 4 ساعات مشروع عملي",
  "en": "36 training hours plus 4 hours of project work"
 },
 "deadline": "2026-12-15",
 "apply": "https://www.nti.sci.eg/ai-ambassadors/",
 "official": "https://www.nti.sci.eg/ai-ambassadors/",
 "eligibility": {
  "ar": "لغير المتخصصين: طلاب جامعات، عاملين في القطاعين الحكومي والخاص، وأي حد مهتم.",
  "en": "For non-specialists: university students, public and private sector staff, and anyone interested."
 },
 "note": {
  "ar": "التسجيل في الدفعة الجديدة قافل 15 ديسمبر. البرنامج مجاني وشهادته من المعهد.",
  "en": "Registration for the new cohort closes 15 December. The programme is free and the certificate comes from the institute."
 }
}
===
{
 "id": "mof-ai-hack",
 "kind": "comp",
 "mode": "offline",
 "field": "ai",
 "title": {
  "ar": "هاكاثون الذكاء الاصطناعي في المالية العامة",
  "en": "AI in Public Finance Hackathon"
 },
 "org": {
  "ar": "وزارة المالية مع وزارة الاتصالات وإيتيدا",
  "en": "Ministry of Finance with the Ministry of Communications and ITIDA"
 },
 "place": {
  "ar": "مصر، التفاصيل على موقع المسابقة",
  "en": "Egypt. Details on the competition site"
 },
 "when": {
  "ar": "المواعيد التفصيلية على موقع المسابقة",
  "en": "Detailed dates on the competition site"
 },
 "deadline": "2026-12-17",
 "apply": "https://impacthackathon.itida.gov.eg/",
 "official": "https://impacthackathon.itida.gov.eg/",
 "eligibility": {
  "ar": "شركات ناشئة مسجلة قانونيًا في مصر تأسست بعد 2019، أو فرق محترفين من 3 إلى 5 أفراد.",
  "en": "Startups legally registered in Egypt and founded after 2019, or professional teams of 3 to 5 people."
 },
 "note": {
  "ar": "التسجيل قافل 17 ديسمبر. في جوائز مالية وفرصة تنفيذ الحل مع الوزارة.",
  "en": "Registration closes 17 December. There are cash prizes and a chance to implement the solution with the ministry."
 }
}
===
{
 "id": "claude-cairo",
 "kind": "event",
 "mode": "offline",
 "field": "ai",
 "title": {
  "ar": "Cairo | Claude for Everyone",
  "en": "Cairo | Claude for Everyone"
 },
 "org": {
  "ar": "مجتمع Claude مصر",
  "en": "Claude Community Egypt"
 },
 "place": {
  "ar": "القاهرة، العنوان بيتبعت للمقبولين بس",
  "en": "Cairo. The address goes to approved guests only"
 },
 "when": {
  "ar": "الجمعة 25 ديسمبر 2026، من 2 لـ6 العصر",
  "en": "Friday 25 December 2026, 2 to 6 pm"
 },
 "deadline": null,
 "startsOn": "2026-12-25",
 "apply": "https://luma.com/claude-cairo-1",
 "official": "https://claudeegypt.com",
 "eligibility": {
  "ar": "مجاني ومفتوح لأي حد بيستخدم Claude أو عايز يبدأ. مفيش كود مطلوب.",
  "en": "Free and open to anyone who uses Claude or wants to start. No coding needed."
 },
 "note": {
  "ar": "التسجيل بالموافقة، والأماكن محدودة. لازم تكتب كل بياناتك عشان الموافقة.",
  "en": "Registration needs approval and places are limited. Fill in every field to be approved."
 }
}
===
{
 "id": "bu-tourism-hack",
 "kind": "comp",
 "mode": "offline",
 "field": "eng",
 "title": {
  "ar": "هاكاثون السياحة الذكية والتراث الثقافي 2027",
  "en": "Smart Tourism and Cultural Heritage Hackathon 2027"
 },
 "org": {
  "ar": "جامعة بنها مع وزارة التعليم العالي والبحث العلمي",
  "en": "Benha University with the Ministry of Higher Education and Scientific Research"
 },
 "place": {
  "ar": "جامعة بنها",
  "en": "Benha University"
 },
 "when": {
  "ar": "فبراير 2027",
  "en": "February 2027"
 },
 "deadline": "2026-12-31",
 "apply": "https://mail.hackathon.bu.edu.eg/en/register",
 "official": "https://bu.edu.eg/BUNews/31119",
 "eligibility": {
  "ar": "فرق من فردين لخمسة أفراد.",
  "en": "Teams of 2 to 5 people."
 },
 "note": {
  "ar": "الإصدار السادس. المسارات: سياحة الواقع الافتراضي، التذاكر الذكية، رقمنة التراث، وتحليلات بيانات السياحة.",
  "en": "Sixth edition. Tracks include virtual and augmented reality tourism, smart ticketing, digitising heritage, and tourism data analytics."
 }
}
===
{
 "id": "aaic-2027",
 "kind": "conf",
 "mode": "hybrid",
 "field": "med",
 "title": {
  "ar": "AAIC Neuroscience Next 2027",
  "en": "AAIC Neuroscience Next 2027"
 },
 "org": {
  "ar": "جمعية الزهايمر (Alzheimer's Association)",
  "en": "Alzheimer's Association"
 },
 "place": {
  "ar": "أونلاين، أو حضور في فرع القاهرة بالجامعة الأمريكية",
  "en": "Online, or in person at the Cairo hub at AUC"
 },
 "when": {
  "ar": "من 15 إلى 18 فبراير 2027",
  "en": "15 to 18 February 2027"
 },
 "deadline": null,
 "startsOn": "2027-02-15",
 "apply": "https://www.alz.org/neurosciencenext",
 "official": "https://www.alz.org/neurosciencenext",
 "contact": {
  "ar": "AAICnn@alz.org",
  "en": "AAICnn@alz.org"
 },
 "eligibility": {
  "ar": "مفتوح لطلاب وباحثين في أول الطريق. الحضور مجاني بالكامل.",
  "en": "Open to students and early-career researchers. Free to attend."
 },
 "note": {
  "ar": "لو عايز تحضر في القاهرة: سجّل في المؤتمر الأول، وبعدها بيوصلك إيميل لتسجيل فرع القاهرة.",
  "en": "To attend in Cairo, register for the conference first. You then get an email to register for the Cairo hub."
 }
}
===
{
 "id": "innovest-forum-2027",
 "kind": "conf",
 "mode": "offline",
 "field": "biz",
 "title": {
  "ar": "منتدى الابتكار والاستثمار العربي 2027، النسخة الخامسة",
  "en": "Arab Innovation and Investment Forum 2027, fifth edition"
 },
 "org": {
  "ar": "إنوفست القابضة",
  "en": "Innovest Holding"
 },
 "place": {
  "ar": "القاهرة: جامعة الدول العربية ومركز القاهرة الدولي للمؤتمرات",
  "en": "Cairo: Arab League headquarters and Cairo International Convention Centre"
 },
 "when": {
  "ar": "من 11 إلى 13 يناير 2027",
  "en": "11 to 13 January 2027"
 },
 "deadline": null,
 "startsOn": "2027-01-11",
 "apply": "https://www.innovest-holding.com/forum/registration",
 "official": "https://www.innovest-arab.com",
 "contact": {
  "ar": "info@innovest-arab.com، ‎+201000820029",
  "en": "info@innovest-arab.com, +201000820029"
 },
 "note": {
  "ar": "التسجيل على الموقع بيوصلك بتفاصيل الحضور. المنتدى تحت رعاية وزارة الشباب والرياضة.",
  "en": "Registering on the site gets you the attendance details. The forum is held under the patronage of the Ministry of Youth and Sports."
 }
}
===
{
 "id": "itida-gigs",
 "kind": "course",
 "mode": "hybrid",
 "field": "biz",
 "title": {
  "ar": "ITIDA Gigs، الدفعة الثانية",
  "en": "ITIDA Gigs, second cohort"
 },
 "org": {
  "ar": "إيتيدا (ITIDA) مع Sprints",
  "en": "ITIDA with Sprints"
 },
 "place": {
  "ar": "أونلاين + ورش حضورية في مراكز كريتيفا",
  "en": "Online plus in-person workshops at Creativa hubs"
 },
 "when": {
  "ar": "3 شهور: 12 ويبينار و6 ورش و10 ساعات أسبوعيًا",
  "en": "3 months: 12 webinars, 6 workshops, 10 hours a week"
 },
 "deadline": null,
 "apply": "https://sprints.ai/en-us/itida-gigs/apply",
 "official": "https://itida.gov.eg/Arabic/Programs/itida-gigs-freelancing-program/Pages/default.aspx",
 "contact": {
  "ar": "itidagigs@itida.gov.eg",
  "en": "itidagigs@itida.gov.eg"
 },
 "eligibility": {
  "ar": "إنجليزي B1 على الأقل، ودخل من العمل الحر أقل من 1200 دولار في آخر 12 شهر. البرنامج ممول بالكامل.",
  "en": "English at B1 or above, and freelance income under 1,200 USD in the last 12 months. Fully funded."
 }
}
===
{
 "id": "fao-elearning",
 "kind": "course",
 "mode": "online",
 "field": "med",
 "title": {
  "ar": "أكاديمية التعلم الإلكتروني لمنظمة الأغذية والزراعة",
  "en": "FAO elearning Academy"
 },
 "org": {
  "ar": "منظمة الأغذية والزراعة للأمم المتحدة (FAO)",
  "en": "Food and Agriculture Organization of the United Nations (FAO)"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "كورسات قصيرة، من ساعة لعدة ساعات",
  "en": "Short courses, from one hour to several"
 },
 "deadline": null,
 "apply": "https://elearning.fao.org/",
 "official": "https://elearning.fao.org/",
 "note": {
  "ar": "كورسات مجانية متعددة اللغات، ومنها صحة الحيوان والأمن الحيوي. راجع شروط الشهادة في صفحة كل كورس.",
  "en": "Free multilingual courses, including animal health and biosecurity. Check the certificate terms on each course page."
 }
}
===
{
 "id": "openwho",
 "kind": "course",
 "mode": "online",
 "field": "med",
 "title": {
  "ar": "OpenWHO، مواد منظمة الصحة العالمية",
  "en": "OpenWHO, World Health Organization materials"
 },
 "org": {
  "ar": "منظمة الصحة العالمية (WHO)",
  "en": "World Health Organization (WHO)"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح في أي وقت",
  "en": "Open any time"
 },
 "deadline": null,
 "apply": "https://openwho.org/",
 "official": "https://openwho.org/",
 "note": {
  "ar": "مفتوح من غير تسجيل، ومواده عن الطوارئ الصحية والأوبئة. مفيش شهادة.",
  "en": "Open without registration. The material covers health emergencies and outbreaks. No certificate."
 }
}
===
{
 "id": "egypt-fwd",
 "kind": "course",
 "mode": "online",
 "field": "eng",
 "title": {
  "ar": "مستقبلنا رقمي FWD 2.0",
  "en": "Egypt FWD 2.0"
 },
 "org": {
  "ar": "إيتيدا (ITIDA)، وزارة الاتصالات وتكنولوجيا المعلومات",
  "en": "ITIDA, Ministry of Communications and Information Technology"
 },
 "place": {
  "ar": "أونلاين",
  "en": "Online"
 },
 "when": {
  "ar": "مبادرة مدتها 18 شهر بمنح متعددة",
  "en": "An 18-month initiative with several scholarships"
 },
 "deadline": null,
 "apply": "https://itida.gov.eg/Arabic/Programs/future-work-is-digital/Pages/default.aspx",
 "official": "https://itida.gov.eg/Arabic/Programs/future-work-is-digital/Pages/default.aspx",
 "note": {
  "ar": "منح دراسية على مسارات Udacity مع مشاريع ومراجعة من خبراء وندوات دعم.",
  "en": "Scholarships on Udacity tracks, with projects, expert review and support webinars."
 }
}
===
{
 "id": "openlearn",
 "kind": "course",
 "mode": "online",
 "field": "eng",
 "title": {
  "ar": "OpenLearn، كورسات الجامعة المفتوحة",
  "en": "OpenLearn, free courses from The Open University"
 },
 "org": {
  "ar": "الجامعة المفتوحة (The Open University)، بريطانيا",
  "en": "The Open University, UK"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح في أي وقت",
  "en": "Open any time"
 },
 "deadline": null,
 "apply": "https://www.open.edu/openlearn/free-courses",
 "official": "https://www.open.edu/openlearn/free-courses",
 "note": {
  "ar": "مئات الكورسات المجانية، أكبرها في العلوم والرياضيات والتكنولوجيا، وبعضها بشارة رقمية. الكورسات بالإنجليزية.",
  "en": "Hundreds of free courses, the largest group in science, maths and technology, and some carry a digital badge. The courses are in English."
 }
}
===
{
 "id": "hult-prize-2027",
 "kind": "comp",
 "mode": "online",
 "field": "biz",
 "title": {
  "ar": "Hult Prize 2027",
  "en": "Hult Prize 2027"
 },
 "org": {
  "ar": "Hult Prize Foundation",
  "en": "Hult Prize Foundation"
 },
 "place": {
  "ar": "أونلاين، ومراحل محلية في جامعات",
  "en": "Online, with local rounds at universities"
 },
 "when": {
  "ar": "مرحلة التصفيات حتى 28 فبراير 2027",
  "en": "Qualifiers stage runs to 28 February 2027"
 },
 "deadline": "2027-02-28",
 "apply": "https://www.hultprize.org/en/register",
 "official": "https://www.hultprize.org/",
 "eligibility": {
  "ar": "فرق من 2 إلى 4 أعضاء مسجلين في جامعة، وكل الأعضاء 18 سنة على الأقل بحلول 28 فبراير 2027.",
  "en": "Teams of 2 to 4 members enrolled at a university. Every member must be 18 or older by 28 February 2027."
 },
 "note": {
  "ar": "أكبر مسابقة شركات ناشئة للطلاب في العالم. التسجيل مجاني.",
  "en": "The largest student startup competition in the world. Registration is free."
 }
}
===
{
 "id": "pgday-egypt-2027",
 "kind": "event",
 "mode": "offline",
 "field": "eng",
 "title": {
  "ar": "PgDay Egypt 2027",
  "en": "PgDay Egypt 2027"
 },
 "org": {
  "ar": "PostgreSQL Egypt",
  "en": "PostgreSQL Egypt"
 },
 "place": {
  "ar": "مكتب Incorta في القاهرة الجديدة",
  "en": "Incorta office, New Cairo"
 },
 "when": {
  "ar": "السبت 30 يناير 2027",
  "en": "Saturday 30 January 2027"
 },
 "deadline": null,
 "startsOn": "2027-01-30",
 "apply": "https://2027.pgegypt.org/register",
 "official": "https://2027.pgegypt.org/",
 "contact": {
  "ar": "contact@pgegypt.org",
  "en": "contact@pgegypt.org"
 },
 "note": {
  "ar": "الحضور مجاني، والمقاعد محدودة بالمكان. التأكيد بيوصلك بإيميل فيه QR.",
  "en": "Free to attend and seats are limited by the venue. Confirmation arrives by email with a QR code."
 }
}
===
{
 "id": "innovest-volunteer",
 "kind": "volunteer",
 "mode": "offline",
 "field": "biz",
 "title": {
  "ar": "التطوع في منتدى الابتكار والاستثمار العربي 2027",
  "en": "Volunteering at the Arab Innovation and Investment Forum 2027"
 },
 "org": {
  "ar": "إنوفست القابضة",
  "en": "Innovest Holding"
 },
 "place": {
  "ar": "القاهرة: جامعة الدول العربية ومركز القاهرة الدولي للمؤتمرات",
  "en": "Cairo: Arab League headquarters and Cairo International Convention Centre"
 },
 "when": {
  "ar": "من 11 إلى 13 يناير 2027",
  "en": "11 to 13 January 2027"
 },
 "deadline": null,
 "startsOn": "2027-01-11",
 "apply": "https://www.innovest-holding.com/forum/registration",
 "official": "https://www.innovest-arab.com",
 "contact": {
  "ar": "info@innovest-arab.com، ‎+201000820029",
  "en": "info@innovest-arab.com, +201000820029"
 },
 "eligibility": {
  "ar": "من 18 سنة وأكثر.",
  "en": "18 and older."
 },
 "note": {
  "ar": "شهادة تطوع معتمدة، وتدريب تأهيلي قبل الفعالية، ومجالات: الاستقبال، تنظيم الجلسات، المعرض، الإعلام، والدعم اللوجستي.",
  "en": "An accredited volunteering certificate, a preparation training before the event, and roles in reception, session management, the exhibition, media and logistics."
 }
}
===
{
 "id": "red-crescent",
 "kind": "volunteer",
 "mode": "offline",
 "field": "med",
 "title": {
  "ar": "التطوع في الهلال الأحمر المصري",
  "en": "Volunteering with the Egyptian Red Crescent"
 },
 "org": {
  "ar": "الهلال الأحمر المصري",
  "en": "Egyptian Red Crescent"
 },
 "place": {
  "ar": "فرع في كل محافظة، أو عبر الإنترنت",
  "en": "A branch in every governorate, or online"
 },
 "when": {
  "ar": "مستمر",
  "en": "Ongoing"
 },
 "deadline": null,
 "apply": "https://ercvolunteers.org/",
 "official": "https://egyptianrc.org/ar/volunteer",
 "eligibility": {
  "ar": "16 سنة أو أكثر. مفيش شرط تخصص دراسي.",
  "en": "16 or older. No specific field of study required."
 },
 "note": {
  "ar": "شهادة تطوع معترف بها في معظم الدول، ومنصة تدريب للمتطوعين. التسجيل من النظام الإلكتروني للتطوع.",
  "en": "A volunteering certificate recognised in most countries, plus a training platform for volunteers. Register through the online volunteering system."
 }
}
===
{
 "id": "inspire-2027",
 "kind": "online",
 "mode": "online",
 "field": "ai",
 "title": {
  "ar": "Inspire 2027، مؤتمر أونلاين مجاني",
  "en": "Inspire 2027, free online conference"
 },
 "org": {
  "ar": "TranslaStars",
  "en": "TranslaStars"
 },
 "place": {
  "ar": "أونلاين",
  "en": "Online"
 },
 "when": {
  "ar": "يومي 23 و24 فبراير 2027",
  "en": "23 and 24 February 2027"
 },
 "deadline": null,
 "startsOn": "2027-02-23",
 "apply": "https://inspire.translastars.com/",
 "official": "https://inspire.translastars.com/",
 "note": {
  "ar": "مجاني بالكامل من غير تذكرة، وكل الجلسات بتتسجل. اليوم الأول مفتوح لأي حد عايز يقدم.",
  "en": "Completely free with no ticket, and every session is recorded. Day one is open to anyone who wants to present."
 }
}
===
{
 "id": "aou-ai-hackathon",
 "kind": "comp",
 "mode": "offline",
 "field": "ai",
 "title": {
  "ar": "AI Hackathon 2026، جامعة الشرق الأوسط للعلوم",
  "en": "AI Hackathon 2026, Arab Open University"
 },
 "org": {
  "ar": "Arab Open University (AOU)، فرع مصر",
  "en": "Arab Open University (AOU), Egypt"
 },
 "place": {
  "ar": "مدينة الشروق، القاهرة",
  "en": "El-Shorouk City, Cairo"
 },
 "when": {
  "ar": "ضمن AI Summit 2026",
  "en": "Part of AI Summit 2026"
 },
 "deadline": "2026-12-03",
 "apply": "https://www.aou.edu.eg/media/pages/news-item.aspx?iid=72",
 "official": "https://www.aou.edu.eg/media/pages/news-item.aspx?iid=72",
 "contact": {
  "ar": "info@aou.edu.eg، ‎+20226890500",
  "en": "info@aou.edu.eg, +20226890500"
 },
 "eligibility": {
  "ar": "طلاب جامعات، فرق من 3 لـ5 أعضاء. الدخول مجاني.",
  "en": "University students, teams of 3 to 5. Free to enter."
 },
 "note": {
  "ar": "جوائز بقيمة 10 آلاف دولار. التسجيل اتقفل 3 ديسمبر 2026.",
  "en": "Prizes worth 10,000 USD. Registration closed on 3 December 2026."
 }
}
===
{
 "id": "nrp-university",
 "kind": "comp",
 "mode": "offline",
 "field": "other",
 "title": {
  "ar": "الجامعي المثقف، المشروع الوطني للقراءة",
  "en": "National Reading Programme, University Reader track"
 },
 "org": {
  "ar": "المشروع الوطني للقراءة مع وزارة التعليم العالي والبحث العلمي",
  "en": "National Reading Programme with the Ministry of Higher Education and Scientific Research"
 },
 "place": {
  "ar": "على مستوى الجمهورية",
  "en": "Nationwide in Egypt"
 },
 "when": {
  "ar": "الموسم السادس 2026/2027",
  "en": "Sixth season, 2026/2027"
 },
 "deadline": null,
 "apply": "https://readingapp.nationalreadingprogramme.com/university-student-register",
 "official": "https://nationalreadingprogramme.com/",
 "eligibility": {
  "ar": "طلبة الجامعات والمعاهد المصرية. المستوى الفضي: 30 كتاب في 5 مجالات على الأقل.",
  "en": "Students at Egyptian universities and institutes. Silver level: 30 books across at least 5 fields."
 },
 "note": {
  "ar": "جوائز المستوى الفضي من 25 ألف جنيه لحد 250 ألف جنيه للفائز الأول على الجمهورية.",
  "en": "Silver level prizes run from 25,000 EGP up to 250,000 EGP for the national first place."
 }
}
===
{
 "id": "shabab-mostadam",
 "kind": "volunteer",
 "mode": "offline",
 "field": "other",
 "title": {
  "ar": "شباب مستدام، فتح باب التطوع",
  "en": "Shabab Mostadam volunteering"
 },
 "org": {
  "ar": "شباب مستدام، تحت رعاية وزارة الشباب والرياضة",
  "en": "Shabab Mostadam, under the patronage of the Ministry of Youth and Sports"
 },
 "place": {
  "ar": "فروع في المحافظات، أو الديوان العام",
  "en": "Branches in the governorates, or the head office"
 },
 "when": {
  "ar": "مستمر",
  "en": "Ongoing"
 },
 "deadline": null,
 "apply": "https://shababmostadam.org/join",
 "official": "https://shababmostadam.org/",
 "eligibility": {
  "ar": "تختار القسم: موارد بشرية، علاقات عامة وشراكات، وغيره.",
  "en": "You pick a department: HR, public relations and partnerships, and others."
 },
 "note": {
  "ar": "الفورم بيطلب صورة شخصية، والسيرة الذاتية اختيارية.",
  "en": "The form asks for a photo. A CV is optional."
 }
}
===
{
 "id": "unv-online",
 "kind": "volunteer",
 "mode": "online",
 "field": "other",
 "title": {
  "ar": "التطوع أونلاين مع الأمم المتحدة",
  "en": "Online volunteering with the United Nations"
 },
 "org": {
  "ar": "برنامج الأمم المتحدة للمتطوعين (UNV)",
  "en": "United Nations Volunteers (UNV)"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مهام مفتوحة طول السنة",
  "en": "Assignments open all year"
 },
 "deadline": null,
 "apply": "https://app.unv.org/opportunities?type=online",
 "official": "https://www.unv.org/become-online-volunteer",
 "note": {
  "ar": "تسجل بروفايل على منصة UVP، وبعدها تقدم على المهام المتاحة. مفتوح لأي حد في أي دولة.",
  "en": "Register a profile on the UVP platform, then apply to open assignments. Open to anyone in any country."
 }
}
===
{
 "id": "teachingenglish-2027",
 "kind": "online",
 "mode": "online",
 "field": "other",
 "title": {
  "ar": "TeachingEnglish Online Conference 2027",
  "en": "TeachingEnglish Online Conference 2027"
 },
 "org": {
  "ar": "British Council، TeachingEnglish",
  "en": "British Council, TeachingEnglish"
 },
 "place": {
  "ar": "أونلاين",
  "en": "Online"
 },
 "when": {
  "ar": "من 28 إلى 30 يناير 2027",
  "en": "28 to 30 January 2027"
 },
 "deadline": null,
 "startsOn": "2027-01-28",
 "apply": "https://www.teachingenglish.org.uk/teachers/webinars/teachingenglish-online-conference-2027",
 "official": "https://www.teachingenglish.org.uk/teachers/webinars/teachingenglish-online-conference-2027",
 "note": {
  "ar": "كل يوم له رابط تسجيل لوحده. وفيه بث مباشر من غير تسجيل على فيسبوك ويوتيوب.",
  "en": "Each day has its own registration link. There is also a live stream with no registration on Facebook and YouTube."
 }
}
===
{
 "id": "auc-science-slam",
 "kind": "comp",
 "mode": "offline",
 "field": "other",
 "title": {
  "ar": "Science Slam، الجامعة الأمريكية بالقاهرة",
  "en": "Science Slam at the American University in Cairo"
 },
 "org": {
  "ar": "الجامعة الأمريكية بالقاهرة (AUC)",
  "en": "The American University in Cairo (AUC)"
 },
 "place": {
  "ar": "القاهرة، حرم الجامعة الأمريكية بالقاهرة الجديدة",
  "en": "Cairo, AUC New Cairo campus"
 },
 "when": {
  "ar": "21 مارس 2027، من 12 لـ2 الضهر",
  "en": "21 March 2027, 12 to 2 pm"
 },
 "deadline": "2026-12-12",
 "startsOn": "2027-03-21",
 "apply": "https://www.aucegypt.edu/research/convention/science-slam",
 "official": "https://www.aucegypt.edu/research/convention/science-slam",
 "eligibility": {
  "ar": "طلاب بكالوريوس ودراسات عليا من أي تخصص، فردي أو فريق.",
  "en": "Undergraduate and postgraduate students from any discipline, alone or in a team."
 },
 "note": {
  "ar": "جوائز 15 و13 و10 آلاف جنيه. التقديم المبكر للمقترحات اتقفل 12 ديسمبر 2026، راجع الصفحة لو فيه موعد تاني.",
  "en": "Prizes of 15,000, 13,000 and 10,000 EGP. Early proposal submission closed on 12 December 2026. Check the page for a later round."
 }
}
===
{
 "id": "isf-graduation-projects",
 "kind": "comp",
 "mode": "offline",
 "field": "eng",
 "title": {
  "ar": "مبادرة دعم مشروعات التخرج الابتكارية 2026/2027",
  "en": "Innovative Graduation Projects Support 2026/2027"
 },
 "org": {
  "ar": "صندوق رعاية المبتكرين والنوابغ (ISF)",
  "en": "Innovators Support Fund (ISF)"
 },
 "place": {
  "ar": "على مستوى الجامعات المصرية",
  "en": "Across Egyptian universities"
 },
 "when": {
  "ar": "التقديم من 1 إلى 20 ديسمبر 2026",
  "en": "Applications from 1 to 20 December 2026"
 },
 "deadline": "2026-12-20",
 "apply": "https://innovators.isf.gov.eg/ag52n/program/graduationprojects",
 "official": "https://innovators.isf.gov.eg/ag52n/program/graduationprojects",
 "eligibility": {
  "ar": "مشروع تخرج معتمد، طلاب في السنة النهائية، ومشرف أكاديمي معتمد. فرق متعددة التخصصات.",
  "en": "An approved graduation project, final-year students, and an approved academic supervisor. Multidisciplinary teams."
 },
 "note": {
  "ar": "دعم فني ومعملي وربط بالصناعة، وحماية للمشروعات القابلة للتسجيل كملكية فكرية. التقديم على منصة الصندوق بعد إنشاء حساب.",
  "en": "Technical and lab support, links with industry, and protection for projects that can be registered as intellectual property. Apply on the fund platform after creating an account."
 }
}
===
{
 "id": "rally-egypt-2027",
 "kind": "comp",
 "mode": "hybrid",
 "field": "biz",
 "title": {
  "ar": "Rally Egypt 2027، مسابقة ريادة الأعمال للطلاب العرب",
  "en": "Rally Egypt 2027, entrepreneurship competition for Arab students"
 },
 "org": {
  "ar": "الأكاديمية العربية للعلوم والتكنولوجيا والنقل البحري (AAST)، مركز ريادة الأعمال",
  "en": "AAST Entrepreneurship Center"
 },
 "place": {
  "ar": "تصفيات أونلاين ونهائيات في مصر",
  "en": "Online rounds, finals in Egypt"
 },
 "when": {
  "ar": "التقديم مفتوح لآخر يناير 2027",
  "en": "Applications open until 31 January 2027"
 },
 "deadline": "2027-01-31",
 "apply": "https://entrepreneurshiprally.com/apply-now/",
 "official": "https://entrepreneurshiprally.com/",
 "eligibility": {
  "ar": "فرق من فرد لخمسة أفراد، السن من 18 لـ30 سنة، طلاب أو خريجين، و50% على الأقل من الفريق مسجلين في جامعة عربية بإثبات قيد. مطلوب خطة عمل.",
  "en": "Teams of one to five, ages 18 to 30, undergraduates or postgraduates, with at least 50% of the team enrolled at an Arab university and proof of enrolment. A business plan is required."
 },
 "note": {
  "ar": "التقديم من صفحة Apply now على الموقع الرسمي.",
  "en": "Apply through the Apply now page on the official site."
 }
}
===
{
 "id": "bu-smart-tourism-2027",
 "kind": "comp",
 "mode": "offline",
 "field": "ai",
 "title": {
  "ar": "هاكاثون السياحة الذكية والتراث الثقافي 2027",
  "en": "Smart Tourism and Cultural Heritage Hackathon 2027"
 },
 "org": {
  "ar": "جامعة بنها مع وزارة التعليم العالي والبحث العلمي",
  "en": "Benha University with the Ministry of Higher Education and Scientific Research"
 },
 "place": {
  "ar": "جامعة بنها، القليوبية",
  "en": "Benha University, Qalyubia"
 },
 "when": {
  "ar": "الهاكاثون في فبراير 2027، والتسجيل من 1 إلى 31 ديسمبر 2026",
  "en": "Hackathon in February 2027; registration 1 to 31 December 2026"
 },
 "deadline": "2026-12-31",
 "apply": "https://hackathon.bu.edu.eg",
 "official": "https://www.fsed.bu.edu.eg/item/2960-2027",
 "eligibility": {
  "ar": "طلاب الجامعات والمعاهد المصرية، فرق من فردين إلى 5 أفراد",
  "en": "Students of Egyptian universities and institutes, teams of 2 to 5"
 },
 "note": {
  "ar": "الإصدار السادس، ومسارات الهاكاثون: السياحة بالواقع الافتراضي والمعزز، تطبيقات السفر الذكية، تخصيص تجربة السائح، أنظمة التذاكر الذكية، رقمنة التراث بالذكاء الاصطناعي، وتحليلات بيانات السياحة.",
  "en": "Sixth edition. Tracks: VR and AR tourism, smart travel apps, personalised visitor experience, smart ticketing, AI heritage digitisation, and tourism data analytics."
 }
}
===
{
 "id": "cs50x-2026",
 "kind": "course",
 "mode": "online",
 "field": "eng",
 "title": {
  "ar": "CS50x 2026: مقدمة علوم الحاسب من هارفارد",
  "en": "CS50x 2026: Harvard's Introduction to Computer Science"
 },
 "org": {
  "ar": "جامعة هارفارد (Harvard University)",
  "en": "Harvard University"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح، بتتعلم بالسرعة اللي تناسبك",
  "en": "Open, self-paced"
 },
 "deadline": null,
 "apply": "https://cs50.harvard.edu/x/",
 "official": "https://cs50.harvard.edu/",
 "eligibility": {
  "ar": "مفتوح للكل ومجاني بالكامل، والشهادة الرسمية من edX اختيارية ومدفوعة",
  "en": "Open to everyone and completely free; the official edX certificate is optional and paid"
 },
 "note": {
  "ar": "أشهر كورس مقدمة لعلوم الحاسب في العالم، بمحاضرات وتمارين وتصحيح تلقائي، ومناسب لو مبتدئ تمامًا.",
  "en": "The best-known introduction to computer science, with lectures, problem sets and automatic checks. Beginner friendly."
 }
}
===
{
 "id": "mit-ocw",
 "kind": "course",
 "mode": "online",
 "field": "eng",
 "title": {
  "ar": "MIT OpenCourseWare: كورسات معهد ماساتشوستس للتكنولوجيا مفتوحة",
  "en": "MIT OpenCourseWare: MIT courses, open to all"
 },
 "org": {
  "ar": "معهد ماساتشوستس للتكنولوجيا (MIT)",
  "en": "Massachusetts Institute of Technology (MIT)"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح طول السنة",
  "en": "Open all year"
 },
 "deadline": null,
 "apply": "https://ocw.mit.edu/search/",
 "official": "https://ocw.mit.edu/",
 "eligibility": {
  "ar": "مجاني للكل بدون تسجيل، وبدون شهادة",
  "en": "Free for everyone with no registration; no certificate"
 },
 "note": {
  "ar": "أكثر من 2500 كورس بمواد المحاضرات والامتحانات والحلول في الهندسة والعلوم والاقتصاد وإدارة الأعمال.",
  "en": "Over 2,500 courses with lecture notes, exams and solutions across engineering, science, economics and management."
 }
}
===
{
 "id": "cisco-skillsforall",
 "kind": "course",
 "mode": "online",
 "field": "eng",
 "title": {
  "ar": "Cisco Networking Academy: كورسات مجانية في الشبكات والأمن السيبراني وبايثون",
  "en": "Cisco Networking Academy: free networking, cybersecurity and Python courses"
 },
 "org": {
  "ar": "سيسكو (Cisco)",
  "en": "Cisco"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح، بتتعلم بالسرعة اللي تناسبك",
  "en": "Open, self-paced"
 },
 "deadline": null,
 "apply": "https://skillsforall.com/catalog",
 "official": "https://skillsforall.com/",
 "eligibility": {
  "ar": "مجاني بالكامل مع شهادات إتمام مجانية",
  "en": "Completely free with free completion badges"
 },
 "note": {
  "ar": "مسارات كاملة في أساسيات الشبكات والأمن السيبراني وعلوم البيانات وبايثون، مناسبة كبداية قوية لسوق العمل.",
  "en": "Full learning paths in networking basics, cybersecurity, data science and Python. A strong start for the job market."
 }
}
===
{
 "id": "ibm-skillsbuild",
 "kind": "course",
 "mode": "online",
 "field": "ai",
 "title": {
  "ar": "IBM SkillsBuild: كورسات مجانية في الذكاء الاصطناعي والأمن السيبراني",
  "en": "IBM SkillsBuild: free AI and cybersecurity courses"
 },
 "org": {
  "ar": "IBM",
  "en": "IBM"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح، بتتعلم بالسرعة اللي تناسبك",
  "en": "Open, self-paced"
 },
 "deadline": null,
 "apply": "https://skillsbuild.org/students",
 "official": "https://skillsbuild.org/",
 "eligibility": {
  "ar": "مجاني للطلاب، وبتاخد شهادات إتمام رقمية",
  "en": "Free for students, with digital completion credentials"
 },
 "note": {
  "ar": "مسارات في الذكاء الاصطناعي والأمن السيبراني وتحليل البيانات وأساسيات البرمجة، وموجهة للطلاب والباحثين عن أول شغل.",
  "en": "Paths in AI, cybersecurity, data analysis and programming basics, built for students and first-job seekers."
 }
}
===
{
 "id": "google-digital-garage",
 "kind": "course",
 "mode": "online",
 "field": "biz",
 "title": {
  "ar": "Grow with Google: كورسات مجانية في المهارات الرقمية والتسويق",
  "en": "Grow with Google: free digital skills and marketing courses"
 },
 "org": {
  "ar": "جوجل (Google)",
  "en": "Google"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح، بتتعلم بالسرعة اللي تناسبك",
  "en": "Open, self-paced"
 },
 "deadline": null,
 "apply": "https://learndigital.withgoogle.com/digitalgarage",
 "official": "https://grow.google/",
 "eligibility": {
  "ar": "مجاني بالكامل، وبعض المسارات ليها شهادة معتمدة من جوجل",
  "en": "Completely free; some tracks include a Google certificate"
 },
 "note": {
  "ar": "كورسات في التسويق الرقمي وإدارة المشاريع والذكاء الاصطناعي في العمل، مع اختبارات نهائية وشهادات.",
  "en": "Courses in digital marketing, project management and AI at work, with final assessments and certificates."
 }
}
===
{
 "id": "kaggle-learn",
 "kind": "course",
 "mode": "online",
 "field": "ai",
 "title": {
  "ar": "Kaggle Learn: كورسات مجانية في البيانات والذكاء الاصطناعي",
  "en": "Kaggle Learn: free data and AI courses"
 },
 "org": {
  "ar": "Kaggle (تابعة لجوجل)",
  "en": "Kaggle (a Google company)"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح طول السنة",
  "en": "Open all year"
 },
 "deadline": null,
 "apply": "https://www.kaggle.com/learn",
 "official": "https://www.kaggle.com/",
 "eligibility": {
  "ar": "مجاني بالكامل بحساب Kaggle مجاني",
  "en": "Completely free with a free Kaggle account"
 },
 "note": {
  "ar": "كورسات قصيرة عمليّة في بايثون وتحليل البيانات وتعلّم الآلة، وكل كورس بيخلص بمشروع صغير على منصة Kaggle نفسها.",
  "en": "Short hands-on courses in Python, data analysis and machine learning, each ending with a small project on Kaggle itself."
 }
}
===
{
 "id": "unicef-agora",
 "kind": "course",
 "mode": "online",
 "field": "other",
 "title": {
  "ar": "أكاديمية يونيسف (Agora): كورسات مجانية في حقوق الطفل والعمل الإنساني",
  "en": "UNICEF Agora: free courses on child rights and humanitarian work"
 },
 "org": {
  "ar": "يونيسف (UNICEF)",
  "en": "UNICEF"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح، بتتعلم بالسرعة اللي تناسبك",
  "en": "Open, self-paced"
 },
 "deadline": null,
 "apply": "https://agora.unicef.org/",
 "official": "https://www.unicef.org/",
 "eligibility": {
  "ar": "مجاني بحساب مجاني على المنصة",
  "en": "Free with a free account on the platform"
 },
 "note": {
  "ar": "كورسات في حقوق الطفل والحماية والمتابعة والتقييم والعمل الإنساني، وبتفيد أي حد مهتم بالعمل التنموي أو التطوعي.",
  "en": "Courses on child rights, protection, monitoring and evaluation, and humanitarian work. Useful for anyone interested in development or volunteering."
 }
}
===
{
 "id": "microsoft-learn",
 "kind": "course",
 "mode": "online",
 "field": "eng",
 "title": {
  "ar": "Microsoft Learn: مسارات تدريب مجانية في Azure والذكاء الاصطناعي والبرمجة",
  "en": "Microsoft Learn: free training paths in Azure, AI and programming"
 },
 "org": {
  "ar": "مايكروسوفت (Microsoft)",
  "en": "Microsoft"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح طول السنة",
  "en": "Open all year"
 },
 "deadline": null,
 "apply": "https://learn.microsoft.com/en-us/training/",
 "official": "https://learn.microsoft.com/",
 "eligibility": {
  "ar": "مجاني بالكامل، وامتحانات الشهادات المدفوعة اختيارية",
  "en": "Completely free; the paid certification exams are optional"
 },
 "note": {
  "ar": "مسارات كاملة في Azure وعلوم البيانات والذكاء الاصطناعي وأساسيات الأمن، بتمارين عملية على المنصة نفسها.",
  "en": "Full paths in Azure, data science, AI and security basics, with hands-on exercises on the platform itself."
 }
}
===
{
 "id": "stanford-free",
 "kind": "course",
 "mode": "online",
 "field": "eng",
 "title": {
  "ar": "Stanford Online: كورسات مجانية من جامعة ستانفورد",
  "en": "Stanford Online: free courses from Stanford University"
 },
 "org": {
  "ar": "جامعة ستانفورد (Stanford University)",
  "en": "Stanford University"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح، بتتعلم بالسرعة اللي تناسبك",
  "en": "Open, self-paced"
 },
 "deadline": null,
 "apply": "https://online.stanford.edu/free-courses",
 "official": "https://online.stanford.edu/",
 "eligibility": {
  "ar": "مجاني بالكامل، والشهادات المدفوعة اختيارية",
  "en": "Completely free; paid certificates are optional"
 },
 "note": {
  "ar": "مجموعة مختارة من كورسات ستانفورد المجانية في البرمجة والذكاء الاصطناعي والصحة والطاقة.",
  "en": "A selected set of free Stanford courses in programming, AI, health and energy."
 }
}
===
{
 "id": "saylor-university",
 "kind": "course",
 "mode": "online",
 "field": "biz",
 "title": {
  "ar": "Saylor University: كورسات جامعية مجانية في الإدارة والبرمجة",
  "en": "Saylor University: free university-level courses in business and computing"
 },
 "org": {
  "ar": "Saylor University",
  "en": "Saylor University"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح طول السنة",
  "en": "Open all year"
 },
 "deadline": null,
 "apply": "https://learn.saylor.org/",
 "official": "https://www.saylor.org/",
 "eligibility": {
  "ar": "التعلم مجاني بالكامل، والامتحانات المعتمدة اختيارية ومدفوعة",
  "en": "Learning is completely free; proctored exams are optional and paid"
 },
 "note": {
  "ar": "أكثر من 100 كورس بمستوى جامعي في إدارة الأعمال والبرمجة والرياضيات، بمواد كاملة وامتحانات تدريبية.",
  "en": "Over 100 university-level courses in business, computing and maths, with full materials and practice exams."
 }
}
===
{
 "id": "edx-learn",
 "kind": "course",
 "mode": "online",
 "field": "other",
 "title": {
  "ar": "edX: آلاف الكورسات الجامعية مجانًا بنظام الاستماع",
  "en": "edX: thousands of university courses free to audit"
 },
 "org": {
  "ar": "edX",
  "en": "edX"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح، بتتعلم بالسرعة اللي تناسبك",
  "en": "Open, self-paced"
 },
 "deadline": null,
 "apply": "https://www.edx.org/learn",
 "official": "https://www.edx.org/",
 "eligibility": {
  "ar": "الاستماع مجاني، والشهادة المدفوعة اختيارية",
  "en": "Auditing is free; the certificate is optional and paid"
 },
 "note": {
  "ar": "أكثر من 4700 كورس من جامعات زي هارفارد وMIT وبيركلي، وتقدر تحضر أي كورس مجانًا وتدفع بس لو عايز الشهادة.",
  "en": "Over 4,700 courses from universities such as Harvard, MIT and Berkeley. Audit any course free and pay only if you want the certificate."
 }
}
===
{
 "id": "futurelearn",
 "kind": "course",
 "mode": "online",
 "field": "other",
 "title": {
  "ar": "FutureLearn: كورسات مجانية من جامعات بريطانية",
  "en": "FutureLearn: free courses from UK universities"
 },
 "org": {
  "ar": "FutureLearn",
  "en": "FutureLearn"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح، وكل كورس مجاني لمدة محددة",
  "en": "Open; each course is free for a limited window"
 },
 "deadline": null,
 "apply": "https://www.futurelearn.com/subjects",
 "official": "https://www.futurelearn.com/",
 "eligibility": {
  "ar": "الوصول للكورس مجاني لمدة الكورس، والشهادة اختيارية ومدفوعة",
  "en": "Free access for the course duration; the certificate is optional and paid"
 },
 "note": {
  "ar": "كورسات قصيرة من جامعات ومؤسسات بريطانية في الصحة والبيزنس والتقنية والاستدامة.",
  "en": "Short courses from UK universities and institutions in health, business, technology and sustainability."
 }
}
===
{
 "id": "khan-academy",
 "kind": "course",
 "mode": "online",
 "field": "other",
 "title": {
  "ar": "Khan Academy: شرح مجاني لكل المواد الأساسية",
  "en": "Khan Academy: free lessons across core subjects"
 },
 "org": {
  "ar": "Khan Academy",
  "en": "Khan Academy"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح طول السنة",
  "en": "Open all year"
 },
 "deadline": null,
 "apply": "https://www.khanacademy.org/",
 "official": "https://www.khanacademy.org/",
 "eligibility": {
  "ar": "مجاني بالكامل وبدون إعلانات",
  "en": "Completely free and ad-free"
 },
 "note": {
  "ar": "شرح كامل للرياضيات والفيزياء والكيمياء والأحياء والبرمجة، بتمارين واختبارات، ومفيد جدًا لطلاب الثانوي والجامعة.",
  "en": "Full lessons in maths, physics, chemistry, biology and programming, with practice and tests. Very useful for school and university students."
 }
}
===
{
 "id": "open-yale-courses",
 "kind": "course",
 "mode": "online",
 "field": "other",
 "title": {
  "ar": "Open Yale Courses: كورسات جامعة ييل مجانًا",
  "en": "Open Yale Courses: Yale University courses, free"
 },
 "org": {
  "ar": "جامعة ييل (Yale University)",
  "en": "Yale University"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح طول السنة",
  "en": "Open all year"
 },
 "deadline": null,
 "apply": "https://oyc.yale.edu/",
 "official": "https://www.yale.edu/",
 "eligibility": {
  "ar": "مجاني بدون تسجيل، وبدون شهادة",
  "en": "Free with no registration; no certificate"
 },
 "note": {
  "ar": "محاضرات كاملة بالفيديو والملفات من كورسات ييل في العلوم والسياسة والفلسفة والأدب.",
  "en": "Complete video lectures and materials from Yale courses in science, politics, philosophy and literature."
 }
}
===
{
 "id": "hubspot-academy",
 "kind": "course",
 "mode": "online",
 "field": "biz",
 "title": {
  "ar": "HubSpot Academy: شهادات مجانية في التسويق والمبيعات",
  "en": "HubSpot Academy: free marketing and sales certifications"
 },
 "org": {
  "ar": "HubSpot",
  "en": "HubSpot"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح، بتتعلم بالسرعة اللي تناسبك",
  "en": "Open, self-paced"
 },
 "deadline": null,
 "apply": "https://academy.hubspot.com/courses",
 "official": "https://academy.hubspot.com/",
 "eligibility": {
  "ar": "مجاني بالكامل وشهادات معتمدة مجانية",
  "en": "Completely free with free certifications"
 },
 "note": {
  "ar": "كورسات في التسويق الرقمي والمحتوى والسوشيال ميديا وخدمة العملاء، وكل كورس بيخلص بشهادة تتحط على لينكدإن.",
  "en": "Courses in digital marketing, content, social media and customer service, each ending with a certificate you can add to LinkedIn."
 }
}
===
{
 "id": "aws-skill-builder",
 "kind": "course",
 "mode": "online",
 "field": "eng",
 "title": {
  "ar": "AWS Skill Builder: كورسات مجانية في الحوسبة السحابية",
  "en": "AWS Skill Builder: free cloud computing courses"
 },
 "org": {
  "ar": "أمازون ويب سيرفيسز (AWS)",
  "en": "Amazon Web Services (AWS)"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح، بتتعلم بالسرعة اللي تناسبك",
  "en": "Open, self-paced"
 },
 "deadline": null,
 "apply": "https://skillbuilder.aws/",
 "official": "https://aws.amazon.com/training/",
 "eligibility": {
  "ar": "فيه مسارات مجانية بالكامل، والاشتراك المدفوع اختياري للمعامل المتقدمة",
  "en": "Fully free courses are available; the paid subscription is optional for advanced labs"
 },
 "note": {
  "ar": "أساسيات السحابة والأمن وقواعد البيانات والذكاء الاصطناعي على AWS، مناسبة لأول خطوة في مجال الكلاود.",
  "en": "Cloud fundamentals, security, databases and AI on AWS. A good first step into cloud work."
 }
}
===
{
 "id": "alison",
 "kind": "course",
 "mode": "online",
 "field": "other",
 "title": {
  "ar": "Alison: كورسات مجانية بالشهادة في مهارات العمل",
  "en": "Alison: free workplace-skills courses"
 },
 "org": {
  "ar": "Alison",
  "en": "Alison"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح طول السنة",
  "en": "Open all year"
 },
 "deadline": null,
 "apply": "https://alison.com/courses",
 "official": "https://alison.com/",
 "eligibility": {
  "ar": "الكورسات مجانية، والشهادة المطبوعة اختيارية ومدفوعة",
  "en": "Courses are free; the printed certificate is optional and paid"
 },
 "note": {
  "ar": "كورسات قصيرة في اللغة الإنجليزية والمحاسبة وإدارة المشاريع والتقنية، باختبار في آخر كل كورس.",
  "en": "Short courses in English, accounting, project management and technology, each with an end-of-course test."
 }
}
===
{
 "id": "google-skills",
 "kind": "course",
 "mode": "online",
 "field": "ai",
 "title": {
  "ar": "Google Skills: مسارات مجانية في الذكاء الاصطناعي والسحابة",
  "en": "Google Skills: free AI and cloud learning paths"
 },
 "org": {
  "ar": "جوجل (Google Cloud)",
  "en": "Google Cloud"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح، بتتعلم بالسرعة اللي تناسبك",
  "en": "Open, self-paced"
 },
 "deadline": null,
 "apply": "https://www.cloudskillsboost.google/",
 "official": "https://cloud.google.com/training",
 "eligibility": {
  "ar": "فيه كورسات مجانية، وبعض المعامل محتاجة كريدت",
  "en": "Free courses are available; some labs need credits"
 },
 "note": {
  "ar": "كورسات ومسارات في الذكاء الاصطناعي التوليدي وGemini وتحليل البيانات على جوجل كلاود.",
  "en": "Courses and paths in generative AI, Gemini and data analytics on Google Cloud."
 }
}
===
{
 "id": "edraak",
 "kind": "course",
 "mode": "online",
 "field": "other",
 "title": {
  "ar": "إدراك: دورات مجانية بالعربي بشهادات",
  "en": "Edraak: free Arabic courses with certificates"
 },
 "org": {
  "ar": "منصة إدراك (مبادرة من مؤسسة الملكة رانيا)",
  "en": "Edraak (an initiative of the Queen Rania Foundation)"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح، بتتعلم بالسرعة اللي تناسبك",
  "en": "Open, self-paced"
 },
 "deadline": null,
 "apply": "https://www.edraak.org/courses/",
 "official": "https://www.edraak.org/",
 "eligibility": {
  "ar": "مجاني بالكامل والشهادات مجانية",
  "en": "Completely free, with free certificates"
 },
 "note": {
  "ar": "دورات بالعربي في المهارات المهنية والبرمجة والريادة وإدارة المشاريع، وكلها مجانية بشهادات.",
  "en": "Arabic courses in professional skills, programming, entrepreneurship and project management, all free with certificates."
 }
}
===
{
 "id": "rwaq",
 "kind": "course",
 "mode": "online",
 "field": "other",
 "title": {
  "ar": "رواق: المنصة العربية للتعليم المفتوح",
  "en": "Rwaq: the Arabic open-education platform"
 },
 "org": {
  "ar": "منصة رواق",
  "en": "Rwaq"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح، وكل كورس ليه موعد بداية",
  "en": "Open; each course has a start date"
 },
 "deadline": null,
 "apply": "https://www.rwaq.org/",
 "official": "https://www.rwaq.org/",
 "eligibility": {
  "ar": "مجاني بالكامل، والشهادة اختيارية ومدفوعة",
  "en": "Completely free; the certificate is optional and paid"
 },
 "note": {
  "ar": "كورسات جامعية بالعربي في البرمجة والتصميم والعلوم والإدارة، بمواد فيديو وملفات واختبارات.",
  "en": "Arabic university-level courses in programming, design, science and management, with videos, files and quizzes."
 }
}
===
{
 "id": "freecodecamp",
 "kind": "course",
 "mode": "online",
 "field": "eng",
 "title": {
  "ar": "freeCodeCamp: شهادات برمجة مجانية بالكامل",
  "en": "freeCodeCamp: completely free coding certifications"
 },
 "org": {
  "ar": "freeCodeCamp",
  "en": "freeCodeCamp"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح، بتتعلم بالسرعة اللي تناسبك",
  "en": "Open, self-paced"
 },
 "deadline": null,
 "apply": "https://www.freecodecamp.org/learn/",
 "official": "https://www.freecodecamp.org/",
 "eligibility": {
  "ar": "مجاني بالكامل بدون أي رسوم، والشهادات مجانية",
  "en": "Completely free with no fees; certifications are free"
 },
 "note": {
  "ar": "مسارات كاملة في تطوير الويب والبايثون وتحليل البيانات، بمشاريع عملية لازم تخلصها قبل الشهادة.",
  "en": "Full paths in web development, Python and data analysis, with hands-on projects required before each certification."
 }
}
===
{
 "id": "the-odin-project",
 "kind": "course",
 "mode": "online",
 "field": "eng",
 "title": {
  "ar": "The Odin Project: منهج مجاني كامل لتطوير الويب",
  "en": "The Odin Project: a free full web development curriculum"
 },
 "org": {
  "ar": "The Odin Project",
  "en": "The Odin Project"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح طول السنة",
  "en": "Open all year"
 },
 "deadline": null,
 "apply": "https://www.theodinproject.com/paths",
 "official": "https://www.theodinproject.com/",
 "eligibility": {
  "ar": "مجاني بالكامل ومفتوح المصدر",
  "en": "Completely free and open source"
 },
 "note": {
  "ar": "منهج مرتب من الصفر لحد شغل full-stack، بمشاريع حقيقية ومجتمع مساعدة، وبدون رسوم.",
  "en": "A structured path from zero to full-stack work, with real projects and a help community, at no cost."
 }
}
===
{
 "id": "codecademy-free",
 "kind": "course",
 "mode": "online",
 "field": "eng",
 "title": {
  "ar": "Codecademy: كورسات برمجة مجانية للمبتدئين",
  "en": "Codecademy: free coding courses for beginners"
 },
 "org": {
  "ar": "Codecademy",
  "en": "Codecademy"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح، بتتعلم بالسرعة اللي تناسبك",
  "en": "Open, self-paced"
 },
 "deadline": null,
 "apply": "https://www.codecademy.com/catalog",
 "official": "https://www.codecademy.com/",
 "eligibility": {
  "ar": "فيه كورسات مجانية كاملة، والخطة المدفوعة اختيارية",
  "en": "Full free courses are available; the paid plan is optional"
 },
 "note": {
  "ar": "كورسات تفاعلية في بايثون وجافاسكريبت وSQL، بتكتب كود في المتصفح على طول.",
  "en": "Interactive courses in Python, JavaScript and SQL where you write code right in the browser."
 }
}
===
{
 "id": "matlab-onramp",
 "kind": "course",
 "mode": "online",
 "field": "eng",
 "title": {
  "ar": "MATLAB Onramp: كورس مجاني في MATLAB وSimulink",
  "en": "MATLAB Onramp: free MATLAB and Simulink courses"
 },
 "org": {
  "ar": "MathWorks",
  "en": "MathWorks"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح، حوالي ساعتين لكل كورس",
  "en": "Open; about two hours per course"
 },
 "deadline": null,
 "apply": "https://matlabacademy.mathworks.com/",
 "official": "https://www.mathworks.com/",
 "eligibility": {
  "ar": "مجاني بحساب MathWorks مجاني، وشهادة إتمام مجانية",
  "en": "Free with a free MathWorks account, including a free completion certificate"
 },
 "note": {
  "ar": "كورسات قصيرة في MATLAB للهندسة والتحليل العددي، مفيدة لطلاب الهندسة والعلوم.",
  "en": "Short MATLAB courses for engineering and numerical analysis. Useful for engineering and science students."
 }
}
===
{
 "id": "coursera-audit",
 "kind": "course",
 "mode": "online",
 "field": "other",
 "title": {
  "ar": "Coursera: آلاف الكورسات بالاستماع المجاني",
  "en": "Coursera: thousands of courses free to audit"
 },
 "org": {
  "ar": "Coursera",
  "en": "Coursera"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح، بتتعلم بالسرعة اللي تناسبك",
  "en": "Open, self-paced"
 },
 "deadline": null,
 "apply": "https://www.coursera.org/courses",
 "official": "https://www.coursera.org/",
 "eligibility": {
  "ar": "الاستماع للمحاضرات مجاني، والشهادة أو التصحيح المدفوع اختياري",
  "en": "Auditing lectures is free; the certificate or graded work is optional and paid"
 },
 "note": {
  "ar": "كورسات من جامعات وشركات زي جوجل وIBM وستانفورد، وتقدر تحضر أي كورس مجانًا بنظام الاستماع.",
  "en": "Courses from universities and companies such as Google, IBM and Stanford. You can audit most courses free."
 }
}
===
{
 "id": "un-cc-learn",
 "kind": "course",
 "mode": "online",
 "field": "other",
 "title": {
  "ar": "UN CC:Learn: كورسات مجانية في تغيّر المناخ بشهادات",
  "en": "UN CC:Learn: free climate change courses with certificates"
 },
 "org": {
  "ar": "برنامج الأمم المتحدة للتدريب والبحث (UNITAR) مع شركاء الأمم المتحدة",
  "en": "UNITAR with UN partners"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح، بتتعلم بالسرعة اللي تناسبك",
  "en": "Open, self-paced"
 },
 "deadline": null,
 "apply": "https://www.uncclearn.org/courses/",
 "official": "https://www.uncclearn.org/",
 "eligibility": {
  "ar": "مجاني بالكامل، وبيصدر شهادات رقمية",
  "en": "Completely free, with digital certificates"
 },
 "note": {
  "ar": "كورسات في تغيّر المناخ والاستدامة والاقتصاد الأخضر، بالعربي والإنجليزي، مناسبة لأي طالب مهتم بالبيئة.",
  "en": "Courses on climate change, sustainability and the green economy, in Arabic and English, for any student interested in the environment."
 }
}
===
{
 "id": "harvard-free-courses",
 "kind": "course",
 "mode": "online",
 "field": "other",
 "title": {
  "ar": "Harvard Online: كورسات مجانية من هارفارد",
  "en": "Harvard Online: free Harvard courses"
 },
 "org": {
  "ar": "جامعة هارفارد (Harvard University)",
  "en": "Harvard University"
 },
 "place": {
  "ar": "أونلاين من أي مكان",
  "en": "Online from anywhere"
 },
 "when": {
  "ar": "مفتوح، بتتعلم بالسرعة اللي تناسبك",
  "en": "Open, self-paced"
 },
 "deadline": null,
 "apply": "https://pll.harvard.edu/catalog?max_price=0",
 "official": "https://pll.harvard.edu/",
 "eligibility": {
  "ar": "فيه كورسات مجانية بالكامل، والشهادات المدفوعة اختيارية",
  "en": "Some courses are fully free; paid certificates are optional"
 },
 "note": {
  "ar": "قائمة كورسات هارفارد المجانية في الصحة والبيانات والعلوم الإنسانية والتاريخ، مع فلتر بالسعر صفر.",
  "en": "Harvard's free course list across health, data, humanities and history, with the price filter set to zero."
 }
}
===
{
 "id": "cairo-book-fair-volunteer-2027",
 "kind": "volunteer",
 "mode": "offline",
 "field": "other",
 "title": {
  "ar": "التطوع في معرض القاهرة الدولي للكتاب 2027، برنامج «أنا متطوع» (الدورة 58)",
  "en": "Volunteering at the Cairo International Book Fair 2027, the \"I Am a Volunteer\" programme (58th edition)"
 },
 "org": {
  "ar": "الهيئة المصرية العامة للكتاب، برنامج «أنا متطوع»",
  "en": "General Egyptian Book Organization, \"I Am a Volunteer\" programme"
 },
 "place": {
  "ar": "مركز مصر للمعارض الدولية، القاهرة الجديدة، وباصات من التحرير ومدينة نصر",
  "en": "Egypt International Exhibition Center, New Cairo, with buses from Tahrir and Nasr City"
 },
 "when": {
  "ar": "المعرض من 20 يناير إلى 2 فبراير 2027، والتطوع 7 أيام متناوبة",
  "en": "Fair runs 20 January to 2 February 2027; 7 rotating volunteering days"
 },
 "deadline": "2026-12-18",
 "apply": "https://docs.google.com/forms/d/e/1FAIpQLSe8uL0BZZzjFP_LK-AhiQKZjPIFEKVBm-AJSEb1DJhwgrdZsA/viewform?usp=header",
 "official": "https://www.cairobookfair.org.eg/",
 "eligibility": {
  "ar": "السن من 16 لـ24 سنة، والتزام 7 أيام متناوبة خلال المعرض. الاختيار على مراحل: استمارة إلكترونية، كورس واختبار أونلاين على منصة المنتور، ثم مقابلة شخصية. التطوع بدون مقابل مادي.",
  "en": "Ages 16 to 24, able to commit to 7 rotating days during the fair. Selection stages: online form, an online course and test on Almentor, then an in-person interview. Unpaid volunteering."
 },
 "note": {
  "ar": "اللجان: التنظيم والمعلومات، التوثيق الإعلامي (تصوير وفيديو ومونتاج)، تطوير الخدمات الرقمية. المزايا: شهادة معتمدة، تدريبات أونلاين وأوفلاين، زي موحد ووجبة يومية وباص من نقاط التجمع. مفيش إقامة، والتقديم بيقفل يوم الجمعة 18 ديسمبر 2026.",
  "en": "Committees: organisation and information, media documentation (photo, video, editing), digital services development. Benefits: certificate, online and offline training, uniform, daily meal and transport from gathering points. No accommodation; applications close Friday 18 December 2026."
 }
}
`;
