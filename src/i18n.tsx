import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "en" | "hi";

type Dict = Record<string, string>;

const en: Dict = {
  "nav.home": "Home",
  "nav.about": "About",
  "nav.courses": "Courses",
  "nav.gallery": "Gallery",
  "nav.contact": "Contact",
  "top.open": "Admissions open for",
  "top.batch": "2026–27",
  "top.filling": "· New batches filling fast",
  "common.apply": "Apply Now",
  "common.applyAdmission": "Apply for Admission",
  "common.explore": "Explore Courses",
  "common.viewAll": "View All Courses",
  "common.call": "Call us",
  "common.callInstitute": "Call the institute",
  "common.readMore": "Read More",
  "common.contact": "Contact us",
  "common.explorePrograms": "Explore Programs",
  "common.exploreGallery": "Explore Gallery",
  "common.viewFaq": "Ask a different question",

  "hero.badge": "Admissions open · 2026–27 batch",
  "hero.titlePre": "Build Your Future with",
  "hero.titleHighlight": "Smart Computer Education",
  "hero.titlePost": ".",
  "hero.text":
    "Gain practical, job-ready skills through certified computer education, modern software programming, and guided laboratory training to jumpstart your career.",
  "hero.chip1": "Practical Computer Training",
  "hero.chip2": "Technology-Focused Learning",
  "hero.chip3": "Career-Oriented Guidance",
  "hero.learners": "learners have started here",
  "hero.caption": "Computer laboratory training",
  "hero.at": "At",
  "hero.handsOn": "Hands-on skills. Real confidence.",

  "strip.1": "Practical Learning",
  "strip.1d": "Learn by doing, every single day.",
  "strip.2": "Computer Lab Facilities",
  "strip.2d": "Modern systems and guided practice.",
  "strip.3": "Programming Courses",
  "strip.3d": "Logic-first, project-based training.",
  "strip.4": "Student Guidance",
  "strip.4d": "Mentors who stay with you.",

  "programs.eyebrow": "Academic tracks",
  "programs.title": "Explore Our Learning Programs",
  "programs.text": "Choose a learning path that matches your interests and career goals.",
  "courses.eyebrow": "Featured curricula",
  "courses.title": "Popular Courses",
  "courses.text": "Build practical skills with our computer education programs.",

  "filter.all": "All",
  "filter.diplomas": "Diplomas",
  "filter.programming": "Programming",
  "filter.government": "Government",
  "filter.advanced": "Advanced",

  "about.eyebrow": "About our institute",
  "about.title": "Learning Skills for a Digital Future",
  "about.p1":
    "Parangat Computer Institute is dedicated to delivering practical, structured, and technology-centered computer education. Our courses focus on cultivating immediate digital skills through hands-on laboratory exercises, interactive learning, and comprehensive support.",
  "about.item1": "Practical Learning Approach",
  "about.item1d": "Step-by-step exercises and real-world lab-based tasks.",
  "about.item2": "Technology and Computer Skills",
  "about.item2d": "From core operations to modern programming & data concepts.",
  "about.item3": "Standard Learning Frameworks",
  "about.item3d": "Recognised programs aligned with government standards.",
  "about.discover": "Discover our institute",
  "about.counsellor": "Talk to a counsellor",

  "tech.eyebrow": "Tech curriculum",
  "tech.title": "Skills for the World of Technology",
  "tech.text":
    "Gain mastery in practical digital programming languages, modern application infrastructure, and emerging tools that power modern IT foundations.",

  "values.eyebrow": "Institute values",
  "values.title": "Why Choose Parangat",
  "values.text": "Focused, accessible, and structured computer training built around student progress.",

  "journey.eyebrow": "Enrollment steps",
  "journey.title": "Start Your Learning Journey",
  "journey.text":
    "A simple 4-step application designed to make your admission process efficient and straightforward.",

  "gallery.eyebrow": "Learning experiences",
  "gallery.title": "Campus Gallery",

  "faq.eyebrow": "Help & clarifications",
  "faq.title": "Frequently Asked Questions",
  "faq.text": "Answers to common questions about courses, enrollment, and contact channels.",
  "faq.still": "Still have questions?",

  "cta.eyebrow": "Take the next step",
  "cta.title": "Ready to Start Your Learning Journey?",
  "cta.text": "Explore our courses and take the next step toward developing your digital skills.",

  "footer.quick": "Quick links",
  "footer.popular": "Popular courses",
  "footer.contact": "Contact details",
  "footer.newsletter": "Course updates in your inbox",
  "footer.subscribed": "You’re on the list. Thank you!",
  "footer.rights": "All rights reserved.",
  "footer.privacy": "Privacy Policy",
  "footer.terms": "Terms & Conditions",
  "footer.top": "Back to top",
  "footer.desc":
    "Dedicated to advanced computer education, professional skill development, and confident digital futures.",
  "footer.whatsapp": "WhatsApp us",
  "hero.ticker": "Now enrolling",
  "hero.fact1": "3 computer labs",
  "hero.fact2": "40+ workstations",
  "hero.fact3": "Weekly practice",
  "hero.stat1Value": "12+",
  "hero.stat1Label": "Career courses",
  "hero.stat2Value": "1,200+",
  "hero.stat2Label": "Students trained",
  "hero.stat3Value": "08",
  "hero.stat3Label": "Years of teaching",
  "hero.stat4Value": "96%",
  "hero.stat4Label": "Learner satisfaction",
  "lang.button": "हिंदी",
  "lang.label": "Switch to Hindi",
};

