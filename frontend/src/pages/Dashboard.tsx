import { useContext, useEffect, useState, useRef } from 'react';
import { AuthContext } from '../App';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FileText, Upload, Plus } from 'lucide-react';
import '../styles/Dashboard.css';

const API_URL = 'http://localhost:3001/api';

export default function Dashboard() {
  const { user, setMockUsers } = useContext(AuthContext);
  const [ownedDocs, setOwnedDocs] = useState<any[]>([]);
  const [sharedDocs, setSharedDocs] = useState<any[]>([]);
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Fetch users for mock auth initially
    axios.get(`${API_URL}/users`).then(res => {
      setMockUsers(res.data);
    }).catch(console.error);
  }, []);

  useEffect(() => {
    if (user) {
      axios.get(`${API_URL}/documents?userId=${user.id}`).then(res => {
        setOwnedDocs(res.data.owned);
        setSharedDocs(res.data.shared);
      }).catch(console.error);
    }
  }, [user]);

  const handleCreateNew = async () => {
    if (!user) return alert('Select a user first');
    try {
      const res = await axios.post(`${API_URL}/documents`, {
        title: 'Untitled Document',
        content: '<p></p>',
        ownerId: user.id
      });
      navigate(`/doc/${res.data.id}`);
    } catch (e) {
      console.error(e);
      alert('Error creating document');
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!user) return alert('Select a user first');
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.txt') && !file.name.endsWith('.md')) {
      alert('Only .txt and .md files are supported for now');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('ownerId', user.id);

    try {
      const res = await axios.post(`${API_URL}/documents/upload`, formData);
      navigate(`/doc/${res.data.id}`);
    } catch (err) {
      console.error(err);
      alert('Failed to upload file');
    }
  };

  if (!user) {
    return <div className="dashboard-empty">Please select a mock user from the top right to continue.</div>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome, {user.name}</h1>
        <div className="dashboard-actions">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            style={{ display: 'none' }} 
            accept=".txt,.md"
          />
          <button className="btn-secondary" onClick={() => fileInputRef.current?.click()}>
            <Upload size={16} /> Upload (.txt, .md)
          </button>
          <button className="btn-primary" onClick={handleCreateNew}>
            <Plus size={16} /> New Document
          </button>
        </div>
      </div>

      <div className="documents-section">
        <h2>My Documents</h2>
        {ownedDocs.length === 0 ? (
          <p className="no-docs">No documents found. Create one to get started.</p>
        ) : (
          <div className="doc-grid">
            {ownedDocs.map(doc => (
              <Link to={`/doc/${doc.id}`} key={doc.id} className="doc-card">
                <FileText size={48} className="doc-icon" />
                <div className="doc-title">{doc.title}</div>
                <div className="doc-date">Updated: {new Date(doc.updatedAt).toLocaleDateString()}</div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="documents-section">
        <h2>Shared With Me</h2>
        {sharedDocs.length === 0 ? (
          <p className="no-docs">No documents shared with you.</p>
        ) : (
          <div className="doc-grid">
            {sharedDocs.map(doc => (
              <Link to={`/doc/${doc.id}`} key={doc.id} className="doc-card shared">
                <FileText size={48} className="doc-icon" />
                <div className="doc-title">{doc.title}</div>
                <div className="doc-date">Updated: {new Date(doc.updatedAt).toLocaleDateString()}</div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
