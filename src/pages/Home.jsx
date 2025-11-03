import { Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { BookOpen, Trophy, TrendingUp, Award } from 'lucide-react';
import { calculateOverallProgress } from '../utils/storage';

const Home = () => {
  const { appData } = useApp();
  const overallProgress = calculateOverallProgress();

  // トップスキルを取得
  const topSkills = Object.entries(appData.skills)
    .sort((a, b) => {
      if (b[1].level !== a[1].level) {
        return b[1].level - a[1].level;
      }
      return b[1].progress - a[1].progress;
    })
    .slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          ようこそ、{appData.user.name || 'デザイナー見習い'}さん！
        </h2>
        <p className="text-gray-600">
          今日も一緒にデザインスキルを磨いていきましょう。
        </p>
      </div>

      {/* Progress Overview */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">全体の進捗</h3>
          <TrendingUp size={24} />
        </div>
        <div className="mb-2">
          <div className="flex justify-between text-sm mb-1">
            <span>進捗率</span>
            <span className="font-bold">{overallProgress}%</span>
          </div>
          <div className="w-full bg-blue-400 rounded-full h-3">
            <div
              className="bg-white rounded-full h-3 transition-all duration-300"
              style={{ width: `${overallProgress}%` }}
            ></div>
          </div>
        </div>
        <p className="text-sm text-blue-100 mt-3">
          完了したステップ: {appData.progress.completedSteps.length} / 20
        </p>
      </div>

      {/* Current Chapter */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="text-blue-600" size={24} />
          <h3 className="text-lg font-semibold text-gray-900">現在の学習</h3>
        </div>
        <div className="bg-blue-50 rounded-lg p-4 mb-4">
          <p className="text-sm text-blue-800 mb-1">進行中</p>
          <p className="font-semibold text-blue-900">
            Chapter {appData.progress.currentChapter}: デザイン四原則
          </p>
          <p className="text-sm text-blue-700 mt-2">
            Step {appData.progress.currentStep}
          </p>
        </div>
        <Link
          to="/chapters"
          className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg text-center transition-colors"
        >
          学習を続ける
        </Link>
      </div>

      {/* Top Skills */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-3 mb-4">
          <Trophy className="text-yellow-600" size={24} />
          <h3 className="text-lg font-semibold text-gray-900">
            トップスキル
          </h3>
        </div>
        <div className="space-y-4">
          {topSkills.map(([skillId, skill]) => (
            <div key={skillId}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-gray-700">
                  {skill.name}
                </span>
                <div className="flex items-center gap-1">
                  <Award size={16} className="text-yellow-500" />
                  <span className="text-sm font-bold text-gray-900">
                    Lv.{skill.level}
                  </span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-yellow-500 rounded-full h-2 transition-all duration-300"
                  style={{ width: `${skill.progress}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
        <Link
          to="/skills"
          className="block w-full mt-4 text-center text-blue-600 hover:text-blue-700 font-medium py-2"
        >
          すべてのスキルを見る →
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600 mb-1">完了したクイズ</p>
          <p className="text-2xl font-bold text-gray-900">
            {Object.keys(appData.progress.quizScores).length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-600 mb-1">平均スコア</p>
          <p className="text-2xl font-bold text-gray-900">
            {Object.keys(appData.progress.quizScores).length > 0
              ? Math.round(
                  Object.values(appData.progress.quizScores).reduce(
                    (sum, quiz) => sum + quiz.score,
                    0
                  ) / Object.keys(appData.progress.quizScores).length
                )
              : 0}
            点
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
