import computerLabImg from "./img/computer-lab.png";
import studentsComputerTrainingImg from "./img/students-computer-training.png";
import classroomPracticeSessionImg from "./img/classroom-practice-session.png";
import instituteComputerClassImg from "./img/institute-computer-class.png";
import labWorkstationRoomImg from "./img/lab-workstation-room.png";
import studentLearningActivityImg from "./img/student-learning-activity.jpeg";
import campusTrainingSessionImg from "./img/campus-training-session.jpeg";
import instituteStudentSessionImg from "./img/institute-student-session.jpeg";
import studentTestSessionImg from "./img/student-test-session.jpeg";

export const contact = {
  phone: "+91 95122 59200",
  phoneAlt: "+91 94263 89287",
  email: "info@parangatcomputer.com",
  address: "2nd Floor, Shreeji Complex, Opp. Town Hall, Station Road, Anand, Gujarat 388001",
  hours: "Mon – Sat · 9:00 AM to 7:00 PM",
  map: "https://maps.google.com/maps?q=Anand%20Gujarat&t=&z=13&ie=UTF8&iwloc=&output=embed",
};

export const stats = [
  { value: "1,200+", label: "Students trained" },
  { value: "12+", label: "Career programs" },
  { value: "8 yrs", label: "Teaching experience" },
  { value: "96%", label: "Learner satisfaction" },
];

export const programs = [
  {
    icon: "monitor",
    title: "Professional Diplomas",
    description:
      "Comprehensive training programs covering office automation, database operations, and desktop publishing — DCA, ADCA, CCC and DTP.",
    tag: "Most enrolled",
  },
  {
    icon: "code",
    title: "Programming & Development",
    description:
      "Build practical coding proficiency across modern programming stacks including Python, Java, C/C++, HTML and JavaScript.",
    tag: "Career track",
  },
  {
    icon: "award",
    title: "Government Computer Courses",
    description:
      "Recognised IT courses aligned with standard certifications including CCC, NIELIT O Level and state government opportunities.",
    tag: "Certified",
  },
  {
    icon: "sparkles",
    title: "AI & Emerging Technology",
    description:
      "Get started with foundational concepts in artificial intelligence, machine learning principles, and modern data literacy.",
    tag: "New",
  },
  {
    icon: "target",
    title: "Competition Preparation",
    description:
      "Improve performance in computer-based tests and exams, boost your aptitude and speed with guided mock tests.",
    tag: "Exam ready",
  },
];

export type Course = {
  slug: string;
  title: string;
  short: string;
  category: "Diplomas" | "Programming" | "Government" | "Advanced";
  tag?: string;
  description: string;
  duration: string;
  mode: string;
  fee: string;
  eligibility: string;
  icon: string;
  accent: "orange" | "blue" | "emerald" | "violet";
  modules: string[];
  outcomes: string[];
};

