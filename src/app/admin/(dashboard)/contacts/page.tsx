import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function ContactsListPage() {
  const contacts = await prisma.contactSubmission.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="font-mincho text-xl tracking-[0.2em] text-sumi">
        お問い合わせ
      </h1>

      <div className="mt-6 divide-y divide-sumi/10 border border-sumi/10 bg-kinari">
        {contacts.map((contact) => (
          <Link
            key={contact.id}
            href={`/admin/contacts/${contact.id}`}
            className="flex items-center justify-between px-5 py-4 transition-colors hover:bg-sumi/3"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-3">
                {!contact.isRead && (
                  <span className="h-2 w-2 shrink-0 rounded-full bg-shu" />
                )}
                <p className={`truncate text-sm tracking-wider ${contact.isRead ? "text-sumi/50" : "text-sumi"}`}>
                  {contact.name}
                  {contact.category && (
                    <span className="ml-2 text-xs text-sumi/40">
                      ({contact.category})
                    </span>
                  )}
                </p>
              </div>
              <p className="mt-1 truncate text-xs text-sumi/40">
                {contact.message.slice(0, 80)}...
              </p>
            </div>
            <span className="ml-4 shrink-0 text-xs text-sumi/30">
              {contact.createdAt.toLocaleDateString("ja-JP")}
            </span>
          </Link>
        ))}
        {contacts.length === 0 && (
          <p className="px-5 py-6 text-center text-xs text-sumi/40">
            お問い合わせはありません
          </p>
        )}
      </div>
    </div>
  );
}
