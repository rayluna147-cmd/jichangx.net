import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { NAV_ITEMS } from "~/data/site";
import { XFoldLogo } from "./XFoldLogo";
import { FlowingMenu } from "~/reactbits/FlowingMenu";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMenuOpen(false);
        navigate("/search/");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          height: "var(--header-h)",
          background: "rgba(243, 239, 227, 0.94)",
          backdropFilter: "blur(8px)",
          borderBottom: "1.5px solid #172321",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <Link to="/" aria-label="机场X 首页" onClick={() => setMenuOpen(false)}>
            <XFoldLogo rotated={menuOpen} />
          </Link>

          <nav
            aria-label="主导航快捷入口"
            className="xf-top-quick-nav"
            style={{ display: "flex", alignItems: "center", gap: "1.35rem", fontSize: "0.92rem", fontWeight: 600 }}
          >
            <Link to="/choose/">机场推荐</Link>
            <Link to="/decision-map/">决策地图</Link>
            <Link to="/reports/">深度评测</Link>
            <Link to="/explore/">品牌探索</Link>
            <Link to="/versus/">品牌对比</Link>
            <Link to="/manual/">客户端</Link>
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <Link
              to="/search/"
              className="mono"
              style={{
                padding: "0.42rem 0.72rem",
                border: "1.5px solid #172321",
                fontSize: "0.78rem",
                background: "#F3EFE3",
              }}
              aria-label="站内全文搜索"
            >
              搜索 ⌘K
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="xfold-fullscreen-nav"
              className="mono"
              style={{
                padding: "0.45rem 0.9rem",
                border: "1.5px solid #172321",
                background: menuOpen ? "#FF6A26" : "#103C37",
                color: menuOpen ? "#172321" : "#F3EFE3",
                fontWeight: 700,
                fontSize: "0.8rem",
                cursor: "pointer",
              }}
            >
              {menuOpen ? "关闭 ×" : "X-FOLD 菜单 ☰"}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="xfold-fullscreen-nav"
          role="dialog"
          aria-modal="true"
          aria-label="JICHANGX 全屏交叉折叠导航"
          style={{
            position: "fixed",
            inset: 0,
            top: "var(--header-h)",
            zIndex: 95,
            background: "#103C37",
            color: "#F3EFE3",
            overflowY: "auto",
            padding: "2rem 0 3.5rem",
          }}
        >
          <div className="container">
            <div
              className="mono"
              style={{
                fontSize: "0.76rem",
                color: "#E8D4A8",
                marginBottom: "1.25rem",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>X-FOLD NAVIGATION // 全站空间索引</span>
              <span>ESC 关闭 · CTRL+K 搜索</span>
            </div>
            <FlowingMenu items={NAV_ITEMS} onNavigate={() => setMenuOpen(false)} />
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 960px) {
          .xf-top-quick-nav {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
