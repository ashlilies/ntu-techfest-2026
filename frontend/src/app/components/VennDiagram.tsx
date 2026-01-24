import { Job } from './JobCard';
import { TrendingUp, Target, Zap } from 'lucide-react';

interface VennDiagramProps {
  jobs: Job[];
  onSelectJob: (job: Job) => void;
}

export function VennDiagram({ jobs, onSelectJob }: VennDiagramProps) {
  // Categorize jobs
  const highCompatibility = jobs.filter(j => j.compatibilityScore >= 75);
  const highHireChance = jobs.filter(j => j.hireChance >= 75);
  const both = jobs.filter(j => j.compatibilityScore >= 75 && j.hireChance >= 75);

  const JobBadge = ({ job, category }: { job: Job; category: 'compat' | 'hire' | 'both' }) => {
    const colors = {
      compat: 'bg-gradient-to-br from-[#FFF9E6] to-[#FFF4D4] border-[#F59E0B] text-[#D97706]',
      hire: 'bg-gradient-to-br from-[#FFE4E6] to-[#FECDD3] border-[#FF6B9D] text-[#E11D48]',
      both: 'bg-gradient-to-br from-[#FFD93D] to-[#FF6B9D] border-[#FF6B9D] text-white',
    };

    return (
      <button
        onClick={() => onSelectJob(job)}
        className={`px-3 py-2 rounded-lg border-2 ${colors[category]} hover:shadow-md transition-all text-sm font-medium`}
      >
        {job.company}
      </button>
    );
  };

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200">
      <div className="mb-6">
        <h3 className="font-semibold text-lg text-gray-900 mb-2">Job Opportunity Analysis</h3>
        <p className="text-sm text-gray-600">
          Find the sweet spot between high compatibility and high hiring chances
        </p>
      </div>

      {/* Visual Venn Diagram */}
      <div className="relative h-[500px] mb-8">
        {/* SVG Venn Diagram */}
        <svg className="w-full h-full" viewBox="0 0 500 400">
          {/* Left Circle - High Compatibility */}
          <circle
            cx="170"
            cy="200"
            r="200"
            fill="#FFF4D4"
            stroke="#F59E0B"
            strokeWidth="3"
            opacity="0.7"
          />
          
          {/* Right Circle - High Hire Chance */}
          <circle
            cx="330"
            cy="200"
            r="200"
            fill="#FECDD3"
            stroke="#FF6B9D"
            strokeWidth="3"
            opacity="0.7"
          />

          {/* Labels */}
          <text x="0" y="110" fill="#D97706" fontWeight="bold" fontSize="16">
            High Compatibility
          </text>
          <text x="360" y="110" fill="#E11D48" fontWeight="bold" fontSize="16">
            High Hire Chance
          </text>
          <text x="250" y="110" fill="#C2410C" fontWeight="bold" fontSize="18" textAnchor="middle">
            Best Fit
          </text>

          {/* Jobs inside circles */}
          {highCompatibility
            .filter(j => !both.includes(j))
            .map((job, i) => (
              <text
                key={job.id}
                x={20}
                y={160 + i * 20}
                fill="#D97706"
                fontSize="12"
              >
                {job.company}
              </text>
            ))}

          {highHireChance
            .filter(j => !both.includes(j))
            .map((job, i) => (
              <text
                key={job.id}
                x={350}
                y={160 + i * 20}
                fill="#E11D48"
                fontSize="12"
              >
                {job.company}
              </text>
            ))}

          {both.map((job, i) => (
            <text
              key={job.id}
              x={250}
              y={160 + i * 20}
              fill="#FF6B9D"
              fontSize="12"
              textAnchor="middle"
            >
              {job.company}
            </text>
          ))}
        </svg>
      </div>

      {/* Job Lists */}
      <div className="grid grid-cols-3 gap-4">
        {/* High Compatibility Only */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b-2 border-[#F59E0B]">
            <TrendingUp className="w-5 h-5 text-[#F59E0B]" />
            <h4 className="font-semibold text-gray-900">High Match</h4>
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {highCompatibility
              .filter(j => !both.includes(j))
              .map(job => (
                <JobBadge key={job.id} job={job} category="compat" />
              ))}
            {highCompatibility.length - both.length === 0 && (
              <p className="text-sm text-gray-500 italic">No jobs yet</p>
            )}
          </div>
        </div>

        {/* Both (Sweet Spot) */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b-2 border-[#FF6B9D]">
            <Zap className="w-5 h-5 text-[#FF6B9D]" />
            <h4 className="font-semibold text-gray-900">Best Opportunities</h4>
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {both.map(job => (
              <JobBadge key={job.id} job={job} category="both" />
            ))}
            {both.length === 0 && (
              <p className="text-sm text-gray-500 italic">No jobs yet</p>
            )}
          </div>
        </div>

        {/* High Hire Chance Only */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b-2 border-[#E11D48]">
            <Target className="w-5 h-5 text-[#E11D48]" />
            <h4 className="font-semibold text-gray-900">High Success</h4>
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {highHireChance
              .filter(j => !both.includes(j))
              .map(job => (
                <JobBadge key={job.id} job={job} category="hire" />
              ))}
            {highHireChance.length - both.length === 0 && (
              <p className="text-sm text-gray-500 italic">No jobs yet</p>
            )}
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="mt-6 p-4 bg-gradient-to-r from-[#FFF9E6] to-[#FFE4E6] rounded-lg">
        <div className="grid grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-gray-900">{jobs.length}</div>
            <div className="text-xs text-gray-600">Total Jobs</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#F59E0B]">{highCompatibility.length}</div>
            <div className="text-xs text-gray-600">High Match</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#E11D48]">{highHireChance.length}</div>
            <div className="text-xs text-gray-600">High Success</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#C2410C]">{both.length}</div>
            <div className="text-xs text-gray-600">Best Fit</div>
          </div>
        </div>
      </div>

      {/* Recommendation */}
      {both.length > 0 && (
        <div className="mt-4 p-4 bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] text-white rounded-lg">
          <p className="font-medium flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Recommendation: Focus on the {both.length} "Best Fit" jobs for optimal results!
          </p>
        </div>
      )}
    </div>
  );
}
