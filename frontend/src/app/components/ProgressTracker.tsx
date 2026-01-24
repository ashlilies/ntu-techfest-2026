import { Check, Clock, FileText, Send, Users, Trophy } from 'lucide-react';

export interface ApplicationStage {
  id: string;
  name: string;
  status: 'completed' | 'active' | 'pending';
  date?: string;
}

interface ProgressTrackerProps {
  stages: ApplicationStage[];
  onStageClick?: () => void;
}

export function ProgressTracker({ stages, onStageClick }: ProgressTrackerProps) {
  const getIcon = (index: number) => {
    const icons = [FileText, Send, Users, Clock, Trophy];
    const Icon = icons[index % icons.length];
    return Icon;
  };

  const getStageColor = (status: ApplicationStage['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-[#A5D8D8] text-white';
      case 'active':
        return 'bg-[#C4B5FD] text-white';
      case 'pending':
        return 'bg-gray-200 text-gray-400';
    }
  };

  const getLineColor = (currentStatus: ApplicationStage['status'], nextStatus: ApplicationStage['status']) => {
    if (currentStatus === 'completed') return 'bg-[#A5D8D8]';
    if (currentStatus === 'active') return 'bg-gradient-to-r from-[#A5D8D8] to-gray-200';
    return 'bg-gray-200';
  };

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200">
      <h3 className="font-semibold text-lg text-gray-900 mb-6">Application Progress</h3>
      
      <div className="relative">
        <div className="flex justify-between items-start">
          {stages.map((stage, index) => {
            const Icon = getIcon(index);
            const isLast = index === stages.length - 1;
            
            return (
              <div key={stage.id} className="flex flex-col items-center flex-1 relative">
                {/* Connecting line */}
                {!isLast && (
                  <div className="absolute left-1/2 top-6 w-full h-1 -translate-y-1/2">
                    <div className={`h-full ${getLineColor(stage.status, stages[index + 1]?.status)}`} />
                  </div>
                )}
                
                {/* Icon circle */}
                <div 
                  className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center ${getStageColor(stage.status)} transition-all duration-300 shadow-md ${onStageClick ? 'cursor-pointer hover:scale-110' : ''}`}
                  onClick={onStageClick}
                >
                  {stage.status === 'completed' ? (
                    <Check className="w-6 h-6" />
                  ) : (
                    <Icon className="w-6 h-6" />
                  )}
                </div>
                
                {/* Stage name */}
                <div className="mt-3 text-center">
                  <p className={`text-sm font-medium ${stage.status === 'pending' ? 'text-gray-400' : 'text-gray-700'}`}>
                    {stage.name}
                  </p>
                  {stage.date && (
                    <p className="text-xs text-gray-500 mt-1">{stage.date}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
