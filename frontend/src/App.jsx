import { Navigate, Route, Routes } from 'react-router-dom';
import AuthPage from './pages/auth/AuthPage.jsx';
import HomePage from './pages/home/HomePage.jsx';

/* One route covers "/" and every section ("/quiz", "/courses"…), so the home
   page stays on screen while its panel slides in and out. */
export default function App() {
  return (
    <Routes>
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/:sectionId?" element={<HomePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
