import { Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import RegisterPage from './pages/Auth/RegisterPage/RegisterPage';
import LoginPage from './pages/Auth/LoginPage/LoginPage';
import PrivateRoute from './components/PrivateRoute/PrivateRoute';
import PublicRoute from './components/PublicRoute/PublicRoute';
import DictionaryPage from './components/DictionaryPage/DictionaryPage';

function App() {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Route>
      <Route element={<PrivateRoute />}>
        <Route path="/dictionary" element={<DictionaryPage />} />
      </Route>
      <Route path="/" element={<Navigate to="/register" replace />} />
    </Routes>
  );
}

export default App;
