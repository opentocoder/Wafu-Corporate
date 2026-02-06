import Link from "next/link";
import { navItems } from "@/lib/navigation";

export function Footer() {
  return (
    <footer className="bg-tetsukon text-shironeri/80">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Logo & Company */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-kin/40">
                <span className="font-mincho text-lg font-bold text-kin">和</span>
              </div>
              <span className="font-mincho text-sm tracking-[0.2em] text-shironeri">
                株式会社サンプル
              </span>
            </div>
            <p className="mt-4 text-xs leading-relaxed tracking-wider text-shironeri/50">
              日本の伝統を未来へつなぐ
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 text-xs tracking-[0.3em] text-kin">NAVIGATION</h3>
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs tracking-[0.15em] text-shironeri/60 transition-colors hover:text-shironeri"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Info */}
          <div>
            <h3 className="mb-4 text-xs tracking-[0.3em] text-kin">COMPANY INFO</h3>
            <address className="space-y-2 text-xs not-italic leading-relaxed tracking-wider text-shironeri/60">
              <p>〒100-0001</p>
              <p>東京都千代田区千代田1-1-1</p>
              <p>
                TEL:{" "}
                <a href="tel:03-1234-5678" className="transition-colors hover:text-shironeri">
                  03-1234-5678
                </a>
              </p>
              <p>FAX: 03-1234-5679</p>
            </address>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-shironeri/10 pt-8 text-center">
          <p className="text-[10px] tracking-[0.2em] text-shironeri/40">
            &copy; {new Date().getFullYear()} 株式会社サンプル All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
