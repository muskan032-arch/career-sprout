const baseCareers = [
    // ==========================================
  // TECHNOLOGY & IT
  // ==========================================
  {
    id: 1,
    slug: "frontend-developer",
    title: "Frontend Developer",
    category: "Technology & IT",
    level: "Beginner",
    duration: "6–12 months",
    icon: "💻",
    description: "Build responsive, accessible, and interactive websites and web applications.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Git"],
  },
  {
    id: 2,
    slug: "backend-developer",
    title: "Backend Developer",
    category: "Technology & IT",
    level: "Intermediate",
    duration: "8–14 months",
    icon: "⚙️",
    description: "Develop server-side applications, APIs, databases, and application logic.",
    skills: ["Node.js", "APIs", "Databases", "Authentication", "Git"],
  },
  {
    id: 3,
    slug: "full-stack-developer",
    title: "Full Stack Developer",
    category: "Technology & IT",
    level: "Intermediate",
    duration: "12–18 months",
    icon: "🚀",
    description: "Build complete web applications across frontend and backend technologies.",
    skills: ["React", "Node.js", "MongoDB", "APIs", "Git"],
  },
  {
    id: 4,
    slug: "software-engineer",
    title: "Software Engineer",
    category: "Technology & IT",
    level: "Intermediate",
    duration: "8–18 months",
    icon: "🖥️",
    description: "Design, develop, test, and maintain software applications to solve problems.",
    skills: ["Programming", "Data Structures", "Algorithms", "Git", "Testing"],
  },
  {
    id: 5,
    slug: "mobile-app-developer",
    title: "Mobile App Developer",
    category: "Technology & IT",
    level: "Intermediate",
    duration: "8–15 months",
    icon: "📱",
    description: "Create mobile applications for Android, iOS, or cross-platform devices.",
    skills: ["Kotlin", "Swift", "React Native", "APIs", "UI Design"],
  },
  {
    id: 6,
    slug: "qa-test-engineer",
    title: "QA & Test Engineer",
    category: "Technology & IT",
    level: "Beginner",
    duration: "4–9 months",
    icon: "🧪",
    description: "Test software, identify defects, and help teams deliver reliable products.",
    skills: ["Manual Testing", "Test Cases", "Bug Tracking", "SQL", "Automation"],
  },
  {
    id: 7,
    slug: "cybersecurity-analyst",
    title: "Cybersecurity Analyst",
    category: "Technology & IT",
    level: "Intermediate",
    duration: "8–18 months",
    icon: "🛡️",
    description: "Monitor systems, investigate security incidents, and reduce cyber risks.",
    skills: ["Networking", "Linux", "Security Fundamentals", "SIEM", "Risk Analysis"],
  },
  {
    id: 8,
    slug: "cloud-engineer",
    title: "Cloud Engineer",
    category: "Technology & IT",
    level: "Intermediate",
    duration: "8–16 months",
    icon: "☁️",
    description: "Deploy and manage cloud infrastructure, services, and scalable systems.",
    skills: ["Cloud Computing", "Linux", "Networking", "Docker", "AWS or Azure"],
  },
  {
    id: 9,
    slug: "data-analyst",
    title: "Data Analyst",
    category: "Data & Analytics",
    level: "Beginner",
    duration: "6–10 months",
    icon: "📊",
    description: "Analyze information and create reports that support better decisions.",
    skills: ["Excel", "SQL", "Statistics", "Power BI", "Python"],
  },
  {
    id: 10,
    slug: "data-scientist",
    title: "Data Scientist",
    category: "Data & Analytics",
    level: "Advanced",
    duration: "12–24 months",
    icon: "🔬",
    description: "Use statistics, programming, and modelling to investigate complex data.",
    skills: ["Python", "Statistics", "Machine Learning", "SQL", "Data Visualization"],
  },
  {
    id: 11,
    slug: "machine-learning-engineer",
    title: "Machine Learning Engineer",
    category: "AI & Machine Learning",
    level: "Advanced",
    duration: "12–24 months",
    icon: "🤖",
    description: "Build, evaluate, and deploy systems that learn patterns from data.",
    skills: ["Python", "Machine Learning", "Mathematics", "Model Evaluation", "MLOps"],
  },

  // ==========================================
  // HEALTHCARE & LIFE SCIENCES
  // ==========================================
  {
    id: 12,
    slug: "doctor",
    title: "Doctor / Physician",
    category: "Healthcare & Life Sciences",
    level: "Advanced",
    duration: "5.5+ years in India",
    icon: "🩺",
    description: "Diagnose illnesses, provide treatment, and support patients' health.",
    skills: ["Medical Science", "Clinical Reasoning", "Communication", "Ethics"],
  },
  {
    id: 13,
    slug: "nurse",
    title: "Nurse",
    category: "Healthcare & Life Sciences",
    level: "Intermediate",
    duration: "Course-dependent",
    icon: "🩹",
    description: "Provide patient care, monitor health, and coordinate with medical teams.",
    skills: ["Patient Care", "Clinical Skills", "Communication", "Medical Ethics"],
  },
  {
    id: 14,
    slug: "pharmacist",
    title: "Pharmacist",
    category: "Healthcare & Life Sciences",
    level: "Intermediate",
    duration: "Course-dependent",
    icon: "💊",
    description: "Support the safe use of medicines and provide medication guidance.",
    skills: ["Pharmacology", "Drug Safety", "Attention to Detail", "Communication"],
  },
  {
    id: 15,
    slug: "physiotherapist",
    title: "Physiotherapist",
    category: "Healthcare & Life Sciences",
    level: "Intermediate",
    duration: "Course-dependent",
    icon: "🏃",
    description: "Help people improve movement, recover from injuries, and manage physical conditions.",
    skills: ["Human Anatomy", "Rehabilitation", "Exercise Therapy", "Patient Communication"],
  },
  {
    id: 16,
    slug: "medical-lab-technologist",
    title: "Medical Laboratory Technologist",
    category: "Healthcare & Life Sciences",
    level: "Intermediate",
    duration: "Course-dependent",
    icon: "🔬",
    description: "Perform laboratory tests that help healthcare teams diagnose and monitor conditions.",
    skills: ["Laboratory Techniques", "Biology", "Quality Control", "Accuracy"],
  },
  {
    id: 17,
    slug: "nutritionist",
    title: "Nutritionist",
    category: "Healthcare & Life Sciences",
    level: "Beginner",
    duration: "Course-dependent",
    icon: "🥗",
    description: "Help people understand nutrition and develop appropriate food habits.",
    skills: ["Nutrition Science", "Food Science", "Communication", "Research"],
  },

  // ==========================================
  // BUSINESS & MANAGEMENT
  // ==========================================
  {
    id: 18,
    slug: "business-analyst",
    title: "Business Analyst",
    category: "Business & Management",
    level: "Beginner",
    duration: "4–9 months",
    icon: "📈",
    description: "Understand business needs, analyze processes, and recommend improvements.",
    skills: ["Analytical Thinking", "Excel", "Documentation", "Communication", "SQL"],
  },
  {
    id: 19,
    slug: "marketing-specialist",
    title: "Marketing Specialist",
    category: "Business & Management",
    level: "Beginner",
    duration: "4–9 months",
    icon: "📣",
    description: "Help businesses reach audiences through research, campaigns, and marketing channels.",
    skills: ["Market Research", "Content Strategy", "Analytics", "Communication"],
  },
  {
    id: 20,
    slug: "human-resources-specialist",
    title: "Human Resources Specialist",
    category: "Business & Management",
    level: "Beginner",
    duration: "4–9 months",
    icon: "🤝",
    description: "Support recruitment, onboarding, employee relations, and workplace processes.",
    skills: ["Communication", "Recruitment", "Organization", "Conflict Resolution"],
  },
  {
    id: 21,
    slug: "accountant",
    title: "Accountant",
    category: "Business & Management",
    level: "Beginner",
    duration: "6–18 months",
    icon: "🧾",
    description: "Maintain financial records, prepare reports, and support financial compliance.",
    skills: ["Accounting", "Excel", "Financial Reporting", "Attention to Detail"],
  },
  {
    id: 22,
    slug: "financial-analyst",
    title: "Financial Analyst",
    category: "Business & Management",
    level: "Intermediate",
    duration: "6–12 months",
    icon: "💹",
    description: "Evaluate financial information and help organizations make informed decisions.",
    skills: ["Financial Modelling", "Excel", "Accounting", "Research", "Analysis"],
  },
  {
    id: 23,
    slug: "entrepreneur",
    title: "Entrepreneur",
    category: "Business & Management",
    level: "Beginner",
    duration: "Varies by business",
    icon: "💡",
    description: "Identify a market need and build a product, service, or business around it.",
    skills: ["Problem Solving", "Planning", "Sales", "Finance", "Adaptability"],
  },

  // ==========================================
  // ARTS, DESIGN & MEDIA
  // ==========================================
  {
    id: 24,
    slug: "ui-ux-designer",
    title: "UI/UX Designer",
    category: "Arts, Design & Media",
    level: "Beginner",
    duration: "6–12 months",
    icon: "🎨",
    description: "Research user needs and design useful, intuitive digital experiences.",
    skills: ["Figma", "Wireframing", "Prototyping", "User Research", "Design Systems"],
  },
  {
    id: 25,
    slug: "graphic-designer",
    title: "Graphic Designer",
    category: "Arts, Design & Media",
    level: "Beginner",
    duration: "4–9 months",
    icon: "🖌️",
    description: "Create visual designs for brands, publications, campaigns, and digital media.",
    skills: ["Typography", "Layout", "Color Theory", "Photoshop", "Illustrator"],
  },
  {
    id: 26,
    slug: "animator",
    title: "Animator",
    category: "Arts, Design & Media",
    level: "Intermediate",
    duration: "8–18 months",
    icon: "🎬",
    description: "Bring characters, illustrations, and visual stories to life through motion.",
    skills: ["Animation Principles", "Storyboarding", "Blender", "Timing", "Visual Storytelling"],
  },
  {
    id: 27,
    slug: "content-writer",
    title: "Content Writer",
    category: "Arts, Design & Media",
    level: "Beginner",
    duration: "3–6 months",
    icon: "✍️",
    description: "Write clear, useful content for websites, publications, and digital campaigns.",
    skills: ["Writing", "Research", "Editing", "SEO Basics", "Communication"],
  },
  {
    id: 28,
    slug: "photographer",
    title: "Photographer",
    category: "Arts, Design & Media",
    level: "Beginner",
    duration: "3–12 months",
    icon: "📷",
    description: "Create photographs for portraits, events, products, journalism, or art.",
    skills: ["Composition", "Lighting", "Camera Operation", "Editing", "Visual Storytelling"],
  },
  {
    id: 29,
    slug: "journalist",
    title: "Journalist",
    category: "Arts, Design & Media",
    level: "Intermediate",
    duration: "Course- or experience-dependent",
    icon: "📰",
    description: "Research, verify, and communicate news and stories to the public.",
    skills: ["Research", "Interviewing", "Writing", "Fact-Checking", "Ethics"],
  },

  // ==========================================
  // EDUCATION & RESEARCH
  // ==========================================
  {
    id: 30,
    slug: "teacher",
    title: "Teacher",
    category: "Education & Research",
    level: "Intermediate",
    duration: "Qualification-dependent",
    icon: "📚",
    description: "Help students learn through lessons, assessment, and classroom support.",
    skills: ["Subject Knowledge", "Lesson Planning", "Communication", "Assessment"],
  },
  {
    id: 31,
    slug: "professor",
    title: "Professor / Lecturer",
    category: "Education & Research",
    level: "Advanced",
    duration: "Several years of higher education",
    icon: "🎓",
    description: "Teach at higher-education institutions and contribute to academic research.",
    skills: ["Subject Expertise", "Research", "Presentation", "Academic Writing"],
  },
  {
    id: 32,
    slug: "research-assistant",
    title: "Research Assistant",
    category: "Education & Research",
    level: "Intermediate",
    duration: "Varies by research field",
    icon: "🧬",
    description: "Support studies by collecting information, analyzing results, and documenting findings.",
    skills: ["Research Methods", "Data Collection", "Analysis", "Documentation"],
  },
  {
    id: 33,
    slug: "educational-counselor",
    title: "Educational Counselor",
    category: "Education & Research",
    level: "Intermediate",
    duration: "Qualification-dependent",
    icon: "🧭",
    description: "Help learners understand educational options and plan their academic journeys.",
    skills: ["Active Listening", "Communication", "Planning", "Student Support"],
  },

  // ==========================================
  // ENGINEERING & INFRASTRUCTURE
  // ==========================================
  {
    id: 34,
    slug: "civil-engineer",
    title: "Civil Engineer",
    category: "Engineering & Infrastructure",
    level: "Intermediate",
    duration: "Degree-dependent",
    icon: "🏗️",
    description: "Plan, design, and oversee infrastructure such as roads, buildings, and bridges.",
    skills: ["Structural Concepts", "CAD", "Mathematics", "Project Planning"],
  },
  {
    id: 35,
    slug: "mechanical-engineer",
    title: "Mechanical Engineer",
    category: "Engineering & Infrastructure",
    level: "Intermediate",
    duration: "Degree-dependent",
    icon: "⚙️",
    description: "Design, analyze, and improve machines, mechanical systems, and products.",
    skills: ["Mechanics", "CAD", "Thermodynamics", "Problem Solving"],
  },
  {
    id: 36,
    slug: "electrical-engineer",
    title: "Electrical Engineer",
    category: "Engineering & Infrastructure",
    level: "Intermediate",
    duration: "Degree-dependent",
    icon: "⚡",
    description: "Work with electrical systems, power distribution, equipment, and controls.",
    skills: ["Circuit Analysis", "Electrical Systems", "Safety", "Problem Solving"],
  },
  {
    id: 37,
    slug: "architect",
    title: "Architect",
    category: "Engineering & Infrastructure",
    level: "Advanced",
    duration: "Qualification and registration-dependent",
    icon: "🏛️",
    description: "Plan building spaces by balancing function, safety, design, and sustainability.",
    skills: ["Design", "Spatial Planning", "CAD/BIM", "Building Codes", "Communication"],
  },
  {
    id: 38,
    slug: "environmental-engineer",
    title: "Environmental Engineer",
    category: "Engineering & Infrastructure",
    level: "Intermediate",
    duration: "Degree-dependent",
    icon: "🌱",
    description: "Develop engineering solutions for pollution control, waste, water, and sustainability.",
    skills: ["Environmental Science", "Engineering", "Data Analysis", "Regulations"],
  },

  // ==========================================
  // LAW, GOVERNMENT & PUBLIC SERVICE
  // ==========================================
  {
    id: 39,
    slug: "lawyer",
    title: "Lawyer",
    category: "Law & Public Service",
    level: "Advanced",
    duration: "Law degree and applicable enrolment requirements",
    icon: "⚖️",
    description: "Advise clients, interpret laws, prepare legal documents, and represent cases where authorized.",
    skills: ["Legal Research", "Writing", "Reasoning", "Advocacy", "Ethics"],
  },
  {
    id: 40,
    slug: "legal-assistant",
    title: "Legal Assistant",
    category: "Law & Public Service",
    level: "Beginner",
    duration: "3–12 months",
    icon: "📄",
    description: "Help legal teams organize documents, conduct research, and manage case administration.",
    skills: ["Documentation", "Research", "Organization", "Attention to Detail"],
  },
  {
    id: 41,
    slug: "civil-services-officer",
    title: "Civil Services Officer",
    category: "Law & Public Service",
    level: "Advanced",
    duration: "Exam preparation varies",
    icon: "🏛️",
    description: "Work in public administration and government services through relevant recruitment routes.",
    skills: ["General Studies", "Reasoning", "Writing", "Public Administration"],
  },
  {
    id: 42,
    slug: "social-worker",
    title: "Social Worker",
    category: "Law & Public Service",
    level: "Intermediate",
    duration: "Qualification-dependent",
    icon: "🫶",
    description: "Support individuals and communities and connect people with appropriate services.",
    skills: ["Empathy", "Communication", "Case Management", "Community Support"],
  },

  // ==========================================
  // HOSPITALITY, TRAVEL & CULINARY ARTS
  // ==========================================
  {
    id: 43,
    slug: "chef",
    title: "Chef",
    category: "Hospitality & Travel",
    level: "Beginner",
    duration: "6–24 months",
    icon: "👨‍🍳",
    description: "Prepare food, develop menus, and maintain quality and safety in a kitchen.",
    skills: ["Cooking Techniques", "Food Safety", "Menu Planning", "Time Management"],
  },
  {
    id: 44,
    slug: "hotel-manager",
    title: "Hotel Manager",
    category: "Hospitality & Travel",
    level: "Intermediate",
    duration: "Course- and experience-dependent",
    icon: "🏨",
    description: "Coordinate hotel operations, guest services, teams, and business performance.",
    skills: ["Customer Service", "Operations", "Leadership", "Communication"],
  },
  {
    id: 45,
    slug: "travel-consultant",
    title: "Travel Consultant",
    category: "Hospitality & Travel",
    level: "Beginner",
    duration: "3–9 months",
    icon: "✈️",
    description: "Help clients plan trips, compare travel options, and organize bookings.",
    skills: ["Destination Knowledge", "Planning", "Customer Service", "Communication"],
  },
  {
    id: 46,
    slug: "event-planner",
    title: "Event Planner",
    category: "Hospitality & Travel",
    level: "Beginner",
    duration: "3–9 months",
    icon: "🎉",
    description: "Organize events by coordinating budgets, venues, vendors, schedules, and guests.",
    skills: ["Organization", "Budgeting", "Negotiation", "Communication", "Problem Solving"],
  },
];

