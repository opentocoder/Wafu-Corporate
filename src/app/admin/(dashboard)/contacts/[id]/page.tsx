import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { markAsRead, markAsUnread, deleteContact } from "@/app/admin/_actions/contacts";
import Link from "next/link";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ContactDetailPage({ params }: Props) {
  const { id } = await params;
  const contact = await prisma.contactSubmission.findUnique({ where: { id } });

  if (!contact) notFound();

  // Auto-mark as read when viewing
  if (!contact.isRead) {
    await markAsRead(id);
  }

  // After auto-markAsRead, the contact is always in "read" state,
  // so toggle should always mark as unread on first click
  const toggleAction = async () => {
    "use server";
    await markAsUnread(id);
  };

  const deleteAction = async () => {
    "use server";
    await deleteContact(id);
  };

  return (
    <div>
      <div className="mb-6 flex items-center gap-4">
        <Link
          href="/admin/contacts"
          className="text-xs tracking-wider text-sumi/40 hover:text-sumi/60"
        >
          ← 一覧へ戻る
        </Link>
        <h1 className="font-mincho text-xl tracking-[0.2em] text-sumi">
          お問い合わせ詳細
        </h1>
      </div>

      <div className="max-w-2xl border border-sumi/10 bg-kinari p-6">
        <dl className="divide-y divide-sumi/10">
          <div className="grid grid-cols-4 gap-4 py-3">
            <dt className="text-xs tracking-[0.15em] text-sumi/50">お名前</dt>
            <dd className="col-span-3 text-sm tracking-wider text-sumi">{contact.name}</dd>
          </div>
          {contact.furigana && (
            <div className="grid grid-cols-4 gap-4 py-3">
              <dt className="text-xs tracking-[0.15em] text-sumi/50">フリガナ</dt>
              <dd className="col-span-3 text-sm tracking-wider text-sumi">{contact.furigana}</dd>
            </div>
          )}
          <div className="grid grid-cols-4 gap-4 py-3">
            <dt className="text-xs tracking-[0.15em] text-sumi/50">メール</dt>
            <dd className="col-span-3 text-sm tracking-wider text-sumi">{contact.email}</dd>
          </div>
          {contact.phone && (
            <div className="grid grid-cols-4 gap-4 py-3">
              <dt className="text-xs tracking-[0.15em] text-sumi/50">電話番号</dt>
              <dd className="col-span-3 text-sm tracking-wider text-sumi">{contact.phone}</dd>
            </div>
          )}
          {contact.category && (
            <div className="grid grid-cols-4 gap-4 py-3">
              <dt className="text-xs tracking-[0.15em] text-sumi/50">種別</dt>
              <dd className="col-span-3 text-sm tracking-wider text-sumi">{contact.category}</dd>
            </div>
          )}
          <div className="grid grid-cols-4 gap-4 py-3">
            <dt className="text-xs tracking-[0.15em] text-sumi/50">内容</dt>
            <dd className="col-span-3 whitespace-pre-wrap text-sm leading-[2] tracking-wider text-sumi">
              {contact.message}
            </dd>
          </div>
          <div className="grid grid-cols-4 gap-4 py-3">
            <dt className="text-xs tracking-[0.15em] text-sumi/50">受信日</dt>
            <dd className="col-span-3 text-sm tracking-wider text-sumi">
              {contact.createdAt.toLocaleString("ja-JP")}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex items-center gap-4">
          <form action={toggleAction}>
            <button
              type="submit"
              className="border border-sumi/20 px-4 py-2 text-xs tracking-wider text-sumi/60 hover:bg-sumi/5"
            >
              未読にする
            </button>
          </form>
          <form action={deleteAction}>
            <button
              type="submit"
              className="text-xs tracking-wider text-shu/60 hover:text-shu"
            >
              削除
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
