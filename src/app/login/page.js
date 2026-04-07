import Link from "next/link";
import { Lock, User } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="card" style={{ width: "400px", padding: "2.5rem 2rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ textAlign: "center", marginBottom: "0.5rem" }}>
        <div className="flex items-center justify-center bg-blue-600 rounded-md" style={{ width: 48, height: 48, backgroundColor: "var(--primary)", margin: "0 auto 1rem" }}>
          <span style={{ fontSize: 24, color: "white" }}>⚖️</span>
        </div>
        <h1 className="text-2xl font-bold">Admin Đăng Nhập</h1>
        <p className="text-muted text-sm" style={{ marginTop: "0.5rem" }}>Đăng nhập để vào hệ thống quản trị</p>
      </div>

      <form className="flex flex-col gap-4">
        <div>
          <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Tên đăng nhập</label>
          <div style={{ position: "relative" }}>
            <User size={18} color="var(--text-muted)" style={{ position: "absolute", left: "12px", top: "10px" }} />
            <input type="text" placeholder="Nhập username" className="w-full" style={{ paddingLeft: "36px" }} />
          </div>
        </div>

        <div>
           <div className="flex justify-between items-center" style={{ marginBottom: "0.5rem" }}>
            <label className="text-sm font-medium">Mật khẩu</label>
            <a href="#" className="text-xs text-primary">Quên mật khẩu?</a>
          </div>
          <div style={{ position: "relative" }}>
            <Lock size={18} color="var(--text-muted)" style={{ position: "absolute", left: "12px", top: "10px" }} />
            <input type="password" placeholder="••••••••" className="w-full" style={{ paddingLeft: "36px" }} />
          </div>
        </div>

        <button type="button" className="btn-primary w-full" style={{ marginTop: "0.5rem", height: "44px" }}>
          Đăng nhập hệ thống
        </button>
      </form>

      <p className="text-center text-sm text-muted">
        Chưa có tài khoản? <Link href="/register" className="text-primary font-medium">Đăng ký ngay</Link>
      </p>
    </div>
  );
}
