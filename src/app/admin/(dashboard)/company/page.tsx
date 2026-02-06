import { prisma } from "@/lib/prisma";
import { CompanyInfoForm } from "@/components/admin/CompanyInfoForm";
import { CompanyHistoryForm } from "@/components/admin/CompanyHistoryForm";

export default async function CompanyPage() {
  const [infoItems, historyItems] = await Promise.all([
    prisma.companyInfo.findMany({ orderBy: { order: "asc" } }),
    prisma.companyHistory.findMany({ orderBy: { order: "asc" } }),
  ]);

  return (
    <div>
      <h1 className="font-mincho text-xl tracking-[0.2em] text-sumi">
        会社情報
      </h1>

      <div className="mt-6 border border-sumi/10 bg-kinari p-6">
        <h2 className="mb-4 text-sm tracking-[0.15em] text-sumi/70">基本情報</h2>
        <CompanyInfoForm items={infoItems} />
      </div>

      <div className="mt-6 border border-sumi/10 bg-kinari p-6">
        <h2 className="mb-4 text-sm tracking-[0.15em] text-sumi/70">沿革</h2>
        <CompanyHistoryForm items={historyItems} />
      </div>
    </div>
  );
}
