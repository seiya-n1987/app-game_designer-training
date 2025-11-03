import { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { User, Calendar, Award, Trash2 } from 'lucide-react';
import { resetData } from '../utils/storage';

const Profile = () => {
  const { appData, setUserName } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(appData.user.name || '');
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleSaveName = () => {
    if (name.trim()) {
      setUserName(name.trim());
      setIsEditing(false);
    }
  };

  const handleReset = () => {
    resetData();
    window.location.reload();
  };

  const startDate = new Date(appData.user.startDate);
  const daysSinceStart = Math.floor(
    (new Date() - startDate) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">プロフィール</h2>
        <p className="text-gray-600">あなたの学習情報</p>
      </div>

      {/* User Info */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="text-blue-600" size={40} />
          </div>
          <div className="flex-1">
            {!isEditing ? (
              <>
                <h3 className="text-xl font-bold text-gray-900">
                  {appData.user.name || '名前未設定'}
                </h3>
                <button
                  onClick={() => setIsEditing(true)}
                  className="text-sm text-blue-600 hover:text-blue-700 mt-1"
                >
                  名前を編集
                </button>
              </>
            ) : (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="あなたの名前"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleSaveName}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  保存
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setName(appData.user.name || '');
                  }}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                >
                  キャンセル
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="text-gray-600" size={20} />
              <span className="text-sm text-gray-600">学習開始日</span>
            </div>
            <p className="font-semibold text-gray-900">
              {startDate.toLocaleDateString('ja-JP')}
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Award className="text-gray-600" size={20} />
              <span className="text-sm text-gray-600">継続日数</span>
            </div>
            <p className="font-semibold text-gray-900">{daysSinceStart}日</p>
          </div>
        </div>
      </div>

      {/* Learning Stats */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">学習統計</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">完了したステップ</span>
            <span className="font-semibold text-gray-900">
              {appData.progress.completedSteps.length}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">完了したクイズ</span>
            <span className="font-semibold text-gray-900">
              {Object.keys(appData.progress.quizScores).length}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">現在のチャプター</span>
            <span className="font-semibold text-gray-900">
              Chapter {appData.progress.currentChapter}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">総合スキルレベル</span>
            <span className="font-semibold text-gray-900">
              {Object.values(appData.skills).reduce(
                (sum, skill) => sum + skill.level,
                0
              )}
            </span>
          </div>
        </div>
      </div>

      {/* Quiz History */}
      {Object.keys(appData.progress.quizScores).length > 0 && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            クイズ履歴
          </h3>
          <div className="space-y-3">
            {Object.entries(appData.progress.quizScores).map(
              ([quizId, quizData]) => (
                <div
                  key={quizId}
                  className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-gray-900">{quizId}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(quizData.completedAt).toLocaleDateString(
                        'ja-JP'
                      )}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-gray-900">
                      {quizData.score}
                    </p>
                    <p className="text-xs text-gray-500">点</p>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      )}

      {/* Danger Zone */}
      <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-red-200">
        <h3 className="text-lg font-semibold text-red-600 mb-2 flex items-center gap-2">
          <Trash2 size={20} />
          危険な操作
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          すべての学習データをリセットします。この操作は取り消せません。
        </p>

        {!showResetConfirm ? (
          <button
            onClick={() => setShowResetConfirm(true)}
            className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
          >
            データをリセット
          </button>
        ) : (
          <div className="space-y-3">
            <p className="text-sm font-medium text-red-800">
              本当にリセットしますか？
            </p>
            <div className="flex gap-2">
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                はい、リセットします
              </button>
              <button
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                キャンセル
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
