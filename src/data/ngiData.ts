export interface Institution {
  id: string;
  name: string;
  shortName: string;
  category:
    | "skill_development"
    | "ayurveda_nursing"
    | "biotechnology_management"
    | "industrial_training"
    | "law"
    | "engineering";
  location: string;
  district: string;
  state: string;
  affiliation: string;
  description: string;
  featuredCourses: string[];
  bannerImage: string;
}

export const INSTITUTION_CATEGORIES: Record<Institution["category"], string> = {
  biotechnology_management: "Biotechnology & Management",
  law: "Law",
  engineering: "Engineering & Technology",
  industrial_training: "Industrial Training",
  skill_development: "Skill Development",
  ayurveda_nursing: "Ayurveda Nursing",
};

export interface Course {
  id: string;
  name: string;
  level: 'UG' | 'PG' | 'Diploma' | 'Integrated' | 'Vocational';
  stream: string;
  duration: string;
  institution: string;
  eligibility: string;
  careerProspects: string;
  badge?: string;
}

export interface StatItem {
  number: string;
  label: string;
  description: string;
  iconName: string;
}

export const NGI_STATS: StatItem[] = [
  {
    number: "17+",
    label: "Years of Educational Excellence",
    description: "Established in Upali Oden, Nathdwara near Udaipur, Rajasthan",
    iconName: "Award",
  },
  {
    number: "7",
    label: "Colleges & Training Centres",
    description: "Biotechnology, Law, Engineering, ITI, Skill Development & Ayurved Nursing",
    iconName: "Building2",
  },
  {
    number: "25+",
    label: "Degree, Diploma & Trade Tracks",
    description: "B.Tech, Polytechnic, BCA, B.Sc, M.Sc, ITEP, LL.B, LL.M, ITI & Ayurved Nursing",
    iconName: "GraduationCap",
  },
  {
    number: "8,500+",
    label: "Alumni & Active Students",
    description: "Youth from across Rajasthan, Gujarat, MP and northern states",
    iconName: "Users",
  },
  {
    number: "120+",
    label: "Corporate Recruiting Partners",
    description: "JioMart, JK Tyre, Hindustan Zinc, Maruti Suzuki, Secure Meters & more",
    iconName: "Briefcase",
  },
  {
    number: "30+ Acres",
    label: "Lush Green Aravali Campus",
    description: "One District One Green Champion campus with labs, sports ground & hostels",
    iconName: "TreePine",
  }
];

