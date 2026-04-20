"use client";

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  progress?: number;
  requirement?: number;
}

interface MasterySkill {
  name: string;
  level: number;
  maxLevel: number;
}

interface LearningProgressProps {
  xp: number;
  level: number;
  xpToNextLevel: number;
  masterySkills: MasterySkill[];
  badges: Badge[];
}

export default function LearningProgress({
  xp,
  level,
  xpToNextLevel,
  masterySkills,
  badges,
}: LearningProgressProps) {
  const xpProgress = (xp / xpToNextLevel) * 100;

  return (
    <div className="space-y-6">
      {/* XP and Level */}
      <div className="bg-gradient-to-br from-purple-900/30 to-cyan-900/30 border-2 border-purple-500/30 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold text-white">Level {level}</h3>
            <p className="text-sm text-gray-400">Professional Agent Training</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-cyan-400">{xp} XP</div>
            <p className="text-xs text-gray-400">{xpToNextLevel - xp} to next level</p>
          </div>
        </div>

        {/* XP Progress Bar */}
        <div className="relative h-4 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-500 to-cyan-500 transition-all duration-500 ease-out"
            style={{ width: `${xpProgress}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-white">
            {Math.round(xpProgress)}%
          </div>
        </div>
      </div>

      {/* Mastery Skills */}
      <div className="bg-gray-800 border-2 border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          📊 Mastery Skills
        </h3>
        <div className="space-y-4">
          {masterySkills.map((skill) => {
            const progress = (skill.level / skill.maxLevel) * 100;
            return (
              <div key={skill.name}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-300">{skill.name}</span>
                  <span className="text-xs text-gray-400">
                    {skill.level}/{skill.maxLevel}
                  </span>
                </div>
                <div className="relative h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Badges */}
      <div className="bg-gray-800 border-2 border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          🏆 Achievement Badges
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`p-4 rounded-lg border-2 text-center transition-all ${
                badge.earned
                  ? "bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-500/50"
                  : "bg-gray-900 border-gray-700 opacity-50"
              }`}
            >
              <div className="text-4xl mb-2">{badge.icon}</div>
              <h4 className="text-sm font-semibold text-white mb-1">{badge.name}</h4>
              <p className="text-xs text-gray-400 mb-2">{badge.description}</p>
              {!badge.earned && badge.progress !== undefined && badge.requirement !== undefined && (
                <div className="mt-2">
                  <div className="text-xs text-gray-400 mb-1">
                    {badge.progress}/{badge.requirement}
                  </div>
                  <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-500 transition-all"
                      style={{ width: `${(badge.progress / badge.requirement) * 100}%` }}
                    />
                  </div>
                </div>
              )}
              {badge.earned && (
                <div className="mt-2 text-xs font-semibold text-yellow-400">✓ EARNED</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