const hi: Dict = {
  "nav.home": "होम",
  "nav.about": "हमारे बारे में",
  "nav.courses": "कोर्स",
  "nav.gallery": "गैलरी",
  "nav.contact": "संपर्क",
  "top.open": "प्रवेश खुले हैं",
  "top.batch": "2026–27",
  "top.filling": "· नए बैच तेज़ी से भर रहे हैं",
  "common.apply": "अभी आवेदन करें",
  "common.applyAdmission": "प्रवेश के लिए आवेदन",
  "common.explore": "कोर्स देखें",
  "common.viewAll": "सभी कोर्स देखें",
  "common.call": "कॉल करें",
  "common.callInstitute": "संस्थान को कॉल करें",
  "common.readMore": "और पढ़ें",
  "common.contact": "संपर्क करें",
  "common.explorePrograms": "प्रोग्राम देखें",
  "common.exploreGallery": "गैलरी देखें",
  "common.viewFaq": "दूसरा सवाल पूछें",

  "hero.badge": "प्रवेश खुले हैं · 2026–27 बैच",
  "hero.titlePre": "",
  "hero.titleHighlight": "स्मार्ट कंप्यूटर एजुकेशन",
  "hero.titlePost": " के साथ अपना भविष्य बनाएं।",
  "hero.text":
    "प्रमाणित कंप्यूटर शिक्षा, आधुनिक सॉफ्टवेयर प्रोग्रामिंग और मार्गदर्शित लैब प्रशिक्षण के माध्यम से व्यावहारिक, करियर-तैयार कौशल सीखें।",
  "hero.chip1": "व्यावहारिक कंप्यूटर प्रशिक्षण",
  "hero.chip2": "तकनीक-केंद्रित शिक्षा",
  "hero.chip3": "करियर मार्गदर्शन",
  "hero.learners": "विद्यार्थियों ने यहाँ से शुरुआत की",
  "hero.caption": "कंप्यूटर लैब प्रशिक्षण",
  "hero.at": "स्थान",
  "hero.handsOn": "व्यावहारिक कौशल। असली आत्मविश्वास।",

  "strip.1": "व्यावहारिक शिक्षा",
  "strip.1d": "हर दिन करके सीखें।",
  "strip.2": "कंप्यूटर लैब सुविधा",
  "strip.2d": "आधुनिक सिस्टम और मार्गदर्शित अभ्यास।",
  "strip.3": "प्रोग्रामिंग कोर्स",
  "strip.3d": "लॉजिक-फर्स्ट, प्रोजेक्ट-आधारित प्रशिक्षण।",
  "strip.4": "विद्यार्थी मार्गदर्शन",
  "strip.4d": "ऐसे मेंटर जो आपके साथ रहते हैं।",

  "programs.eyebrow": "अकादमिक ट्रैक",
  "programs.title": "हमारे लर्निंग प्रोग्राम देखें",
  "programs.text": "अपनी रुचि और करियर लक्ष्य के अनुसार लर्निंग पाथ चुनें।",
  "courses.eyebrow": "फीचर्ड पाठ्यक्रम",
  "courses.title": "लोकप्रिय कोर्स",
  "courses.text": "हमारे कंप्यूटर शिक्षा कार्यक्रमों के साथ व्यावहारिक कौशल बनाएं।",

  "filter.all": "सभी",
  "filter.diplomas": "डिप्लोमा",
  "filter.programming": "प्रोग्रामिंग",
  "filter.government": "सरकारी",
  "filter.advanced": "एडवांस्ड",

  "about.eyebrow": "हमारे संस्थान के बारे में",
  "about.title": "डिजिटल भविष्य के लिए कौशल",
  "about.p1":
    "परांगत कंप्यूटर इंस्टीट्यूट व्यावहारिक, संरचित और तकनीक-केंद्रित कंप्यूटर शिक्षा प्रदान करने के लिए समर्पित है। हमारे कोर्स हैंड्स-ऑन लैब अभ्यास, इंटरैक्टिव लर्निंग और पूर्ण सहायता के माध्यम से तुरंत काम आने वाले डिजिटल कौशल विकसित करते हैं।",
  "about.item1": "व्यावहारिक लर्निंग अप्रोच",
  "about.item1d": "स्टेप-बाय-स्टेप अभ्यास और वास्तविक लैब कार्य।",
  "about.item2": "तकनीक और कंप्यूटर कौशल",
  "about.item2d": "बेसिक ऑपरेशन से लेकर आधुनिक प्रोग्रामिंग और डेटा तक।",
  "about.item3": "मानक लर्निंग फ्रेमवर्क",
  "about.item3d": "सरकारी मानकों के अनुरूप मान्यता प्राप्त कार्यक्रम।",
  "about.discover": "हमारे संस्थान को जानें",
  "about.counsellor": "काउंसलर से बात करें",

  "tech.eyebrow": "टेक पाठ्यक्रम",
  "tech.title": "तकनीक की दुनिया के लिए कौशल",
  "tech.text":
    "व्यावहारिक डिजिटल प्रोग्रामिंग भाषाओं, आधुनिक एप्लिकेशन इंफ्रास्ट्रक्चर और उभरते टूल्स में महारत हासिल करें जो आधुनिक IT की नींव बनाते हैं।",

  "values.eyebrow": "संस्थान के मूल्य",
  "values.title": "परांगत क्यों चुनें?",
  "values.text": "विद्यार्थी प्रगति को केंद्र में रखकर बनाया गया केंद्रित, सुलभ और संरचित कंप्यूटर प्रशिक्षण।",

  "journey.eyebrow": "प्रवेश प्रक्रिया",
  "journey.title": "अपनी लर्निंग यात्रा शुरू करें",
  "journey.text": "प्रवेश प्रक्रिया को आसान और स्पष्ट बनाने के लिए 4 सरल चरण।",

  "gallery.eyebrow": "लर्निंग अनुभव",
  "gallery.title": "कैंपस गैलरी",

  "faq.eyebrow": "सहायता और जानकारी",
  "faq.title": "अक्सर पूछे जाने वाले प्रश्न",
  "faq.text": "कोर्स, प्रवेश और संपर्क चैनलों से जुड़े सामान्य प्रश्नों के उत्तर।",
  "faq.still": "अब भी कोई सवाल है?",

  "cta.eyebrow": "अगला कदम उठाएं",
  "cta.title": "अपनी लर्निंग यात्रा शुरू करने के लिए तैयार हैं?",
  "cta.text": "हमारे कोर्स देखें और अपने डिजिटल कौशल को विकसित करने की दिशा में अगला कदम उठाएं।",

  "footer.quick": "त्वरित लिंक",
  "footer.popular": "लोकप्रिय कोर्स",
  "footer.contact": "संपर्क विवरण",
  "footer.newsletter": "कोर्स अपडेट अपने इनबॉक्स में",
  "footer.subscribed": "आप सूची में हैं। धन्यवाद!",
  "footer.rights": "सर्वाधिकार सुरक्षित।",
  "footer.privacy": "गोपनीयता नीति",
  "footer.terms": "नियम और शर्तें",
  "footer.top": "ऊपर जाएं",
  "footer.desc":
    "उन्नत कंप्यूटर शिक्षा, व्यावसायिक कौशल विकास और आत्मविश्वास भरे डिजिटल भविष्य के लिए समर्पित।",
  "footer.whatsapp": "व्हाट्सएप करें",
  "lang.button": "English",
  "hero.ticker": "अभी प्रवेश चालू",
  "hero.fact1": "3 कंप्यूटर लैब",
  "hero.fact2": "40+ वर्कस्टेशन",
  "hero.fact3": "साप्ताहिक अभ्यास",
  "hero.stat1Value": "12+",
  "hero.stat1Label": "करियर कोर्स",
  "hero.stat2Value": "1,200+",
  "hero.stat2Label": "विद्यार्थी प्रशिक्षित",
  "hero.stat3Value": "08",
  "hero.stat3Label": "वर्षों का अनुभव",
  "hero.stat4Value": "96%",
  "hero.stat4Label": "संतुष्टि दर",
  "lang.label": "Switch to English",
};

const dictionaries: Record<Lang, Dict> = { en, hi };

type LanguageContextValue = {
  lang: Lang;
  toggle: () => void;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  toggle: () => {},
  setLang: () => {},
  t: (key) => en[key] ?? key,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return localStorage.getItem("parangat-lang") === "hi" ? "hi" : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang === "hi" ? "hi" : "en";
    try {
      localStorage.setItem("parangat-lang", lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang: setLangState,
      toggle: () => setLangState((l) => (l === "en" ? "hi" : "en")),
      t: (key: string) => dictionaries[lang][key] ?? en[key] ?? key,
    }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLang = () => useContext(LanguageContext);
