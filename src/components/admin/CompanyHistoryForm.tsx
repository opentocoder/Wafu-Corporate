"use client";

import { useState, useActionState } from "react";
import { updateCompanyHistory } from "@/app/admin/_actions/company";

type HistoryItem = { id: string; year: string; event: string };

export function CompanyHistoryForm({ items }: { items: HistoryItem[] }) {
  const [rows, setRows] = useState(items.map((i) => ({ year: i.year, event: i.event })));

  const [, formAction, pending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      await updateCompanyHistory(formData);
    },
    null
  );

  function addRow() {
    setRows([...rows, { year: "", event: "" }]);
  }

  function removeRow(index: number) {
    setRows(rows.filter((_, i) => i !== index));
  }

  return (
    <form action={formAction}>
      <div className="space-y-3">
        {rows.map((row, i) => (
          <div key={i} className="flex items-center gap-3">
            <input
              name="year"
              type="text"
              defaultValue={row.year}
              placeholder="年"
              className="w-24 border border-sumi/15 bg-kinari px-3 py-2 text-sm tracking-wider text-sumi outline-none focus:border-sumi/30"
            />
            <input
              name="event"
              type="text"
              defaultValue={row.event}
              placeholder="出来事"
              className="flex-1 border border-sumi/15 bg-kinari px-3 py-2 text-sm tracking-wider text-sumi outline-none focus:border-sumi/30"
            />
            <button
              type="button"
              onClick={() => removeRow(i)}
              className="text-xs text-shu/50 hover:text-shu"
            >
              ×
            </button>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-4">
        <button
          type="button"
          onClick={addRow}
          className="border border-sumi/20 px-4 py-2 text-xs tracking-wider text-sumi/60 hover:bg-sumi/5"
        >
          + 行を追加
        </button>
        <button
          type="submit"
          disabled={pending}
          className="bg-tetsukon px-8 py-2.5 text-xs tracking-[0.2em] text-kinari transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {pending ? "保存中..." : "沿革を保存"}
        </button>
      </div>
    </form>
  );
}
