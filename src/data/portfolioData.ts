export interface Skill {
  name: string;
  category: 'Programming' | 'AI' | 'Future Skills';
  level?: number;
  isLearning?: boolean;
  iconName?: string;
}

export interface Certification {
  title: string;
  organization: string;
  completionDate: string;
  credentialId?: string;
  skills: string[];
  badgeColor?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  techStack: string[];
  status: 'Coming Soon' | 'In Development' | 'Completed';
  githubUrl: string;
  demoUrl?: string;
  imageBgGradient: string;
  category: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  specialization: string;
  period: string;
  score: string;
  location: string;
  highlights: string[];
}

export const PERSONAL_INFO = {
  name: 'PESHAL L',
  role: 'Artificial Intelligence & Machine Learning Engineer',
  location: 'Chennai, Tamil Nadu, India',
  email: 'peculiarpeshal270@gmail.com',
  phone: '+91 9043807881',
  linkedin: 'https://www.linkedin.com/in/peshal-loganathan-a1a8a5387',
  github: 'https://github.com/PESHAL27',
  shortIntro: 'Passionate Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning. I enjoy building intelligent systems, exploring modern AI technologies, and solving real-world problems using Machine Learning and Deep Learning.',
  heroSubtitles: [
    'AI Engineer',
    'Machine Learning Enthusiast',
    'Deep Learning Explorer',
    'Agentic AI Developer'
  ]
};

export const ABOUT_ME = {
  degree: 'Bachelor of Engineering',
  department: 'Computer Science Engineering',
  specialization: 'Artificial Intelligence & Machine Learning',
  institution: 'Sathyabama Institute of Science and Technology',
  cgpa: '8.2',
  location: 'Chennai, Tamil Nadu, India',
  interests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Deep Learning',
    'Computer Vision',
    'Agentic AI',
    'Large Language Models',
    'Automation',
    'Problem Solving'
  ]
};

