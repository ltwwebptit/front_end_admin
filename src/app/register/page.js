"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, User } from "lucide-react";
import { apiFetch } from "@/utils/api";

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!username || !email || !password) {
      setError("Vui lòng điền đầy đủ thông tin.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      await apiFetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ email, username, password }),
      });
      setSuccess(true);
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (err) {
      setError(err.message || "Đăng ký thất bại. Tên đăng nhập hoặc email có thể đã tồn tại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card" style={{ width: "400px", padding: "2.5rem 2rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <div style={{ textAlign: "center", marginBottom: "0.5rem" }}>
        <h1 className="text-2xl font-bold">Tạo tài khoản Admin</h1>
        <p className="text-muted text-sm" style={{ marginTop: "0.5rem" }}>Điền thông tin để đăng ký khối quản trị</p>
      </div>

      <form className="flex flex-col gap-4" onSubmit={handleRegister}>
        {error && (
          <div style={{ backgroundColor: "#FEE2E2", color: "#DC2626", padding: "0.75rem", borderRadius: "8px", fontSize: "0.875rem", textAlign: "center" }}>
            {error}
          </div>
        )}
        {success && (
          <div style={{ backgroundColor: "#D1FAE5", color: "#059669", padding: "0.75rem", borderRadius: "8px", fontSize: "0.875rem", textAlign: "center" }}>
            Đăng ký thành công! Đang chuyển hướng...
          </div>
        )}

        <div>
          <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Tên đăng nhập</label>
          <div style={{ position: "relative" }}>
            <User size={18} color="var(--text-muted)" style={{ position: "absolute", left: "12px", top: "10px" }} />
            <input 
              type="text" 
              placeholder="Nhập username" 
              className="w-full" 
              style={{ paddingLeft: "36px" }}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Địa chỉ Email</label>
          <div style={{ position: "relative" }}>
            <Mail size={18} color="var(--text-muted)" style={{ position: "absolute", left: "12px", top: "10px" }} />
            <input 
              type="email" 
              placeholder="admin@domain.com" 
              className="w-full" 
              style={{ paddingLeft: "36px" }}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium" style={{ display: "block", marginBottom: "0.5rem" }}>Mật khẩu</label>
          <div style={{ position: "relative" }}>
            <Lock size={18} color="var(--text-muted)" style={{ position: "absolute", left: "12px", top: "10px" }} />
            <input 
              type="password" 
              placeholder="••••••••" 
              className="w-full" 
              style={{ paddingLeft: "36px" }}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <button type="submit" className="btn-primary w-full" style={{ marginTop: "0.5rem", height: "44px" }} disabled={loading}>
          {loading ? "Đang xử lý..." : "Tạo tài khoản"}
        </button>
      </form>

      <p className="text-center text-sm text-muted" style={{ marginTop: "1rem" }}>
        Đã có tài khoản? <Link href="/login" className="text-primary font-medium">Đăng nhập ngay</Link>
      </p>
    </div>
  );
}
