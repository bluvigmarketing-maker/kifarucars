import { Download } from "lucide-react";
import { InvoicesTable } from "@/components/admin/InvoicesTable";
import { listInvoices } from "@/lib/admin/invoices";
import { formatKes } from "@/lib/payments/balance";

export default async function AdminInvoicesPage() {
  const invoices = await listInvoices();
  const total = invoices.reduce((sum, i) => sum + i.amount, 0);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl text-charcoal-950 dark:text-white">Invoices</h1>
          <p className="mt-1 text-sm text-charcoal-500 dark:text-charcoal-400">
            {invoices.length} invoice{invoices.length === 1 ? "" : "s"} &middot; {formatKes(total)} paid &middot; one
            for every paid booking and lease payment
          </p>
        </div>
        {invoices.length > 0 ? (
          <a
            href="/kifaruadmin/invoices/export"
            download
            className="inline-flex items-center justify-center gap-2 self-start rounded-full border-2 border-gold-400/70 bg-burgundy-600 px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_14px_-3px_rgba(201,162,39,0.55)] transition-colors hover:bg-burgundy-700 sm:self-auto"
          >
            <Download size={16} /> Download all (CSV)
          </a>
        ) : null}
      </div>

      <div className="mt-6">
        <InvoicesTable invoices={invoices} />
      </div>
    </div>
  );
}
