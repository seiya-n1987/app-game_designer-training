import { Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { chapters } from '../data/chapters';
import { CheckCircle2, Circle, Lock } from 'lucide-react';

const Chapters = () => {
  const { appData } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">学習コンテンツ</h2>
        <p className="text-gray-600">
          ストーリーを通じてWebデザインを学びましょう
        </p>
      </div>

      <div className="space-y-4">
        {chapters.map((chapter) => {
          const completedSteps = chapter.steps.filter((step) =>
            appData.progress.completedSteps.includes(step.id)
          ).length;
          const totalSteps = chapter.steps.length;
          const progressPercent =
            totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;
          const isLocked = chapter.comingSoon;

          return (
            <div
              key={chapter.id}
              className={`bg-white rounded-lg shadow-sm overflow-hidden ${
                isLocked ? 'opacity-60' : ''
              }`}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {chapter.title}
                    </h3>
                    <p className="text-sm text-gray-600">{chapter.description}</p>
                  </div>
                  {isLocked && (
                    <Lock className="text-gray-400 ml-4" size={24} />
                  )}
                </div>

                {!isLocked && (
                  <>
                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">進捗</span>
                        <span className="font-medium text-gray-900">
                          {completedSteps} / {totalSteps} ステップ
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 rounded-full h-2 transition-all duration-300"
                          style={{ width: `${progressPercent}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Steps List */}
                    <div className="space-y-2 mb-4">
                      {chapter.steps.map((step, index) => {
                        const isCompleted = appData.progress.completedSteps.includes(
                          step.id
                        );

                        return (
                          <div
                            key={step.id}
                            className="flex items-center gap-3 text-sm"
                          >
                            {isCompleted ? (
                              <CheckCircle2
                                className="text-green-500 flex-shrink-0"
                                size={20}
                              />
                            ) : (
                              <Circle
                                className="text-gray-300 flex-shrink-0"
                                size={20}
                              />
                            )}
                            <span
                              className={
                                isCompleted ? 'text-gray-500' : 'text-gray-700'
                              }
                            >
                              Step {index + 1}: {step.title}
                            </span>
                          </div>
                        );
                      })}

                      {/* Quiz */}
                      {chapter.quiz && (
                        <div className="flex items-center gap-3 text-sm">
                          {appData.progress.quizScores[chapter.quiz.id] ? (
                            <CheckCircle2
                              className="text-green-500 flex-shrink-0"
                              size={20}
                            />
                          ) : (
                            <Circle
                              className="text-gray-300 flex-shrink-0"
                              size={20}
                            />
                          )}
                          <span className="text-gray-700">
                            クイズ: {chapter.quiz.title}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Action Button */}
                    <Link
                      to={`/chapter/${chapter.id}`}
                      className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg text-center transition-colors"
                    >
                      {completedSteps === 0
                        ? '学習を始める'
                        : completedSteps === totalSteps
                        ? 'もう一度学習する'
                        : '学習を続ける'}
                    </Link>
                  </>
                )}

                {isLocked && (
                  <div className="bg-gray-100 rounded-lg p-4 text-center">
                    <p className="text-gray-600 text-sm">
                      このチャプターは準備中です
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Chapters;
