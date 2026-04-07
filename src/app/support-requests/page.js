"use client";

import { useState } from "react";
import { Search, Mail, Trash2, X, CheckCircle } from "lucide-react";

export default function SupportRequestsPage() {
  const [replyModal, setReplyModal] = useState({ open: false, ticketId: null });
  const [toast, setToast] = useState("");
  const [replyMsg, setReplyMsg] = useState("");

  const [tickets, setTickets] = useState([
    { id: 101, title: "App bị crash liên tục", user: 1, status: 0 },
    { id: 102, title: "Lỗi hiển thị văn bản số 100/2019/NĐ-CP", user: 4, status: 1 },
    { id: 103, title: "Đăng nhập không được", user: 7, status: 0 },
  ]);

  const handleSendReply = () => {
    if (!replyMsg) {
      alert("Vui lòng nhập nội dung trả lời!");
      return;
    }
    
    // Update ticket status to 1 (Replied)
    setTickets(tickets.map(t => t.id === replyModal.ticketId ? { ...t, status: 1 } : t));
    
    setReplyModal({ open: false, ticketId: null });
    setReplyMsg("");
    showToast("Đã gửi email phản hồi tới Người dùng!");
  };

  const handleDelete = (id) => {
    if (confirm("Chắc chắn xóa ticket này?")) {
      setTickets(tickets.filter(t => t.id !== id));
      showToast("Đã xóa ticket.");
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
          <h1 className="page-title">Yêu Cầu Hỗ Trợ</h1>
          <p className="text-muted text-sm" style={{ marginTop: "0.25rem" }}>Xử lý các tickets phản ánh và thắc mắc từ người dùng</p>
        </div>
      </div>

      <div className="card" style={{ zIndex: 1 }}>
        <div className="flex justify-between items-center" style={{ marginBottom: "1.5rem" }}>
          <div className="flex items-center gap-2" style={{ width: "300px", position: "relative" }}>
            <Search size={18} color="var(--text-muted)" style={{ position: "absolute", left: "12px" }} />
            <input type="text" placeholder="Tìm ID hoặc Tiêu đề..." style={{ width: "100%", paddingLeft: "36px" }} />
          </div>
          <div className="flex gap-2">
            <select style={{ width: 150 }}>
              <option value="">Tất cả trạng thái</option>
              <option value="0">Chưa xử lý</option>
              <option value="1">Đã trả lời</option>
            </select>
          </div>
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: "80px" }}>Ticket ID</th>
                <th>Tiêu Đề</th>
                <th>Người Gửi (User ID)</th>
                <th>Trạng Thái</th>
                <th style={{ width: "120px" }}>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((item) => (
                <tr key={item.id}>
                  <td>#{item.id}</td>
                  <td className="font-medium">{item.title}</td>
                  <td>User #{item.user}</td>
                  <td>
                    <span className={`badge ${item.status === 0 ? 'badge-warning' : 'badge-success'}`}>
                      {item.status === 0 ? "Chưa xử lý" : "Đã trả lời"}
                    </span>
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <button className="btn-icon" title="Xem & Phản hồi" onClick={() => setReplyModal({ open: true, ticketId: item.id })}>
                        <Mail size={16} />
                      </button>
                      <button className="btn-icon danger" onClick={() => handleDelete(item.id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {replyModal.open && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(15, 23, 42, 0.5)", zIndex: 50, display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div className="card" style={{ width: "500px", position: "relative" }}>
            <button className="btn-icon" style={{ position: "absolute", top: "1rem", right: "1rem" }} onClick={() => setReplyModal({ open: false, ticketId: null })}>
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold" style={{ marginBottom: "0.25rem" }}>Phản hồi Ticket #{replyModal.ticketId}</h2>
            <p className="text-sm text-muted" style={{ marginBottom: "1.5rem" }}>Nội dung sẽ được gửi thẳng vào email của người dùng.</p>
            
            <form className="flex-col gap-4">
              <div>
                <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Nội dung trả lời (Reply Message)</label>
                <textarea 
                  className="w-full" 
                  rows="5" 
                  placeholder="Chào bạn, hệ thống đã ghi nhận lỗi..."
                  value={replyMsg}
                  onChange={(e) => setReplyMsg(e.target.value)}
                ></textarea>
              </div>

              <div className="flex justify-end gap-3" style={{ marginTop: "1rem" }}>
                <button type="button" className="btn-secondary" onClick={() => setReplyModal({ open: false, ticketId: null })}>Hủy bỏ</button>
                <button type="button" className="btn-primary" style={{ backgroundColor: "#10B981" }} onClick={handleSendReply}>Gửi Phản Hồi</button>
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
