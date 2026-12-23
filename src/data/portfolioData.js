const baseUrl = import.meta.env.BASE_URL || '/';

export const portfolioData = {
  brand: {
    initials: 'TP',
    homeAriaLabel: 'Tejaswini Mallikarjun Patil Home',
  },

  nav: {
    links: [
      { id: 'about', label: 'About' },
      { id: 'skills', label: 'Skills' },
      { id: 'experience', label: 'Experience' },
      { id: 'projects', label: 'Projects' },
      { id: 'certifications', label: 'Certifications' },
      { id: 'activities', label: 'Activities' },
      { id: 'contact', label: 'Contact' },
    ],
    resumeLabel: 'Resume',
    resumeUrl: `${baseUrl}resume.docx`,
  },

  hero: {
    statusBadge: 'CS & AI Undergrad • Software Engineer Intern',
    greeting: "Hello, I'm",
    name: 'Tejaswini Mallikarjun Patil',
    headline:
      'Computer Science & AI Undergraduate | Software Engineer Intern | Aspiring Machine Learning Engineer',
    typingRoles: [
      'ML Engineer in the making',
      'Computer Vision Enthusiast',
      'Software Engineer Intern',
      'Deep Learning Developer',
    ],
    intro:
      'Building and deploying ML and computer vision solutions end to end—from data preprocessing and model training to REST API integration and Flask/Docker deployment.',
    photoUrl: `${baseUrl}profile.png`,
    photoAlt: 'Portrait of Tejaswini Mallikarjun Patil',
    ctas: {
      projects: { label: 'View Projects', href: '#projects' },
      cv: { label: 'Download CV', href: `${baseUrl}resume.docx` },
      contact: { label: 'Contact Me', href: '#contact' },
    },
  },

  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/Tejaswini-Mallikarjun-Patil',
      icon: 'github',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/teju9039',
      icon: 'linkedin',
    },
    {
      name: 'Email',
      url: 'mailto:patiltejaswini873@gmail.com',
      icon: 'email',
    },
  ],

  about: {
    eyebrow: '01 / About',
    title: 'About Me',
    bio: 'Computer Science and AI undergraduate and Software Engineer Intern, aspiring to become a Machine Learning Engineer. Experienced in building and deploying ML and computer vision solutions end to end, from data preprocessing and model training to REST API integration and Flask/Docker deployment.',
    quickFacts: [
      {
        label: 'Education',
        value: 'B.E. in Computer Science and Artificial Intelligence (2023–2027)',
        detail: 'Maharaja Institute of Technology Mysore',
      },
      {
        label: 'CGPA & Pre-University',
        value: 'CGPA: 9.15/10',
        detail: 'Pre-University (Science): 93%, PU Education Board, Karnataka (2021–2023)',
      },
      {
        label: 'Location',
        value: 'Based in Mysore, India',
        detail: 'Open to Software & ML Engineering opportunities',
      },
      {
        label: 'Focus Area',
        value: 'Machine Learning & Computer Vision',
        detail: 'End-to-end model training, REST APIs, Flask & Docker deployment',
      },
    ],
  },

  skills: {
    eyebrow: '02 / Skills',
    title: 'Technical Skills',
    categories: [
      {
        category: 'Languages',
        items: ['Python', 'SQL', 'C'],
      },
      {
        category: 'ML & Computer Vision',
        items: ['TensorFlow', 'Keras', 'Scikit-learn', 'OpenCV', 'CNN Architectures'],
      },
      {
        category: 'Deployment & Tools',
        items: ['Flask', 'FastAPI', 'Docker', 'Git', 'REST APIs', 'MongoDB', 'Django'],
      },
      {
        category: 'Cloud',
        items: ['Google Cloud Platform', 'Microsoft Azure'],
      },
      {
        category: 'Concepts',
        items: ['Generative AI', 'LLMs', 'Deep Learning', 'Data Science', 'System Design'],
      },
    ],
  },

  experience: {
    eyebrow: '03 / Experience',
    title: "Where I've worked",
    items: [
      {
        role: 'Software Engineer Intern',
        company: 'Wizzybox Private Limited',
        badge: 'CURRENT',
        period: 'Sep 2026 – Dec 2026',
        location: 'Mysore, India (On-site)',
        bullets: [
          'Developed, tested and debugged software features with the engineering team in an Agile workflow',
          'Built and integrated REST APIs in Python (Flask/FastAPI); used Git for version control and code reviews',
          'Collaborated with team members to document work and deliver tasks on schedule',
        ],
        tags: ['Python', 'Flask', 'FastAPI', 'REST APIs', 'Git'],
      },
      {
        role: 'Trainee Software Engineer',
        company: 'Ethnotech Academic Solutions Pvt Ltd',
        badge: '',
        period: 'Aug 2026 – Nov 2028',
        location: 'Mysore, India (On-site)',
        bullets: [
          'Worked across Data Science, Machine Learning (ML), Deep Learning (DL), and Natural Language Processing (NLP) domains',
        ],
        tags: ['Data Science', 'Machine Learning', 'Deep Learning', 'NLP'],
      },
    ],
  },

  projects: {
    eyebrow: '04 / Projects',
    title: 'Featured Projects',
    githubButtonLabel: 'GitHub',
    demoButtonLabel: 'Live Demo',
    items: [
      {
        title: 'Fetal Head Segmentation using U-Net Architecture',
        year: '2026',
        badge: '96% segmentation accuracy',
        tags: ['Python', 'Deep Learning', 'U-Net', 'Medical Imaging'],
        bullets: [
          'Built a U-Net model to segment fetal head regions in ultrasound images, achieving 96% segmentation accuracy',
          'Preprocessed and annotated data; tuned training strategy and loss functions for medical imaging',
          'Evaluated with Dice Coefficient, IoU, precision, recall and F1-score; visualized boundary overlays for fetal head circumference (HC) measurement',
        ],
        // REPLACE: Update with the specific repository and demo URLs
        githubUrl: 'https://github.com/Tejaswini-Mallikarjun-Patil/Automated-fetus-head-segmentation',
        demoUrl: '',
      },
      {
        title: 'Automated Chatbot Workflow using n8n',
        year: '2024',
        badge: '',
        tags: ['n8n', 'LLMs', 'APIs'],
        bullets: [
          'Designed a chatbot workflow in n8n with LLM integration for context-aware conversations and dynamic query responses',
          'Built modular workflows with trigger nodes, API integrations and conditional logic, reducing manual intervention',
        ],
        // REPLACE: Update with the specific repository and demo URLs
        githubUrl: 'https://github.com/Tejaswini-Mallikarjun-Patil',
        demoUrl: '',
      },
    ],
  },

  certifications: {
    eyebrow: '05 / Certifications',
    title: 'Certifications',
    items: [
      {
        title: 'IBM Machine Learning Certificate',
        issuer: 'IBM via Coursera',
        year: '2025',
        description:
          'Supervised, Unsupervised and Deep Learning, Reinforcement Learning, Time Series Analysis, ML Capstone Project',
      },
      {
        title: 'Cloud Computing & Azure Services',
        issuer: 'Coursera and Simplilearn',
        year: '2024–2025',
        description:
          'Cloud architecture, IaaS/PaaS/SaaS and scalable deployment on Microsoft Azure',
      },
    ],
  },

  activities: {
    eyebrow: '06 / Hackathons & Activities',
    title: 'Hackathons & Community',
    items: [
      {
        title: 'Dyashin Technosoft Hackathon',
        year: '2024',
        description: 'AI solutions for medical and agriculture domains',
      },
      {
        title: 'BGSIT Internal Hackathon',
        year: 'Hackathon',
        description: 'Donor organ tracking system to improve hospital response',
      },
      {
        title: 'Technical Workshop Facilitator, CSE-AI Department',
        year: '2024–2025',
        description: 'Led 2 workshops on Python and ML for 10+ peers',
      },
    ],
  },

  contact: {
    eyebrow: '07 / Contact',
    title: 'Get In Touch',
    message:
      'Interested in collaborating on machine learning, computer vision, or backend engineering projects? Reach out directly via email or connect on GitHub and LinkedIn.',
    email: 'patiltejaswini873@gmail.com',
    // REPLACE: Get a free Access Key at https://web3forms.com/ using patiltejaswini873@gmail.com
    // and paste it here to receive instant email notifications on every submission.
    web3formsAccessKey: '82219cda-4991-4469-a12c-f78d7ccd2227',
    form: {
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your message...',
      submitLabel: 'Send Message',
      sendingLabel: 'Sending...',
      validationError: 'Please complete your name, email, and message.',
      invalidEmailError: 'Please enter a valid email address.',
      successMessage: 'Message sent! Thank you for reaching out — I will get back to you soon.',
      errorFallbackMessage:
        'Could not submit automatically right now. Opening your email client as a fallback...',
      mailtoStatus: 'Opening your default email client...',
    },
  },

  footer: {
    copyright: '© 2026 Tejaswini Mallikarjun Patil. All rights reserved.',
    backToTopLabel: 'Back to top',
  },
};
