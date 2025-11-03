import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { getChapter } from '../data/chapters';
import { ArrowLeft, CheckCircle2, XCircle, Trophy } from 'lucide-react';

const Quiz = () => {
  const { chapterId } = useParams();
  const { saveQuizScore, appData } = useApp();
  const navigate = useNavigate();

  const chapter = getChapter(parseInt(chapterId));
  const quiz = chapter?.quiz;

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  if (!chapter || !quiz) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">クイズが見つかりません</p>
        <Link
          to="/chapters"
          className="text-blue-600 hover:text-blue-700 mt-4 inline-block"
        >
          ← 学習一覧に戻る
        </Link>
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1;
  const hasAnswered = selectedAnswers[currentQuestion.id] !== undefined;

  const handleSelectAnswer = (optionIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion.id]: optionIndex,
    });
  };

  const handleNext = () => {
    if (isLastQuestion) {
      // 結果を計算
      let correctCount = 0;
      quiz.questions.forEach((q) => {
        if (selectedAnswers[q.id] === q.correctAnswer) {
          correctCount++;
        }
      });
      const finalScore = Math.round((correctCount / quiz.questions.length) * 100);
      setScore(finalScore);
      saveQuizScore(quiz.id, finalScore);
      setShowResults(true);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  if (showResults) {
    const correctCount = quiz.questions.filter(
      (q) => selectedAnswers[q.id] === q.correctAnswer
    ).length;

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Results Header */}
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg shadow-lg p-8 text-white text-center">
          <Trophy className="mx-auto mb-4" size={64} />
          <h2 className="text-3xl font-bold mb-2">クイズ完了！</h2>
          <p className="text-purple-100 mb-6">お疲れ様でした</p>

          <div className="bg-white bg-opacity-20 rounded-lg p-6 mb-4">
            <p className="text-sm mb-2">あなたのスコア</p>
            <p className="text-5xl font-bold">{score}点</p>
            <p className="text-sm mt-2">
              {correctCount} / {quiz.questions.length} 問正解
            </p>
          </div>

          {score >= 80 && (
            <p className="text-lg">素晴らしい！完璧な理解です！</p>
          )}
          {score >= 60 && score < 80 && (
            <p className="text-lg">よくできました！もう少しで完璧です。</p>
          )}
          {score < 60 && (
            <p className="text-lg">
              もう一度学習内容を復習してみましょう。
            </p>
          )}
        </div>

        {/* Detailed Results */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            詳細な結果
          </h3>
          <div className="space-y-4">
            {quiz.questions.map((question, index) => {
              const userAnswer = selectedAnswers[question.id];
              const isCorrect = userAnswer === question.correctAnswer;

              return (
                <div
                  key={question.id}
                  className={`p-4 rounded-lg ${
                    isCorrect ? 'bg-green-50' : 'bg-red-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle2 className="text-green-600 flex-shrink-0 mt-1" size={24} />
                    ) : (
                      <XCircle className="text-red-600 flex-shrink-0 mt-1" size={24} />
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 mb-2">
                        問{index + 1}: {question.question}
                      </p>
                      <p className="text-sm text-gray-700 mb-1">
                        あなたの回答:{' '}
                        <span
                          className={
                            isCorrect ? 'text-green-700' : 'text-red-700'
                          }
                        >
                          {question.options[userAnswer]}
                        </span>
                      </p>
                      {!isCorrect && (
                        <p className="text-sm text-gray-700 mb-1">
                          正解:{' '}
                          <span className="text-green-700">
                            {question.options[question.correctAnswer]}
                          </span>
                        </p>
                      )}
                      <p className="text-sm text-gray-600 mt-2">
                        {question.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Link
            to={`/chapter/${chapterId}`}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 px-6 rounded-lg text-center transition-colors"
          >
            チャプターに戻る
          </Link>
          <Link
            to="/"
            className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-medium py-4 px-6 rounded-lg text-center transition-colors"
          >
            ホームに戻る
          </Link>
        </div>
      </div>
    );
  }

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

      {/* Quiz Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-2xl font-bold text-gray-900">{quiz.title}</h2>
          <span className="text-sm text-gray-600">
            {currentQuestionIndex + 1} / {quiz.questions.length}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-purple-600 rounded-full h-2 transition-all duration-300"
            style={{
              width: `${((currentQuestionIndex + 1) / quiz.questions.length) * 100}%`,
            }}
          ></div>
        </div>
      </div>

      {/* Question */}
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">
          問{currentQuestionIndex + 1}: {currentQuestion.question}
        </h3>

        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswers[currentQuestion.id] === index;

            return (
              <button
                key={index}
                onClick={() => handleSelectAnswer(index)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  isSelected
                    ? 'border-purple-600 bg-purple-50'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      isSelected
                        ? 'border-purple-600 bg-purple-600'
                        : 'border-gray-300'
                    }`}
                  >
                    {isSelected && (
                      <CheckCircle2 className="text-white" size={16} />
                    )}
                  </div>
                  <span
                    className={`${
                      isSelected
                        ? 'text-gray-900 font-medium'
                        : 'text-gray-700'
                    }`}
                  >
                    {option}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-3">
        {currentQuestionIndex > 0 && (
          <button
            onClick={handlePrevious}
            className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium rounded-lg transition-colors"
          >
            前の問題
          </button>
        )}
        <button
          onClick={handleNext}
          disabled={!hasAnswered}
          className={`flex-1 py-3 px-6 rounded-lg font-medium transition-colors ${
            hasAnswered
              ? 'bg-purple-600 hover:bg-purple-700 text-white'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {isLastQuestion ? '結果を見る' : '次の問題'}
        </button>
      </div>
    </div>
  );
};

export default Quiz;