export const NGI_INSTITUTIONS: Institution[] = [
  {
    id: "nibm",
    name: "Nathdwara Institute of Biotechnology & Management",
    shortName: "NIBM",
    category: "biotechnology_management",
    location: "Upali Oden, Nathdwara",
    district: "Rajsamand",
    state: "Rajasthan",
    affiliation: "Approved by Govt. of Raj., NCTE & AICTE, New Delhi · Affiliated to MLSU, Udaipur",
    description:
      "Premier MLSU-affiliated college offering ITEP (B.Sc. B.Ed.) 2 Unit, B.Sc. (PCM, BCZ, PCC), M.Sc. (Physics, Chemistry, Mathematics, Zoology), and BCA with 11+ dedicated laboratories.",
    featuredCourses: ["ITEP (B.Sc. B.Ed.) 2 Unit", "B.Sc. (PCM, BCZ, PCC)", "M.Sc. (Phy/Chem/Math/Zoo)", "BCA"],
    bannerImage: "/institutions/nibm-card.jpg",
  },
  {
    id: "nlc",
    name: "Nathdwara Law College",
    shortName: "NLC",
    category: "law",
    location: "Upali Oden, Nathdwara",
    district: "Rajsamand",
    state: "Rajasthan",
    affiliation: "Approved by Bar Council of India, New Delhi & Govt. of Rajasthan · Affiliated to Dr. Bhimrao Ambedkar Law University, Jaipur",
    description:
      "Law college of the Nathdwara Group offering LL.B. and LL.M. degrees, with moot court exposure, ~10,000-book law library, and scholarships for meritorious students.",
    featuredCourses: ["LL.B.", "LL.M."],
    bannerImage: "/institutions/nlc-card.jpg",
  },
  {
    id: "niet",
    name: "Nathdwara Institute of Engineering and Technology",
    shortName: "NIET",
    category: "engineering",
    location: "Upali Oden, Nathdwara",
    district: "Rajsamand",
    state: "Rajasthan",
    affiliation: "Approved by AICTE, New Delhi · Affiliated to RTU, Kota & BTER, Jodhpur",
    description:
      "Engineering and polytechnic wing offering B.Tech in Civil, Electrical, Mechanical, and Electronics & Communication Engineering, plus Polytechnic Diplomas in Electrical and Mechanical.",
    featuredCourses: ["B.Tech (Civil/EE/Mech/ECE)", "Polytechnic (Electrical, Mechanical)"],
    bannerImage: "/institutions/niet-card.jpg",
  },
  {
    id: "npiti",
    name: "Nathdwara Private Industrial Training Institute",
    shortName: "NPITI",
    category: "industrial_training",
    location: "Upali Oden, Nathdwara",
    district: "Rajsamand",
    state: "Rajasthan",
    affiliation: "Approved by NCVT, New Delhi (Skill India) · DTE Rajasthan",
    description:
      "Leading vocational training institute in Udaipur division offering 2-year NCVT Electrician and Fitter trades with industrial visits and campus placements.",
    featuredCourses: ["ITI Electrician", "ITI Fitter"],
    bannerImage: "/institutions/npiti-card.jpg",
  },
  {
    id: "skill-centre",
    name: "NGI Skill Development Centre",
    shortName: "NGI SDC",
    category: "skill_development",
    location: "Upali Oden, Nathdwara",
    district: "Rajsamand",
    state: "Rajasthan",
    affiliation: "PMKVY (Skill India) & RSLDC Govt. Skill Schemes",
    description:
      "Dedicated skill-development wing running industry-oriented vocational certification courses under Pradhan Mantri Kaushal Vikas Yojana (PMKVY) and RSLDC.",
    featuredCourses: ["PMKVY Skill Courses", "RSLDC Vocational Training"],
    bannerImage: "/institutions/vdsms-card.jpg",
  },
  {
    id: "ayurved-nursing",
    name: "Nathdwara College of B.Sc. Ayurved Nursing",
    shortName: "NCAN",
    category: "ayurveda_nursing",
    location: "Upali Oden, Nathdwara",
    district: "Rajsamand",
    state: "Rajasthan",
    affiliation: "Approved by Govt. of Rajasthan · Affiliated to Dr. Sarvepalli Radhakrishnan Rajasthan Ayurved University, Jodhpur",
    description:
      "Specialized Ayurved nursing degree college combining modern clinical nursing training with authentic Ayurvedic patient care and Panchakarma therapies.",
    featuredCourses: ["B.Sc. Ayurved Nursing"],
    bannerImage: "/institutions/ayurved-nursing-card.jpg",
  },
  {
    id: "ayurved-training",
    name: "Nathdwara Ayurved Nursing Training Centre",
    shortName: "NANTC",
    category: "ayurveda_nursing",
    location: "Upali Oden, Nathdwara",
    district: "Rajsamand",
    state: "Rajasthan",
    affiliation: "Approved by Govt. of Rajasthan, Jaipur · Affiliated to Rajasthan Ayurveda Nursing Council (RANC), Jaipur",
    description:
      "Dedicated Ayurved nursing & pharmacy training centre offering the Diploma in Ayurved Nursing & Pharmacy (DAN&P) recognised by RANC Jaipur.",
    featuredCourses: ["DAN&P (Diploma in Ayurved Nursing & Pharmacy)"],
    bannerImage: "/institutions/ayurved-nursing.jpg",
  },
];

