import { BookOpen, Video, FileText, ExternalLink, Award } from 'lucide-react';

export interface Resource {
  id: string;
  type: 'course' | 'article' | 'video' | 'certification';
  title: string;
  provider: string;
  duration: string;
  relevanceScore: number;
  url: string;
  skillCovered: string;
}

interface ResourcesPanelProps {
  resources: Resource[];
  missingSkills: string[];
}

export function ResourcesPanel({ resources, missingSkills }: ResourcesPanelProps) {
  const getIcon = (type: Resource['type']) => {
    switch (type) {
      case 'course':
        return BookOpen;
      case 'article':
        return FileText;
      case 'video':
        return Video;
      case 'certification':
        return Award;
    }
  };

  const getTypeColor = (type: Resource['type']) => {
    switch (type) {
      case 'course':
        return 'bg-[#C4B5FD] text-[#7C3AED]';
      case 'article':
        return 'bg-[#FED7AA] text-[#C2410C]';
      case 'video':
        return 'bg-[#FCA5A5] text-[#DC2626]';
      case 'certification':
        return 'bg-[#A5D8D8] text-[#047857]';
    }
  };

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200">
      <h3 className="font-semibold text-lg text-gray-900 mb-2">Bridge the Gap</h3>
      <p className="text-sm text-gray-600 mb-6">
        Recommended resources to strengthen your profile for this role
      </p>

      {/* Missing Skills Alert */}
      {missingSkills.length > 0 && (
        <div className="mb-6 p-4 bg-gradient-to-r from-[#FEF3C7] to-[#FDE68A] rounded-lg border border-[#F59E0B]">
          <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
            <span className="text-lg">⚡</span>
            Skills to Focus On
          </h4>
          <div className="flex flex-wrap gap-2">
            {missingSkills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 bg-white rounded-full text-sm font-medium text-gray-700 border border-[#F59E0B]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Resources List */}
      <div className="space-y-4">
        {resources.map((resource) => {
          const Icon = getIcon(resource.type);
          return (
            <div
              key={resource.id}
              className="p-4 border border-gray-200 rounded-lg hover:border-[#C4B5FD] transition-all duration-300 hover:shadow-md"
            >
              <div className="flex gap-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${getTypeColor(resource.type)} bg-opacity-20`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">{resource.title}</h4>
                      <p className="text-sm text-gray-600">{resource.provider}</p>
                    </div>
                    <span className="text-xs px-2 py-1 bg-[#A5D8D8] bg-opacity-20 text-[#047857] rounded-full font-medium whitespace-nowrap ml-2">
                      {resource.relevanceScore}% match
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getTypeColor(resource.type)} bg-opacity-20`}>
                      {resource.type}
                    </span>
                    <span>⏱️ {resource.duration}</span>
                    <span className="px-2 py-0.5 bg-gray-100 rounded-full text-xs">
                      {resource.skillCovered}
                    </span>
                  </div>

                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#7C3AED] hover:text-[#6D28D9] transition-colors"
                  >
                    Start Learning
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Stats */}
      <div className="mt-6 p-4 bg-gradient-to-r from-[#F3E8FF] to-[#E0F2F1] rounded-lg">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-[#7C3AED]">{resources.length}</div>
            <div className="text-xs text-gray-600">Resources</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#047857]">
              {resources.reduce((acc, r) => acc + parseInt(r.duration), 0)}h
            </div>
            <div className="text-xs text-gray-600">Total Time</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#C2410C]">{missingSkills.length}</div>
            <div className="text-xs text-gray-600">Skills Gap</div>
          </div>
        </div>
      </div>
    </div>
  );
}
