import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { getChapter, getStep } from '../data/chapters';
import { ArrowLeft, CheckCircle2, User } from 'lucide-react';

const StepDetail = () => {
  const { chapterId, stepId } = useParams();
  const { completeStep, isStepCompleted } = useApp();
  const navigate = useNavigate();
  const [showCompleteButton, setShowCompleteButton] = useState(true);

  const chapter = getChapter(parseInt(chapterId));
  const step = chapter?.steps.find((s) => s.id === stepId);

  if (!chapter || !step) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">コンテンツが見つかりません</p>
        <Link
          to="/chapters"
          className="text-blue-600 hover:text-blue-700 mt-4 inline-block"
        >
          ← 学習一覧に戻る
        </Link>
      </div>
    );
  }

  const isCompleted = isStepCompleted(stepId);
  const currentStepIndex = chapter.steps.findIndex((s) => s.id === stepId);
  const nextStep = chapter.steps[currentStepIndex + 1];
  const isLastStep = currentStepIndex === chapter.steps.length - 1;

  const handleComplete = () => {
    completeStep(stepId, step.skillImpact);
    setShowCompleteButton(false);

    // 次のステップまたはクイズに進む
    setTimeout(() => {
      if (isLastStep && chapter.quiz) {
        navigate(`/chapter/${chapterId}/quiz`);
      } else if (nextStep) {
        navigate(`/chapter/${chapterId}/step/${nextStep.id}`);
      } else {
        navigate(`/chapter/${chapterId}`);
      }
    }, 1000);
  };

  // Markdown風のコンテンツを整形（簡易版）
  const renderContent = (content) => {
    return content.split('\n').map((line, index) => {
      // 見出し
      if (line.startsWith('# ')) {
        return (
          <h2 key={index} className="text-2xl font-bold text-gray-900 mt-6 mb-4">
            {line.replace('# ', '')}
          </h2>
        );
      }
      if (line.startsWith('## ')) {
        return (
          <h3 key={index} className="text-xl font-bold text-gray-900 mt-5 mb-3">
            {line.replace('## ', '')}
          </h3>
        );
      }
      if (line.startsWith('### ')) {
        return (
          <h4 key={index} className="text-lg font-semibold text-gray-900 mt-4 mb-2">
            {line.replace('### ', '')}
          </h4>
        );
      }

      // リスト
      if (line.startsWith('- ')) {
        return (
          <li key={index} className="text-gray-700 ml-6 mb-1">
            {line.replace('- ', '')}
          </li>
        );
      }

      // 数字リスト
      if (/^\d+\./.test(line)) {
        return (
          <li key={index} className="text-gray-700 ml-6 mb-1 list-decimal">
            {line.replace(/^\d+\.\s*/, '')}
          </li>
        );
      }

      // 強調
      if (line.includes('**')) {
        const parts = line.split('**');
        return (
          <p key={index} className="text-gray-700 mb-3 leading-relaxed">
            {parts.map((part, i) =>
              i % 2 === 1 ? (
                <strong key={i} className="font-bold text-gray-900">
                  {part}
                </strong>
              ) : (
                part
              )
            )}
          </p>
        );
      }

      // 空行
      if (line.trim() === '') {
        return <div key={index} className="h-2"></div>;
      }

      // 通常の段落
      return (
        <p key={index} className="text-gray-700 mb-3 leading-relaxed">
          {line}
        </p>
      );
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Back Button */}
      <Link
        to={`/chapter/${chapterId}`}
        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700"
      >
        <ArrowLeft size={20} />
        <span>チャプターに戻る</span>
      </Link>

      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-blue-600">
            STEP {currentStepIndex + 1}
          </span>
          {isCompleted && (
            <span className="flex items-center gap-1 text-sm text-green-600">
              <CheckCircle2 size={16} />
              完了済み
            </span>
          )}
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{step.title}</h1>
        {step.character && (
          <div className="flex items-center gap-2 text-gray-600">
            <User size={18} />
            <span className="text-sm">{step.character}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="bg-white rounded-lg shadow-sm p-8">
        <div className="prose prose-blue max-w-none">
          {renderContent(step.content)}
        </div>
      </div>

      {/* Skill Impact */}
      {step.skillImpact && Object.keys(step.skillImpact).length > 0 && (
        <div className="bg-blue-50 rounded-lg p-4">
          <p className="text-sm font-medium text-blue-900 mb-2">
            このステップで獲得できるスキル経験値：
          </p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(step.skillImpact).map(([skillId, amount]) => (
              <span
                key={skillId}
                className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full"
              >
                {skillId} +{amount}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3">
        {!isCompleted && showCompleteButton && (
          <button
            onClick={handleComplete}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-4 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <CheckCircle2 size={20} />
            このステップを完了する
          </button>
        )}

        {(isCompleted || !showCompleteButton) && (
          <>
            {isLastStep && chapter.quiz ? (
              <Link
                to={`/chapter/${chapterId}/quiz`}
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-medium py-4 px-6 rounded-lg text-center transition-colors"
              >
                クイズに挑戦する →
              </Link>
            ) : nextStep ? (
              <Link
                to={`/chapter/${chapterId}/step/${nextStep.id}`}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 px-6 rounded-lg text-center transition-colors"
              >
                次のステップへ →
              </Link>
            ) : (
              <Link
                to={`/chapter/${chapterId}`}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 px-6 rounded-lg text-center transition-colors"
              >
                チャプターに戻る
              </Link>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default StepDetail;