export const FEATURED_COURSES: Course[] = [
  {
    id: "c-btech-civil",
    name: "B.Tech Civil Engineering",
    level: "UG",
    stream: "Engineering",
    duration: "4 Years",
    institution: "Nathdwara Institute of Engineering & Technology (NIET)",
    eligibility: "10+2 with Physics, Chemistry & Mathematics (REAP / JEE Main or Direct Merit)",
    careerProspects: "Structural Engineer, Highway Construction, PWD, NHAI, Real Estate & Urban Planning",
    badge: "AICTE & RTU",
  },
  {
    id: "c-btech-ee",
    name: "B.Tech Electrical Engineering",
    level: "UG",
    stream: "Engineering",
    duration: "4 Years",
    institution: "Nathdwara Institute of Engineering & Technology (NIET)",
    eligibility: "10+2 with Physics & Mathematics",
    careerProspects: "Power Grid Engineer, AVVNL/DISCOM Junior Engineer, Renewable Energy & Substation Specialist",
  },
  {
    id: "c-btech-mech",
    name: "B.Tech Mechanical Engineering",
    level: "UG",
    stream: "Engineering",
    duration: "4 Years",
    institution: "Nathdwara Institute of Engineering & Technology (NIET)",
    eligibility: "10+2 with PCM (REAP / JEE Main / Direct)",
    careerProspects: "Design Engineer, Automobile Manufacturing (Maruti/Hyundai), Thermal Power Plants, Automation",
  },
  {
    id: "c-btech-ece",
    name: "B.Tech Electronics & Communication Engineering",
    level: "UG",
    stream: "Engineering",
    duration: "4 Years",
    institution: "Nathdwara Institute of Engineering & Technology (NIET)",
    eligibility: "10+2 with Physics & Mathematics",
    careerProspects: "Embedded Systems, Telecom, VLSI, IoT & Industrial Electronics (Secure Meters, Pyrotech)",
    badge: "AICTE & RTU",
  },
  {
    id: "c-polytechnic-ee",
    name: "Polytechnic Diploma — Electrical Engineering",
    level: "Diploma",
    stream: "Engineering",
    duration: "3 Years (2 Yrs Lateral)",
    institution: "Nathdwara Institute of Engineering & Technology (NIET)",
    eligibility: "10th Standard Pass (or 12th Science / ITI for Lateral Entry)",
    careerProspects: "Junior Engineer (JE) in Power Utilities, Railways, Manufacturing & Solar Plants",
    badge: "BTER Jodhpur",
  },
  {
    id: "c-polytechnic-mech",
    name: "Polytechnic Diploma — Mechanical Engineering",
    level: "Diploma",
    stream: "Engineering",
    duration: "3 Years (2 Yrs Lateral)",
    institution: "Nathdwara Institute of Engineering & Technology (NIET)",
    eligibility: "10th Standard Pass (or 12th Science / ITI for Lateral Entry)",
    careerProspects: "Production & Maintenance Supervisor in Automobile, Cement, Tyre & Heavy Industries",
    badge: "BTER Jodhpur",
  },
  {
    id: "c-bca",
    name: "BCA (Bachelor of Computer Applications)",
    level: "UG",
    stream: "Computer Applications",
    duration: "3 Years",
    institution: "Nathdwara Institute of Biotechnology & Management (NIBM)",
    eligibility: "10+2 in Arts, Commerce or Science; admission through MLSU common entrance",
    careerProspects: "Software Engineer, Network Engineer, Database Administrator, System Analyst, MCA / MBA pathways",
    badge: "High Demand",
  },
  {
    id: "c-bsc-pcm",
    name: "B.Sc. (PCM, BCZ, PCC)",
    level: "UG",
    stream: "Basic Sciences",
    duration: "3 Years",
    institution: "Nathdwara Institute of Biotechnology & Management (NIBM)",
    eligibility: "10+2 with Science (Mathematics or Biology) — 70 seats, ₹11,000 per semester",
    careerProspects: "Scientific Officer, Civil Services, School Lecturer, M.Sc., Pharma & Research Pathways",
  },
  {
    id: "c-msc-chem",
    name: "M.Sc. Chemistry (CBCS)",
    level: "PG",
    stream: "Basic Sciences",
    duration: "2 Years",
    institution: "Nathdwara Institute of Biotechnology & Management (NIBM)",
    eligibility: "B.Sc. — 40 seats, ₹11,000 per semester",
    careerProspects: "Lectureship (CSIR NET/SET), Analytical Chemist in Pharma & Mineral Industries, R&D Labs",
    badge: "CBCS Pattern",
  },
  {
    id: "c-msc-phy",
    name: "M.Sc. Physics (CBCS)",
    level: "PG",
    stream: "Basic Sciences",
    duration: "2 Years",
    institution: "Nathdwara Institute of Biotechnology & Management (NIBM)",
    eligibility: "B.Sc. — 40 seats, ₹12,000 per semester",
    careerProspects: "Lectureship (CSIR NET), Physics Researcher, Defense Laboratories, Data Analyst",
    badge: "CBCS Pattern",
  },
  {
    id: "c-msc-math",
    name: "M.Sc. Mathematics (CBCS)",
    level: "PG",
    stream: "Basic Sciences",
    duration: "2 Years",
    institution: "Nathdwara Institute of Biotechnology & Management (NIBM)",
    eligibility: "B.Sc. — 40 seats, ₹10,000 per semester",
    careerProspects: "Operations Research, Actuarial Analyst, Assistant Professor (NET), Data Science",
    badge: "CBCS Pattern",
  },
  {
    id: "c-msc-zoo",
    name: "M.Sc. Zoology (CBCS)",
    level: "PG",
    stream: "Life Sciences",
    duration: "2 Years",
    institution: "Nathdwara Institute of Biotechnology & Management (NIBM)",
    eligibility: "B.Sc. — 25 seats, ₹12,000 per year",
    careerProspects: "Wildlife Biologist, Ecologist, Fisheries Officer, Research Associate, Academic Lecturer",
    badge: "CBCS Pattern",
  },
  {
    id: "c-itep-bsc-bed",
    name: "ITEP (B.Sc. B.Ed.) — 2 Unit",
    level: "Integrated",
    stream: "Teacher Education",
    duration: "4 Years",
    institution: "Nathdwara Institute of Biotechnology & Management (NIBM)",
    eligibility: "10+2 with Science and qualify NCET (NTA) — 100 seats (2 Units)",
    careerProspects: "Secondary School Science Teacher, Educational Content Developer, Academic Coordinator",
    badge: "NCTE Recognised",
  },
  {
    id: "c-bsc-bed",
    name: "B.Sc.-B.Ed. (4-Year Integrated)",
    level: "Integrated",
    stream: "Teacher Education",
    duration: "4 Years",
    institution: "Nathdwara Institute of Biotechnology & Management (NIBM)",
    eligibility: "10+2 Science with 50% (45% reserved); admission through PTET — 50 seats",
    careerProspects: "Govt. & Private School Senior Science Teacher, Educational Consultant, Academics",
    badge: "NCTE Recognised",
  },
  {
    id: "c-ba-bed",
    name: "B.A.-B.Ed. (4-Year Integrated)",
    level: "Integrated",
    stream: "Teacher Education",
    duration: "4 Years",
    institution: "Nathdwara Institute of Biotechnology & Management (NIBM)",
    eligibility: "10+2 with 50% (45% reserved); admission through PTET — 50 seats",
    careerProspects: "Senior Secondary School Teacher, Civil Services Aspirant, Academic Instructor",
    badge: "Integrated Program",
  },
  {
    id: "c-llb",
    name: "LL.B. (Bachelor of Law)",
    level: "UG",
    stream: "Law",
    duration: "3 Years",
    institution: "Nathdwara Law College (NLC)",
    eligibility: "Graduation in any discipline — 45% General, 42% OBC, 40% SC/ST",
    careerProspects: "Advocate, Legal Advisor, Judicial Services Aspirant, Corporate and Government Legal Roles",
    badge: "BCI Approved",
  },
  {
    id: "c-llm",
    name: "LL.M. (Master of Laws)",
    level: "PG",
    stream: "Law",
    duration: "2 Years",
    institution: "Nathdwara Law College (NLC)",
    eligibility: "LL.B. degree from a recognised university as per BCI & ALU Jaipur norms",
    careerProspects: "Legal Academician, Judicial Services, Senior Legal Counsel, Corporate & Policy Research",
    badge: "BCI Approved",
  },
  {
    id: "c-bsc-ayurved-nursing",
    name: "B.Sc. Ayurved Nursing",
    level: "UG",
    stream: "Ayurveda Nursing",
    duration: "4 Years",
    institution: "Nathdwara College of B.Sc. Ayurved Nursing (NCAN)",
    eligibility: "10+2 with Physics, Chemistry & Biology (PCB) as per DSRRAU Jodhpur norms",
    careerProspects: "Ayurvedic Hospital Staff Nurse, Panchakarma Specialist Nurse, Ayush Medical Officer Assistant, Wellness Clinics",
    badge: "DSRRAU Jodhpur",
  },
  {
    id: "c-dan-p",
    name: "DAN&P (Diploma in Ayurved Nursing & Pharmacy)",
    level: "Diploma",
    stream: "Ayurveda Nursing",
    duration: "2.5 Years",
    institution: "Nathdwara Ayurved Nursing Training Centre (NANTC)",
    eligibility: "10+2 with Science (PCB) or recognised equivalent as per RANC Jaipur norms",
    careerProspects: "Government Ayush Clinics, Ayurvedic Dispensaries, Herbal Pharmacy In-charge",
    badge: "RANC Jaipur",
  },
  {
    id: "c-pmkvy-skill",
    name: "PMKVY Skill Certification Programmes",
    level: "Vocational",
    stream: "Skill Development",
    duration: "6 - 12 Months",
    institution: "NGI Skill Development Centre (NGI SDC)",
    eligibility: "10th or 12th Standard pass under Pradhan Mantri Kaushal Vikas Yojana guidelines",
    careerProspects: "Industry-certified technicians, retail, healthcare support & service sector roles",
    badge: "PMKVY / Skill India",
  },
  {
    id: "c-rsldc-skill",
    name: "RSLDC Vocational Training Programmes",
    level: "Vocational",
    stream: "Skill Development",
    duration: "3 - 12 Months",
    institution: "NGI Skill Development Centre (NGI SDC)",
    eligibility: "10th / 12th pass Rajasthan youth as per RSLDC norms",
    careerProspects: "State-sponsored job-linked placement across Rajasthan industrial and service sectors",
    badge: "RSLDC Rajasthan",
  },
  {
    id: "c-iti-elec",
    name: "ITI Electrician",
    level: "Vocational",
    stream: "Technical Trades",
    duration: "2 Years",
    institution: "Nathdwara Private Industrial Training Institute (NPITI)",
    eligibility: "10th Pass with Science and Math from recognized board",
    careerProspects: "Certified Electrician in Indian Railways, AVVNL/JVVNL DISCOMs, Thermal Power Stations, Industrial Plants",
    badge: "NCVT Approved",
  },
  {
    id: "c-iti-fitter",
    name: "ITI Fitter",
    level: "Vocational",
    stream: "Technical Trades",
    duration: "2 Years",
    institution: "Nathdwara Private Industrial Training Institute (NPITI)",
    eligibility: "10th Pass from recognized board",
    careerProspects: "Loco Workshop Fitter in Railways, Plant Maintenance Technician in Cement & Marble industries, BHEL, DRDO",
    badge: "NCVT Approved",
  },
];

