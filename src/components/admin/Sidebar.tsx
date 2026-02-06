"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/admin", label: "ダッシュボード", icon: "□" },
  { href: "/admin/posts", label: "投稿管理", icon: "✎" },
  { href: "/admin/company", label: "会社情報", icon: "⌂" },
  { href: "/admin/contacts", label: "お問い合わせ", icon: "✉" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 flex h-full w-56 flex-col bg-tetsukon text-kinari">
      <div className="border-b border-kinari/10 px-6 py-5">
        <Link href="/admin" className="font-mincho text-sm tracking-[0.2em]">
          管理画面
        </Link>
      </div>
      <nav className="flex-1 py-4">
        {navItems.map((item) => {
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-6 py-3 text-xs tracking-[0.1em] transition-colors ${
                isActive
                  ? "bg-kinari/10 text-kinari"
                  : "text-kinari/60 hover:bg-kinari/5 hover:text-kinari/80"
              }`}
            >
              <span className="text-sm">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-kinari/10 px-6 py-4">
        <Link
          href="/"
          className="text-xs tracking-wider text-kinari/40 hover:text-kinari/60"
        >
          ← サイトへ戻る
        </Link>
      </div>
    </aside>
  );
}
