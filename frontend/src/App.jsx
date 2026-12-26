import React, { useState, useEffect, useRef } from 'react';
import * as XLSX from 'xlsx';
import AuthPage from './AuthPage';
import './App.css';

function App() {
  const [loggedInUser, setLoggedInUser] = useState(() => {
    const saved = localStorage.getItem('userManagerAdmin');
    return saved ? JSON.parse(saved) : null;
  });

  const [formData, setFormData] = useState({ UserName: '', UserEmail: '', poneNumber: '', message: '' });
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [deleteModal, setDeleteModal] = useState({ show: false, id: null });

  const formRef = useRef(null);
  const tableRef = useRef(null);
  const API_BASE = 'http://localhost:8000/api/web';

  const showPopup = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${API_BASE}/view`);
      const result = await res.json();
      if (result.status) setUsers([...result.data].sort((a, b) => a.id - b.id));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (loggedInUser) fetchUsers();
  }, [loggedInUser]);

  const handleLogout = () => {
    localStorage.removeItem('userManagerAdmin');
    setLoggedInUser(null);
    showPopup('Logged out successfully!', 'success');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editId ? `${API_BASE}/update/${editId}` : `${API_BASE}/create`;
    const method = editId ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const result = await res.json();
      if (result.status) {
        showPopup(result.message, 'success');
        setFormData({ UserName: '', UserEmail: '', poneNumber: '', message: '' });
        setEditId(null);
        fetchUsers();
      } else {
        showPopup(result.message || 'Error', 'error');
      }
    } catch {
      showPopup('Server connection failed!', 'error');
    }
  };

  const handleEdit = (user) => {
    setEditId(user.id);
    setFormData({ UserName: user.UserName, UserEmail: user.UserEmail, poneNumber: user.poneNumber, message: user.message });
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDelete = async () => {
    const id = deleteModal.id;
    setDeleteModal({ show: false, id: null });
    try {
      const res = await fetch(`${API_BASE}/delete/${id}`, { method: 'DELETE' });
      const result = await res.json();
      if (result.status) {
        showPopup(result.message, 'success');
        fetchUsers();
      } else {
        showPopup(result.message, 'error');
      }
    } catch {
      showPopup('Delete error!', 'error');
    }
  };

  const handleDownloadExcel = () => {
    if (users.length === 0) return showPopup('Koi data nahi hai!', 'error');
    const excelData = users.map((u) => ({ ID: u.id, Name: u.UserName, Email: u.UserEmail, Phone: u.poneNumber, Message: u.message }));
    const ws = XLSX.utils.json_to_sheet(excelData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Users_Data');
    XLSX.writeFile(wb, 'Users_List.xlsx');
    showPopup('Excel download ho gayi! 📥', 'success');
  };

  if (!loggedInUser) {
    return <AuthPage onLoginSuccess={setLoggedInUser} showPopup={showPopup} toast={toast} />;
  }

  return (
    <div style={{ padding: '0 15px' }}>
      <nav className="navbar-3d">
        <div className="nav-brand">⚡ <span>UserManager 3D</span></div>
        <div className="nav-links">
          <button onClick={() => formRef.current?.scrollIntoView({ behavior: 'smooth' })} className="nav-item-3d">➕ Add User</button>
          <button onClick={() => tableRef.current?.scrollIntoView({ behavior: 'smooth' })} className="nav-item-3d">📋 View List</button>
          <div className="user-badge-3d">👤 {loggedInUser.username} ({users.length})</div>
          <button onClick={handleLogout} className="btn-logout-3d">🚪 Logout</button>
        </div>
      </nav>

      <div className="main-container">
        {toast.show && (
          <div className={`toast-3d ${toast.type === 'success' ? 'toast-success' : 'toast-error'}`}>
            <span>{toast.type === 'success' ? '✅' : '⚠️'}</span>
            <span>{toast.message}</span>
          </div>
        )}

        {deleteModal.show && (
          <div className="modal-overlay">
            <div className="modal-box-3d">
              <h3>🗑️ Delete User?</h3>
              <p>Kya aap sach mein is user ko delete karna chahte hain?</p>
              <div className="modal-actions">
                <button onClick={() => setDeleteModal({ show: false, id: null })} className="btn-3d btn-cancel">Cancel</button>
                <button onClick={handleDelete} className="btn-3d btn-delete">Yes, Delete</button>
              </div>
            </div>
          </div>
        )}

        <div ref={formRef} className="card-3d">
          <h2>{editId ? '✨ Update User Details' : '🚀 Add New User'}</h2>
          <form onSubmit={handleSubmit} className="form-grid">
            <input type="text" placeholder="Enter Name" value={formData.UserName} onChange={(e) => setFormData({ ...formData, UserName: e.target.value })} required className="input-3d" />
            <input type="email" placeholder="Enter Email ID" value={formData.UserEmail} onChange={(e) => setFormData({ ...formData, UserEmail: e.target.value })} required className="input-3d" />
            <input type="text" placeholder="Enter Phone Number" value={formData.poneNumber} onChange={(e) => setFormData({ ...formData, poneNumber: e.target.value })} required className="input-3d" />
            <textarea placeholder="Enter Message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required rows="3" className="input-3d" />
            <div className="btn-group">
              <button type="submit" className="btn-3d btn-save">{editId ? 'Update Data' : 'Save Data'}</button>
              {editId && (
                <button type="button" onClick={() => { setEditId(null); setFormData({ UserName: '', UserEmail: '', poneNumber: '', message: '' }); }} className="btn-3d btn-cancel">Cancel</button>
              )}
            </div>
          </form>
        </div>

        <div ref={tableRef} className="table-card-3d">
          <div className="table-header-row">
            <h3>📋 Saved Users List</h3>
            <button onClick={handleDownloadExcel} className="btn-3d btn-excel">📥 Download Excel</button>
          </div>
          <div style={{ overflowX: 'auto' }}>
            {users.map((u) => (
              <div key={u.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff', padding: '14px', borderRadius: '10px', marginBottom: '10px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)', border: '1px solid #eee', gap: '15px', flexWrap: 'wrap' }}>
                <div><strong>#{u.id}</strong> — <b>{u.UserName}</b> ({u.UserEmail}) | 📞 {u.poneNumber} | 💬 {u.message}</div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => handleEdit(u)} className="btn-sm-3d btn-edit">Edit</button>
                  <button onClick={() => setDeleteModal({ show: true, id: u.id })} className="btn-sm-3d btn-delete">Delete</button>
                </div>
              </div>
            ))}
            {users.length === 0 && <p style={{ textAlign: 'center', color: '#6b7280' }}>No data found</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