export const PLACEMENT_PARTNERS = [
  { name: "JioMart", category: "Retail & Tech" },
  { name: "JK Tyre", category: "Manufacturing" },
  { name: "Hindustan Zinc", category: "Metals & Mining" },
  { name: "Maruti Suzuki", category: "Automotive" },
  { name: "Hyundai", category: "Automotive" },
  { name: "Pyrotech", category: "Industrial Control" },
  { name: "Miraj Group", category: "Diversified FMCG" },
  { name: "Welspun India", category: "Manufacturing" },
  { name: "ArcGate", category: "IT & BPO" },
  { name: "Ananta Hotels", category: "Hospitality" },
  { name: "Gitanjali Minerals", category: "Minerals" },
  { name: "Secure Meters", category: "Electronics / IoT" },
  { name: "Tempsens", category: "Thermal & Sensors" },
  { name: "Jindal Aluminium", category: "Core Metals" },
  { name: "Luminous", category: "Power & Energy" },
  { name: "JK Lakshmi", category: "Core Cement" },
  { name: "INOX Green", category: "Renewable Energy" },
  { name: "AVVNL", category: "Power Utility" },
  { name: "Birla A1 Cement", category: "Core Industry" },
  { name: "Yadav Measurements", category: "Electrical Testing" },
];

