import { Users, FileText, MessageCircleQuestion, Ticket, ArrowUpRight } from "lucide-react";

export default function Dashboard() {
  const stats = [
    { title: "Tổng Người Dùng", value: "1,248", change: "+12%", icon: Users, color: "#3B82F6" },
    { title: "Văn Bản Pháp Luật", value: "3,842", change: "+5%", icon: FileText, color: "#10B981" },
    { title: "Câu Hỏi (FAQ)", value: "156", change: "+2%", icon: MessageCircleQuestion, color: "#F59E0B" },
    { title: "Yêu Cầu Hỗ Trợ", value: "24", change: "-8%", icon: Ticket, color: "#EF4444" },
  ];

  return (
    <div className="flex-col gap-6">
      <div className="page-header">
        <div>
          <h1 className="page-title">Tổng quan Hệ thống</h1>
          <p className="text-muted text-sm" style={{ marginTop: "0.25rem" }}>Theo dõi các chỉ số và hoạt động mới nhất</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6" style={{ marginBottom: "2rem" }}>
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="card" style={{ padding: "1.5rem" }}>
              <div className="flex justify-between items-center" style={{ marginBottom: "1rem" }}>
                <span className="text-muted font-medium text-sm">{stat.title}</span>
                <div style={{ backgroundColor: `${stat.color}15`, color: stat.color, padding: "0.5rem", borderRadius: "var(--radius-md)" }}>
                  <Icon size={20} />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">{stat.value}</span>
                <span className="text-xs font-medium" style={{ color: stat.change.startsWith("+") ? "#10B981" : "#EF4444", display: "flex", alignItems: "center" }}>
                  {stat.change} <ArrowUpRight size={14} style={{ transform: stat.change.startsWith("-") ? "rotate(90deg)" : "none" }}/>
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold" style={{ marginBottom: "1rem" }}>Hoạt động gần đây</h2>
          <div className="flex-col gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="flex items-center gap-4" style={{ paddingBottom: "1rem", borderBottom: i !== 4 ? "1px solid var(--border-light)" : "none", marginBottom: i !== 4 ? "1rem" : 0 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", backgroundColor: "#F1F5F9", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <User size={20} color="var(--text-muted)" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Người dùng mới đăng ký</p>
                  <p className="text-xs text-muted">nguyenvana@gmail.com</p>
                </div>
                <span className="text-xs text-muted">10 phút trước</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold" style={{ marginBottom: "1rem" }}>Yêu cầu hỗ trợ (Cần xử lý)</h2>
          <div className="flex-col gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center justify-between" style={{ padding: "1rem", backgroundColor: "#F8FAFC", borderRadius: "var(--radius-md)" }}>
                <div>
                  <p className="text-sm font-medium" style={{ marginBottom: "0.25rem" }}>Không tìm thấy luật thương mại 2024</p>
                  <p className="text-xs text-muted">Bởi: tranB_user</p>
                </div>
                <button className="btn-primary" style={{ padding: "0.25rem 0.75rem", height: "auto", fontSize: "0.75rem" }}>Xử lý</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Temporary import for the mock data icon
import { User } from "lucide-react";
