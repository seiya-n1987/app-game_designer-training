import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Chapters from './pages/Chapters';
import ChapterDetail from './pages/ChapterDetail';
import StepDetail from './pages/StepDetail';
import Quiz from './pages/Quiz';
import Skills from './pages/Skills';
import Profile from './pages/Profile';

function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chapters" element={<Chapters />} />
            <Route path="/chapter/:chapterId" element={<ChapterDetail />} />
            <Route path="/chapter/:chapterId/step/:stepId" element={<StepDetail />} />
            <Route path="/chapter/:chapterId/quiz" element={<Quiz />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}

export default App;
