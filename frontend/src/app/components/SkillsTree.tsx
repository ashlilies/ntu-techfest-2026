import { useState } from 'react';
import { CheckCircle, Circle, BookOpen } from 'lucide-react';

export interface SkillNode {
  id: string;
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  prerequisites: string[];
  description: string;
  completed: boolean;
}

interface SkillsTreeProps {
  skills: SkillNode[];
  onSkillClick: (skill: SkillNode) => void;
  onToggleComplete: (skillId: string) => void;
}

export function SkillsTree({ skills, onSkillClick, onToggleComplete }: SkillsTreeProps) {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  // Check if skills data is valid
  if (!skills || skills.length === 0) {
    return (
      <div className="relative w-full h-[500px] bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-gray-200 overflow-hidden flex items-center justify-center">
        <div className="text-center">
          <div className="text-blue-500 mb-4">
            <BookOpen className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Skills Available</h3>
          <p className="text-gray-600">Skills data is loading or not available.</p>
        </div>
      </div>
    );
  }

  // Add error boundary-like behavior
  try {

  const getSkillLevel = (level: string) => {
    switch (level) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const canAccessSkill = (skill: SkillNode) => {
    return skill.prerequisites.every(prereqId =>
      skills.find(s => s.id === prereqId)?.completed
    );
  };

  const renderSkillNode = (skill: SkillNode, x: number, y: number) => {
    const isAccessible = canAccessSkill(skill);
    const isSelected = selectedSkill === skill.id;

    return (
      <div
        key={skill.id}
        className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 ${
          isSelected ? 'scale-110 z-10' : ''
        }`}
        style={{ left: `${x}%`, top: `${y}%` }}
        onClick={() => {
          setSelectedSkill(skill.id);
          onSkillClick(skill);
        }}
      >
        <div className={`
          relative p-4 rounded-lg border-2 shadow-lg transition-all duration-200
          ${skill.completed
            ? 'bg-green-50 border-green-300'
            : isAccessible
              ? 'bg-white border-blue-300 hover:border-blue-400 hover:shadow-xl'
              : 'bg-gray-50 border-gray-300 opacity-60'
          }
        `}>
          {/* Completion toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleComplete(skill.id);
            }}
            className="absolute -top-2 -right-2 p-1 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
          >
            {skill.completed ? (
              <CheckCircle className="w-5 h-5 text-green-600" />
            ) : (
              <Circle className="w-5 h-5 text-gray-400" />
            )}
          </button>

          {/* Skill content */}
          <div className="text-center">
            <h3 className="font-semibold text-gray-900 mb-1">{skill.name}</h3>
            <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getSkillLevel(skill.level)}`}>
              {skill.level}
            </span>
          </div>

          {/* Resources indicator */}
          <div className="absolute -bottom-2 -right-2 p-1 bg-blue-500 rounded-full">
            <BookOpen className="w-3 h-3 text-white" />
          </div>
        </div>

        {/* Tooltip */}
        {isSelected && (
          <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 bg-black text-white text-sm rounded-lg px-3 py-2 whitespace-nowrap z-20">
            {skill.description}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rotate-45 w-2 h-2 bg-black"></div>
          </div>
        )}
      </div>
    );
  };

  // Calculate skill positions using difficulty levels (left=beginner, middle=intermediate, right=advanced)
  const calculateSkillPositions = () => {
    const positions: Record<string, { x: number; y: number }> = {};

    try {
      // Group skills by difficulty level
      const skillsByLevel: Record<string, SkillNode[]> = {
        beginner: [],
        intermediate: [],
        advanced: []
      };

      skills.forEach(skill => {
        skillsByLevel[skill.level].push(skill);
      });

      // Position columns: beginner (left), intermediate (middle), advanced (right)
      const columnX = {
        beginner: 15,
        intermediate: 50,
        advanced: 85
      };

      // Distribute skills vertically within each column
      Object.entries(skillsByLevel).forEach(([level, skillsInLevel]) => {
        const x = columnX[level as 'beginner' | 'intermediate' | 'advanced'];
        const topMargin = 10;
        const bottomMargin = 10;
        const availableHeight = 100 - topMargin - bottomMargin;

        if (skillsInLevel.length === 1) {
          positions[skillsInLevel[0].id] = { x, y: 50 };
        } else {
          // For intermediate skills, use more spacing
          const spacing = level === 'intermediate' ? 25 : availableHeight / (skillsInLevel.length - 1);
          skillsInLevel.forEach((skill, idx) => {
            let y: number;
            if (level === 'intermediate') {
              // Center intermediate skills with larger spacing
              const totalHeight = (skillsInLevel.length - 1) * spacing;
              const startY = (100 - totalHeight) / 2;
              y = startY + (idx * spacing);
            } else {
              y = topMargin + (idx * spacing);
            }
            positions[skill.id] = { x, y: Math.min(Math.max(y, topMargin), 90) };
          });
        }
      });
    } catch (error) {
      console.error('Error calculating skill positions:', error);
      // Fallback positioning
      skills.forEach((skill, index) => {
        positions[skill.id] = {
          x: 20 + (index % 3) * 30,
          y: 20 + Math.floor(index / 3) * 25
        };
      });
    }

    return positions;
  };

  const skillPositions = calculateSkillPositions();

  const createProgressionArrows = () => {
    const arrows: Array<{ from: SkillNode; to: SkillNode }> = [];
    
    // Only connect skills that have actual prerequisite relationships
    skills.forEach(skill => {
      skill.prerequisites.forEach(prereqId => {
        const prereq = skills.find(s => s.id === prereqId);
        if (prereq) {
          arrows.push({ from: prereq, to: skill });
        }
      });
    });
    
    return arrows;
  };

  const progressionArrows = createProgressionArrows();

  return (
    <div className="relative w-full h-[700px] overflow-hidden">
      {/* Connection lines for skill progression */}
      <svg className="absolute inset-0 pointer-events-none" width="100%" height="100%">
        <defs>
          <marker
            id="arrowhead-right"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="0"
          >
            <polygon
              points="0 0, 10 3.5, 0 7"
              fill="#FF6B9D"
            />
          </marker>
        </defs>

        {/* Draw progression arrows between skills */}
        {progressionArrows.map((arrow, idx) => {
          const fromPos = skillPositions[arrow.from.id];
          const toPos = skillPositions[arrow.to.id];

          if (!fromPos || !toPos) return null;

          if (isNaN(fromPos.x) || isNaN(fromPos.y) || isNaN(toPos.x) || isNaN(toPos.y)) {
            return null;
          }

          return (
            <line
              key={idx}
              x1={`${fromPos.x}%`}
              y1={`${fromPos.y}%`}
              x2={`${toPos.x}%`}
              y2={`${toPos.y}%`}
              stroke="#FF6B9D"
              strokeWidth="2"
              markerEnd="url(#arrowhead-right)"
            />
          );
        })}
      </svg>

      {/* Skill nodes */}
      {skills.map(skill => {
        const position = skillPositions[skill.id];
        if (!position || isNaN(position.x) || isNaN(position.y)) {
          console.warn(`Invalid position for skill ${skill.id}:`, position);
          return null;
        }
        return renderSkillNode(skill, position.x, position.y);
      })}


    </div>
  );
  } catch (error) {
    console.error('SkillsTree rendering error:', error);
    return (
      <div className="relative w-full h-[500px] bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-gray-200 overflow-hidden flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Skills Tree Error</h3>
          <p className="text-gray-600 mb-4">There was an error loading the skills flowchart.</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Reload Page
          </button>
        </div>
      </div>
    );
  }
}