"use client";

import { useState } from "react";
import { login } from "@/app/admin/_actions/auth";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setError(null);
    const result = await login(formData);
    if (result?.error) {
      setError(result.error);
      setPending(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-kinari">
      <div className="w-full max-w-sm px-6">
        <div className="mb-10 text-center">
          <h1 className="font-mincho text-2xl tracking-[0.3em] text-sumi">
            管理画面
          </h1>
          <div className="mx-auto mt-3 h-px w-12 bg-kin" />
        </div>

        <form action={handleSubmit} className="space-y-6">
          {error && (
            <p className="text-center text-xs tracking-wider text-shu">
              {error}
            </p>
          )}

          <div>
            <label
              htmlFor="email"
              className="block text-xs tracking-[0.15em] text-sumi/60"
            >
              メールアドレス
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="mt-2 w-full border-b border-sumi/20 bg-transparent px-1 py-2 text-sm tracking-wider text-sumi outline-none transition-colors focus:border-sumi/50"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs tracking-[0.15em] text-sumi/60"
            >
              パスワード
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="mt-2 w-full border-b border-sumi/20 bg-transparent px-1 py-2 text-sm tracking-wider text-sumi outline-none transition-colors focus:border-sumi/50"
            />
          </div>

          <button
            type="submit"
            disabled={pending}
            className="mt-8 w-full bg-tetsukon py-3 text-xs tracking-[0.2em] text-kinari transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {pending ? "ログイン中..." : "ログイン"}
          </button>
        </form>
      </div>
    </div>
  );
}