export const courses: Course[] = [
  {
    slug: "dca",
    title: "DCA (Diploma in Computer Application)",
    short: "DCA",
    category: "Diplomas",
    tag: "Popular",
    description:
      "A practical foundation in computer fundamentals, office productivity applications, internet tools, and everyday operating systems.",
    duration: "6 months",
    mode: "Offline · Weekday",
    fee: "₹8,000",
    eligibility: "10th pass or equivalent",
    icon: "monitor",
    accent: "blue",
    modules: ["Computer fundamentals", "Windows & file management", "MS Word, Excel, PowerPoint", "Internet & email", "DTP basics", "Cyber safety"],
    outcomes: ["Confidently use office software", "Handle digital documentation", "Prepare for entry-level office roles"],
  },
  {
    slug: "adca",
    title: "ADCA (Advanced Diploma)",
    short: "ADCA",
    category: "Diplomas",
    tag: "Career-ready",
    description:
      "A complete computing and office productivity course with typing, accounting tools, presentation design and internet operations.",
    duration: "12 months",
    mode: "Offline · Weekday",
    fee: "₹14,000",
    eligibility: "10th pass or equivalent",
    icon: "layers",
    accent: "blue",
    modules: ["Advanced office suite", "Tally & basic accounting", "Typography & DTP", "Web fundamentals", "Database basics", "Project work"],
    outcomes: ["Build a professional digital skillset", "Manage accounts and reporting", "Apply for administrative roles"],
  },
  {
    slug: "ccc",
    title: "CCC (Computer Concepts)",
    short: "CCC",
    category: "Government",
    tag: "Exam prep",
    description:
      "Government employment standard covering computer fundamentals, internet, email, digital payments and online governance systems.",
    duration: "3 months",
    mode: "Offline & practice labs",
    fee: "₹4,500",
    eligibility: "Open to all learners",
    icon: "landmark",
    accent: "emerald",
    modules: ["Computer fundamentals", "Operating systems", "Word & spreadsheet", "Internet & email", "Digital payments", "Exam pattern practice"],
    outcomes: ["Ace the NIELIT CCC exam", "Build daily digital confidence", "Meet government job prerequisites"],
  },
  {
    slug: "nielit-o-level",
    title: "NIELIT O Level",
    short: "NIELIT",
    category: "Government",
    tag: "Certified",
    description:
      "Nationally recognised IT Foundation course preparation with practical exposure to programming, web technology, and IT systems.",
    duration: "12 months",
    mode: "Offline · Mentor led",
    fee: "₹18,000",
    eligibility: "12th pass / ITI / diploma",
    icon: "graduation",
    accent: "emerald",
    modules: ["IT tools & network basics", "Web design", "Python programming", "Internet of things", "Data structures", "Project & viva"],
    outcomes: ["Prepare for NIELIT certification", "Build a strong IT foundation", "Progress toward advanced diplomas"],
  },
  {
    slug: "python-programming",
    title: "Python Programming",
    short: "Python",
    category: "Programming",
    description:
      "Core syntax, data handling, files, automation, and introductory project work with Python.",
    duration: "3 months",
    mode: "Offline · Lab based",
    fee: "₹6,000",
    eligibility: "Basic computer knowledge",
    icon: "terminal",
    accent: "orange",
    modules: ["Syntax & data types", "Control flow & loops", "Functions & modules", "Files & exceptions", "Automation scripts", "Capstone project"],
    outcomes: ["Write clean Python programs", "Automate routine tasks", "Start your programming journey"],
  },
  {
    slug: "java-programming",
    title: "Java Programming",
    short: "Java",
    category: "Programming",
    description:
      "Object-oriented concepts, robust application structure, and database connectivity with hands-on Java exercises.",
    duration: "4 months",
    mode: "Offline · Lab based",
    fee: "₹8,500",
    eligibility: "Basic programming logic",
    icon: "coffee",
    accent: "orange",
    modules: ["Java syntax & OOP", "Collections & generics", "Exception handling", "JDBC & databases", "GUI basics", "Application project"],
    outcomes: ["Design object-oriented programs", "Connect Java apps with databases", "Prepare for technical interviews"],
  },
  {
    slug: "cpp-programming",
    title: "C / C++ Programming",
    short: "C / C++",
    category: "Programming",
    description:
      "Build strong logic with C and C++, covering memory handling, structures, pointers, and structured programming.",
    duration: "4 months",
    mode: "Offline · Lab based",
    fee: "₹7,500",
    eligibility: "10th pass",
    icon: "binary",
    accent: "orange",
    modules: ["C fundamentals", "Arrays & strings", "Pointers & memory", "File handling", "OOP with C++", "Problem-solving clinic"],
    outcomes: ["Master core programming logic", "Understand memory and data structures", "Crack campus coding rounds"],
  },
  {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence",
    short: "AI",
    category: "Advanced",
    tag: "New batch",
    description:
      "Understand the ideas behind machine learning, neural networks, natural language, and real-world data workflows.",
    duration: "4 months",
    mode: "Offline · Project led",
    fee: "₹12,000",
    eligibility: "Python basics recommended",
    icon: "sparkles",
    accent: "violet",
    modules: ["AI foundations", "Data preparation", "Machine learning intro", "Neural network basics", "Chatbot project", "Ethics & applications"],
    outcomes: ["Build a working AI mini-project", "Understand modern AI workflows", "Explore advanced specialisations"],
  },
  {
    slug: "web-development",
    title: "Web Development",
    short: "Web Dev",
    category: "Programming",
    tag: "Trending",
    description:
      "Create modern, responsive websites using HTML, CSS, JavaScript, and practical UI component thinking.",
    duration: "4 months",
    mode: "Offline · Project led",
    fee: "₹9,500",
    eligibility: "Basic computer knowledge",
    icon: "globe",
    accent: "violet",
    modules: ["HTML semantics", "CSS layout & flexbox", "Responsive design", "JavaScript essentials", "DOM & APIs", "Portfolio website"],
    outcomes: ["Build responsive websites", "Create your own portfolio", "Take on freelance projects"],
  },
];

