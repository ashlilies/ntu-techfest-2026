import { useState } from 'react';
import { Plus, Upload, X, Briefcase, Code, Heart, GraduationCap, FileText, Github, Link as LinkIcon, Lightbulb } from 'lucide-react';

export interface Experience {
  id: string;
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface SoftSkill {
  id: string;
  skill: string;
  example: string;
}

export interface TechnicalSkill {
  id: string;
  skill: string;
  proficiency: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  proofType: 'github' | 'file';
  proofUrl?: string;
  proofFile?: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  startYear: string;
  endYear: string;
  gpa?: string;
}

export interface FinalYearProject {
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  interestArea: string;
}

interface YourProfileProps {
  experiences: Experience[];
  softSkills: SoftSkill[];
  technicalSkills: TechnicalSkill[];
  education: Education[];
  additionalDetails?: string;
  finalYearProject?: FinalYearProject;
  resumeInfo?: {
    filename: string;
    storedPath: string;
    uploadedAt: string;
  };
  resumeLoading?: boolean;
  uploadLoading?: boolean;
  onUpdate: (data: any) => void;
  onResumeUpload?: (file: File) => void;
}

export function YourProfile({
  experiences,
  softSkills,
  technicalSkills,
  education,
  additionalDetails,
  finalYearProject,
  resumeInfo,
  resumeLoading,
  uploadLoading,
  onUpdate,
  onResumeUpload
}: YourProfileProps) {
  const [activeSection, setActiveSection] = useState<'experience' | 'skills' | 'education' | 'additional' | 'project' | 'resume'>('resume');

  // Experience Form State
  const [showExpForm, setShowExpForm] = useState(false);
  const [expForm, setExpForm] = useState({
    title: '',
    company: '',
    startDate: '',
    endDate: '',
    current: false,
    description: '',
  });

  // Soft Skill Form
  const [showSoftSkillForm, setShowSoftSkillForm] = useState(false);
  const [softSkillForm, setSoftSkillForm] = useState({
    skill: '',
    example: '',
  });

  // Technical Skill Form
  const [showTechSkillForm, setShowTechSkillForm] = useState(false);
  const [techSkillForm, setTechSkillForm] = useState({
    skill: '',
    proficiency: 'intermediate' as const,
    proofType: 'github' as 'github' | 'file',
    proofUrl: '',
  });

  // Education Form
  const [showEduForm, setShowEduForm] = useState(false);
  const [eduForm, setEduForm] = useState({
    degree: '',
    institution: '',
    startYear: '',
    endYear: '',
    gpa: '',
  });

  const sections = [
    { id: 'resume', icon: Upload, label: 'Resume' },
    { id: 'experience', icon: Briefcase, label: 'Past Experience' },
    { id: 'skills', icon: Code, label: 'Skills' },
    { id: 'education', icon: GraduationCap, label: 'Education' },
    { id: 'additional', icon: FileText, label: 'Additional Details' },
    { id: 'project', icon: Lightbulb, label: 'Final Year Project' },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* Section Tabs */}
      <div className="border-b border-gray-200 bg-gradient-to-r from-[#FFF9E6] to-[#FFE4E6] p-2">
        <div className="flex gap-2 overflow-x-auto">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
                  activeSection === section.id
                    ? 'bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] text-white shadow-md'
                    : 'text-gray-600 hover:bg-white/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{section.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-6">
        {/* PAST EXPERIENCE SECTION */}
        {activeSection === 'experience' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold text-lg text-gray-900">Past Experience</h3>
                <p className="text-sm text-gray-600">Add your work history and internships</p>
              </div>
              <button
                onClick={() => setShowExpForm(!showExpForm)}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] text-white rounded-lg hover:shadow-md transition-all font-medium text-sm"
              >
                <Plus className="w-4 h-4" />
                Add Experience
              </button>
            </div>

            {showExpForm && (
              <form className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="grid gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Job Title"
                      value={expForm.title}
                      onChange={(e) => setExpForm({ ...expForm, title: e.target.value })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Company"
                      value={expForm.company}
                      onChange={(e) => setExpForm({ ...expForm, company: e.target.value })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="month"
                      placeholder="Start Date"
                      value={expForm.startDate}
                      onChange={(e) => setExpForm({ ...expForm, startDate: e.target.value })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none"
                    />
                    <input
                      type="month"
                      placeholder="End Date"
                      value={expForm.endDate}
                      onChange={(e) => setExpForm({ ...expForm, endDate: e.target.value })}
                      disabled={expForm.current}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none disabled:bg-gray-100"
                    />
                  </div>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={expForm.current}
                      onChange={(e) => setExpForm({ ...expForm, current: e.target.checked })}
                      className="w-4 h-4 accent-[#FFD93D]"
                    />
                    <span className="text-sm text-gray-700">I currently work here</span>
                  </label>
                  <textarea
                    placeholder="Description of your role and achievements"
                    value={expForm.description}
                    onChange={(e) => setExpForm({ ...expForm, description: e.target.value })}
                    rows={4}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none resize-none"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onUpdate({ type: 'add_experience', data: { ...expForm, id: Date.now().toString() } });
                        setExpForm({ title: '', company: '', startDate: '', endDate: '', current: false, description: '' });
                        setShowExpForm(false);
                      }}
                      className="flex-1 px-4 py-2 bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] text-white rounded-lg hover:shadow-md transition-all font-medium"
                    >
                      Add Experience
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowExpForm(false)}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            )}

            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id} className="p-4 border border-gray-200 rounded-lg hover:border-[#FFD93D] transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900">{exp.title}</h4>
                      <p className="text-gray-600">{exp.company}</p>
                      <p className="text-sm text-gray-500">
                        {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                      </p>
                    </div>
                    <button
                      onClick={() => onUpdate({ type: 'remove_experience', id: exp.id })}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      <X className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                  <p className="text-sm text-gray-700">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SKILLS SECTION */}
        {activeSection === 'skills' && (
          <div>
            <h3 className="font-semibold text-lg text-gray-900 mb-6">Skills</h3>

            {/* Soft Skills */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="font-medium text-gray-900 flex items-center gap-2">
                    <Heart className="w-5 h-5 text-[#FF6B9D]" />
                    Soft Skills
                  </h4>
                  <p className="text-sm text-gray-600">Describe with past examples</p>
                </div>
                <button
                  onClick={() => setShowSoftSkillForm(!showSoftSkillForm)}
                  className="flex items-center gap-2 px-3 py-1.5 bg-[#FFE4E6] text-[#FF6B9D] rounded-lg hover:bg-[#FECDD3] transition-colors text-sm font-medium"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </div>

              {showSoftSkillForm && (
                <div className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <input
                    type="text"
                    placeholder="Skill (e.g., Leadership, Communication)"
                    value={softSkillForm.skill}
                    onChange={(e) => setSoftSkillForm({ ...softSkillForm, skill: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none mb-3"
                  />
                  <textarea
                    placeholder="Brief example demonstrating this skill..."
                    value={softSkillForm.example}
                    onChange={(e) => setSoftSkillForm({ ...softSkillForm, example: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none resize-none mb-3"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        onUpdate({ type: 'add_soft_skill', data: { ...softSkillForm, id: Date.now().toString() } });
                        setSoftSkillForm({ skill: '', example: '' });
                        setShowSoftSkillForm(false);
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] text-white rounded-lg hover:shadow-md transition-all font-medium text-sm"
                    >
                      Add Skill
                    </button>
                    <button
                      onClick={() => setShowSoftSkillForm(false)}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {softSkills.map((skill) => (
                  <div key={skill.id} className="p-3 border border-gray-200 rounded-lg bg-gradient-to-r from-[#FFF9E6] to-[#FFE4E6]">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 mb-1">{skill.skill}</p>
                        <p className="text-sm text-gray-600">{skill.example}</p>
                      </div>
                      <button
                        onClick={() => onUpdate({ type: 'remove_soft_skill', id: skill.id })}
                        className="p-1 hover:bg-white/50 rounded"
                      >
                        <X className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="font-medium text-gray-900 flex items-center gap-2">
                    <Code className="w-5 h-5 text-[#FFD93D]" />
                    Technical Skills
                  </h4>
                  <p className="text-sm text-gray-600">Upload GitHub link or code file as proof</p>
                </div>
                <button
                  onClick={() => setShowTechSkillForm(!showTechSkillForm)}
                  className="flex items-center gap-2 px-3 py-1.5 bg-[#FFF4E6] text-[#F59E0B] rounded-lg hover:bg-[#FED7AA] transition-colors text-sm font-medium"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </div>

              {showTechSkillForm && (
                <div className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <input
                    type="text"
                    placeholder="Skill (e.g., React, Python, AWS)"
                    value={techSkillForm.skill}
                    onChange={(e) => setTechSkillForm({ ...techSkillForm, skill: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none mb-3"
                  />
                  <select
                    value={techSkillForm.proficiency}
                    onChange={(e) => setTechSkillForm({ ...techSkillForm, proficiency: e.target.value as any })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none mb-3"
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                    <option value="expert">Expert</option>
                  </select>
                  <div className="flex gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => setTechSkillForm({ ...techSkillForm, proofType: 'github' })}
                      className={`flex-1 px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                        techSkillForm.proofType === 'github'
                          ? 'bg-gray-900 text-white'
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      <Github className="w-4 h-4 inline mr-2" />
                      GitHub Link
                    </button>
                    <button
                      type="button"
                      onClick={() => setTechSkillForm({ ...techSkillForm, proofType: 'file' })}
                      className={`flex-1 px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                        techSkillForm.proofType === 'file'
                          ? 'bg-gray-900 text-white'
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      <Upload className="w-4 h-4 inline mr-2" />
                      Upload File
                    </button>
                  </div>
                  {techSkillForm.proofType === 'github' ? (
                    <input
                      type="url"
                      placeholder="https://github.com/username/repo"
                      value={techSkillForm.proofUrl}
                      onChange={(e) => setTechSkillForm({ ...techSkillForm, proofUrl: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none mb-3"
                    />
                  ) : (
                    <div className="mb-3">
                      <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-white hover:bg-gray-50">
                        <Upload className="w-6 h-6 text-gray-400 mb-1" />
                        <p className="text-sm text-gray-500">Upload code file</p>
                        <input type="file" className="hidden" accept=".zip,.js,.py,.java,.cpp" />
                      </label>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        onUpdate({ type: 'add_tech_skill', data: { ...techSkillForm, id: Date.now().toString() } });
                        setTechSkillForm({ skill: '', proficiency: 'intermediate', proofType: 'github', proofUrl: '' });
                        setShowTechSkillForm(false);
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] text-white rounded-lg hover:shadow-md transition-all font-medium text-sm"
                    >
                      Add Skill
                    </button>
                    <button
                      onClick={() => setShowTechSkillForm(false)}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                {technicalSkills.map((skill) => (
                  <div key={skill.id} className="p-3 border border-gray-200 rounded-lg bg-white hover:border-[#FFD93D] transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-medium text-gray-900">{skill.skill}</p>
                        <p className="text-xs text-gray-600 capitalize">{skill.proficiency}</p>
                      </div>
                      <button
                        onClick={() => onUpdate({ type: 'remove_tech_skill', id: skill.id })}
                        className="p-1 hover:bg-gray-100 rounded"
                      >
                        <X className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>
                    {skill.proofUrl && (
                      <a
                        href={skill.proofUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs text-[#F59E0B] hover:text-[#D97706]"
                      >
                        <LinkIcon className="w-3 h-3" />
                        View Proof
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* RESUME SECTION */}
        {activeSection === 'resume' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Resume Management</h2>
                <p className="text-gray-600">Upload and manage your resume for job matching</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Current Resume Info */}
              {resumeLoading ? (
                <div className="bg-gray-50 rounded-lg p-6 text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#FFD93D] mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading resume information...</p>
                </div>
              ) : resumeInfo ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Current Resume</h3>
                      <p className="text-sm text-gray-600">{resumeInfo.filename}</p>
                    </div>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium text-gray-700">Uploaded:</span>
                    <span className="ml-2 text-gray-600">
                      {new Date(resumeInfo.uploadedAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
                  <Upload className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-900 mb-2">No Resume Uploaded</h3>
                  <p className="text-gray-600 mb-4">Upload your resume to get better job matching results</p>
                </div>
              )}

              {/* Upload New Resume */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Upload New Resume</h3>
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#FFD93D] transition-colors">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">Drag and drop your resume PDF here, or click to browse</p>
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file && onResumeUpload) {
                          onResumeUpload(file);
                        }
                      }}
                      className="hidden"
                      id="resume-upload"
                      disabled={uploadLoading}
                    />
                    <label
                      htmlFor="resume-upload"
                      className={`inline-flex items-center px-4 py-2 rounded-lg font-medium text-sm transition-colors cursor-pointer ${
                        uploadLoading
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-[#FFD93D] text-gray-900 hover:bg-[#FFC107]'
                      }`}
                    >
                      {uploadLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-500 mr-2"></div>
                          Uploading...
                        </>
                      ) : (
                        <>
                          <Upload className="w-4 h-4 mr-2" />
                          Choose PDF File
                        </>
                      )}
                    </label>
                  </div>
                  <p className="text-xs text-gray-500 text-center">
                    Only PDF files are accepted. Maximum file size: 10MB
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* EDUCATION SECTION */}
        {activeSection === 'education' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold text-lg text-gray-900">Education</h3>
                <p className="text-sm text-gray-600">Add your educational background</p>
              </div>
              <button
                onClick={() => setShowEduForm(!showEduForm)}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] text-white rounded-lg hover:shadow-md transition-all font-medium text-sm"
              >
                <Plus className="w-4 h-4" />
                Add Education
              </button>
            </div>

            {showEduForm && (
              <form className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="grid gap-4">
                  <input
                    type="text"
                    placeholder="Degree (e.g., Bachelor of Computer Science)"
                    value={eduForm.degree}
                    onChange={(e) => setEduForm({ ...eduForm, degree: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Institution"
                    value={eduForm.institution}
                    onChange={(e) => setEduForm({ ...eduForm, institution: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none"
                  />
                  <div className="grid grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="Start Year"
                      value={eduForm.startYear}
                      onChange={(e) => setEduForm({ ...eduForm, startYear: e.target.value })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none"
                    />
                    <input
                      type="text"
                      placeholder="End Year"
                      value={eduForm.endYear}
                      onChange={(e) => setEduForm({ ...eduForm, endYear: e.target.value })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none"
                    />
                    <input
                      type="text"
                      placeholder="GPA (optional)"
                      value={eduForm.gpa}
                      onChange={(e) => setEduForm({ ...eduForm, gpa: e.target.value })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onUpdate({ type: 'add_education', data: { ...eduForm, id: Date.now().toString() } });
                        setEduForm({ degree: '', institution: '', startYear: '', endYear: '', gpa: '' });
                        setShowEduForm(false);
                      }}
                      className="flex-1 px-4 py-2 bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] text-white rounded-lg hover:shadow-md transition-all font-medium"
                    >
                      Add Education
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowEduForm(false)}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            )}

            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="p-4 border border-gray-200 rounded-lg hover:border-[#FFD93D] transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-gray-900">{edu.degree}</h4>
                      <p className="text-gray-600">{edu.institution}</p>
                      <p className="text-sm text-gray-500">
                        {edu.startYear} - {edu.endYear}
                        {edu.gpa && ` • GPA: ${edu.gpa}`}
                      </p>
                    </div>
                    <button
                      onClick={() => onUpdate({ type: 'remove_education', id: edu.id })}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      <X className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ADDITIONAL DETAILS SECTION */}
        {activeSection === 'additional' && (
          <div>
            <h3 className="font-semibold text-lg text-gray-900 mb-2">Additional Details</h3>
            <p className="text-sm text-gray-600 mb-4">Add any other relevant information</p>
            <textarea
              placeholder="Certifications, awards, publications, volunteer work, etc."
              value={additionalDetails || ''}
              onChange={(e) => onUpdate({ type: 'update_additional', data: e.target.value })}
              rows={10}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none resize-none"
            />
          </div>
        )}

        {/* FINAL YEAR PROJECT SECTION */}
        {activeSection === 'project' && (
          <div>
            <h3 className="font-semibold text-lg text-gray-900 mb-2">Final Year Project</h3>
            <p className="text-sm text-gray-600 mb-6">For fresh graduates: Share your project to find similar opportunities</p>
            
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Project Title"
                value={finalYearProject?.title || ''}
                onChange={(e) => onUpdate({ 
                  type: 'update_project', 
                  data: { ...finalYearProject, title: e.target.value } 
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none"
              />
              <textarea
                placeholder="Project Description"
                value={finalYearProject?.description || ''}
                onChange={(e) => onUpdate({ 
                  type: 'update_project', 
                  data: { ...finalYearProject, description: e.target.value } 
                })}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none resize-none"
              />
              <input
                type="text"
                placeholder="Tech Stack (comma separated)"
                value={finalYearProject?.techStack?.join(', ') || ''}
                onChange={(e) => onUpdate({ 
                  type: 'update_project', 
                  data: { ...finalYearProject, techStack: e.target.value.split(',').map(s => s.trim()) } 
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none"
              />
              <input
                type="text"
                placeholder="Interest Area (e.g., Machine Learning, Web Development)"
                value={finalYearProject?.interestArea || ''}
                onChange={(e) => onUpdate({ 
                  type: 'update_project', 
                  data: { ...finalYearProject, interestArea: e.target.value } 
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="url"
                  placeholder="GitHub URL (optional)"
                  value={finalYearProject?.githubUrl || ''}
                  onChange={(e) => onUpdate({ 
                    type: 'update_project', 
                    data: { ...finalYearProject, githubUrl: e.target.value } 
                  })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none"
                />
                <input
                  type="url"
                  placeholder="Demo URL (optional)"
                  value={finalYearProject?.demoUrl || ''}
                  onChange={(e) => onUpdate({ 
                    type: 'update_project', 
                    data: { ...finalYearProject, demoUrl: e.target.value } 
                  })}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