const careerProfiles = {
  "frontend-developer": {
    subcategory: "Software Development",
    interests: ["technology", "creative"],
    assessmentSkills: ["technical", "creativity", "problem_solving"],
  },
  "backend-developer": {
    subcategory: "Software Development",
    interests: ["technology"],
    assessmentSkills: ["technical", "problem_solving", "analytical"],
  },
  "full-stack-developer": {
    subcategory: "Software Development",
    interests: ["technology", "creative"],
    assessmentSkills: ["technical", "problem_solving", "analytical"],
  },
  "software-engineer": {
    subcategory: "Software Development",
    interests: ["technology"],
    assessmentSkills: ["technical", "problem_solving", "analytical"],
  },
  "mobile-app-developer": {
    subcategory: "Mobile Development",
    interests: ["technology", "creative"],
    assessmentSkills: ["technical", "creativity", "problem_solving"],
  },
  "qa-test-engineer": {
    subcategory: "Quality Engineering",
    interests: ["technology", "data"],
    assessmentSkills: ["technical", "analytical", "problem_solving"],
  },
  "cybersecurity-analyst": {
    subcategory: "Cybersecurity",
    interests: ["technology"],
    assessmentSkills: ["technical", "analytical", "problem_solving"],
  },
  "cloud-engineer": {
    subcategory: "Cloud & Infrastructure",
    interests: ["technology", "engineering"],
    assessmentSkills: ["technical", "problem_solving", "analytical"],
  },
  "data-analyst": {
    subcategory: "Data Analytics",
    interests: ["data", "business"],
    assessmentSkills: ["analytical", "technical", "problem_solving"],
  },
  "data-scientist": {
    subcategory: "Data Science",
    interests: ["data", "ai"],
    assessmentSkills: ["analytical", "technical", "research"],
  },
  "machine-learning-engineer": {
    subcategory: "Artificial Intelligence",
    interests: ["ai", "data", "technology"],
    assessmentSkills: ["technical", "analytical", "problem_solving", "research"],
  },

  "doctor": {
    subcategory: "Medicine",
    interests: ["healthcare", "research"],
    assessmentSkills: ["problem_solving", "communication", "research"],
  },
  "nurse": {
    subcategory: "Patient Care",
    interests: ["healthcare"],
    assessmentSkills: ["communication", "teamwork", "organization"],
  },
  "pharmacist": {
    subcategory: "Pharmacy",
    interests: ["healthcare", "research"],
    assessmentSkills: ["analytical", "organization", "communication"],
  },
  "physiotherapist": {
    subcategory: "Rehabilitation",
    interests: ["healthcare"],
    assessmentSkills: ["communication", "problem_solving", "teamwork"],
  },
  "medical-lab-technologist": {
    subcategory: "Medical Diagnostics",
    interests: ["healthcare", "research"],
    assessmentSkills: ["analytical", "technical", "organization"],
  },
  "nutritionist": {
    subcategory: "Nutrition Science",
    interests: ["healthcare", "research"],
    assessmentSkills: ["communication", "research", "analytical"],
  },

  "business-analyst": {
    subcategory: "Business Analysis",
    interests: ["business", "data"],
    assessmentSkills: ["analytical", "communication", "problem_solving"],
  },
  "marketing-specialist": {
    subcategory: "Marketing",
    interests: ["business", "creative"],
    assessmentSkills: ["creativity", "communication", "analytical"],
  },
  "human-resources-specialist": {
    subcategory: "Human Resources",
    interests: ["business"],
    assessmentSkills: ["communication", "teamwork", "organization"],
  },
  "accountant": {
    subcategory: "Accounting",
    interests: ["business", "data"],
    assessmentSkills: ["analytical", "organization", "technical"],
  },
  "financial-analyst": {
    subcategory: "Financial Analysis",
    interests: ["business", "data"],
    assessmentSkills: ["analytical", "technical", "research"],
  },
  "entrepreneur": {
    subcategory: "Entrepreneurship",
    interests: ["business", "creative"],
    assessmentSkills: ["leadership", "problem_solving", "communication"],
  },

  "ui-ux-designer": {
    subcategory: "Product & Experience Design",
    interests: ["creative", "technology"],
    assessmentSkills: ["creativity", "research", "problem_solving"],
  },
  "graphic-designer": {
    subcategory: "Visual Design",
    interests: ["creative"],
    assessmentSkills: ["creativity", "technical"],
  },
  "animator": {
    subcategory: "Animation & Motion Design",
    interests: ["creative", "technology"],
    assessmentSkills: ["creativity", "technical"],
  },
  "content-writer": {
    subcategory: "Content & Copywriting",
    interests: ["creative", "education"],
    assessmentSkills: ["creativity", "communication", "research"],
  },
  "photographer": {
    subcategory: "Photography",
    interests: ["creative"],
    assessmentSkills: ["creativity", "technical"],
  },
  "journalist": {
    subcategory: "Journalism & Media",
    interests: ["creative", "education"],
    assessmentSkills: ["communication", "research", "analytical"],
  },

  "teacher": {
    subcategory: "Teaching",
    interests: ["education"],
    assessmentSkills: ["communication", "organization", "leadership"],
  },
  "professor": {
    subcategory: "Higher Education",
    interests: ["education", "research"],
    assessmentSkills: ["research", "communication", "leadership"],
  },
  "research-assistant": {
    subcategory: "Academic Research",
    interests: ["education", "data"],
    assessmentSkills: ["research", "analytical", "technical"],
  },
  "educational-counselor": {
    subcategory: "Student Guidance",
    interests: ["education"],
    assessmentSkills: ["communication", "teamwork", "organization"],
  },

  "civil-engineer": {
    subcategory: "Civil & Structural Engineering",
    interests: ["engineering"],
    assessmentSkills: ["technical", "analytical", "problem_solving"],
  },
  "mechanical-engineer": {
    subcategory: "Mechanical Engineering",
    interests: ["engineering"],
    assessmentSkills: ["technical", "analytical", "problem_solving"],
  },
  "electrical-engineer": {
    subcategory: "Electrical Engineering",
    interests: ["engineering", "technology"],
    assessmentSkills: ["technical", "analytical", "problem_solving"],
  },
  "architect": {
    subcategory: "Architecture & Planning",
    interests: ["engineering", "creative"],
    assessmentSkills: ["creativity", "technical", "problem_solving"],
  },
  "environmental-engineer": {
    subcategory: "Environmental Engineering",
    interests: ["engineering", "healthcare"],
    assessmentSkills: ["research", "analytical", "problem_solving"],
  },

  "lawyer": {
    subcategory: "Legal Practice",
    interests: ["public_service", "business"],
    assessmentSkills: ["communication", "research", "analytical"],
  },
  "legal-assistant": {
    subcategory: "Legal Support",
    interests: ["public_service"],
    assessmentSkills: ["research", "organization", "communication"],
  },
  "civil-services-officer": {
    subcategory: "Government Administration",
    interests: ["public_service", "education"],
    assessmentSkills: ["leadership", "communication", "research", "analytical"],
  },
  "social-worker": {
    subcategory: "Community & Social Services",
    interests: ["public_service", "healthcare"],
    assessmentSkills: ["communication", "teamwork", "organization"],
  },

  "chef": {
    subcategory: "Culinary Arts",
    interests: ["hospitality", "creative"],
    assessmentSkills: ["creativity", "organization", "teamwork"],
  },
  "hotel-manager": {
    subcategory: "Hotel Operations",
    interests: ["hospitality", "business"],
    assessmentSkills: ["leadership", "communication", "organization"],
  },
  "travel-consultant": {
    subcategory: "Travel & Tourism",
    interests: ["hospitality", "business"],
    assessmentSkills: ["communication", "organization", "teamwork"],
  },
  "event-planner": {
    subcategory: "Event Management",
    interests: ["hospitality", "business", "creative"],
    assessmentSkills: ["organization", "communication", "leadership"],
  },
};

