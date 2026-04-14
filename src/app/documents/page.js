"use client";

import { useState, useEffect } from "react";
import { Plus, Search, Filter, Edit, Trash2, X, CheckCircle, FileText, TrendingUp, ChevronLeft, ChevronRight } from "lucide-react";
import { apiFetch } from "@/utils/api";

export default function DocumentsPage() {
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState("");
  
  const [pageData, setPageData] = useState({ content: [], totalPages: 0, totalElements: 0, number: 0 });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mostViewedDoc, setMostViewedDoc] = useState(null);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(0);

  // Thêm activeCount tạm thời bằng tay nếu /search không hỗ trợ status filter, 
  // nhưng tổng số thì có thể lấy từ pageData.totalElements
  const [totalActive, setTotalActive] = useState(0);

  useEffect(() => {
    fetchData(currentPage);
  }, [currentPage]);

  // Handle Search Input Debounce Option (Optional, here we just listen to Enter key or button)
  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      setCurrentPage(0);
      fetchData(0);
    }
  };

  const fetchData = async (pageNum) => {
    setLoading(true);
    try {
      const kw = searchTerm ? `&keyword=${encodeURIComponent(searchTerm)}` : "";
      const [docsPage, catsData, maxViewData, allDocsFallback] = await Promise.all([
        apiFetch(`/api/legal-documents/search?page=${pageNum}&size=10${kw}`, { method: "GET" }),
        apiFetch("/api/legal-categories", { method: "GET" }),
        apiFetch("/api/legal-documents/getMaxcount", { method: "GET" }),
        apiFetch("/api/legal-documents", { method: "GET" }) // Trick tạm để đếm "Còn hiệu lực"
      ]);
      setPageData(docsPage || { content: [], totalPages: 0, totalElements: 0, number: 0 });
      setCategories(catsData || []);
      setTotalActive(allDocsFallback?.filter(d => d.status)?.length || 0);

      if (maxViewData && maxViewData.length > 0) {
        setMostViewedDoc(maxViewData[0].title);
      }
    } catch (err) {
      showToast(err.message || "Lỗi tải dữ liệu");
    } finally {
      setLoading(false);
    }
  };

  const [formData, setFormData] = useState({ title: "", type: "", agency: "", date: "", categoryId: "", content: "", link: "", status: true });

  const handleOpenModal = (doc = null) => {
    if (doc) {
      setFormData({ 
        title: doc.title || "", 
        type: doc.type || "", 
        agency: doc.issuingAgency || "", 
        date: doc.issueDate ? doc.issueDate.split('T')[0] : "", 
        categoryId: doc.categoryId || "", 
        content: doc.content || "", 
        link: doc.link || "",
        status: doc.status 
      });
      setEditingId(doc.id);
    } else {
      setFormData({ title: "", type: "", agency: "", date: "", categoryId: "", content: "", link: "", status: true });
      setEditingId(null);
    }
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!formData.title || !formData.type || !formData.categoryId) {
      alert("Vui lòng điền đủ Tên, Loại văn bản và Danh mục!");
      return;
    }

    const payload = {
      title: formData.title,
      type: formData.type,
      issuingAgency: formData.agency || "Chính phủ",
      issueDate: formData.date ? formData.date + "T00:00:00" : new Date().toISOString().split('T')[0] + "T00:00:00",
      status: formData.status,
      categoryId: Number(formData.categoryId),
      content: formData.content || "",
      link: formData.link || ""
    };

    try {
      if (editingId) {
        await apiFetch(`/api/legal-documents/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        showToast("Đã cập nhật Văn bản thành công!");
      } else {
        await apiFetch("/api/legal-documents", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        showToast("Đã lưu Văn bản thành công!");
      }
      setShowModal(false);
      fetchData(currentPage);
    } catch (err) {
      showToast(err.message || "Lỗi khi lưu Văn bản.");
    }
  };

  const handleDelete = async (id) => {
    if (confirm("Bạn có chắc muốn xóa văn bản này?")) {
      try {
        await apiFetch(`/api/legal-documents/${id}`, { method: "DELETE" });
        showToast("Đã xóa văn bản!");
        fetchData(currentPage);
      } catch (err) {
        showToast(err.message || "Lỗi khi xóa Văn bản.");
      }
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

      <div className="grid grid-cols-3 gap-6" style={{ marginBottom: "2rem" }}>
        {[
          { title: "Tổng số Văn bản", value: pageData.totalElements.toString(), color: "#10B981", icon: FileText },
          { title: "Xem nhiều nhất", value: mostViewedDoc || "Chưa có dữ liệu", color: "#3B82F6", icon: TrendingUp },
          { title: "Còn hiệu lực", value: totalActive.toString(), color: "#F59E0B", icon: CheckCircle }
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="card" style={{ padding: "1.5rem" }}>
              <div className="flex justify-between items-center" style={{ marginBottom: "1rem" }}>
                <span className="text-muted font-medium text-sm">{stat.title}</span>
                <div style={{ backgroundColor: `${stat.color}15`, color: stat.color, padding: "0.5rem", borderRadius: "var(--radius-md)" }}>
                  <Icon size={20} />
                </div>
              </div>
              <div className={idx === 1 ? "text-xl font-bold truncate" : "text-2xl font-bold"} style={{ color: 'var(--foreground)' }} title={stat.value}>{stat.value}</div>
            </div>
          );
        })}
      </div>

      <div className="card" style={{ zIndex: 1, paddingBottom: "1rem" }}>
        <div className="flex justify-between items-center" style={{ marginBottom: "1.5rem" }}>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2" style={{ width: "300px", position: "relative" }}>
                 <Search size={18} color="var(--text-muted)" style={{ position: "absolute", left: "12px" }} />
                 <input 
                   type="text" 
                   placeholder="Nhập & Enter để tìm kiếm..." 
                   style={{ width: "100%", paddingLeft: "36px" }} 
                   value={searchTerm}
                   onChange={e => setSearchTerm(e.target.value)}
                   onKeyDown={handleSearch}
                 />
             </div>
          </div>
          <button className="btn-secondary" onClick={() => { setCurrentPage(0); fetchData(0); }}><Filter size={16} /> Lọc kết quả</button>
        </div>

        <div className="table-container" style={{ minHeight: "450px" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: "60px" }}>ID</th>
                <th style={{ width: "35%" }}>Số hiệu / Trích yếu</th>
                <th>Hình thức</th>
                <th>Cơ quan ban hành</th>
                <th>Ngày ban hành</th>
                <th>Tình trạng</th>
                <th style={{ width: "130px", textAlign: "right" }}>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="7" className="text-center py-4">Đang tải dữ liệu...</td></tr>
              ) : pageData.content.length === 0 ? (
                <tr><td colSpan="7" className="text-center py-4">Chưa có văn bản nào.</td></tr>
              ) : pageData.content.map((item) => (
                <tr key={item.id}>
                  <td>#{item.id}</td>
                  <td className="font-medium">
                    <div style={{ paddingRight: "1rem" }}>{item.title}</div>
                  </td>
                  <td><span className="badge badge-blue" style={{ fontWeight: 500, backgroundColor: "#E0F2FE", color: "#0369A1" }}>{item.type}</span></td>
                  <td>{item.issuingAgency}</td>
                  <td className="text-muted">{item.issueDate ? item.issueDate.split('T')[0] : ""}</td>
                  <td>
                    <span className={`badge ${item.status ? 'badge-success' : 'badge-warning'}`}>
                      {item.status ? "Còn hiệu lực" : "Hết hiệu lực"}
                    </span>
                  </td>
                  <td>
                    <div className="flex gap-2 justify-end">
                      {item.link && (
                        <a href={item.link} target="_blank" rel="noopener noreferrer" className="btn-icon" title="Xem nguồn">
                          <FileText size={16} />
                        </a>
                      )}
                      <button className="btn-icon" onClick={() => handleOpenModal(item)}><Edit size={16} /></button>
                      <button className="btn-icon danger" onClick={() => handleDelete(item.id)}><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        {!loading && pageData.totalPages > 1 && (
          <div className="flex justify-between items-center" style={{ marginTop: "1.5rem", padding: "0 1rem" }}>
            <span className="text-sm text-muted">
              Đang hiển thị {pageData.number * 10 + 1} - {Math.min((pageData.number + 1) * 10, pageData.totalElements)} trong số {pageData.totalElements} kết quả
            </span>
            <div className="flex items-center gap-2">
              <button 
                className="btn-secondary" 
                style={{ padding: "0.5rem" }} 
                disabled={pageData.number === 0}
                onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
              >
                <ChevronLeft size={16} />
              </button>
              
              {/* Simple page numbers */}
              {Array.from({ length: pageData.totalPages }).map((_, i) => (
                <button
                  key={i}
                  className={pageData.number === i ? "btn-primary" : "btn-secondary"}
                  style={{ 
                    padding: "0.25rem 0.75rem", 
                    minWidth: "32px", 
                    border: pageData.number === i ? "none" : "",
                    backgroundColor: pageData.number === i ? "var(--primary-color)" : "transparent",
                    color: pageData.number === i ? "white" : "var(--text-heading)"
                  }}
                  onClick={() => setCurrentPage(i)}
                >
                  {i + 1}
                </button>
              ))}

              <button 
                className="btn-secondary" 
                style={{ padding: "0.5rem" }}
                disabled={pageData.number >= pageData.totalPages - 1}
                onClick={() => setCurrentPage(p => Math.min(pageData.totalPages - 1, p + 1))}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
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
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.id} - {cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Nội dung văn bản (Content)</label>
                <textarea className="w-full" rows="4" placeholder="Quy định xử phạt vi phạm hành chính..."
                  value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})}></textarea>
              </div>

              <div>
                <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Đường dẫn nguồn (Link)</label>
                <input type="text" className="w-full" placeholder="https://thuvienphapluat.vn/..." 
                  value={formData.link} onChange={e => setFormData({...formData, link: e.target.value})} />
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
