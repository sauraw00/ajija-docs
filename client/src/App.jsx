import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { session } from './api/client';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import EditorPage from './pages/EditorPage';

export default function App() {
  const [auth, setAuth] = useState(session);
  const update = (value) => {
    value ? localStorage.setItem('session', JSON.stringify(value)) : localStorage.removeItem('session');
    setAuth(value);
  };
  if (!auth) return <Login onLogin={update} />;
  return (
    <Routes>
      <Route
        path="/documents/:id"
        element={<EditorPage user={auth.user} onLogout={() => update(null)} />}
      />
      <Route
        path="*"
        element={<Dashboard user={auth.user} onLogout={() => update(null)} />}
      />
    </Routes>
  );
}
