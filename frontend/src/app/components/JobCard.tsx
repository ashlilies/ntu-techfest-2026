import { Briefcase, MapPin, DollarSign, TrendingUp, Heart, CheckCircle2, XCircle, Target } from 'lucide-react';
import { useState } from 'react';

export interface JobRequirement {
  skill: string;
  level: 'required' | 'preferred';
  yearsExperience?: number;
  is_meet_requirement: boolean;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description?: string;
  salary: string;
  salaryLower: number;
  salaryUpper: number;
  type: string;
  url?: string;
  compatibilityScore: number;
  hireChance: number;
  interestMatch: number;
  postedDays: number;
  skills: string[];
  matchingSkills: string[];
  missingSkills: string[];
  requirements: JobRequirement[];
  deadline?: string;
  hiringManager?: {
    name: string;
    title: string;
    linkedin?: string;
  };
  image?: string;
}

interface JobCardProps {
  job: Job;
  onViewDetails: (job: Job) => void;
}

export function JobCard({ job, onViewDetails }: JobCardProps) {
  const [isSaved, setIsSaved] = useState(false);

  // Clamp percentages between 0 and 100
  const clampedCompatibilityScore = Math.min(Math.max(job.compatibilityScore, 0), 100);
  const clampedHireChance = Math.min(Math.max(job.hireChance, 0), 100);
  const clampedInterestMatch = Math.min(Math.max(job.interestMatch, 0), 100);

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300 hover:border-[#FFD93D]">
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-4 flex-1">
          <div className="w-14 h-14 bg-gradient-to-br from-[#FFD93D] to-[#FF6B9D] rounded-lg flex items-center justify-center flex-shrink-0 shadow-md">
            <Briefcase className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-gray-900 mb-1">{job.title}</h3>
            <p className="text-gray-600 mb-2">{job.company}</p>
            <div className="flex flex-wrap gap-3 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {job.location}
              </span>
              <span className="flex items-center gap-1">
                <DollarSign className="w-4 h-4" />
                {job.salary}
              </span>
              <span className="px-2 py-0.5 bg-[#FFF4E6] text-[#F59E0B] rounded-full text-xs font-medium">
                {job.type}
              </span>
              {job.deadline && (
                <span className="px-2 py-0.5 bg-[#FFE4E6] text-[#FF6B9D] rounded-full text-xs font-medium">
                  Due: {job.deadline}
                </span>
              )}
            </div>
          </div>
        </div>
        <button
          onClick={() => setIsSaved(!isSaved)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <Heart
            className={`w-5 h-5 ${isSaved ? 'fill-[#FF6B9D] text-[#FF6B9D]' : 'text-gray-400'}`}
          />
        </button>
      </div>

      {/* Three Metrics: Compatibility, Hire Chance, Interest Match */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-gradient-to-br from-[#FFF9E6] to-[#FFF4D4] rounded-lg p-3">
          <div className="flex items-center gap-1 mb-1">
            <TrendingUp className="w-3 h-3 text-[#F59E0B]" />
            <span className="text-xs text-[#D97706] font-medium">Match</span>
          </div>
          <div className="text-xl font-bold text-[#D97706]">{clampedCompatibilityScore}%</div>
          <div className="w-full bg-white/50 rounded-full h-1 mt-1.5">
            <div
              className="bg-[#F59E0B] h-1 rounded-full transition-all duration-500"
              style={{ width: `${clampedCompatibilityScore}%` }}
            />
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#FFE4E6] to-[#FECDD3] rounded-lg p-3">
          <div className="flex items-center gap-1 mb-1">
            <Target className="w-3 h-3 text-[#FF6B9D]" />
            <span className="text-xs text-[#E11D48] font-medium">Hire</span>
          </div>
          <div className="text-xl font-bold text-[#E11D48]">{clampedHireChance}%</div>
          <div className="w-full bg-white/50 rounded-full h-1 mt-1.5">
            <div
              className="bg-[#FF6B9D] h-1 rounded-full transition-all duration-500"
              style={{ width: `${clampedHireChance}%` }}
            />
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#FFF4E6] to-[#FED7AA] rounded-lg p-3">
          <div className="flex items-center gap-1 mb-1">
            <Heart className="w-3 h-3 text-[#EA580C]" />
            <span className="text-xs text-[#EA580C] font-medium">Interest</span>
          </div>
          <div className="text-xl font-bold text-[#EA580C]">{clampedInterestMatch}%</div>
          <div className="w-full bg-white/50 rounded-full h-1 mt-1.5">
            <div
              className="bg-[#EA580C] h-1 rounded-full transition-all duration-500"
              style={{ width: `${clampedInterestMatch}%` }}
            />
          </div>
        </div>
      </div>

      {/* Exact Requirements */}
      <div className="mb-4 border-t border-gray-100 pt-4">
        <h4 className="text-sm font-semibold text-gray-900 mb-3">Exact Requirements</h4>
        <div className="space-y-2">
          {job.requirements.slice(0, 4).map((req, idx) => (
            <div key={idx} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                {req.is_meet_requirement ? (
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                )}
                <span className={req.is_meet_requirement ? 'text-gray-700' : 'text-gray-500'}>
                  {req.skill}
                  {req.yearsExperience && ` (${req.yearsExperience}+ yrs)`}
                </span>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                req.level === 'required' 
                  ? 'bg-red-100 text-red-700' 
                  : 'bg-blue-100 text-blue-700'
              }`}>
                {req.level}
              </span>
            </div>
          ))}
          {job.requirements.length > 4 && (
            <button
              onClick={() => onViewDetails(job)}
              className="text-xs text-[#F59E0B] hover:text-[#D97706] font-medium"
            >
              +{job.requirements.length - 4} more requirements
            </button>
          )}
        </div>
      </div>

      {/* Hiring Manager */}
      {job.hiringManager && (
        <div className="mb-4 p-3 bg-gradient-to-r from-[#FFF9E6] to-[#FFE4E6] rounded-lg border border-[#FED7AA]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-600 mb-0.5">Hiring Manager</p>
              <p className="font-medium text-gray-900 text-sm">{job.hiringManager.name}</p>
              <p className="text-xs text-gray-600">{job.hiringManager.title}</p>
            </div>
            {job.hiringManager.linkedin && (
              <a
                href={job.hiringManager.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 bg-white text-[#FF6B9D] rounded-lg hover:shadow-md transition-all text-xs font-medium border border-[#FF6B9D]"
              >
                View Profile
              </a>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <span className="text-sm text-gray-500">Posted {job.postedDays} days ago</span>
        <button
          onClick={() => onViewDetails(job)}
          className="px-4 py-2 bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] text-white rounded-lg hover:shadow-md transition-all duration-300 font-medium text-sm"
        >
          View Full Details
        </button>
      </div>
    </div>
  );
}
