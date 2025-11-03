import { useApp } from '../contexts/AppContext';
import { Trophy, Star, TrendingUp } from 'lucide-react';

const Skills = () => {
  const { appData } = useApp();

  // スキルをレベル順にソート
  const sortedSkills = Object.entries(appData.skills).sort((a, b) => {
    if (b[1].level !== a[1].level) {
      return b[1].level - a[1].level;
    }
    return b[1].progress - a[1].progress;
  });

  // レベルの説明
  const levelDescriptions = {
    1: '初心者',
    2: '見習い',
    3: '中級者',
    4: '上級者',
    5: 'エキスパート',
  };

  // レベルに応じた色
  const getLevelColor = (level) => {
    const colors = {
      1: 'text-gray-500',
      2: 'text-blue-500',
      3: 'text-green-500',
      4: 'text-purple-500',
      5: 'text-yellow-500',
    };
    return colors[level] || 'text-gray-500';
  };

  const getLevelBgColor = (level) => {
    const colors = {
      1: 'bg-gray-100',
      2: 'bg-blue-100',
      3: 'bg-green-100',
      4: 'bg-purple-100',
      5: 'bg-yellow-100',
    };
    return colors[level] || 'bg-gray-100';
  };

  const getLevelBarColor = (level) => {
    const colors = {
      1: 'bg-gray-500',
      2: 'bg-blue-500',
      3: 'bg-green-500',
      4: 'bg-purple-500',
      5: 'bg-yellow-500',
    };
    return colors[level] || 'bg-gray-500';
  };

  // 総合レベルを計算
  const totalLevel = Object.values(appData.skills).reduce(
    (sum, skill) => sum + skill.level,
    0
  );
  const averageLevel = (
    totalLevel / Object.keys(appData.skills).length
  ).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">スキル管理</h2>
        <p className="text-gray-600">
          あなたのデザインスキルの成長を追跡しましょう
        </p>
      </div>

      {/* Overall Stats */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">総合評価</h3>
          <Trophy size={32} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-yellow-100 mb-1">平均レベル</p>
            <p className="text-3xl font-bold">{averageLevel}</p>
          </div>
          <div>
            <p className="text-sm text-yellow-100 mb-1">総合レベル</p>
            <p className="text-3xl font-bold">{totalLevel}</p>
          </div>
        </div>
      </div>

      {/* Skills List */}
      <div className="space-y-4">
        {sortedSkills.map(([skillId, skill]) => {
          const nextLevel = Math.min(skill.level + 1, 5);

          return (
            <div key={skillId} className="bg-white rounded-lg shadow-sm p-6">
              {/* Skill Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {skill.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {levelDescriptions[skill.level]}
                  </p>
                </div>
                <div className={`${getLevelBgColor(skill.level)} px-4 py-2 rounded-lg`}>
                  <div className="flex items-center gap-2">
                    <Star className={getLevelColor(skill.level)} size={20} />
                    <span
                      className={`font-bold text-lg ${getLevelColor(skill.level)}`}
                    >
                      Lv.{skill.level}
                    </span>
                  </div>
                </div>
              </div>

              {/* Progress to Next Level */}
              {skill.level < 5 && (
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">
                      次のレベルまで ({levelDescriptions[nextLevel]})
                    </span>
                    <span className="font-medium text-gray-900">
                      {skill.progress}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`${getLevelBarColor(skill.level)} rounded-full h-3 transition-all duration-300`}
                      style={{ width: `${skill.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {skill.level === 5 && (
                <div className="bg-yellow-50 rounded-lg p-3 text-center">
                  <div className="flex items-center justify-center gap-2 text-yellow-700">
                    <Trophy size={20} />
                    <span className="font-medium">最高レベル到達！</span>
                  </div>
                </div>
              )}

              {/* Level Milestones */}
              <div className="mt-4 flex justify-between">
                {[1, 2, 3, 4, 5].map((level) => (
                  <div
                    key={level}
                    className="flex flex-col items-center gap-1"
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        skill.level >= level
                          ? `${getLevelBgColor(level)} ${getLevelColor(level)}`
                          : 'bg-gray-100 text-gray-300'
                      }`}
                    >
                      <Star size={16} />
                    </div>
                    <span className="text-xs text-gray-500">{level}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Level Guide */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="text-blue-600" size={24} />
          <h3 className="text-lg font-semibold text-gray-900">
            レベルガイド
          </h3>
        </div>
        <div className="space-y-3">
          {Object.entries(levelDescriptions).map(([level, description]) => (
            <div key={level} className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-lg ${getLevelBgColor(parseInt(level))} flex items-center justify-center`}
              >
                <span
                  className={`font-bold ${getLevelColor(parseInt(level))}`}
                >
                  Lv.{level}
                </span>
              </div>
              <div>
                <p className="font-medium text-gray-900">{description}</p>
                <p className="text-sm text-gray-600">
                  レベル{level}のスキル保持者
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div className="bg-blue-50 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 mb-2">💡 スキルアップのコツ</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• 学習コンテンツを完了するとスキル経験値が獲得できます</li>
          <li>• クイズで高得点を取るとボーナス経験値がもらえます</li>
          <li>• 各スキルは5段階まで成長します</li>
          <li>• 継続的な学習でエキスパートを目指しましょう！</li>
        </ul>
      </div>
    </div>
  );
};

export default Skills;