export const CAMPUS_FACILITIES = [
  {
    title: "Advanced Computer & IT Labs",
    tagline: "High-Speed Computing",
    description: "Over 500 modern computer systems, dedicated high-speed optical fiber leased line, latest IDEs, Python, Java, Oracle & AI development software.",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=700&q=80",
    iconName: "Monitor",
  },
  {
    title: "Central Digital Library & NPTEL",
    tagline: "35,000+ Volumes & DELNET",
    description: "Rich collection of engineering, management, science, pharmacy, and education books, national journals, e-books, and active NPTEL local chapter.",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=700&q=80",
    iconName: "BookOpen",
  },
  {
    title: "Engineering Workshops & Labs",
    tagline: "Hands-on Practical Training",
    description: "Fully equipped machine shop, carpentry, fitting, welding, foundry, civil surveying, fluid mechanics, electrical machines, and electronics testing labs.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=700&q=80",
    iconName: "Wrench",
  },
  {
    title: "Biotechnology & Pharmacy Labs",
    tagline: "State-of-the-Art Research",
    description: "Sophisticated tissue culture, microbiology, molecular biology, pharmacognosy, pharmaceutics, and analytical chemistry laboratories.",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=700&q=80",
    iconName: "FlaskConical",
  },
  {
    title: "Separate Boys & Girls Hostels",
    tagline: "Safe & Comfortable Living",
    description: "On-campus hostels with nutritious hygienic mess, RO drinking water, 24/7 security surveillance, recreational indoor games, and study rooms.",
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=700&q=80",
    iconName: "Home",
  },
  {
    title: "College Bus Fleet & Sports Ground",
    tagline: "Connectivity & Physical Wellness",
    description: "Daily bus service connecting Udaipur, Nathdwara, Rajsamand, Kankroli, Mavli & Fatehnagar, plus sprawling cricket, volleyball, and athletic grounds.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=700&q=80",
    iconName: "Bus",
  }
];

