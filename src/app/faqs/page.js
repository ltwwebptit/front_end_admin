"use client";

import { useState } from "react";
import { Plus, Search, Edit, Trash2, X, CheckCircle } from "lucide-react";

export default function FAQPage() {
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState("");
  
  const [faqs, setFaqs] = useState([
    { id: 1, q: "Làm thế nào để lấy lại mật khẩu?", a: "Vui lòng bấm vào màn hình đăng nhập và nhấn Quên..." },
    { id: 2, q: "Làm sao tải file PDF về máy?", a: "Trong trang xem chi tiết văn bản, nhấn nút Tải v..." },
    { id: 3, q: "Bản quyền hệ thống AI?", a: "Hệ thống thuộc bản quyền nội bộ..." },
  ]);

  const [formData, setFormData] = useState({ q: "", a: "" });

  const handleOpenModal = (faq = null) => {
    if (faq) {
      setFormData({ q: faq.q, a: faq.a });
      setEditingId(faq.id);
    } else {
      setFormData({ q: "", a: "" });
      setEditingId(null);
    }
    setShowModal(true);
  };

  const handleSave = () => {
    if (!formData.q || !formData.a) {
      alert("Vui lòng điền đủ thông tin!");
      return;
    }
    
    if (editingId) {
      setFaqs(faqs.map(f => f.id === editingId ? { ...f, q: formData.q, a: formData.a } : f));
      showToast("Đã cập nhật FAQ thành công!");
    } else {
      const newFaq = {
        id: faqs.length ? Math.max(...faqs.map(f => f.id)) + 1 : 1,
        q: formData.q,
        a: formData.a
      };
      setFaqs([...faqs, newFaq]);
      showToast("Đã lưu FAQ thành công!");
    }
    
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (confirm("Bạn có chắc muốn xóa câu hỏi này?")) {
      setFaqs(faqs.filter(f => f.id !== id));
      showToast("Đã xóa FAQ!");
    }
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  return (
    <div className="flex-col w-full h-full position-relative">
      <div className="page-header">
        <div>
          <h1 className="page-title">Quản lý Hỏi Đáp (FAQ)</h1>
          <p className="text-muted text-sm" style={{ marginTop: "0.25rem" }}>Quản lý bộ thư viện câu hỏi mẫu cho hệ thống</p>
        </div>
        <button className="btn-primary" onClick={() => handleOpenModal()}>
          <Plus size={18} /> Thêm FAQ mới
        </button>
      </div>

      <div className="card">
        <div className="flex justify-between items-center" style={{ marginBottom: "1.5rem" }}>
          <div className="flex items-center gap-2" style={{ width: "300px", position: "relative" }}>
            <Search size={18} color="var(--text-muted)" style={{ position: "absolute", left: "12px" }} />
            <input type="text" placeholder="Tìm câu hỏi..." style={{ width: "100%", paddingLeft: "36px" }} />
          </div>
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: "60px" }}>ID</th>
                <th style={{ width: "30%" }}>Câu Hỏi</th>
                <th>Câu Trả Lời</th>
                <th style={{ width: "100px" }}>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {faqs.map((item) => (
                <tr key={item.id}>
                  <td>#{item.id}</td>
                  <td className="font-medium">{item.q}</td>
                  <td className="text-muted" style={{ maxWidth: "400px", textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap" }}>
                    {item.a}
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <button className="btn-icon" onClick={() => handleOpenModal(item)}><Edit size={16} /></button>
                      <button className="btn-icon danger" onClick={() => handleDelete(item.id)}><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {faqs.length === 0 && (
            <div style={{ textAlign: "center", padding: "2rem", color: "var(--text-muted)" }}>Không có dữ liệu FAQ</div>
          )}
        </div>
      </div>

      {showModal && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(15, 23, 42, 0.5)", zIndex: 50, display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div className="card" style={{ width: "550px", position: "relative" }}>
            <button className="btn-icon" style={{ position: "absolute", top: "1rem", right: "1rem" }} onClick={() => setShowModal(false)}>
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold" style={{ marginBottom: "1.5rem" }}>
              {editingId ? "Sửa Câu hỏi thường gặp" : "Cập nhật Câu hỏi thường gặp"}
            </h2>
            
            <form className="flex-col gap-4">
              <div>
                <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Câu hỏi (Question)</label>
                <input 
                  type="text" 
                  className="w-full" 
                  placeholder="Ví dụ: Làm thế nào để mở thẻ?" 
                  value={formData.q}
                  onChange={(e) => setFormData({...formData, q: e.target.value})}
                />
              </div>

              <div>
                <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Nội dung trả lời (Answer)</label>
                <textarea 
                  className="w-full" 
                  rows="5" 
                  placeholder="Câu trả lời tóm tắt cho khách hàng..."
                  value={formData.a}
                  onChange={(e) => setFormData({...formData, a: e.target.value})}
                ></textarea>
              </div>

              <div className="flex justify-end gap-3" style={{ marginTop: "1rem" }}>
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Hủy</button>
                <button type="button" className="btn-primary" onClick={handleSave}>
                  {editingId ? "Cập nhật FAQ" : "Lưu FAQ"}
                </button>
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
