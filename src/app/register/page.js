import Link from "next/link";
import { Lock, User, Mail } from "lucide-react";

export default function RegisterPage() {
  return (
    <div className="card" style={{ width: "400px", padding: "2.5rem 2rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ textAlign: "center", marginBottom: "0.5rem" }}>
        <h1 className="text-2xl font-bold">Tạo tài khoản Admin</h1>
        <p className="text-muted text-sm" style={{ marginTop: "0.5rem" }}>Điền thông tin để đăng ký khối quản trị</p>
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
          <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Email</label>
          <div style={{ position: "relative" }}>
            <Mail size={18} color="var(--text-muted)" style={{ position: "absolute", left: "12px", top: "10px" }} />
            <input type="email" placeholder="khachhang@gmail.com" className="w-full" style={{ paddingLeft: "36px" }} />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Mật khẩu</label>
          <div style={{ position: "relative" }}>
            <Lock size={18} color="var(--text-muted)" style={{ position: "absolute", left: "12px", top: "10px" }} />
            <input type="password" placeholder="••••••••" className="w-full" style={{ paddingLeft: "36px" }} />
          </div>
        </div>

        <button type="button" className="btn-primary w-full" style={{ marginTop: "0.5rem", height: "44px" }}>
          Đăng ký tài khoản
        </button>
      </form>

      <p className="text-center text-sm text-muted">
        Đã có tài khoản? <Link href="/login" className="text-primary font-medium">Quay lại Đăng nhập</Link>
      </p>
    </div>
  );
}
