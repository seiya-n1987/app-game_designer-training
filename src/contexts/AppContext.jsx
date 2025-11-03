import { createContext, useContext, useState, useEffect } from 'react';
import {
  getData,
  saveData,
  updateProgress,
  completeStep,
  saveQuizScore,
  incrementSkillProgress,
  isStepCompleted,
} from '../utils/storage';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [appData, setAppData] = useState(getData());

  // データを更新してLocalStorageに保存
  const updateData = (newData) => {
    setAppData(newData);
    saveData(newData);
  };

  // ユーザー名を設定
  const setUserName = (name) => {
    const newData = { ...appData };
    newData.user.name = name;
    updateData(newData);
  };

  // 進捗を更新
  const handleUpdateProgress = (chapter, step) => {
    updateProgress(chapter, step);
    setAppData(getData());
  };

  // ステップを完了
  const handleCompleteStep = (stepId, skillImpacts) => {
    completeStep(stepId);

    // スキルの進捗を更新
    if (skillImpacts) {
      Object.entries(skillImpacts).forEach(([skillId, amount]) => {
        incrementSkillProgress(skillId, amount);
      });
    }

    setAppData(getData());
  };

  // クイズスコアを保存
  const handleSaveQuizScore = (quizId, score) => {
    saveQuizScore(quizId, score);

    // クイズ完了時のスキル更新
    incrementSkillProgress('design-principles', 20);

    setAppData(getData());
  };

  // ステップが完了しているかチェック
  const checkStepCompleted = (stepId) => {
    return isStepCompleted(stepId);
  };

  const value = {
    appData,
    setUserName,
    updateProgress: handleUpdateProgress,
    completeStep: handleCompleteStep,
    saveQuizScore: handleSaveQuizScore,
    isStepCompleted: checkStepCompleted,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
