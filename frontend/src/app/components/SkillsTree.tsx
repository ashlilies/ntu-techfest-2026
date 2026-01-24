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

  // Calculate skill positions using a layered layout algorithm
  const calculateSkillPositions = () => {
    const positions: Record<string, { x: number; y: number }> = {};

    try {
      const skillMap = new Map(skills.map(skill => [skill.id, skill]));

      // Calculate depth/level for each skill
      const getSkillDepth = (skillId: string, visited = new Set<string>()): number => {
        if (visited.has(skillId)) return 0; // Prevent cycles
        visited.add(skillId);

        const skill = skillMap.get(skillId);
        if (!skill || skill.prerequisites.length === 0) return 0;

        const maxPrerequisiteDepth = Math.max(
          ...skill.prerequisites.map(prereqId => getSkillDepth(prereqId, new Set(visited)))
        );

        return maxPrerequisiteDepth + 1;
      };

      // Group skills by depth level
      const skillsByLevel: Record<number, SkillNode[]> = {};
      skills.forEach(skill => {
        const depth = getSkillDepth(skill.id);
        if (!skillsByLevel[depth]) skillsByLevel[depth] = [];
        skillsByLevel[depth].push(skill);
      });

      // Get all depth levels and sort them
      const levels = Object.keys(skillsByLevel).map(Number).sort((a, b) => a - b);
      const totalLevels = levels.length;

      if (totalLevels === 0) return positions;

      // Calculate horizontal spacing (left to right)
      const leftMargin = 8;
      const rightMargin = 8;
      const availableWidth = 100 - leftMargin - rightMargin;
      const levelSpacing = availableWidth / Math.max(totalLevels - 1, 1);

      levels.forEach((level, levelIndex) => {
        const skillsInLevel = skillsByLevel[level];
        const levelX = leftMargin + (levelIndex * levelSpacing);

        // Distribute skills vertically within the same level
        const topMargin = 15;
        const bottomMargin = 15;
        const availableHeight = 100 - topMargin - bottomMargin;

        if (skillsInLevel.length === 1) {
          // Single skill in level - center it vertically
          positions[skillsInLevel[0].id] = {
            x: levelX,
            y: 50
          };
        } else {
          // Multiple skills - distribute vertically with minimum spacing
          const minSpacing = 20;
          const totalHeight = (skillsInLevel.length - 1) * minSpacing;
          const remainingHeight = availableHeight - totalHeight;

          if (remainingHeight > 0) {
            const spacing = remainingHeight / (skillsInLevel.length - 1);
            skillsInLevel.forEach((skill, skillIndex) => {
              const y = topMargin + (skillIndex * (minSpacing + spacing));
              positions[skill.id] = { x: levelX, y: Math.min(y, 85) };
            });
          } else {
            // Fallback: distribute evenly if spacing is too tight
            skillsInLevel.forEach((skill, skillIndex) => {
              const y = topMargin + (skillIndex * (availableHeight / (skillsInLevel.length - 1 || 1)));
              positions[skill.id] = { x: levelX, y };
            });
          }
        }
      });
    } catch (error) {
      console.error('Error calculating skill positions:', error);
      // Fallback: simple positioning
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

  return (
    <div className="relative w-full h-[500px] bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-gray-200 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" className="absolute inset-0">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#000" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Connection lines */}
      <svg className="absolute inset-0 pointer-events-none" width="100%" height="100%">
        <defs>
          <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
          >
            <polygon
              points="0 0, 10 3.5, 0 7"
              fill="#10B981"
            />
          </marker>
          <marker
            id="arrowhead-incomplete"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
          >
            <polygon
              points="0 0, 10 3.5, 0 7"
              fill="#D1D5DB"
            />
          </marker>
          {/* Alternative markers for manual orientation */}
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
              fill="#10B981"
            />
          </marker>
          <marker
            id="arrowhead-incomplete-right"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="0"
          >
            <polygon
              points="0 0, 10 3.5, 0 7"
              fill="#D1D5DB"
            />
          </marker>
        </defs>

        {/* Draw curved lines between skills and their prerequisites */}
        {skills.map(skill =>
          skill.prerequisites.map(prereqId => {
            const prereq = skills.find(s => s.id === prereqId);
            if (!prereq) return null;

            const fromPos = skillPositions[prereq.id];
            const toPos = skillPositions[skill.id];

            if (!fromPos || !toPos) return null;

            // Create horizontal connection line for left-to-right flowchart
            const midX = (fromPos.x + toPos.x) / 2;

            // Ensure positions are valid numbers
            if (isNaN(fromPos.x) || isNaN(fromPos.y) || isNaN(toPos.x) || isNaN(toPos.y)) {
              return null;
            }

            return (
              <line
                key={`${prereqId}-${skill.id}`}
                x1={`${fromPos.x}%`}
                y1={`${fromPos.y}%`}
                x2={`${toPos.x}%`}
                y2={`${toPos.y}%`}
                stroke={prereq.completed ? "#10B981" : "#D1D5DB"}
                strokeWidth="2"
                strokeDasharray={prereq.completed ? "0" : "5,5"}
                markerEnd={`url(#${prereq.completed ? 'arrowhead-right' : 'arrowhead-incomplete-right'})`}
              />
            );
          })
        )}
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

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg p-3 shadow-md">
        <h4 className="font-semibold text-sm mb-2">Flowchart Legend</h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <span>Basic</span>
              <span>→</span>
              <span>Advanced</span>
            </div>
            <span>Skill progression</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <div className="w-3 h-0.5 bg-green-600"></div>
              <span>→</span>
            </div>
            <span>Completed path</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <div className="w-3 h-0.5 bg-gray-400 border-t border-dashed"></div>
              <span>→</span>
            </div>
            <span>Incomplete path</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span>Completed skill</span>
          </div>
          <div className="flex items-center gap-2">
            <Circle className="w-4 h-4 text-gray-400" />
            <span>Incomplete skill</span>
          </div>
        </div>
      </div>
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