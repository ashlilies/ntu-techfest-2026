import { Resource } from './ResourcesPanel';
import { Clock, TrendingUp, CheckCircle2, Calendar, Target } from 'lucide-react';

interface TimeToEmployabilityProps {
  job: {
    title: string;
    company: string;
    hireChance: number;
  };
  resources: Resource[];
  missingSkills: string[];
  onBack: () => void;
}

export function TimeToEmployability({ job, resources, missingSkills, onBack }: TimeToEmployabilityProps) {
  // Calculate total learning time
  const totalHours = resources.reduce((acc, r) => acc + parseInt(r.duration), 0);
  const weeksToComplete = Math.ceil(totalHours / 10); // Assuming 10 hours per week
  const currentHireChance = job.hireChance;
  const projectedHireChance = Math.min(95, currentHireChance + (missingSkills.length * 8));

  // Create a learning roadmap
  const roadmap = resources.map((resource, idx) => ({
    ...resource,
    week: Math.floor(idx * (totalHours / resources.length) / 10) + 1,
    completed: false,
  }));

  const milestones = [
    { week: 0, hireChance: currentHireChance, label: 'Current' },
    { week: Math.ceil(weeksToComplete / 3), hireChance: currentHireChance + 10, label: 'Foundation' },
    { week: Math.ceil((weeksToComplete / 3) * 2), hireChance: currentHireChance + 20, label: 'Intermediate' },
    { week: weeksToComplete, hireChance: projectedHireChance, label: 'Job Ready' },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="border-b border-gray-200 p-6 bg-gradient-to-r from-[#FFF9E6] to-[#FFE4E6]">
        <button
          onClick={onBack}
          className="mb-4 text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1"
        >
          ← Back to Resources
        </button>
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Time to Employability</h2>
            <p className="text-gray-600">{job.title} at {job.company}</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600 mb-1">Projected Timeline</div>
            <div className="text-3xl font-bold text-[#F59E0B]">{weeksToComplete} weeks</div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Current vs Projected Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 border-2 border-gray-300 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
              <span className="text-sm text-gray-600 font-medium">Current Status</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">{currentHireChance}%</div>
            <p className="text-sm text-gray-600">Hire chance</p>
            <div className="mt-3 text-sm text-red-600">
              Missing {missingSkills.length} key skills
            </div>
          </div>

          <div className="p-4 border-2 border-[#FF6B9D] rounded-lg bg-gradient-to-br from-[#FFF9E6] to-[#FFE4E6]">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] rounded-full"></div>
              <span className="text-sm text-gray-600 font-medium">After Learning Path</span>
            </div>
            <div className="text-3xl font-bold text-[#C2410C] mb-2">{projectedHireChance}%</div>
            <p className="text-sm text-gray-600">Projected hire chance</p>
            <div className="mt-3 flex items-center gap-1 text-sm text-green-600 font-medium">
              <TrendingUp className="w-4 h-4" />
              +{projectedHireChance - currentHireChance}% improvement
            </div>
          </div>
        </div>

        {/* Progress Timeline */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#F59E0B]" />
            Learning Milestones
          </h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-gradient-to-b from-[#FFD93D] to-[#FF6B9D]"></div>

            <div className="space-y-6">
              {milestones.map((milestone, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                    idx === 0 
                      ? 'bg-gray-300' 
                      : idx === milestones.length - 1 
                      ? 'bg-gradient-to-br from-[#FFD93D] to-[#FF6B9D]' 
                      : 'bg-gradient-to-br from-[#FFF4D4] to-[#FECDD3] border-2 border-[#F59E0B]'
                  }`}>
                    {idx === milestones.length - 1 ? (
                      <Target className="w-6 h-6 text-white" />
                    ) : (
                      <span className="font-bold text-gray-700">{milestone.week}w</span>
                    )}
                  </div>
                  <div className="flex-1 pt-2">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold text-gray-900">{milestone.label}</h4>
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                        idx === milestones.length - 1 
                          ? 'bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] text-white' 
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {milestone.hireChance}%
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">
                      {idx === 0 && 'Your current skill level'}
                      {idx === 1 && 'Basic understanding of core concepts'}
                      {idx === 2 && 'Proficient with practical applications'}
                      {idx === 3 && 'Ready to apply with confidence'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Learning Roadmap */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#F59E0B]" />
            Week-by-Week Roadmap
          </h3>
          <div className="space-y-3">
            {roadmap.map((item, idx) => (
              <div
                key={item.id}
                className="p-4 border border-gray-200 rounded-lg hover:border-[#FFD93D] transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#FFF9E6] to-[#FFE4E6] rounded-lg flex flex-col items-center justify-center flex-shrink-0">
                    <span className="text-xs text-gray-600">Week</span>
                    <span className="text-xl font-bold text-[#F59E0B]">{item.week}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-medium text-gray-900">{item.title}</h4>
                        <p className="text-sm text-gray-600">{item.provider}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-900">{item.duration}h</div>
                        <div className="text-xs text-gray-500">{item.type}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-1 bg-[#FFF4E6] text-[#F59E0B] rounded-full text-xs font-medium">
                        {item.skillCovered}
                      </span>
                      <span className="text-xs text-gray-500">
                        {item.relevanceScore}% relevant
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Time Commitment */}
        <div className="p-4 bg-gradient-to-r from-[#FFF9E6] to-[#FFE4E6] rounded-lg border border-[#FED7AA]">
          <h4 className="font-semibold text-gray-900 mb-3">Time Commitment</h4>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-[#F59E0B]">{totalHours}h</div>
              <div className="text-xs text-gray-600">Total Learning</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[#FF6B9D]">10h/wk</div>
              <div className="text-xs text-gray-600">Recommended Pace</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[#C2410C]">{weeksToComplete}wks</div>
              <div className="text-xs text-gray-600">To Job Ready</div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <button className="w-full py-4 bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] text-white rounded-lg hover:shadow-lg transition-all font-semibold text-lg flex items-center justify-center gap-2">
          <CheckCircle2 className="w-6 h-6" />
          Start Learning Path
        </button>
      </div>
    </div>
  );
}