const categoryProfiles = {
  "Technology & IT": {
    workStyles: ["independent", "team", "hybrid"],
    careerGoals: ["growth", "salary", "flexibility"],
  },
  "Data & Analytics": {
    workStyles: ["independent", "team", "hybrid"],
    careerGoals: ["growth", "salary", "security"],
  },
  "AI & Machine Learning": {
    workStyles: ["independent", "team", "hybrid"],
    careerGoals: ["growth", "salary", "creativity"],
  },
  "Healthcare & Life Sciences": {
    workStyles: ["team", "independent"],
    careerGoals: ["impact", "security", "growth"],
  },
  "Business & Management": {
    workStyles: ["team", "leadership", "hybrid"],
    careerGoals: ["salary", "growth", "entrepreneurship"],
  },
  "Arts, Design & Media": {
    workStyles: ["independent", "team", "flexible"],
    careerGoals: ["creativity", "flexibility", "growth"],
  },
  "Education & Research": {
    workStyles: ["independent", "team"],
    careerGoals: ["impact", "growth", "security"],
  },
  "Engineering & Infrastructure": {
    workStyles: ["independent", "team", "hybrid"],
    careerGoals: ["growth", "salary", "impact"],
  },
  "Law & Public Service": {
    workStyles: ["independent", "team", "leadership"],
    careerGoals: ["impact", "security", "growth"],
  },
  "Hospitality & Travel": {
    workStyles: ["team", "leadership", "flexible"],
    careerGoals: ["growth", "creativity", "entrepreneurship"],
  },
};