export const SCHOLARSHIPS = [
  {
    title: "Rajasthan SJE Post-Matric Scholarship",
    waiver: "100% Tuition & Maintenance Allowance",
    criteria: "Eligible SC, ST, OBC, SBC, and EBC students belonging to Rajasthan under State Govt. social justice guidelines.",
    category: "Government Aid",
  },
  {
    title: "NGI Board Merit Scholarship",
    waiver: "Up to 50% Tuition Fee Concession",
    criteria: "Students securing 80%+ marks in 10+2 (RBSE / CBSE) or high rank in JEE Main / REAP / PTET examinations.",
    category: "Academic Excellence",
  },
  {
    title: "Beti Padhao Girl Child Incentive",
    waiver: "Special 20% Fee Concession",
    criteria: "Encouraging female students of Mewar and Rajasthan to pursue technical, pharmacy, and higher professional education.",
    category: "Women Empowerment",
  },
  {
    title: "Defense Personnel & Police Wards",
    waiver: "25% Fee Exemption",
    criteria: "Children of Indian Armed Forces, Ex-Servicemen, Paramilitary forces, and Rajasthan Police officers.",
    category: "National Service",
  },
  {
    title: "Shrinathji Need-Based Concession",
    waiver: "Up to 30% Fee Waiver",
    criteria: "Economically weaker families, orphans, and single-parent wards after institutional verification.",
    category: "Philanthropic Aid",
  }
];

export const LATEST_NEWS = [
  {
    date: "Admissions 2026-27",
    category: "Admissions",
    title: "Direct Admission Open for B.Tech, BCA, B.Sc, B.Pharm, D.Pharm, BA-B.Ed, B.Sc-B.Ed & Polytechnic for Academic Session 2026-27.",
    urgent: true,
  },
  {
    date: "12 Nov 2026",
    category: "Campus Placement",
    title: "Major placement drive held at NGI: Wonder Cement, Secure Meters, and Pyrotech recruit engineering and BCA graduates.",
    urgent: false,
  },
  {
    date: "08 Nov 2026",
    category: "Academic Notice",
    title: "RTU Kota Semester Examination forms and internal assessment submission schedule announced for NIET students.",
    urgent: false,
  },
  {
    date: "01 Nov 2026",
    category: "Events",
    title: "Annual Tech-Fest & Sports Meet 'Udaan' celebrated with great enthusiasm across Nathdwara campus.",
    urgent: false,
  }
];

export const TESTIMONIALS = [
  {
    name: "Vikram Singh Gehlot",
    batch: "B.Tech CSE (Batch 2023)",
    institution: "NIET Nathdwara",
    role: "Software Engineer, Infosys",
    quote: "The practical programming labs and dedicated Training & Placement guidance at NIET gave me the technical skill foundation to clear multiple MNC rounds right from campus.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Sneha Sharma",
    batch: "B.Sc-B.Ed Integrated (Batch 2024)",
    institution: "Nathdwara College of Education",
    role: "Senior Science Educator, Udaipur",
    quote: "The 4-year integrated B.Sc.-B.Ed. at NGI saved me a complete academic year. The teaching practice sessions and micro-teaching methodology are outstanding.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Mohit Kumawat",
    batch: "BCA (Batch 2023)",
    institution: "NIBM Nathdwara",
    role: "Web Applications Developer, Pyrotech",
    quote: "Studying BCA at NIBM under MLSU curriculum with hands-on industrial projects helped me build a real-world software portfolio before graduation.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  }
];
