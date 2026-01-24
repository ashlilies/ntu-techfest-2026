import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { JobCard, Job, JobRequirement } from '@/app/components/JobCard';
import { ProgressTracker, ApplicationStage } from '@/app/components/ProgressTracker';
import { YourProfile, Experience, SoftSkill, TechnicalSkill, Education, FinalYearProject } from '@/app/components/YourProfile';
import { ResourcesPanel, Resource } from '@/app/components/ResourcesPanel';
import { mockResources, skillResourceMap } from '@/app/data/resources';
import { StatusUpdates, StatusUpdate } from '@/app/components/StatusUpdates';
import { SearchFilters, FilterOptions } from '@/app/components/SearchFilters';
import { CalendarView, CalendarEvent } from '@/app/components/CalendarView';
import { TimeToEmployability } from '@/app/components/TimeToEmployability';
import { SkillsTree, SkillNode } from '@/app/components/SkillsTree';
import { useGetJobsJobJobsGetQuery, useGetEmploymentTypesJobEmploymentTypesGetQuery, useMatchResumeToJobJobJobsJobIdMatchPostMutation, useGetResumeInfoJobResumeGetQuery, useUploadResumeJobResumePostMutation } from '@/api/jobApi';
import { Map, User, LayoutDashboard, UserCircle, BookOpen, Calendar as CalendarIcon, TrendingUp, LogOut } from 'lucide-react';
import { logout } from '@/store/authSlice';

// Mock data with updated structure
const mockRequirements: JobRequirement[] = [
  { skill: 'React', level: 'required', yearsExperience: 3, is_meet_requirement: true },
  { skill: 'TypeScript', level: 'required', yearsExperience: 2, is_meet_requirement: true },
  { skill: 'Node.js', level: 'required', yearsExperience: 2, is_meet_requirement: true },
  { skill: 'GraphQL', level: 'required', yearsExperience: 1, is_meet_requirement: false },
  { skill: 'AWS', level: 'preferred', is_meet_requirement: false },
  { skill: 'Docker', level: 'preferred', is_meet_requirement: false },
];

