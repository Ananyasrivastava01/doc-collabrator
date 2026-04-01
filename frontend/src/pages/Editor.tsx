import { useContext, useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import axios from 'axios';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import { Bold, Italic, Underline as UnderlineIcon, List, ListOrdered, Heading1, Heading2, Share2, Save, ArrowLeft } from 'lucide-react';
import '../styles/Editor.css';

const API_URL = 'http://localhost:3001/api';

export default function DocumentEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, mockUsers } = useContext(AuthContext);
  const [doc, setDoc] = useState<any>(null);
  const [title, setTitle] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareTarget, setShareTarget] = useState('');

  const editor = useEditor({
    extensions: [StarterKit, Underline],
    content: '',
    onUpdate: ({ editor }) => {
      // Auto-save debounce could go here, but manual save is more reliable for simple implementation
    }
  });

  useEffect(() => {
    if (user && id && editor) {
      axios.get(`${API_URL}/documents/${id}?userId=${user.id}`).then(res => {
        setDoc(res.data);
        setTitle(res.data.title);
        editor.commands.setContent(res.data.content);
      }).catch(err => {
        console.error(err);
        alert('Access denied or document not found');
        navigate('/');
      });
    }
  }, [id, user, navigate, editor]);

  const handleSave = async () => {
    if (!user || !editor) return;
    setIsSaving(true);
    try {
      await axios.put(`${API_URL}/documents/${id}`, {
        title,
        content: editor.getHTML(),
        userId: user.id
      });
      setIsSaving(false);
    } catch (e) {
      console.error(e);
      alert('Failed to save');
      setIsSaving(false);
    }
  };

  const handleShare = async () => {
    if (!user || !shareTarget) return;
    try {
      await axios.post(`${API_URL}/documents/${id}/share`, {
        targetUserId: shareTarget,
        ownerId: user.id
      });
      alert('Document shared successfully!');
      setShowShareModal(false);
      setShareTarget('');
    } catch (e) {
      console.error(e);
      alert('Failed to share document. Check if you are the owner.');
    }
  };

  if (!user || !doc) return <div className="loading">Loading...</div>;

  return (
    <div className="editor-page">
      <div className="editor-header">
        <button className="back-btn" onClick={() => navigate('/')}>
          <ArrowLeft size={16} /> Back
        </button>
        <div className="title-input-container">
          <input 
            type="text" 
            className="title-input" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
          />
        </div>
        <div className="editor-actions">
          {doc.ownerId === user.id && (
            <button className="btn-secondary" onClick={() => setShowShareModal(true)}>
              <Share2 size={16} /> Share
            </button>
          )}
          <button className="btn-primary" onClick={handleSave} disabled={isSaving}>
            <Save size={16} /> {isSaving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>

      <div className="editor-toolbar">
        <button onClick={() => editor?.chain().focus().toggleBold().run()} className={editor?.isActive('bold') ? 'is-active' : ''}>
          <Bold size={16} />
        </button>
        <button onClick={() => editor?.chain().focus().toggleItalic().run()} className={editor?.isActive('italic') ? 'is-active' : ''}>
          <Italic size={16} />
        </button>
        <button onClick={() => editor?.chain().focus().toggleUnderline().run()} className={editor?.isActive('underline') ? 'is-active' : ''}>
          <UnderlineIcon size={16} />
        </button>
        <span className="divider"></span>
        <button onClick={() => editor?.chain().focus().toggleHeading({ level: 1 }).run()} className={editor?.isActive('heading', { level: 1 }) ? 'is-active' : ''}>
          <Heading1 size={16} />
        </button>
        <button onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()} className={editor?.isActive('heading', { level: 2 }) ? 'is-active' : ''}>
          <Heading2 size={16} />
        </button>
        <span className="divider"></span>
        <button onClick={() => editor?.chain().focus().toggleBulletList().run()} className={editor?.isActive('bulletList') ? 'is-active' : ''}>
          <List size={16} />
        </button>
        <button onClick={() => editor?.chain().focus().toggleOrderedList().run()} className={editor?.isActive('orderedList') ? 'is-active' : ''}>
          <ListOrdered size={16} />
        </button>
      </div>

      <div className="editor-container">
        <EditorContent editor={editor} className="tiptap-editor" />
      </div>

      {showShareModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Share Document</h2>
            <p>Select a mock user to share this document with:</p>
            <select value={shareTarget} onChange={(e) => setShareTarget(e.target.value)}>
              <option value="" disabled>Select User</option>
              {mockUsers.filter(u => u.id !== user.id).map(u => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setShowShareModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={handleShare}>Confirm Share</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