export const techSkills = [
  { icon: "terminal", title: "Python", text: "Core syntax, scripting, data processing, and programming logic for real-world tasks." },
  { icon: "coffee", title: "Java", text: "Object-oriented classes, structural models, and responsible application building." },
  { icon: "globe", title: "Web Development", text: "HTML5, CSS3, responsive frameworks, and dynamic JavaScript interfaces." },
  { icon: "database", title: "Database Fundamentals", text: "Relational data concepts, SQL querying, indexing, and information management." },
  { icon: "sparkles", title: "Artificial Intelligence", text: "Logic, data handling, intelligent systems, and practical problem-solving workflows." },
  { icon: "brain", title: "Machine Learning", text: "Practical foundations, predictive project thinking, and model literacy." },
];

export const whyChoose = [
  { icon: "book", title: "Practical Computer Education", text: "Hands-on training in digital operations, and industry tools for confident workplace performance." },
  { icon: "compass", title: "Career-Focused Learning", text: "Courses are structured around employable skills, real projects, and step-by-step professional growth." },
  { icon: "layers", title: "Multiple Course Categories", text: "From complete beginner certifications to advanced development specialisations, all under one roof." },
  { icon: "headset", title: "Student Support & Guidance", text: "Instructors provide consistent guidance, practice support, and one-to-one mentorship." },
];

export const steps = [
  { n: "01", title: "Explore Courses", text: "Browse by category and choose the program that fits your goals." },
  { n: "02", title: "Choose Your Program", text: "Compare duration, syllabus and eligibility with our counsellors." },
  { n: "03", title: "Submit Your Enquiry", text: "Share your details and our team will confirm your admission." },
  { n: "04", title: "Connect With Institute", text: "Visit the campus, meet faculty and start learning right away." },
];

export const faqs = [
  { q: "Which courses are available?", a: "We offer professional diplomas (DCA, ADCA, DTP), government certification preparation (CCC, NIELIT O Level), programming tracks (Python, Java, C/C++, Web Development), and an Artificial Intelligence foundation course." },
  { q: "How can I apply for admission?", a: "Use the Apply Now form on this website, call us on +91 95122 59200, or visit the campus. Our admissions team will confirm seat availability and guide you through documents and fee options." },
  { q: "How do I contact the institute?", a: "Call +91 95122 59200, WhatsApp us, or email info@parangatcomputer.com. You can also drop by Mon–Sat, 9:00 AM to 7:00 PM at our Anand campus." },
  { q: "Where can I get course details?", a: "Every course has a dedicated detail page on this website with modules, duration, eligibility and fee information. You can also request a printed brochure at the front desk." },
  { q: "Are classes available for working professionals?", a: "Yes. We run weekday and weekend batches, plus flexible lab hours for working learners. Tell our counsellor your preferred timing during your enquiry." },
  { q: "Do you provide certifications?", a: "Yes. You receive an institute completion certificate for every program. For CCC and NIELIT courses, our curriculum aligns with the official certification syllabus and prepares you for the exam." },
];

export const notices = [
  {
    id: "winter-batch",
    category: "Admissions",
    date: "12 Feb 2026",
    read: "2 min read",
    title: "New Batch Enrolment for DCA & ADCA",
    excerpt: "New batches are now forming for our professional diploma programs, with practical training and career support.",
    body: "Enrolment is open for the March DCA and ADCA batches. Each batch is limited to 18 learners so every student gets dedicated lab time. Both morning and evening schedules are available. Early applicants can take advantage of the current fee structure.",
  },
  {
    id: "ccc-practical",
    category: "Examination",
    date: "08 Feb 2026",
    read: "3 min read",
    title: "CCC & O Level Practical Exam Schedule",
    excerpt: "Registered students should check the upcoming practical exam schedule carefully before arriving at the lab.",
    body: "The practical examinations for registered CCC and NIELIT O Level students will be held as per the official NIELIT calendar. Please bring your admit card and a valid photo ID. Lab orientation sessions will be conducted one week before the exam. Contact the front desk for your individual slot.",
  },
  {
    id: "python-workshop",
    category: "Workshops",
    date: "02 Feb 2026",
    read: "2 min read",
    title: "Weekend Introduction to Python Basics",
    excerpt: "A free weekend workshop introducing programming fundamentals for beginners. Seats are limited.",
    body: "Join our two-day beginner workshop on Python fundamentals. Learn variables, loops, functions and build a small automation exercise with mentor guidance. No prior coding experience needed. Register at the reception or through the enquiry form on this website.",
  },
  {
    id: "ai-orientation",
    category: "Academics",
    date: "24 Jan 2026",
    read: "2 min read",
    title: "AI Foundation Batch Orientation",
    excerpt: "Meet the mentors and understand the project workflow for the upcoming Artificial Intelligence batch.",
    body: "The orientation session for the new AI Foundation batch will cover learning outcomes, weekly lab expectations, and the capstone project. Bring a notebook and your questions. Python beginners are welcome — a preparatory refresher is included.",
  },
  {
    id: "scholarship",
    category: "Scholarships",
    date: "15 Jan 2026",
    read: "1 min read",
    title: "Merit Scholarship for 2026 Learners",
    excerpt: "Eligible students can receive up to 15% off course fees under our merit support initiative.",
    body: "Students with an excellent academic record or demonstrated financial need can apply for the Parangat Merit Support. Submit your last marksheet and a short note at the admissions desk. Limited seats are available across all diploma and programming courses.",
  },
];

