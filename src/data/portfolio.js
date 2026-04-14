// ─── Portfolio Content Data ─────────────────────────────────────────────────
// Edit this file to personalize your portfolio with your own info.

export const personalInfo = {
  name: "Nilesh Rahane",
  title: "IT Student & Java Developer",
  tagline: "I build software with",
  taglineHighlight: "logic, passion & purpose.",
  bio: "I'm a motivated Information Technology student at Sanjivani College of Engineering with a CGPA of 9.05. I'm passionate about Java development, data structures and algorithms, and building real-world applications — from Android apps to interactive web experiences.",
  bio2: "I've solved 300+ problems on LeetCode and love tackling algorithmic challenges. I'm actively seeking Software Engineering Internship or Java Developer Internship opportunities to contribute to impactful projects.",
  location: "Kopargaon, Maharashtra, India",
  email: "nileshrahane8@gmail.com",
  phone: "+91 8208887664",
  resumeUrl: "/CV.pdf",
  stats: [
    { value: "300+", label: "LeetCode Problems" },
    { value: "9.05", label: "CGPA / 10" },
    { value: "3+", label: "Projects Built" },
    { value: "1+", label: "Years Coding" },
  ],
};

export const socialLinks = [
  { name: "GitHub", url: "https://github.com/Nilesh-Rahane", icon: "FiGithub" },
  { name: "LinkedIn", url: "https://linkedin.com/in/nilesh-rahane", icon: "FiLinkedin" },
  { name: "Email", url: "mailto:nileshrahane8@gmail.com", icon: "FiMail" },
];

export const education = [
  {
    degree: "B.Tech in Information Technology",
    institution: "Sanjivani College of Engineering, Kopargaon",
    period: "2024 – 2028",
    description: "Pursuing a Bachelor of Technology in Information Technology. Maintaining a strong academic record with focus on software engineering fundamentals, data structures, and application development.",
    gpa: "9.05 / 10",
    side: "left",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Shri Samarth Junior College, Lakh, Khandala",
    period: "2023 – 2024",
    description: "Completed HSC with a solid academic foundation. Developed interest in computer science and programming during this period.",
    gpa: "74.67%",
    side: "right",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Bharat Patil Secondary High School",
    period: "2021 – 2022",
    description: "Completed SSC with distinction. Demonstrated strong aptitude in mathematics and science subjects.",
    gpa: "84%",
    side: "left",
  },
];

export const skills = {
  technical: [
    { name: "Java", level: 88, icon: "SiJava" },
    { name: "C Programming", level: 80, icon: "SiC" },
    { name: "SQL / MySQL", level: 82, icon: "SiMysql" },
    { name: "Data Structures & Algorithms", level: 85, icon: "SiLeetcode" },
    { name: "HTML & CSS", level: 78, icon: "SiHtml5" },
    { name: "JavaScript", level: 72, icon: "SiJavascript" },
  ],
  tools: [
    { name: "Kotlin (Android)", level: 75, icon: "SiKotlin" },
    { name: "Firebase", level: 78, icon: "SiFirebase" },
    { name: "Git & GitHub", level: 85, icon: "SiGit" },
    { name: "Android Studio", level: 72, icon: "SiAndroidstudio" },
    { name: "MySQL / DBMS", level: 80, icon: "SiMysql" },
    { name: "Object-Oriented Programming", level: 88, icon: "SiJava" },
  ],
};

export const projects = [
  {
    title: "Grocery Shop Android App",
    description: "A full-featured Android application for grocery shop management built with Kotlin. Implements Firebase Authentication for secure user access and Firebase Realtime Database for managing product and user data with smooth performance.",
    tags: ["Kotlin", "Firebase Auth", "Firebase Realtime DB", "Android"],
    category: "Android",
    image: null,
    gradient: "from-violet-600 to-indigo-600",
    github: "https://github.com/Nilesh-Rahane",
    live: "#",
    featured: true,
  },
  {
    title: "To-Do List Web Application",
    description: "A responsive web-based To-Do List application with a clean and intuitive interface. Features task creation, editing, updating, and deletion using vanilla JavaScript with local state management.",
    tags: ["HTML", "CSS", "JavaScript"],
    category: "Web",
    image: null,
    gradient: "from-cyan-600 to-blue-600",
    github: "https://github.com/Nilesh-Rahane",
    live: "#",
    featured: true,
  },
  {
    title: "Simon Says Game",
    description: "An interactive Simon Says memory game with progressive difficulty levels. Features game logic, real-time score tracking, responsive visual feedback, and an engaging user interface built with HTML, CSS, and JavaScript.",
    tags: ["HTML", "CSS", "JavaScript"],
    category: "Web",
    image: null,
    gradient: "from-emerald-600 to-teal-600",
    github: "https://github.com/Nilesh-Rahane",
    live: "#",
    featured: false,
  },
];

export const achievements = [
  {
    title: "300+ LeetCode Problems Solved",
    description: "Demonstrated strong problem-solving ability by solving over 300 coding problems, covering Arrays, Strings, Stacks, Linked Lists, Queues, Trees, Hashing, and Monotonic Stack.",
    icon: "🏆",
  },
  {
    title: "9.05 CGPA",
    description: "Maintaining an excellent academic record of 9.05/10 in B.Tech Information Technology at Sanjivani College of Engineering.",
    icon: "⭐",
  },
];

export const navLinks = [
  { label: "Home", to: "hero" },
  { label: "About", to: "about" },
  { label: "Education", to: "education" },
  { label: "Skills", to: "skills" },
  { label: "Projects", to: "projects" },
  { label: "Contact", to: "contact" },
];
