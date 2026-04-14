"use client";

import { useState, useRef, useEffect } from "react";
import { Bell, User, LogOut, Settings, Key, Check } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Topbar({ profile }) {
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const router = useRouter();
  
  const displayName = profile?.fullname || profile?.username || "Admin User";
  const displayEmail = profile?.email || "admin@example.com";
  const displayRole = profile?.rolename === "ADMIN" ? "Quản trị viên" : (profile?.rolename || "Admin");

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotif(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const notifications = [
    { id: 1, text: "Yêu cầu hỗ trợ mới (#104)", time: "5 phút trước", read: false },
    { id: 2, text: "Người dùng tranB_user vừa đăng ký", time: "1 giờ trước", read: true },
    { id: 3, text: "Hệ thống đã backup dữ liệu thành công", time: "Hôm qua", read: true },
  ];

  const handleLogout = () => {
    if (confirm("Bạn có chắc chắn muốn đăng xuất?")) {
      router.push("/login"); // Mock logout navigation
    }
  };

  return (
    <header className="topbar" style={{ justifyContent: "flex-end" }}>
      {/* Search has been removed */}
      
      <div className="flex items-center gap-4">
        {/* Notifications Dropdown */}
        <div style={{ position: "relative" }} ref={notifRef}>
          <button 
            className="btn-icon" 
            style={{ position: "relative", backgroundColor: showNotif ? "#F1F5F9" : "transparent" }}
            onClick={() => {
              setShowNotif(!showNotif);
              setShowProfile(false);
            }}
          >
            <Bell size={20} />
            <span style={{ position: "absolute", top: 4, right: 4, width: 8, height: 8, backgroundColor: "#EF4444", borderRadius: "50%" }}></span>
          </button>

          {showNotif && (
            <div className="card" style={{ position: "absolute", top: "110%", right: 0, width: "320px", padding: 0, zIndex: 50, overflow: "hidden" }}>
              <div className="flex justify-between items-center" style={{ padding: "1rem", borderBottom: "1px solid var(--border-light)", backgroundColor: "#F8FAFC" }}>
                <h3 className="font-semibold text-sm">Thông báo</h3>
                <span className="text-xs text-primary cursor-pointer hover:underline">Đọc tất cả</span>
              </div>
              <div style={{ maxHeight: "300px", overflowY: "auto" }}>
                {notifications.map(n => (
                  <div key={n.id} className="flex gap-3" style={{ padding: "1rem", borderBottom: "1px solid var(--border-light)", backgroundColor: n.read ? "transparent" : "#EFF6FF", transition: "background 0.2s", cursor: "pointer" }}>
                    <div style={{ marginTop: "0.25rem", color: n.read ? "var(--text-muted)" : "var(--primary)" }}>
                      {n.read ? <Check size={16} /> : <div style={{width: 8, height: 8, backgroundColor: "var(--primary)", borderRadius: "50%", margin: 4}}></div>}
                    </div>
                    <div>
                      <p className={`text-sm ${!n.read ? "font-semibold" : ""}`} style={{ color: "var(--text-heading)" }}>{n.text}</p>
                      <p className="text-xs text-muted" style={{ marginTop: "0.25rem" }}>{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-center items-center" style={{ padding: "0.75rem", borderTop: "1px solid var(--border-light)" }}>
                <button className="text-sm text-primary font-medium hover:underline">Xem tất cả thông báo</button>
              </div>
            </div>
          )}
        </div>

        <div style={{ height: 32, width: 1, backgroundColor: "var(--border-light)" }}></div>
        
        {/* User Profile Dropdown */}
        <div style={{ position: "relative" }} ref={profileRef}>
          <div 
            className="flex items-center gap-3" 
            style={{ cursor: "pointer", padding: "0.25rem", borderRadius: "var(--radius-md)", backgroundColor: showProfile ? "#F1F5F9" : "transparent" }}
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotif(false);
            }}
          >
            <div className="flex flex-col" style={{ alignItems: "flex-end" }}>
              <span className="text-sm font-semibold">{displayName}</span>
              <span className="text-xs text-muted">{displayRole}</span>
            </div>
            <div className="flex items-center justify-center" style={{ width: 36, height: 36, backgroundColor: "#DBEAFE", color: "var(--primary)", borderRadius: "var(--radius-full)" }}>
              <User size={18} />
            </div>
          </div>

          {showProfile && (
            <div className="card" style={{ position: "absolute", top: "110%", right: 0, width: "220px", padding: "0.5rem 0", zIndex: 50 }}>
              <div style={{ padding: "0.5rem 1rem", borderBottom: "1px solid var(--border-light)", marginBottom: "0.5rem" }}>
                <p className="text-sm font-semibold">{displayName}</p>
                <p className="text-xs text-muted">{displayEmail}</p>
              </div>
              
              <div className="flex-col">
                <button className="flex items-center gap-2 w-full text-sm" style={{ padding: "0.5rem 1rem", textAlign: "left", color: "var(--text-body)" }} onMouseEnter={e => e.currentTarget.style.backgroundColor = '#F1F5F9'} onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                  <User size={16} /> Hồ sơ cá nhân
                </button>
                <button className="flex items-center gap-2 w-full text-sm" style={{ padding: "0.5rem 1rem", textAlign: "left", color: "var(--text-body)" }} onMouseEnter={e => e.currentTarget.style.backgroundColor = '#F1F5F9'} onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                  <Settings size={16} /> Cài đặt hệ thống
                </button>
                <button className="flex items-center gap-2 w-full text-sm" style={{ padding: "0.5rem 1rem", textAlign: "left", color: "var(--text-body)" }} onMouseEnter={e => e.currentTarget.style.backgroundColor = '#F1F5F9'} onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                  <Key size={16} /> Đổi mật khẩu
                </button>
              </div>
              
              <div style={{ borderTop: "1px solid var(--border-light)", marginTop: "0.5rem", paddingTop: "0.5rem" }}>
                <button 
                  className="flex items-center gap-2 w-full text-sm" 
                  style={{ padding: "0.5rem 1rem", textAlign: "left", color: "#EF4444" }} 
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = '#FEF2F2'} 
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                  onClick={handleLogout}
                >
                  <LogOut size={16} /> Đăng xuất
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