export type GalleryItem = {
  id: string;
  src: string;
  title: string;
  category: "Campus" | "Labs" | "Workshops" | "Events" | "Students";
  location: string;
  date: string;
  caption: string;
  ratio: string;
};

export const videoTour = {
  src: "https://videos.pexels.com/video-files/39080391/16629779_1920_1080_25fps.mp4",
  poster: "https://images.pexels.com/videos/39080391/auckland-collaboration-computer-computer-room-39080391.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1280",
  duration: "0:18",
  title: "A quick look inside Parangat",
  text: "Computers on, mentors moving between desks, and learners working through real exercises — this is an ordinary session on our campus.",
};

export const gallery: GalleryItem[] = [
  {
    id: "lab-collaboration",
    src: computerLabImg,
    title: "Inside our computer labs",
    category: "Labs",
    location: "Lab 01 · Anand campus",
    date: "February 2026",
    caption:
      "Mentor and learners working side by side on a live exercise — questions are answered at the desk, not after the chapter.",
    ratio: "aspect-[4/5]",
  },
  {
    id: "focused-practice",
    src: classroomPracticeSessionImg,
    title: "Focused practice, every session",
    category: "Labs",
    location: "Lab 02 · Anand campus",
    date: "January 2026",
    caption:
      "Every class includes supervised lab time so learners leave with practice completed, not just notes taken.",
    ratio: "aspect-[4/3]",
  },
  {
    id: "guided-practice",
    src: studentTestSessionImg,
    title: "Guided digital practice",
    category: "Students",
    location: "Foundation batch",
    date: "January 2026",
    caption: "Beginners build confidence step by step with a mentor checking in at every workstation.",
    ratio: "aspect-[3/2]",
  },
  {
    id: "programming-session",
    src: instituteComputerClassImg,
    title: "Programming & coding session",
    category: "Labs",
    location: "Coding lab",
    date: "December 2025",
    caption: "Python and Java learners work through problem sets together, comparing logic before typing the solution.",
    ratio: "aspect-[4/3]",
  },
  {
    id: "workstations",
    src: labWorkstationRoomImg,
    title: "Modern high-speed workstations",
    category: "Campus",
    location: "Main lab",
    date: "December 2025",
    caption: "40+ current-generation systems, comfortable seating and reliable internet across every lab.",
    ratio: "aspect-[16/10]",
  },
  {
    id: "tech-lesson",
    src: studentLearningActivityImg,
    title: "Explaining technology clearly",
    category: "Workshops",
    location: "Seminar room",
    date: "November 2025",
    caption: "Concepts are introduced with simple, real-world examples before learners open the software.",
    ratio: "aspect-[3/2]",
  },
  {
    id: "desk-support",
    src: campusTrainingSessionImg,
    title: "One-to-one mentor support",
    category: "Workshops",
    location: "Lab 02",
    date: "October 2025",
    caption: "Stuck on a step? Mentors sit with you until it makes sense — no learner is left behind.",
    ratio: "aspect-[4/3]",
  },
  {
    id: "student-project",
    src: studentsComputerTrainingImg,
    title: "Student project collaboration",
    category: "Students",
    location: "Project week",
    date: "September 2025",
    caption: "Learners pair up for capstone projects, sharing responsibilities and reviewing each other’s work.",
    ratio: "aspect-[4/5]",
  },
  {
    id: "graduation",
    src: instituteStudentSessionImg,
    title: "Celebrating our graduates",
    category: "Events",
    location: "Annual ceremony",
    date: "July 2025",
    caption: "Certificates, photos and a lot of proud families — the highlight of the Parangat calendar.",
    ratio: "aspect-[4/3]",
  },
];

export const heroImage = computerLabImg;
export const aboutImage = studentTestSessionImg;

export const navLinks = [
  { label: "Home", hi: "होम", to: "/" },
  { label: "About", hi: "हमारे बारे में", to: "/about" },
  { label: "Courses", hi: "कोर्स", to: "/courses" },
  { label: "Gallery", hi: "गैलरी", to: "/gallery" },
  { label: "Contact", hi: "संपर्क", to: "/contact" },
];
