// LocalStorage管理のユーティリティ関数

const STORAGE_KEY = 'webdesigner_training';

// 初期データ構造
const initialData = {
  user: {
    name: '',
    startDate: new Date().toISOString(),
  },
  progress: {
    currentChapter: 1,
    currentStep: 1,
    completedSteps: [],
    quizScores: {},
  },
  skills: {
    'design-principles': { level: 1, progress: 0, name: 'デザイン四原則' },
    'figma': { level: 1, progress: 0, name: 'Figma操作' },
    'html-css': { level: 1, progress: 0, name: 'HTML/CSS' },
    'communication': { level: 1, progress: 0, name: 'コミュニケーション' },
    'design-thinking': { level: 1, progress: 0, name: 'デザイン思考' },
  },
};

// データの取得
export const getData = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : initialData;
  } catch (error) {
    console.error('データの取得に失敗しました:', error);
    return initialData;
  }
};

// データの保存
export const saveData = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('データの保存に失敗しました:', error);
    return false;
  }
};

// ユーザー名の設定
export const setUserName = (name) => {
  const data = getData();
  data.user.name = name;
  saveData(data);
};

// 進捗の更新
export const updateProgress = (chapter, step) => {
  const data = getData();
  data.progress.currentChapter = chapter;
  data.progress.currentStep = step;
  saveData(data);
};

// ステップの完了
export const completeStep = (stepId) => {
  const data = getData();
  if (!data.progress.completedSteps.includes(stepId)) {
    data.progress.completedSteps.push(stepId);
    saveData(data);
  }
};

// クイズスコアの保存
export const saveQuizScore = (quizId, score) => {
  const data = getData();
  data.progress.quizScores[quizId] = {
    score,
    completedAt: new Date().toISOString(),
  };
  saveData(data);
};

// スキルの更新
export const updateSkill = (skillId, level, progress) => {
  const data = getData();
  if (data.skills[skillId]) {
    data.skills[skillId].level = level;
    data.skills[skillId].progress = progress;
    saveData(data);
  }
};

// スキルの進捗を増加
export const incrementSkillProgress = (skillId, amount = 10) => {
  const data = getData();
  if (data.skills[skillId]) {
    const currentProgress = data.skills[skillId].progress + amount;
    const currentLevel = data.skills[skillId].level;

    if (currentProgress >= 100) {
      // レベルアップ
      data.skills[skillId].level = Math.min(currentLevel + 1, 5);
      data.skills[skillId].progress = currentProgress - 100;
    } else {
      data.skills[skillId].progress = currentProgress;
    }
    saveData(data);
  }
};

// データのリセット
export const resetData = () => {
  saveData(initialData);
};

// 特定のステップが完了しているかチェック
export const isStepCompleted = (stepId) => {
  const data = getData();
  return data.progress.completedSteps.includes(stepId);
};

// 全体の進捗率を計算
export const calculateOverallProgress = () => {
  const data = getData();
  // 仮に全ステップが20個として計算
  const totalSteps = 20;
  const completedSteps = data.progress.completedSteps.length;
  return Math.round((completedSteps / totalSteps) * 100);
};