const regulatedCareerSlugs = [
  "doctor",
  "nurse",
  "pharmacist",
  "physiotherapist",
  "architect",
  "lawyer",
];

export const careers = baseCareers.map((career) => {
  const profile = careerProfiles[career.slug] || {};
  const categoryProfile = categoryProfiles[career.category] || {};

  return {
    ...career,

    subcategory: profile.subcategory || "General",

    interests: profile.interests || [],

    assessmentSkills: profile.assessmentSkills || [],

    workStyles: categoryProfile.workStyles || [],

    careerGoals: categoryProfile.careerGoals || [],

    keySkills: [...career.skills],

    education: {
      guidance: regulatedCareerSlugs.includes(career.slug)
        ? "Professional qualifications, registration or licensing may be required. Check the applicable rules in your country."
        : "Requirements vary by employer and specialization. Relevant education, practical skills and experience can help.",
      regulated: regulatedCareerSlugs.includes(career.slug),
      commonDegrees: [],
      alternativeRoutes: [],
    },

    relatedCareers: [],
  };
});
console.log("Total careers:", careers.length);

console.log(
  "Incomplete career profiles:",
  careers.filter(
    (career) =>
      !career.subcategory ||
      !career.interests?.length ||
      !career.assessmentSkills?.length ||
      !career.workStyles?.length ||
      !career.careerGoals?.length
  ).map((career) => career.title)
);
export const careerCategories = [
  "All",
  "Technology & IT",
  "Data & Analytics",
  "AI & Machine Learning",
  "Healthcare & Life Sciences",
  "Business & Management",
  "Arts, Design & Media",
  "Education & Research",
  "Engineering & Infrastructure",
  "Law & Public Service",
  "Hospitality & Travel",
];

export const careerLevels = [
  "All",
  "Beginner",
  "Intermediate",
  "Advanced",
];
console.log("Total careers:", careers.length);

console.log(
  "Missing profiles:",
  careers.filter(
    (career) =>
      !career.subcategory ||
      career.interests.length === 0 ||
      career.assessmentSkills.length === 0 ||
      career.workStyles.length === 0 ||
      career.careerGoals.length === 0
  )
);

console.log(
  "Career database sample:",
  careers[0]
);