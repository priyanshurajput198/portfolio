export const PERSONAL_INFO = {
  name: 'Priyanshu Kumar',
  shortName: 'PK',
  location: 'New Delhi, India',
  email: 'priyanshurajput1005@gmail.com',
  phone: '+91 8057350701',
  phoneHref: '+918057350701',
  linkedin: 'https://linkedin.com/in/priyanshurajput1005',
  github: 'https://github.com/priyanshurajput198',
  resumeUrl: `${import.meta.env.BASE_URL}assets/Priyanshu_Kumar_Resume.pdf`,
  profileImage: `${import.meta.env.BASE_URL}assets/ProfilePhoto.jpg`,
  languages: ['English', 'Hindi'],
  roles: [
    'Associate Software Engineer',
    'Full-Stack Developer',
    'Java & Spring Boot Engineer',
    'OIC & CI/CD Automation',
  ],
  summary:
    'Associate Software Engineer with hands-on experience in Java, Spring Boot, React.js, and Node.js. Proven track record of independently architecting, developing, deploying, and maintaining production web applications from the ground up. Skilled in RESTful API design, Linux scripting, CI/CD automation using GitHub pipelines, and Oracle Integration Cloud (OIC) enterprise integration development, seeking to contribute to core backend and full-stack software development teams.',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
// 
export const IMPACT_STATS = [
  { value: 60, suffix: '%', label: 'Ops Manual Effort Reduced' },
  { value: 80, suffix: '%', label: 'Faster CI/CD Deployments' },
  { value: 25, suffix: '+', label: 'ICS Instances Managed' },
  { value: 500, suffix: '+', label: 'Platform Users Supported' },
  { value: 30, suffix: '+', label: 'External Vendors Monitored' },
];

export const SKILL_CATEGORIES = [
  'All',
  'Backend & Languages',
  'Frontend',
  'Databases & DevOps',
  'Core CS & Tools',
];

export const SKILLS = [
  { name: 'Java', category: 'Backend & Languages' },
  { name: 'Spring Boot', category: 'Backend & Languages' },
  { name: 'RESTful APIs', category: 'Backend & Languages' },
  { name: 'Node.js', category: 'Backend & Languages' },
  { name: 'C / C++', category: 'Backend & Languages' },
  { name: 'Python', category: 'Backend & Languages' },
  { name: 'SQL', category: 'Backend & Languages' },
  { name: 'PHP', category: 'Backend & Languages' },
  { name: 'Linux Shell Scripting', category: 'Backend & Languages' },

  { name: 'React.js', category: 'Frontend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'HTML5', category: 'Frontend' },
  { name: 'CSS3', category: 'Frontend' },

  { name: 'MySQL', category: 'Databases & DevOps' },
  { name: 'Git', category: 'Databases & DevOps' },
  { name: 'GitHub Actions (CI/CD)', category: 'Databases & DevOps' },
  { name: 'Linux', category: 'Databases & DevOps' },
  { name: 'Oracle Integration Cloud (OIC)', category: 'Databases & DevOps' },

  { name: 'Data Structures & Algorithms', category: 'Core CS & Tools' },
  { name: 'Object-Oriented Programming', category: 'Core CS & Tools' },
  { name: 'DBMS', category: 'Core CS & Tools' },
  { name: 'Operating Systems', category: 'Core CS & Tools' },
  { name: 'AI / ML', category: 'Core CS & Tools' },
  { name: 'TensorFlow & Keras', category: 'Core CS & Tools' },
  { name: 'OpenCV & NLP', category: 'Core CS & Tools' },
  { name: 'Anaconda & Jupyter', category: 'Core CS & Tools' },
  { name: 'VS Code', category: 'Core CS & Tools' },
];

export const EXPERIENCES = [
  {
    id: 'ncr-atleos',
    company: 'NCR Atleos',
    location: 'India',
    period: 'Feb 2025 – Present',
    roles: [
      { title: 'Associate Software Engineer', duration: 'Oct 2025 – Present' },
      { title: 'Software Engineering Intern', duration: 'Feb 2025 – Oct 2025' },
    ],
    techStack: [
      'Java',
      'Spring Boot',
      'React.js',
      'Node.js',
      'RESTful APIs',
      'Linux Shell Scripting',
      'GitHub Actions (CI/CD)',
      'Oracle Integration Cloud (OIC)',
    ],
    achievements: [
      {
        title: 'FTS Server Log & Validation Platform',
        metric: '60% Less Manual Effort',
        description:
          'Architected and deployed an end-to-end internal web platform using Java, Spring Boot, and React.js with scalable RESTful APIs, backend validation services, and Linux shell scripts for automated deployments to centralize FTS server log tracking and setup validations, reducing Operations team work requests and manual efforts by 60%.',
      },
      {
        title: 'Middleware Self-Service Portal',
        metric: '25 ICS Instances',
        description:
          'Initiated and co-developed a Middleware Self-Service Portal to centralize day-to-day operations and real-time monitoring across 25 ICS (prod and non-prod) instances, load balancers, and API Gateways (APIGW), while streamlining new and change ICS onboarding workflows in alignment with SDLC processes.',
      },
      {
        title: 'B2B Transaction Monitoring Dashboard',
        metric: '30+ External Vendors',
        description:
          'Built and launched a full-stack B2B transaction monitoring dashboard from scratch using React.js and Node.js, providing business users with real-time visibility across 30+ external vendors.',
      },
      {
        title: 'Adhoc File Transfer (AFT) Platform',
        metric: '500+ Users Supported',
        description:
          'Maintained and enhanced a mission-critical legacy Adhoc File Transfer (AFT) platform supporting 500+ internal and external users (site engineers, vendors, and customers), resolving production defects and delivering feature updates for secure file exchange.',
      },
      {
        title: 'OIC CI/CD Pipeline Automation',
        metric: '80% Less Deployment Effort',
        description:
          'Automated end-to-end CI/CD workflows using GitHub pipelines for Oracle Integration Cloud (OIC) projects, cutting manual deployment effort by 80% and minimizing release errors across 25 ICS instances.',
      },
      {
        title: 'Enterprise OIC Integrations & Production Fixes',
        metric: 'Revenue-Critical SLAs',
        description:
          'Designed and developed enterprise OIC integrations for critical interfaces including Workday Worker data feeds, Pagero AR/AP, and ERP systems, delivering major/minor feature enhancements and resolving high-priority, revenue-impacting production incidents under tight business pressure.',
      },
    ],
  },
];

export const PROJECT_CATEGORIES = ['All', 'Full-Stack', 'AI / ML', 'Frontend'];

export const PROJECTS = [
  {
    id: 'video-classification',
    title: 'Video Classification and Captioning',
    subtitle: "Master's Research Project",
    category: 'AI / ML',
    date: 'Nov 2024',
    summary:
      'Deep learning pipeline combining CNNs, Transformers, and transfer learning to classify videos and generate automated summaries for verifying user-provided captions.',
    highlights: [
      'Designed an end-to-end video frame extraction and preprocessing pipeline using OpenCV, NumPy, and Pandas.',
      'Applied transfer learning with CNN/ANN feature extractors and Transformer-based NLP models to classify videos into respective categories.',
      'Generated automated textual summaries to cross-verify accuracy against user-supplied video captions.',
    ],
    techStack: [
      'Python',
      'TensorFlow',
      'Keras',
      'NLP',
      'OpenCV',
      'NumPy',
      'Pandas',
      'Transformers',
      'Transfer Learning',
    ],
  },
  {
    id: 'cab-management',
    title: 'Cab Management System',
    subtitle: 'BCA Final Year Project',
    category: 'Full-Stack',
    date: 'May 2023',
    summary:
      'Multi-role web application connecting clients, cab drivers, and administrators with authentication, ride booking workflows, and fleet management.',
    highlights: [
      'Client portal supporting account login, ride search, booking, and cancellation workflows.',
      'Driver dashboard enabling ride acceptance, cancellation, pickup, and drop-off status updates.',
      'Admin control panel to add/remove drivers, manage cab fleets, and oversee active operations.',
    ],
    techStack: ['JavaScript', 'PHP', 'MySQL', 'HTML5', 'CSS3'],
  },
  {
    id: 'netflix-clone',
    title: 'Netflix Clone',
    subtitle: 'UI / Frontend Project',
    category: 'Frontend',
    date: 'Sep 2022',
    summary:
      'Interactive OTT streaming homepage interface modeled after Netflix, featuring responsive layouts and dynamic visual sections.',
    highlights: [
      'Recreated the OTT streaming homepage layout with responsive banners, content grids, and clean navigation.',
      'Focused on crisp visual hierarchy, hover transitions, and cross-screen responsiveness.',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Full Stack Development Internship & Training',
    issuer: 'QSpiders, Noida',
    duration: '1.5 Months',
  },
  {
    title: 'Data Analytics Training & Internship',
    issuer: 'IBM SkillsBuild by CSRBOX',
    duration: '1.5 Months',
  },
  {
    title: 'SMART Vocational Course Certificate',
    issuer: 'Tech Mahindra Foundation',
    duration: '15 Weeks',
  },
];

export const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Centre for Development of Advanced Computing (CDAC), Noida',
    affiliation: 'GGSIPU, New Delhi',
    period: '2023 – 2025',
    score: 'CGPA: 9.13 / 10',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Ambedkar Institute of Technology, Shakarpur, Delhi',
    affiliation: 'GGSIPU, New Delhi',
    period: '2020 – 2023',
    score: 'CGPA: 8.91 / 10',
  },
  {
    degree: 'Higher Secondary Examination (CBSE, Class XII)',
    institution: 'Govt. Boys Sr. Sec. School No. 1, Janakpuri, New Delhi',
    affiliation: 'CBSE',
    period: '2018 – 2020',
    score: 'CGPA: 8.61 / 10',
  },
  {
    degree: 'Senior Secondary Examination (CBSE, Class X)',
    institution: 'Aarti Memorial Public School, Rajpur, Muzaffarnagar, U.P.',
    affiliation: 'CBSE',
    period: '2016 – 2018',
    score: 'CGPA: 8.04 / 10',
  },
];
