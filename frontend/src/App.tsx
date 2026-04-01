import { useState, createContext, useContext } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Editor from './pages/Editor';
import './App.css';

interface User {
  id: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  setUser: (u: User) => void;
  mockUsers: User[];
  setMockUsers: (users: User[]) => void;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  setUser: () => {},
  mockUsers: [],
  setMockUsers: () => {}
});

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [mockUsers, setMockUsers] = useState<User[]>([]);

  return (
    <AuthContext.Provider value={{ user, setUser, mockUsers, setMockUsers }}>
      <BrowserRouter>
        <div className="app-container">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/doc/:id" element={<Editor />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AuthContext.Provider>
  );
}

function Header() {
  const { user, setUser, mockUsers } = useContext(AuthContext);

  return (
    <header className="header">
      <div className="logo">
        <Link to="/">CollabDocs</Link>
      </div>
      <div className="auth-switcher">
        <label>Viewing as: </label>
        <select 
          value={user?.id || ''} 
          onChange={(e) => {
            const selected = mockUsers.find(u => u.id === e.target.value);
            if (selected) setUser(selected);
          }}
        >
          <option value="" disabled>Select User</option>
          {mockUsers.map(u => (
            <option key={u.id} value={u.id}>{u.name}</option>
          ))}
        </select>
      </div>
    </header>
  );
}

export default App;