const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    description: 'We are looking for a Senior Frontend Developer to join our team. You will be working with React, TypeScript, and modern web technologies to build amazing user experiences.',
    salary: '$10,000 - $13,333/month',
    salaryLower: 10000,
    salaryUpper: 13333,
    type: 'Full-time',
    url: 'https://example.com/jobs/1',
    compatibilityScore: 87,
    hireChance: 72,
    interestMatch: 90,
    postedDays: 3,
    skills: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'AWS'],
    matchingSkills: ['React', 'TypeScript', 'Node.js'],
    missingSkills: ['GraphQL', 'AWS'],
    requirements: mockRequirements,
    deadline: 'Jan 30',
    hiringManager: {
      name: 'Sarah Johnson',
      title: 'Engineering Manager',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: '2',
    title: 'Full Stack Engineer',
    company: 'StartupXYZ',
    location: 'Remote',
    description: 'Join our fast-growing startup as a Full Stack Engineer. You will work on both frontend and backend technologies including Node.js, React, and cloud services.',
    salary: '$8,333 - $11,667/month',
    salaryLower: 8333,
    salaryUpper: 11667,
    type: 'Remote',
    url: 'https://example.com/jobs/2',
    compatibilityScore: 92,
    hireChance: 85,
    interestMatch: 95,
    postedDays: 1,
    skills: ['React', 'Python', 'PostgreSQL', 'Docker'],
    matchingSkills: ['React', 'Python', 'PostgreSQL', 'Docker'],
    missingSkills: [],
    requirements: [
      { skill: 'React', level: 'required', yearsExperience: 2, is_meet_requirement: true },
      { skill: 'Python', level: 'required', yearsExperience: 3, is_meet_requirement: true },
      { skill: 'PostgreSQL', level: 'required', yearsExperience: 2, is_meet_requirement: true },
      { skill: 'Docker', level: 'preferred', is_meet_requirement: true },
    ],
    hiringManager: {
      name: 'Mike Chen',
      title: 'CTO',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: '3',
    title: 'UI/UX Engineer',
    company: 'DesignHub',
    location: 'New York, NY',
    salary: '$7,500 - $10,000/month',
    salaryLower: 7500,
    salaryUpper: 10000,
    type: 'Hybrid',
    url: 'https://example.com/jobs/3',
    compatibilityScore: 68,
    hireChance: 55,
    interestMatch: 78,
    postedDays: 7,
    skills: ['React', 'Figma', 'CSS', 'Animation', 'A11y'],
    matchingSkills: ['React', 'CSS'],
    missingSkills: ['Figma', 'Animation', 'A11y'],
    requirements: [
      { skill: 'React', level: 'required', yearsExperience: 2, is_meet_requirement: true },
      { skill: 'Figma', level: 'required', yearsExperience: 2, is_meet_requirement: false },
      { skill: 'CSS/Tailwind', level: 'required', yearsExperience: 3, is_meet_requirement: true },
      { skill: 'Animation Libraries', level: 'preferred', is_meet_requirement: false },
      { skill: 'Accessibility', level: 'required', is_meet_requirement: false },
    ],
    deadline: 'Feb 5',
    hiringManager: {
      name: 'Emma Davis',
      title: 'Head of Design',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: '4',
    title: 'Backend Developer',
    company: 'DataFlow Systems',
    location: 'Austin, TX',
    salary: '$9,167 - $12,500/month',
    salaryLower: 9167,
    salaryUpper: 12500,
    type: 'Full-time',
    url: 'https://example.com/jobs/4',
    compatibilityScore: 78,
    hireChance: 80,
    interestMatch: 65,
    postedDays: 5,
    skills: ['Python', 'Django', 'PostgreSQL', 'Redis', 'Kubernetes'],
    matchingSkills: ['Python', 'PostgreSQL'],
    missingSkills: ['Django', 'Redis', 'Kubernetes'],
    requirements: [
      { skill: 'Python', level: 'required', yearsExperience: 4, is_meet_requirement: true },
      { skill: 'Django/FastAPI', level: 'required', yearsExperience: 3, is_meet_requirement: false },
      { skill: 'PostgreSQL', level: 'required', yearsExperience: 2, is_meet_requirement: true },
      { skill: 'Redis', level: 'preferred', is_meet_requirement: false },
      { skill: 'Kubernetes', level: 'preferred', is_meet_requirement: false },
    ],
  },
];

const mockStages: ApplicationStage[] = [
  { id: '1', name: 'Applied', status: 'completed', date: 'Jan 20' },
  { id: '2', name: 'Screening', status: 'completed', date: 'Jan 21' },
  { id: '3', name: 'Interview', status: 'active', date: 'Jan 24' },
  { id: '4', name: 'Assessment', status: 'pending' },
  { id: '5', name: 'Offer', status: 'pending' },
];

// use shared mockResources from data file

const mockSkillsTree: SkillNode[] = [
  {
    id: 'html-css',
    name: 'HTML & CSS',
    level: 'beginner',
    prerequisites: [],
    description: 'Fundamental web technologies for creating web pages',
    completed: true,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    level: 'beginner',
    prerequisites: ['html-css'],
    description: 'Programming language for web development',
    completed: true,
  },
  {
    id: 'git',
    name: 'Git Version Control',
    level: 'beginner',
    prerequisites: [],
    description: 'Version control system for tracking code changes',
    completed: true,
  },
  {
    id: 'react',
    name: 'React',
    level: 'intermediate',
    prerequisites: ['javascript'],
    description: 'JavaScript library for building user interfaces',
    completed: true,
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    level: 'intermediate',
    prerequisites: ['javascript'],
    description: 'JavaScript runtime for server-side development',
    completed: false,
  },
  {
    id: 'python',
    name: 'Python',
    level: 'intermediate',
    prerequisites: [],
    description: 'High-level programming language for various applications',
    completed: false,
  },
  {
    id: 'database',
    name: 'Database Design',
    level: 'intermediate',
    prerequisites: ['nodejs', 'python'],
    description: 'Designing and managing databases (SQL/NoSQL)',
    completed: false,
  },
  {
    id: 'testing',
    name: 'Testing & TDD',
    level: 'intermediate',
    prerequisites: ['javascript', 'python'],
    description: 'Writing tests and test-driven development practices',
    completed: false,
  },
  {
    id: 'deployment',
    name: 'Deployment & DevOps',
    level: 'advanced',
    prerequisites: ['git', 'nodejs'],
    description: 'Deploying applications and DevOps practices',
    completed: false,
  },
  {
    id: 'algorithms',
    name: 'Algorithms & Data Structures',
    level: 'advanced',
    prerequisites: ['javascript', 'python'],
    description: 'Fundamental computer science concepts',
    completed: false,
  },
];

// Frontend Engineer Skills
const frontendSkills: SkillNode[] = [
  {
    id: 'html-css',
    name: 'HTML & CSS',
    level: 'beginner',
    prerequisites: [],
    description: 'Fundamental web technologies for creating web pages',
    completed: true,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    level: 'beginner',
    prerequisites: ['html-css'],
    description: 'Programming language for web development',
    completed: true,
  },
  {
    id: 'git',
    name: 'Git Version Control',
    level: 'beginner',
    prerequisites: [],
    description: 'Version control system for tracking code changes',
    completed: true,
  },
  {
    id: 'react',
    name: 'React',
    level: 'intermediate',
    prerequisites: ['javascript'],
    description: 'JavaScript library for building user interfaces',
    completed: true,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    level: 'intermediate',
    prerequisites: ['javascript'],
    description: 'Typed superset of JavaScript',
    completed: false,
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    level: 'intermediate',
    prerequisites: ['html-css'],
    description: 'Utility-first CSS framework',
    completed: false,
  },
  {
    id: 'responsive',
    name: 'Responsive Design',
    level: 'intermediate',
    prerequisites: ['html-css'],
    description: 'Creating mobile-friendly interfaces',
    completed: false,
  },
  {
    id: 'testing-fe',
    name: 'Testing (Frontend)',
    level: 'advanced',
    prerequisites: ['react', 'javascript'],
    description: 'Unit and integration testing for frontend',
    completed: false,
  },
  {
    id: 'performance',
    name: 'Performance Optimization',
    level: 'advanced',
    prerequisites: ['react'],
    description: 'Web performance and optimization techniques',
    completed: false,
  },
  {
    id: 'state-mgmt',
    name: 'State Management',
    level: 'advanced',
    prerequisites: ['react'],
    description: 'Redux, Context API, or other state solutions',
    completed: false,
  },
];

// Backend Engineer Skills
const backendSkills: SkillNode[] = [
  {
    id: 'python',
    name: 'Python',
    level: 'beginner',
    prerequisites: [],
    description: 'High-level programming language',
    completed: true,
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    level: 'beginner',
    prerequisites: [],
    description: 'JavaScript runtime for server-side development',
    completed: true,
  },
  {
    id: 'git',
    name: 'Git Version Control',
    level: 'beginner',
    prerequisites: [],
    description: 'Version control system for tracking code changes',
    completed: true,
  },
  {
    id: 'database',
    name: 'Database Design',
    level: 'intermediate',
    prerequisites: ['python', 'nodejs'],
    description: 'SQL/NoSQL databases',
    completed: false,
  },
  {
    id: 'api',
    name: 'RESTful APIs',
    level: 'intermediate',
    prerequisites: ['nodejs', 'python'],
    description: 'Building API endpoints',
    completed: false,
  },
  {
    id: 'authentication',
    name: 'Authentication & Security',
    level: 'intermediate',
    prerequisites: ['nodejs'],
    description: 'JWT, OAuth, password hashing',
    completed: false,
  },
  {
    id: 'scaling',
    name: 'Database Scaling',
    level: 'intermediate',
    prerequisites: ['database'],
    description: 'Handling large-scale data',
    completed: false,
  },
  {
    id: 'docker',
    name: 'Docker & Containerization',
    level: 'advanced',
    prerequisites: ['nodejs', 'python'],
    description: 'Containerization and deployment',
    completed: false,
  },
  {
    id: 'microservices',
    name: 'Microservices Architecture',
    level: 'advanced',
    prerequisites: ['api', 'docker'],
    description: 'Building distributed systems',
    completed: false,
  },
  {
    id: 'monitoring',
    name: 'Monitoring & Logging',
    level: 'advanced',
    prerequisites: ['docker'],
    description: 'System monitoring and observability',
    completed: false,
  },
];

// Full Stack Engineer Skills
const fullstackSkills: SkillNode[] = [
  {
    id: 'html-css',
    name: 'HTML & CSS',
    level: 'beginner',
    prerequisites: [],
    description: 'Fundamental web technologies',
    completed: true,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    level: 'beginner',
    prerequisites: ['html-css'],
    description: 'Core programming language',
    completed: true,
  },
  {
    id: 'python',
    name: 'Python',
    level: 'beginner',
    prerequisites: [],
    description: 'Backend language',
    completed: true,
  },
  {
    id: 'react',
    name: 'React',
    level: 'intermediate',
    prerequisites: ['javascript'],
    description: 'Frontend framework',
    completed: true,
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    level: 'intermediate',
    prerequisites: ['javascript'],
    description: 'Backend runtime',
    completed: false,
  },
  {
    id: 'database',
    name: 'Databases',
    level: 'intermediate',
    prerequisites: ['python', 'nodejs'],
    description: 'SQL and NoSQL databases',
    completed: false,
  },
  {
    id: 'api',
    name: 'API Development',
    level: 'intermediate',
    prerequisites: ['nodejs', 'python'],
    description: 'RESTful and GraphQL APIs',
    completed: false,
  },
  {
    id: 'deployment',
    name: 'Deployment & DevOps',
    level: 'advanced',
    prerequisites: ['react', 'nodejs'],
    description: 'Deploying full-stack applications',
    completed: false,
  },
  {
    id: 'cloud',
    name: 'Cloud Services (AWS/GCP)',
    level: 'advanced',
    prerequisites: ['deployment'],
    description: 'Cloud deployment and services',
    completed: false,
  },
];

const roleSkillsMap: Record<string, SkillNode[]> = {
  'frontend': frontendSkills,
  'backend': backendSkills,
  'fullstack': fullstackSkills,
  'general': mockSkillsTree,
};

const mockUpdates: StatusUpdate[] = [
  {
    id: '1',
    type: 'achievement',
    title: 'Profile Strength Increased!',
    message: 'Your profile is now 85% complete. Add certifications to reach 100%.',
    timestamp: '2 hours ago',
    read: false,
    applicationStatus: undefined,
  },
  {
    id: '2',
    type: 'success',
    title: 'Application Viewed',
    message: 'TechCorp Inc. viewed your application for Senior Frontend Developer.',
    timestamp: '5 hours ago',
    read: false,
    applicationStatus: 'under_review',
  },
  {
    id: '3',
    type: 'info',
    title: 'Interview Scheduled',
    message: 'StartupXYZ scheduled an interview for Full Stack Engineer position.',
    timestamp: '1 day ago',
    read: false,
    applicationStatus: 'interview_1',
  },
  {
    id: '4',
    type: 'warning',
    title: 'Skill Gap Detected',
    message: 'Consider learning GraphQL to improve your match for 5 saved jobs.',
    timestamp: '2 days ago',
    read: true,
  },
];

// Map skill node ids to resource keywords (resource.skillCovered values)


const mockCalendarEvents: CalendarEvent[] = [
  {
    id: '1',
    type: 'application',
    jobTitle: 'Senior Frontend Developer',
    company: 'TechCorp',
    date: new Date(2026, 0, 20),
    status: 'Under Review',
  },
  {
    id: '2',
    type: 'interview',
    jobTitle: 'Full Stack Engineer',
    company: 'StartupXYZ',
    date: new Date(2026, 0, 27),
    time: '2:00 PM',
    duration: 60,
    interviewType: 'video',
  },
  {
    id: '3',
    type: 'deadline',
    jobTitle: 'UI/UX Engineer',
    company: 'DesignHub',
    date: new Date(2026, 1, 5),
  },
  {
    id: '4',
    type: 'interview',
    jobTitle: 'Senior Frontend Developer',
    company: 'TechCorp',
    date: new Date(2026, 0, 24),
    time: '10:00 AM',
    duration: 60,
    interviewType: 'video',
  },
];

export default function App() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = useSelector((state: any) => state.auth.accessToken);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'profile' | 'resources' | 'calendar' | 'analysis'>('dashboard');

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showTimeToEmployability, setShowTimeToEmployability] = useState(false);
  const [selectedResourceJob, setSelectedResourceJob] = useState<Job | null>(null);

  // Skills tree state
  const [selectedRole, setSelectedRole] = useState<'frontend' | 'backend' | 'fullstack' | 'general'>('frontend');
  const [skills, setSkills] = useState<SkillNode[]>(roleSkillsMap['frontend']);
  const [selectedSkill, setSelectedSkill] = useState<SkillNode | null>(null);
  const [profileStrength, setProfileStrength] = useState<number>(85);
  const [resourceFilterKeywords, setResourceFilterKeywords] = useState<string[] | null>(null);

  // Profile state
  const [experiences, setExperiences] = useState<Experience[]>([
    {
      id: '1',
      title: 'Frontend Developer',
      company: 'Tech Solutions Inc.',
      startDate: '2022-01',
      endDate: '2024-12',
      current: false,
      description: 'Built responsive web applications using React and TypeScript. Led the migration from JavaScript to TypeScript, improving code quality by 40%.',
    },
  ]);

  const [softSkills, setSoftSkills] = useState<SoftSkill[]>([
    {
      id: '1',
      skill: 'Team Leadership',
      example: 'Led a team of 4 developers during a critical product launch, coordinating sprints and ensuring on-time delivery.',
    },
  ]);

  const [technicalSkills, setTechnicalSkills] = useState<TechnicalSkill[]>([
    {
      id: '1',
      skill: 'React',
      proficiency: 'advanced',
      proofType: 'github',
      proofUrl: 'https://github.com/username/react-projects',
    },
    {
      id: '2',
      skill: 'TypeScript',
      proficiency: 'advanced',
      proofType: 'github',
      proofUrl: 'https://github.com/username/typescript-projects',
    },
  ]);

  const [education, setEducation] = useState<Education[]>([
    {
      id: '1',
      degree: 'Bachelor of Computer Science',
      institution: 'State University',
      startYear: '2018',
      endYear: '2022',
      gpa: '3.8',
    },
  ]);

  const [additionalDetails, setAdditionalDetails] = useState<string>('');
  const [finalYearProject, setFinalYearProject] = useState<FinalYearProject | undefined>(undefined);

  const [updates, setUpdates] = useState<StatusUpdate[]>(mockUpdates);
  const [filters, setFilters] = useState<FilterOptions>({
    search: '',
    location: '',
    jobType: '',
    salaryRange: '',
    minCompatibility: 0,
    minHireChance: 0,
    minInterestMatch: 0,
    experienceLevel: '',
    companySize: '',
    remote: '',
    postedWithin: '',
  });

  // Fetch jobs from API
  const { data: apiJobs, isLoading, error } = useGetJobsJobJobsGetQuery();
  const { data: employmentTypes } = useGetEmploymentTypesJobEmploymentTypesGetQuery();
  const [matchResume] = useMatchResumeToJobJobJobsJobIdMatchPostMutation();

  // Resume API hooks
  const { data: resumeInfo, isLoading: resumeLoading, refetch: refetchResume } = useGetResumeInfoJobResumeGetQuery();
  const [uploadResume, { isLoading: uploadLoading }] = useUploadResumeJobResumePostMutation();

  // State for match scores
  const [matchScores, setMatchScores] = useState<Record<number, { matchScore: number; hireScore: number; interestScore: number }>>({});

  // Fetch match scores for all jobs
  useEffect(() => {
    if (apiJobs) {
      apiJobs.forEach(job => {
        if (!matchScores[job.id]) {
          matchResume({ jobId: job.id })
            .unwrap()
            .then(response => {
              setMatchScores(prev => ({
                ...prev,
                [job.id]: {
                  matchScore: response.matchScore,
                  hireScore: response.hireScore,
                  interestScore: response.interestScore
                }
              }));
            })
            .catch(error => {
              console.error('Error fetching match score for job', job.id, error);
            });
        }
      });
    }
  }, [apiJobs, matchResume, matchScores]);

  // Transform API jobs to frontend format
  const transformApiJobToJob = (apiJob: any): Job => {
    // Simple skill extraction from description
    const extractSkills = (description: string): string[] => {
      if (!description) return [];
      const commonSkills = [
        'React', 'TypeScript', 'JavaScript', 'Node.js', 'Python', 'Java', 'C++', 'C#', 'Go', 'Rust',
        'HTML', 'CSS', 'SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'AWS', 'Azure', 'GCP',
        'Docker', 'Kubernetes', 'Git', 'REST', 'GraphQL', 'API', 'Microservices', 'Agile', 'Scrum'
      ];
      const descLower = description.toLowerCase();
      return commonSkills.filter(skill => descLower.includes(skill.toLowerCase()));
    };

    // Parse job requirements from API descriptions
    const parseRequirements = (jobRequirements: any[]): JobRequirement[] => {
      if (!jobRequirements || !Array.isArray(jobRequirements)) return [];

      return jobRequirements.map(req => {
        const description = req.description || '';
        const descLower = description.toLowerCase();

        // Extract skill name from the description itself
        // Look for common skill patterns and extract the actual skill mentioned
        let skill = description.trim();

        // Remove common prefixes and suffixes to get the core skill
        skill = skill.replace(/^(experience with|knowledge of|proficiency in|strong|solid|expertise in|skills in|background in)\s+/i, '');
        skill = skill.replace(/\s+(is required|is preferred|experience|knowledge|proficiency|expertise|skills?|background).*$/i, '');
        skill = skill.replace(/\s*\d+\s*(years?|yrs?)\s*(of\s*)?(experience|exp)?.*$/i, '');
        skill = skill.replace(/^(required|preferred|must have|nice to have)\s*:\s*/i, '');
        skill = skill.replace(/\s*-\s*(required|preferred|essential|desirable).*$/i, '');

        // Clean up extra whitespace and punctuation
        skill = skill.trim().replace(/[.,;:!?]+$/, '');

        // If skill is still too long or generic, try to extract key terms
        if (skill.length > 50 || skill.toLowerCase().includes('experience')) {
          // Look for specific technologies or skills
          const techMatches = description.match(/\b(React|TypeScript|JavaScript|Node\.js|Python|Java|C\+\+|C#|Go|Rust|HTML|CSS|SQL|MongoDB|PostgreSQL|MySQL|Redis|AWS|Azure|GCP|Docker|Kubernetes|Git|REST|GraphQL|API|Microservices|Agile|Scrum)\b/gi);
          if (techMatches && techMatches.length > 0) {
            skill = techMatches[0]; // Take the first match
          }
        }

        // If we still don't have a good skill name, use the first meaningful word
        if (!skill || skill.length < 2) {
          const words = description.split(/\s+/).filter(word => word.length > 2);
          skill = words.length > 0 ? words[0] : 'General Skills';
        }

        // Determine level (required vs preferred)
        const level: 'required' | 'preferred' = descLower.includes('required') || descLower.includes('must') || descLower.includes('essential') ? 'required' : 'preferred';

        // Extract years of experience
        let yearsExperience: number | undefined;
        const yearMatch = description.match(/(\d+)\s*(?:years?|yrs?)\s*(?:of\s*)?experience/i);
        if (yearMatch) {
          yearsExperience = parseInt(yearMatch[1]);
        }

        const is_meet_requirement =
          req?.is_meet_requirement ?? req?.isMeetRequirement ?? false;

        return {
          skill,
          level,
          yearsExperience,
          is_meet_requirement,
        };
      });
    };

    const extractedSkills = extractSkills(apiJob.description || '');
    const parsedRequirements = parseRequirements(apiJob.jobRequirements || []);
    
    // DB values are already monthly salaries, no conversion needed
    const salaryLower = apiJob.salaryLower;
    const salaryUpper = apiJob.salaryUpper;
    
    return {
      id: apiJob.id.toString(),
      title: apiJob.title,
      company: apiJob.company,
      location: apiJob.location,
      description: apiJob.description,
      salary: `$${salaryLower.toLocaleString()} - $${salaryUpper.toLocaleString()}/month`,
      salaryLower: salaryLower,
      salaryUpper: salaryUpper,
      type: apiJob.employmentType?.name || 'Full-time',
      url: apiJob.url,
      compatibilityScore: matchScores[apiJob.id]?.matchScore || Math.min(Math.max(Math.floor(Math.random() * 40) + 60, 0), 100),
      hireChance: matchScores[apiJob.id]?.hireScore || Math.min(Math.max(Math.floor(Math.random() * 40) + 50, 0), 100),
      interestMatch: matchScores[apiJob.id]?.interestScore || Math.min(Math.max(Math.floor(Math.random() * 40) + 70, 0), 100),
      postedDays: apiJob.postedAt ? Math.floor((new Date().getTime() - new Date(apiJob.postedAt).getTime()) / (1000 * 3600 * 24)) : 0,
      skills: extractedSkills,
      matchingSkills: [],
      missingSkills: [],
      requirements: parsedRequirements,
      deadline: apiJob.closingDate || undefined,
    };
  };

  const jobs = apiJobs ? apiJobs.map(transformApiJobToJob) : mockJobs;

  const handleProfileUpdate = (updateData: any) => {
    switch (updateData.type) {
      case 'add_experience':
        setExperiences([...experiences, updateData.data]);
        break;
      case 'remove_experience':
        setExperiences(experiences.filter(e => e.id !== updateData.id));
        break;
      case 'add_soft_skill':
        setSoftSkills([...softSkills, updateData.data]);
        break;
      case 'remove_soft_skill':
        setSoftSkills(softSkills.filter(s => s.id !== updateData.id));
        break;
      case 'add_tech_skill':
        setTechnicalSkills([...technicalSkills, updateData.data]);
        break;
      case 'remove_tech_skill':
        setTechnicalSkills(technicalSkills.filter(s => s.id !== updateData.id));
        break;
      case 'add_education':
        setEducation([...education, updateData.data]);
        break;
      case 'remove_education':
        setEducation(education.filter(e => e.id !== updateData.id));
        break;
      case 'update_additional':
        setAdditionalDetails(updateData.data);
        break;
      case 'update_project':
        setFinalYearProject(updateData.data);
        break;
    }
  };

  const handleResumeUpload = async (file: File) => {
    try {
      // Create FormData for proper multipart upload
      const formData = new FormData();
      formData.append('resume', file);

      // Use fetch directly for file upload since RTK Query might not handle files properly
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}/job/resume`, {
        method: 'POST',
        headers: {
          ...(token && { 'Authorization': `Bearer ${token}` }),
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
      }

      const result = await response.json();
      console.log('Upload successful:', result);

      // Refetch resume info after successful upload
      refetchResume();
    } catch (error) {
      console.error('Error uploading resume:', error);
      // You might want to show a toast notification here
    }
  };

  const handleMarkAsRead = (id: string) => {
    setUpdates(updates.map((u) => (u.id === id ? { ...u, read: true } : u)));
  };

  const filteredJobs = jobs.filter((job) => {
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      const matchesTitle = job.title.toLowerCase().includes(searchTerm);
      const matchesCompany = job.company.toLowerCase().includes(searchTerm);
      const matchesDescription = job.description?.toLowerCase().includes(searchTerm);
      const matchesSkills = job.skills.some(skill => skill.toLowerCase().includes(searchTerm));
      
      if (!matchesTitle && !matchesCompany && !matchesDescription && !matchesSkills) {
        return false;
      }
    }
    if (filters.location && !job.location.toLowerCase().includes(filters.location.toLowerCase())) {
      return false;
    }
    if (filters.jobType && !job.type.toLowerCase().includes(filters.jobType.replace('-', ' '))) {
      return false;
    }
    if (filters.minCompatibility && job.compatibilityScore < filters.minCompatibility) {
      return false;
    }
    if (filters.minHireChance && job.hireChance < filters.minHireChance) {
      return false;
    }
    if (filters.minInterestMatch && job.interestMatch < filters.minInterestMatch) {
      return false;
    }
    if (filters.salaryRange) {
      // Parse the salary filter range (e.g., "0-3k", "3k-5k", or "15k+")
      const parseSalaryRange = (range: string) => {
        console.log('[parseSalaryRange] Parsing range:', range);
        
        try {
          if (range.includes('+')) {
            // Handle "15k+" format
            const numStr = range.replace('k+', '').trim();
            const min = parseInt(numStr, 10) * 1000;
            console.log('[parseSalaryRange] Parsed "+" range:', { min, max: Infinity, original: range });
            if (isNaN(min)) {
              console.error('[parseSalaryRange] Failed to parse min from:', range);
              return { min: 0, max: Infinity };
            }
            return { min, max: Infinity };
          } else {
            // Handle "0-3k", "3k-5k", etc.
            const parts = range.split('-');
            if (parts.length !== 2) {
              console.error('[parseSalaryRange] Invalid range format, expected "min-max":', range);
              return { min: 0, max: Infinity };
            }
            
            const [minStr, maxStr] = parts.map(s => s.trim());
            
            // Parse min: handle "0" or "3k" format
            let min: number;
            if (minStr === '0') {
              min = 0;
            } else {
              const minNum = parseInt(minStr.replace('k', ''), 10);
              min = isNaN(minNum) ? 0 : minNum * 1000;
            }
            
            // Parse max: handle "3k", "5k", etc.
            const maxNum = parseInt(maxStr.replace('k', ''), 10);
            const max = isNaN(maxNum) ? Infinity : maxNum * 1000;
            
            console.log('[parseSalaryRange] Parsed range:', { min, max, original: range, minStr, maxStr });
            
            if (isNaN(min) || isNaN(max)) {
              console.error('[parseSalaryRange] Failed to parse range:', { min, max, minStr, maxStr });
              return { min: 0, max: Infinity };
            }
            
            return { min, max };
          }
        } catch (error) {
          console.error('[parseSalaryRange] Error parsing range:', range, error);
          return { min: 0, max: Infinity };
        }
      };
      
      const { min: filterMin, max: filterMax } = parseSalaryRange(filters.salaryRange);
      
      // Get job salary range from API data (salaryLower and salaryUpper)
      const jobLower = job.salaryLower;
      const jobUpper = job.salaryUpper;

      console.log('[filteredJobs] Salary filter check:', {
        jobId: job.id,
        jobTitle: job.title,
        jobLower,
        jobUpper,
        filterRange: filters.salaryRange,
        filterMin,
        filterMax,
        hasSalaryData: jobLower !== undefined && jobUpper !== undefined
      });
      
      // Check if job has salary data from API
      if (jobLower !== undefined && jobUpper !== undefined) {
        // Check for overlap: job range overlaps with filter range if
        // jobLower <= filterMax && jobUpper >= filterMin
        // This ensures jobs like 2k-7k match both "3k-5k" and "5k-7k" filters
        const overlaps = jobLower <= filterMax && jobUpper >= filterMin;
        console.log('[filteredJobs] Overlap check:', {
          jobId: job.id,
          condition1: `${jobLower} <= ${filterMax}`,
          condition1Result: jobLower <= filterMax,
          condition2: `${jobUpper} >= ${filterMin}`,
          condition2Result: jobUpper >= filterMin,
          overlaps,
          willInclude: overlaps
        });
        
        if (!overlaps) {
          return false;
        }
      } else {
        console.warn('[filteredJobs] Job missing salary data:', {
          jobId: job.id,
          jobTitle: job.title,
          jobLower,
          jobUpper
        });
      }
    }
    return true;
  });

  const NavButton = ({ 
    tab, 
    icon: Icon, 
    label 
  }: { 
    tab: typeof activeTab; 
    icon: React.ElementType; 
    label: string 
  }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
        activeTab === tab
          ? 'bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] text-white shadow-md'
          : 'text-gray-600 hover:bg-gray-100'
      }`}
    >
      <Icon className="w-4 h-4" />
      <span className="font-medium">{label}</span>
    </button>
  );

  const handleResourceSelect = (job: Job) => {
    setSelectedResourceJob(job);
    setShowTimeToEmployability(true);
  };

  const handleSkillClick = (skill: SkillNode) => {
  setSelectedSkill(skill);
  // derive resource keywords from mapping, fallback to skill name
  const keywords = skillResourceMap[skill.id] || [skill.name];
  setResourceFilterKeywords(keywords.map(k => k.toLowerCase()));
  setActiveTab('resources');
  };

  const handleToggleSkillComplete = (skillId: string) => {
    setSkills(prevSkills => {
      const updatedSkills = prevSkills.map(skill =>
        skill.id === skillId
          ? { ...skill, completed: !skill.completed }
          : skill
      );
      
      // Update profile strength based on skill completion
      const completedCount = updatedSkills.filter(s => s.completed).length;
      const totalSkills = updatedSkills.length;
      const baseStrength = 50; // Starting strength
      const skillBoost = (completedCount / totalSkills) * 50; // Skills can boost up to 50%
      const newStrength = Math.round(baseStrength + skillBoost);
      setProfileStrength(Math.min(newStrength, 100));
      
      return updatedSkills;
    });
  };

  const handleRoleChange = (role: 'frontend' | 'backend' | 'fullstack' | 'general') => {
    setSelectedRole(role);
    const newSkills = roleSkillsMap[role];
    setSkills(newSkills);
    
    // Update profile strength based on new role's skill completion
    const completedCount = newSkills.filter(s => s.completed).length;
    const totalSkills = newSkills.length;
    const baseStrength = 50; // Starting strength
    const skillBoost = (completedCount / totalSkills) * 50; // Skills can boost up to 50%
    const newStrength = Math.round(baseStrength + skillBoost);
    setProfileStrength(Math.min(newStrength, 100));
  };

  const calculateSkillProgress = () => {
    if (skills.length === 0) return 0;
    const completed = skills.filter(s => s.completed).length;
    return Math.round((completed / skills.length) * 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF9E6] via-[#FFE4E6] to-[#FFF4E6]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#FFD93D] to-[#FF6B9D] rounded-lg flex items-center justify-center shadow-md">
                <Map className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">CareerAtlas</h1>
                <p className="text-xs text-[#F59E0B] font-medium">Map your future!</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setActiveTab('analysis')}
                className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FFF9E6] to-[#FFE4E6] rounded-lg border border-[#FED7AA] hover:shadow-md transition-all cursor-pointer"
              >
                <span className="text-sm font-medium text-gray-700">Profile Strength:</span>
                <span className="text-sm font-bold text-[#F59E0B]">{profileStrength}%</span>
              </button>
              <button
                onClick={handleLogout}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative"
                title="Logout"
              >
                <LogOut className="w-5 h-5 text-gray-700" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
                <User className="w-5 h-5 text-gray-700" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex gap-2 mt-4 overflow-x-auto pb-2">
            <NavButton tab="dashboard" icon={LayoutDashboard} label="Dashboard" />
            <NavButton tab="profile" icon={UserCircle} label="Your Profile" />
            <NavButton tab="resources" icon={BookOpen} label="Resources" />
            <NavButton tab="calendar" icon={CalendarIcon} label="Calendar" />
            <NavButton tab="analysis" icon={TrendingUp} label="Analysis" />
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Jobs */}
            <div className="lg:col-span-2 space-y-6">
              <SearchFilters filters={filters} onFilterChange={setFilters} />
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Recommended Jobs ({filteredJobs.length})
                  </h2>
                  <select className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none">
                    <option>Best Match</option>
                    <option>Highest Salary</option>
                    <option>Most Recent</option>
                    <option>Highest Hire Chance</option>
                  </select>
                </div>
                
                {isLoading ? (
                  <div className="flex justify-center items-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#FFD93D]"></div>
                    <span className="ml-2 text-gray-600">Loading jobs...</span>
                  </div>
                ) : error ? (
                  <div className="text-center py-12">
                    <p className="text-red-600">Failed to load jobs. Please try again later.</p>
                  </div>
                ) : (
                  filteredJobs.map((job) => (
                    <JobCard
                      key={job.id}
                      job={job}
                      onViewDetails={setSelectedJob}
                    />
                  ))
                )}
              </div>
            </div>

            {/* Right Column - Progress & Updates */}
            <div className="space-y-6">
              <ProgressTracker stages={mockStages} onStageClick={() => setActiveTab('calendar')} />
              <StatusUpdates updates={updates} onMarkAsRead={handleMarkAsRead} />
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Profile</h2>
              <p className="text-gray-600">
                Build your comprehensive profile to get personalized job matches
              </p>
            </div>
            <YourProfile
              experiences={experiences}
              softSkills={softSkills}
              technicalSkills={technicalSkills}
              education={education}
              additionalDetails={additionalDetails}
              finalYearProject={finalYearProject}
              resumeInfo={resumeInfo}
              resumeLoading={resumeLoading}
              uploadLoading={uploadLoading}
              onUpdate={handleProfileUpdate}
              onResumeUpload={handleResumeUpload}
            />
          </div>
        )}

        {activeTab === 'resources' && (
          <div className="max-w-4xl mx-auto">
            {showTimeToEmployability && selectedResourceJob ? (
              <TimeToEmployability
                job={{
                  title: selectedResourceJob.title,
                  company: selectedResourceJob.company,
                  hireChance: selectedResourceJob.hireChance,
                }}
                resources={mockResources}
                missingSkills={selectedResourceJob.missingSkills}
                onBack={() => setShowTimeToEmployability(false)}
              />
            ) : selectedSkill ? (
              <>
                <div className="mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">Resources for {selectedSkill.name}</h2>
                      <p className="text-gray-600">
                        {selectedSkill.description}
                      </p>
                    </div>
                    <button
                      onClick={() => setSelectedSkill(null)}
                      className="px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      ← Back to Resources
                    </button>
                  </div>
                </div>
                <div className="space-y-4">
                  {mockResources
                    .filter(resource => {
                      // if explicit keywords provided use them
                      if (resourceFilterKeywords && resourceFilterKeywords.length > 0) {
                        return resourceFilterKeywords.some(kw => resource.skillCovered.toLowerCase().includes(kw) || kw.includes(resource.skillCovered.toLowerCase()));
                      }
                      const skillName = selectedSkill!.name.toLowerCase();
                      const resourceSkill = resource.skillCovered.toLowerCase();
                      return resourceSkill.includes(skillName.split(' ')[0]) ||
                             skillName.includes(resourceSkill.split(' ')[0]) ||
                             resourceSkill.includes(skillName) ||
                             skillName.includes(resourceSkill);
                    })
                    .map(resource => (
                      <div key={resource.id} className="p-6 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 mb-2">{resource.title}</h3>
                            <p className="text-sm text-gray-600 mb-3">by {resource.provider}</p>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <span>⏱️ {resource.duration}h</span>
                              <span>📊 {resource.relevanceScore}% relevant</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${
                              resource.type === 'course' ? 'bg-blue-100 text-blue-800' :
                              resource.type === 'video' ? 'bg-red-100 text-red-800' :
                              resource.type === 'certification' ? 'bg-green-100 text-green-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {resource.type}
                            </span>
                          </div>
                        </div>
                        <div className="mt-4 flex gap-3">
                          <a
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                          >
                            Start Learning
                          </a>
                          <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                            Add to Plan
                          </button>
                        </div>
                      </div>
                    ))}
                  {mockResources.filter(resource => {
                      if (resourceFilterKeywords && resourceFilterKeywords.length > 0) {
                        return resourceFilterKeywords.some(kw => resource.skillCovered.toLowerCase().includes(kw) || kw.includes(resource.skillCovered.toLowerCase()));
                      }
                      const skillName = selectedSkill!.name.toLowerCase();
                      const resourceSkill = resource.skillCovered.toLowerCase();
                      return resourceSkill.includes(skillName.split(' ')[0]) ||
                             skillName.includes(resourceSkill.split(' ')[0]) ||
                             resourceSkill.includes(skillName) ||
                             skillName.includes(resourceSkill);
                    }).length === 0 && (
                    <div>
                      <div className="mb-4 p-4 bg-white rounded-lg border border-gray-200">
                        <h3 className="font-semibold text-gray-900 mb-1">No mapped resources found</h3>
                        <p className="text-sm text-gray-600 mb-3">
                          We don't have mapped resources for this skill yet — here are curated suggestions to get started.
                        </p>
                      </div>
                      <ResourcesPanel resources={mockResources} missingSkills={[]} />
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Learning Resources</h2>
                  <p className="text-gray-600">
                    Explore job-specific resources to close your missing skill gaps and boost hire chances for these roles.
                  </p>
                </div>
                {/* Always show curated roadmap resources first so the user sees usable content */}
                <div className="mb-6">
                  <ResourcesPanel resources={mockResources} missingSkills={[]} />
                </div>
                <div className="space-y-6">
                  {jobs.filter(j => j.missingSkills.length > 0).map(job => (
                    <div key={job.id}>
                      <div className="mb-4 p-4 bg-white rounded-lg border border-gray-200">
                        <h3 className="font-semibold text-gray-900 mb-1">{job.title} at {job.company}</h3>
                        <p className="text-sm text-gray-600 mb-3">
                          Complete these resources to improve your hire chance from {job.hireChance}% to ~{Math.min(95, job.hireChance + job.missingSkills.length * 8)}%
                        </p>
                        <button
                          onClick={() => handleResourceSelect(job)}
                          className="text-sm text-[#F59E0B] hover:text-[#D97706] font-medium"
                        >
                          View Time to Employability →
                        </button>
                      </div>
                      <ResourcesPanel
                        resources={mockResources.filter(r => job.missingSkills.includes(r.skillCovered))}
                        missingSkills={job.missingSkills}
                      />
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {activeTab === 'calendar' && (
          <div className="max-w-5xl mx-auto">
            <CalendarView events={mockCalendarEvents} />
          </div>
        )}

        {activeTab === 'analysis' && (
          <div className="max-w-6xl mx-auto">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Career Development Roadmap</h2>
              
              {/* Role Selector */}
              <div className="mb-6 flex items-center gap-4">
                <label className="text-sm font-semibold text-gray-700">Select your target role:</label>
                <div className="flex gap-2">
                  {[
                    { value: 'frontend' as const, label: 'Frontend Engineer' },
                    { value: 'backend' as const, label: 'Backend Engineer' },
                    { value: 'fullstack' as const, label: 'Full Stack Engineer' },
                    { value: 'general' as const, label: 'General Software Engineer' },
                  ].map(role => (
                    <button
                      key={role.value}
                      onClick={() => handleRoleChange(role.value)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        selectedRole === role.value
                          ? 'bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] text-white shadow-md'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {role.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6 p-4 bg-white rounded-lg border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700">Your Progress</span>
                  <span className="text-sm font-bold text-[#FF6B9D]">{calculateSkillProgress()}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] h-full rounded-full transition-all duration-300"
                    style={{ width: `${calculateSkillProgress()}%` }}
                  />
                </div>
                <div className="mt-2 text-xs text-gray-600">
                  {skills.filter(s => s.completed).length} of {skills.length} skills completed
                </div>
              </div>

              <p className="text-gray-600">
                Follow your learning journey from basic skills (left) to advanced skills (right). Click skills to explore resources.
              </p>
            </div>
            <SkillsTree
              skills={skills}
              onSkillClick={handleSkillClick}
              onToggleComplete={handleToggleSkillComplete}
            />
          </div>
        )}
      </main>

      {/* Job Details Modal */}
      {selectedJob && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedJob(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedJob.title}</h2>
                  <p className="text-lg text-gray-600">{selectedJob.company}</p>
                </div>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-xl font-bold text-gray-400"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-gradient-to-br from-[#FFF9E6] to-[#FFF4D4] rounded-lg">
                    <div className="text-sm text-[#D97706] mb-1">Match</div>
                    <div className="text-3xl font-bold text-[#D97706]">
                      {selectedJob.compatibilityScore}%
                    </div>
                  </div>
                  <div className="p-4 bg-gradient-to-br from-[#FFE4E6] to-[#FECDD3] rounded-lg">
                    <div className="text-sm text-[#E11D48] mb-1">Hire</div>
                    <div className="text-3xl font-bold text-[#E11D48]">
                      {selectedJob.hireChance}%
                    </div>
                  </div>
                  <div className="p-4 bg-gradient-to-br from-[#FFF4E6] to-[#FED7AA] rounded-lg">
                    <div className="text-sm text-[#EA580C] mb-1">Interest</div>
                    <div className="text-3xl font-bold text-[#EA580C]">
                      {selectedJob.interestMatch}%
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Exact Requirements</h3>
                  <div className="space-y-2">
                    {selectedJob.requirements.map((req, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                            req.is_meet_requirement ? 'bg-green-500' : 'bg-red-500'
                          }`}>
                            {req.is_meet_requirement ? '✓' : '✗'}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{req.skill}</p>
                            {req.yearsExperience && (
                              <p className="text-sm text-gray-500">{req.yearsExperience}+ years experience</p>
                            )}
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          req.level === 'required' 
                            ? 'bg-red-100 text-red-700' 
                            : 'bg-blue-100 text-blue-700'
                        }`}>
                          {req.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Job Details</h3>
                  <div className="space-y-2 text-gray-700 bg-gray-50 p-4 rounded-lg">
                    <p>📍 Location: {selectedJob.location}</p>
                    <p>💼 Type: {selectedJob.type}</p>
                    <p>💰 Salary: {selectedJob.salary}</p>
                    <p>📅 Posted: {selectedJob.postedDays} days ago</p>
                    {selectedJob.deadline && <p>⏰ Deadline: {selectedJob.deadline}</p>}
                  </div>
                </div>

                {selectedJob.hiringManager && (
                  <div className="p-4 bg-gradient-to-r from-[#FFF9E6] to-[#FFE4E6] rounded-lg border border-[#FED7AA]">
                    <h3 className="font-semibold text-gray-900 mb-2">Hiring Manager</h3>
                    <p className="text-gray-900 font-medium">{selectedJob.hiringManager.name}</p>
                    <p className="text-sm text-gray-600">{selectedJob.hiringManager.title}</p>
                  </div>
                )}

                <button 
                  onClick={() => {
                    if (selectedJob.url) {
                      window.open(selectedJob.url, '_blank', 'noopener,noreferrer');
                    }
                  }}
                  className="w-full py-3 bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] text-white rounded-lg hover:shadow-lg transition-all duration-300 font-semibold"
                  disabled={!selectedJob.url}
                >
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
