import { auth } from "@/lib/auth";
import { logout } from "@/app/admin/_actions/auth";

export async function AdminHeader() {
  const session = await auth();

  return (
    <header className="flex h-14 items-center justify-end border-b border-sumi/10 bg-kinari px-6">
      <div className="flex items-center gap-4">
        <span className="text-xs tracking-wider text-sumi/50">
          {session?.user?.name ?? "管理者"}
        </span>
        <form action={logout}>
          <button
            type="submit"
            className="text-xs tracking-wider text-sumi/40 transition-colors hover:text-shu"
          >
            ログアウト
          </button>
        </form>
      </div>
    </header>
  );
}
