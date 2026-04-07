"use client";

import { useState } from "react";
import { Search, Edit, Trash2, X, CheckCircle } from "lucide-react";

export default function UsersPage() {
  const [toast, setToast] = useState("");
  const [editModal, setEditModal] = useState({ open: false, user: null });

  const [users, setUsers] = useState([
    { id: 1, username: "admin_super", email: "admin@example.com", role: "Admin" },
    { id: 2, username: "nguyen_van_a", email: "user2@example.com", role: "User" },
    { id: 3, username: "tran_thib", email: "user3@example.com", role: "User" },
    { id: 4, username: "le_van_c", email: "user4@example.com", role: "User" },
    { id: 5, username: "admin_sub", email: "subadmin@example.com", role: "Admin" },
  ]);

  const [formRole, setFormRole] = useState("User");

  const handleEdit = (u) => {
    setEditModal({ open: true, user: u });
    setFormRole(u.role);
  };

  const handleUpdateRole = () => {
    setUsers(users.map(u => u.id === editModal.user.id ? { ...u, role: formRole } : u));
    setEditModal({ open: false, user: null });
    showToast("Đã cập nhật quyền truy cập!");
  };

  const handleDelete = (id) => {
    if (confirm("Xóa vĩnh viễn người dùng này khỏi hệ thống?")) {
      setUsers(users.filter(u => u.id !== id));
      showToast("Đã xóa người dùng.");
    }
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  return (
    <div className="flex-col w-full h-full">
      <div className="page-header">
        <div>
          <h1 className="page-title">Quản lý Người Dùng</h1>
          <p className="text-muted text-sm" style={{ marginTop: "0.25rem" }}>Xem danh sách hồ sơ người dùng và phân quyền</p>
        </div>
      </div>

      <div className="card">
        <div className="flex justify-between items-center" style={{ marginBottom: "1.5rem" }}>
          <div className="flex items-center gap-2" style={{ width: "300px", position: "relative" }}>
            <Search size={18} color="var(--text-muted)" style={{ position: "absolute", left: "12px" }} />
            <input type="text" placeholder="Tìm kiếm người dùng..." style={{ width: "100%", paddingLeft: "36px" }} />
          </div>
          <select style={{ width: 150 }}>
            <option value="">Mọi quyền</option>
            <option value="Admin">Admin</option>
            <option value="User">User</option>
          </select>
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Username</th>
                <th>Email</th>
                <th>Quyền (Role)</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {users.map((item) => (
                <tr key={item.id}>
                  <td>#{item.id}</td>
                  <td className="font-medium">{item.username}</td>
                  <td className="text-muted">{item.email}</td>
                  <td>
                    <span className={`badge ${item.role === 'Admin' ? 'badge-blue' : 'badge-success'}`}>
                      {item.role}
                    </span>
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <button className="btn-icon" onClick={() => handleEdit(item)}><Edit size={16} /></button>
                      <button className="btn-icon danger" onClick={() => handleDelete(item.id)}><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editModal.open && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(15, 23, 42, 0.5)", zIndex: 50, display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div className="card" style={{ width: "450px", position: "relative" }}>
            <button className="btn-icon" style={{ position: "absolute", top: "1rem", right: "1rem" }} onClick={() => setEditModal({ open: false, user: null })}>
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold" style={{ marginBottom: "1.5rem" }}>Chỉnh sửa hồ sơ User #{editModal.user.id}</h2>
            
            <form className="flex-col gap-4">
              <div>
                <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Username</label>
                <input type="text" className="w-full text-muted" value={editModal.user.username} disabled style={{ backgroundColor: "#F1F5F9" }} />
              </div>
              
              <div>
                <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Email</label>
                <input type="text" className="w-full text-muted" value={editModal.user.email} disabled style={{ backgroundColor: "#F1F5F9" }} />
              </div>

              <div>
                <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Cấp quyền hệ thống (Role)</label>
                <select className="w-full" value={formRole} onChange={(e) => setFormRole(e.target.value)}>
                  <option value="Admin">Quản trị viên (Admin)</option>
                  <option value="User">Khách hàng (User)</option>
                </select>
                <p className="text-xs text-muted" style={{ marginTop: "0.5rem" }}>Chỉ Admin mới có thể truy cập trang quản trị này.</p>
              </div>

              <div className="flex justify-end gap-3" style={{ marginTop: "1rem" }}>
                <button type="button" className="btn-secondary" onClick={() => setEditModal({ open: false, user: null })}>Hủy bỏ</button>
                <button type="button" className="btn-primary" onClick={handleUpdateRole}>Lưu cấp quyền</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div style={{ position: "fixed", bottom: "2rem", right: "2rem", backgroundColor: "#10B981", color: "white", padding: "1rem 1.5rem", borderRadius: "8px", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", gap: "0.5rem", zIndex: 100, animation: "fadeIn 0.3s" }}>
          <CheckCircle size={20} /> <span className="font-medium text-sm">{toast}</span>
        </div>
      )}
    </div>
  );
}
