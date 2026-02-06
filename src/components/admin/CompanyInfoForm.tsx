"use client";

import { useActionState } from "react";
import { updateCompanyInfo } from "@/app/admin/_actions/company";

type InfoItem = { id: string; key: string; value: string };

export function CompanyInfoForm({ items }: { items: InfoItem[] }) {
  const [, formAction, pending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      await updateCompanyInfo(formData);
    },
    null
  );

  return (
    <form action={formAction}>
      <div className="divide-y divide-sumi/10">
        {items.map((item) => (
          <div key={item.id} className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-4 sm:gap-4">
            <label className="text-xs font-bold tracking-[0.15em] text-sumi/50 sm:pt-2">
              {item.key}
            </label>
            <input
              name={`info-${item.key}`}
              type="text"
              defaultValue={item.value}
              className="border border-sumi/15 bg-kinari px-3 py-2 text-sm tracking-wider text-sumi outline-none focus:border-sumi/30 sm:col-span-3"
            />
          </div>
        ))}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="mt-4 bg-tetsukon px-8 py-2.5 text-xs tracking-[0.2em] text-kinari transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {pending ? "保存中..." : "会社情報を保存"}
      </button>
    </form>
  );
}
