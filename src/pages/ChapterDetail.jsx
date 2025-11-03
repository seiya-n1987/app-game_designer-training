import { useParams, Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { getChapter } from '../data/chapters';
import { CheckCircle2, Circle, ArrowLeft, BookOpen } from 'lucide-react';

const ChapterDetail = () => {
  const { chapterId } = useParams();
  const { appData } = useApp();
  const chapter = getChapter(parseInt(chapterId));

  if (!chapter) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">チャプターが見つかりません</p>
        <Link to="/chapters" className="text-blue-600 hover:text-blue-700 mt-4 inline-block">
          ← 学習一覧に戻る
        </Link>
      </div>
    );
  }

  const completedSteps = chapter.steps.filter((step) =>
    appData.progress.completedSteps.includes(step.id)
  ).length;
  const totalSteps = chapter.steps.length;
  const progressPercent =
    totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Link
        to="/chapters"
        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700"
      >
        <ArrowLeft size={20} />
        <span>学習一覧に戻る</span>
      </Link>

      {/* Chapter Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-start gap-4 mb-4">
          <div className="bg-blue-100 p-3 rounded-lg">
            <BookOpen className="text-blue-600" size={28} />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {chapter.title}
            </h2>
            <p className="text-gray-600">{chapter.description}</p>
          </div>
        </div>

        {/* Progress */}
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">進捗状況</span>
            <span className="font-medium text-gray-900">
              {completedSteps} / {totalSteps} ステップ完了
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-blue-600 rounded-full h-3 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-gray-900">ステップ</h3>
        {chapter.steps.map((step, index) => {
          const isCompleted = appData.progress.completedSteps.includes(step.id);

          return (
            <Link
              key={step.id}
              to={`/chapter/${chapterId}/step/${step.id}`}
              className="block bg-white rounded-lg shadow-sm p-5 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0">
                  {isCompleted ? (
                    <CheckCircle2 className="text-green-500" size={32} />
                  ) : (
                    <Circle className="text-gray-300" size={32} />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-gray-500">
                      STEP {index + 1}
                    </span>
                    {isCompleted && (
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                        完了
                      </span>
                    )}
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    {step.title}
                  </h4>
                  {step.character && (
                    <p className="text-sm text-gray-600">👤 {step.character}</p>
                  )}
                </div>
              </div>
            </Link>
          );
        })}

        {/* Quiz */}
        {chapter.quiz && (
          <Link
            to={`/chapter/${chapterId}/quiz`}
            className="block bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg shadow-sm p-5 hover:shadow-md transition-shadow text-white"
          >
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0">
                {appData.progress.quizScores[chapter.quiz.id] ? (
                  <CheckCircle2 size={32} />
                ) : (
                  <Circle size={32} />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium">QUIZ</span>
                  {appData.progress.quizScores[chapter.quiz.id] && (
                    <span className="text-xs bg-white bg-opacity-30 px-2 py-0.5 rounded-full">
                      スコア:{' '}
                      {appData.progress.quizScores[chapter.quiz.id].score}点
                    </span>
                  )}
                </div>
                <h4 className="font-semibold mb-1">{chapter.quiz.title}</h4>
                <p className="text-sm text-purple-100">
                  {chapter.quiz.questions.length}問
                </p>
              </div>
            </div>
          </Link>
        )}
      </div>
    </div>
  );
};

export default ChapterDetail;
