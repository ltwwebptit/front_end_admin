"use client";

import { useState } from "react";
import { Plus, Search, Filter, Edit, Trash2, X, CheckCircle } from "lucide-react";

export default function DocumentsPage() {
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState("");
  
  const [documents, setDocuments] = useState([
    { id: 1, title: "Nghị định 100/2019/NĐ-CP", type: "Nghị định", agency: "Chính phủ", date: "2019-12-30", status: true, categoryId: "1", content: "Nội dung luật giao thông..." },
    { id: 2, title: "Bộ luật Hình sự năm 2015", type: "Bộ luật", agency: "Quốc hội", date: "2015-11-27", status: true, categoryId: "1", content: "Nội dung luật hình sự..." },
    { id: 3, title: "Nghị định 15/2020/NĐ-CP", type: "Nghị định", agency: "Chính phủ", date: "2020-02-03", status: false, categoryId: "2", content: "Nội dung..." },
  ]);

  const [formData, setFormData] = useState({ title: "", type: "", agency: "", date: "", categoryId: "", content: "", status: true });

  const handleOpenModal = (doc = null) => {
    if (doc) {
      setFormData({ 
        title: doc.title, 
        type: doc.type, 
        agency: doc.agency, 
        date: doc.date, 
        categoryId: doc.categoryId || "", 
        content: doc.content || "", 
        status: doc.status 
      });
      setEditingId(doc.id);
    } else {
      setFormData({ title: "", type: "", agency: "", date: "", categoryId: "", content: "", status: true });
      setEditingId(null);
    }
    setShowModal(true);
  };

  const handleSave = () => {
    if (!formData.title || !formData.type) {
      alert("Vui lòng điền đủ Tên và Loại văn bản!");
      return;
    }

    if (editingId) {
      setDocuments(documents.map(d => d.id === editingId ? { ...d, ...formData } : d));
      showToast("Đã cập nhật Văn bản thành công!");
    } else {
      const newDoc = {
        id: documents.length ? Math.max(...documents.map(d => d.id)) + 1 : 1,
        title: formData.title,
        type: formData.type,
        agency: formData.agency || "Chính phủ",
        date: formData.date || new Date().toISOString().split('T')[0],
        status: formData.status,
        categoryId: formData.categoryId,
        content: formData.content
      };
      setDocuments([newDoc, ...documents]);
      showToast("Đã lưu Văn bản thành công!");
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (confirm("Bạn có chắc muốn xóa văn bản này?")) {
      setDocuments(documents.filter(d => d.id !== id));
      showToast("Đã xóa văn bản!");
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
          <h1 className="page-title">Văn Bản Pháp Luật</h1>
          <p className="text-muted text-sm" style={{ marginTop: "0.25rem" }}>Quản lý kho tàng luật phân quyền cung cấp cho AI</p>
        </div>
        <button className="btn-primary" onClick={() => handleOpenModal()}>
          <Plus size={18} /> Thêm Văn bản Mới
        </button>
      </div>

      <div className="card" style={{ zIndex: 1 }}>
        <div className="flex justify-between items-center" style={{ marginBottom: "1.5rem" }}>
          {/* Filters mockup */}
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2" style={{ width: "300px", position: "relative" }}>
                 <Search size={18} color="var(--text-muted)" style={{ position: "absolute", left: "12px" }} />
                 <input type="text" placeholder="Tìm kiếm văn bản..." style={{ width: "100%", paddingLeft: "36px" }} />
             </div>
          </div>
          <button className="btn-secondary"><Filter size={16} /> Bộ lọc nâng cao</button>
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: "60px" }}>ID</th>
                <th style={{ width: "35%" }}>Số hiệu / Trích yếu</th>
                <th>Hình thức</th>
                <th>Cơ quan ban hành</th>
                <th>Ngày ban hành</th>
                <th>Tình trạng</th>
                <th style={{ width: "100px", textAlign: "right" }}>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((item) => (
                <tr key={item.id}>
                  <td>#{item.id}</td>
                  <td className="font-medium">
                    <div style={{ paddingRight: "1rem" }}>{item.title}</div>
                  </td>
                  <td><span className="badge badge-blue" style={{ fontWeight: 500, backgroundColor: "#E0F2FE", color: "#0369A1" }}>{item.type}</span></td>
                  <td>{item.agency}</td>
                  <td className="text-muted">{item.date}</td>
                  <td>
                    <span className={`badge ${item.status ? 'badge-success' : 'badge-warning'}`}>
                      {item.status ? "Còn hiệu lực" : "Hết hiệu lực"}
                    </span>
                  </td>
                  <td>
                    <div className="flex gap-2 justify-end">
                      <button className="btn-icon" onClick={() => handleOpenModal(item)}><Edit size={16} /></button>
                      <button className="btn-icon danger" onClick={() => handleDelete(item.id)}><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(15, 23, 42, 0.5)", zIndex: 50, display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div className="card" style={{ width: "650px", maxHeight: "90vh", overflowY: "auto", position: "relative" }}>
            <button className="btn-icon" style={{ position: "absolute", top: "1rem", right: "1rem" }} onClick={() => setShowModal(false)}>
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold" style={{ marginBottom: "1.5rem" }}>
              {editingId ? "Sửa Văn Bản Pháp Luật" : "Thêm Văn Bản Mới"}
            </h2>
            
            <form className="flex-col gap-4">
              <div>
                <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Số hiệu / Trích yếu (Title)</label>
                <input type="text" className="w-full" placeholder="Nghị định 100/2019/NĐ-CP" 
                  value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Loại văn bản (Type)</label>
                  <input type="text" className="w-full" placeholder="Nghị định / Bộ luật..." 
                    value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} />
                </div>
                <div>
                  <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Cơ quan ban hành</label>
                  <input type="text" className="w-full" placeholder="Chính phủ / Quốc hội..." 
                    value={formData.agency} onChange={e => setFormData({...formData, agency: e.target.value})} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Ngày ban hành</label>
                  <input type="date" className="w-full" 
                    value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
                </div>
                <div>
                  <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Danh mục phân loại (CategoryId)</label>
                  <select className="w-full" value={formData.categoryId} onChange={e => setFormData({...formData, categoryId: e.target.value})}>
                    <option value="">-- Chọn danh mục --</option>
                    <option value="1">1 - Luật Hình Sự</option>
                    <option value="2">2 - Luật Dân Sự</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Nội dung văn bản (Content)</label>
                <textarea className="w-full" rows="6" placeholder="Quy định xử phạt vi phạm hành chính..."
                  value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})}></textarea>
              </div>

              <div className="flex items-center gap-2" style={{ marginTop: "0.5rem" }}>
                <input type="checkbox" id="status" checked={formData.status} onChange={e => setFormData({...formData, status: e.target.checked})} style={{ width: "16px", height: "16px" }} />
                <label htmlFor="status" className="text-sm font-medium">Bật trạng thái hiệu lực</label>
              </div>

              <div className="flex justify-end gap-3" style={{ marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid var(--border-light)" }}>
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Hủy bỏ</button>
                <button type="button" className="btn-primary" onClick={handleSave}>
                  {editingId ? "Cập nhật" : "Lưu Văn Bản"}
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