export const SKILLS: Skill[] = [
  // Programming
  { name: 'Python', category: 'Programming', level: 90, iconName: 'FileCode' },
  { name: 'Java', category: 'Programming', level: 80, iconName: 'Code' },
  { name: 'C', category: 'Programming', level: 75, iconName: 'Terminal' },
  
  // AI
  { name: 'Machine Learning', category: 'AI', level: 85, iconName: 'Cpu' },
  { name: 'Deep Learning', category: 'AI', level: 80, iconName: 'BrainCircuit' },
  { name: 'Artificial Intelligence', category: 'AI', level: 88, iconName: 'Sparkles' },
  { name: 'Data Science', category: 'AI', level: 82, iconName: 'Database' },
  { name: 'Agentic AI', category: 'AI', level: 80, iconName: 'Bot' },
  
  // Future Skills (Learning)
  { name: 'TensorFlow', category: 'Future Skills', isLearning: true, iconName: 'Layers' },
  { name: 'PyTorch', category: 'Future Skills', isLearning: true, iconName: 'Flame' },
  { name: 'OpenCV', category: 'Future Skills', isLearning: true, iconName: 'Eye' },
  { name: 'Scikit-Learn', category: 'Future Skills', isLearning: true, iconName: 'Boxes' },
  { name: 'Pandas', category: 'Future Skills', isLearning: true, iconName: 'Table' },
  { name: 'NumPy', category: 'Future Skills', isLearning: true, iconName: 'Binary' },
  { name: 'FastAPI', category: 'Future Skills', isLearning: true, iconName: 'Zap' },
  { name: 'Docker', category: 'Future Skills', isLearning: true, iconName: 'Box' },
  { name: 'Git', category: 'Future Skills', isLearning: true, iconName: 'GitBranch' },
  { name: 'GitHub', category: 'Future Skills', isLearning: true, iconName: 'Github' },
  { name: 'VS Code', category: 'Future Skills', isLearning: true, iconName: 'Code2' },
  { name: 'Jupyter Notebook', category: 'Future Skills', isLearning: true, iconName: 'BookOpen' },
  { name: 'Google Colab', category: 'Future Skills', isLearning: true, iconName: 'Cloud' },
  { name: 'MongoDB', category: 'Future Skills', isLearning: true, iconName: 'Database' },
  { name: 'MySQL', category: 'Future Skills', isLearning: true, iconName: 'Server' }
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'Object Detection with Deep Learning',
    organization: 'MathWorks',
    completionDate: '2025',
    skills: ['Deep Learning', 'Computer Vision', 'YOLO', 'MATLAB'],
    badgeColor: 'from-blue-600 to-indigo-600'
  },
  {
    title: 'Building a Customized Newsletter AI Agent',
    organization: 'n8n & AI Community',
    completionDate: '2025',
    skills: ['Agentic AI', 'n8n', 'LLM Workflows', 'Automation'],
    badgeColor: 'from-cyan-500 to-blue-600'
  },
  {
    title: 'n8n: A Complete Guide to the Automation Tool',
    organization: 'n8n',
    completionDate: '2025',
    skills: ['Workflow Automation', 'API Integration', 'No-Code AI'],
    badgeColor: 'from-teal-500 to-emerald-600'
  },
  {
    title: 'Vibe Coding with Replit',
    organization: 'Replit',
    completionDate: '2025',
    skills: ['AI Code Assistance', 'Rapid Prototyping', 'Cloud Dev'],
    badgeColor: 'from-purple-600 to-pink-600'
  },
  {
    title: 'Guide to Vibe Coding in Windsurf',
    organization: 'Windsurf / Codeium',
    completionDate: '2025',
    skills: ['Autonomous Coding', 'Cascade AI', 'Developer Tools'],
    badgeColor: 'from-amber-500 to-rose-600'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'ai-chatbot',
    title: 'AI Chatbot',
    subtitle: 'Conversational Intelligence Platform',
    description: 'An advanced conversational agent engineered with Natural Language Processing and Agentic capabilities for context-aware responses and task automation.',
    techStack: ['Python', 'LLMs', 'Agentic AI', 'FastAPI', 'React'],
    status: 'Coming Soon',
    githubUrl: 'https://github.com/PESHAL27/ai-chatbot',
    demoUrl: '#',
    imageBgGradient: 'from-blue-900/40 via-cyan-900/30 to-slate-900',
    category: 'Conversational AI'
  },
  {
    id: 'object-detection',
    title: 'Object Detection System',
    subtitle: 'Real-Time Vision Analytics',
    description: 'Computer vision framework powered by deep neural networks for real-time bounding box detection, multi-class identification, and spatial tracking.',
    techStack: ['Python', 'OpenCV', 'Deep Learning', 'PyTorch', 'MathWorks'],
    status: 'Coming Soon',
    githubUrl: 'https://github.com/PESHAL27/object-detection-system',
    demoUrl: '#',
    imageBgGradient: 'from-cyan-900/40 via-indigo-900/30 to-slate-900',
    category: 'Computer Vision'
  },
  {
    id: 'face-recognition-attendance',
    title: 'Face Recognition Attendance',
    subtitle: 'Automated Biometric System',
    description: 'Biometric facial detection and embedding analysis system integrated with real-time database logging to streamline institutional attendance monitoring.',
    techStack: ['Python', 'OpenCV', 'Facial Recognition', 'SQLite', 'Pandas'],
    status: 'Coming Soon',
    githubUrl: 'https://github.com/PESHAL27/face-recognition-attendance',
    demoUrl: '#',
    imageBgGradient: 'from-emerald-900/40 via-teal-900/30 to-slate-900',
    category: 'Computer Vision & Biometrics'
  },
  {
    id: 'medical-image-classification',
    title: 'Medical Image Classification',
    subtitle: 'Diagnostic Healthcare Deep Learning',
    description: 'Convolutional Neural Network model designed to analyze clinical radiology scans and classify anomalies with high diagnostic confidence.',
    techStack: ['Python', 'TensorFlow', 'Convolutional Neural Networks', 'NumPy', 'Scikit-Learn'],
    status: 'Coming Soon',
    githubUrl: 'https://github.com/PESHAL27/medical-image-classification',
    demoUrl: '#',
    imageBgGradient: 'from-purple-900/40 via-indigo-900/30 to-slate-900',
    category: 'Healthcare AI'
  },
  {
    id: 'sentiment-analysis',
    title: 'Sentiment Analysis Model',
    subtitle: 'NLP Text Opinion Mining',
    description: 'Machine Learning text classification pipeline trained to decipher emotional valence, user sentiment, and intent from unstructured web text.',
    techStack: ['Python', 'Scikit-Learn', 'NLTK', 'Pandas', 'Flask'],
    status: 'Coming Soon',
    githubUrl: 'https://github.com/PESHAL27/sentiment-analysis',
    demoUrl: '#',
    imageBgGradient: 'from-pink-900/40 via-rose-900/30 to-slate-900',
    category: 'Natural Language Processing'
  }
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Sathyabama Institute of Science and Technology',
    degree: 'Bachelor of Engineering (B.E.)',
    specialization: 'Computer Science Engineering (Artificial Intelligence & Machine Learning)',
    period: '2025 – 2029',
    score: '8.2 CGPA',
    location: 'Chennai, Tamil Nadu, India',
    highlights: [
      'Specialized curriculum focused on Core AI, Deep Learning Architectures, and Autonomous Systems.',
      'Active participation in AI research, open-source projects, and vibe coding automation.',
      'Hands-on coursework in Data Structures, Algorithms, Computer Vision, and Neural Networks.'
    ]
  }
];
