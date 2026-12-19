"use client";

import { useState } from "react";
import { Download, ExternalLink, Search } from "lucide-react";
import { formatKes } from "@/lib/payments/balance";
import type { InvoiceRow } from "@/lib/admin/invoices";

export function InvoicesTable({ invoices }: { invoices: InvoiceRow[] }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = q
    ? invoices.filter((i) =>
        [i.number, i.customer, i.phone, i.email, i.vehicle, i.mpesaReceipt]
          .filter(Boolean)
          .some((v) => v!.toLowerCase().includes(q))
      )
    : invoices;

  return (
    <div>
      <label className="relative block max-w-sm">
        <span className="sr-only">Search invoices</span>
        <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, invoice no. or M-Pesa receipt"
          className="w-full rounded-full border border-charcoal-200 bg-white py-2 pl-9 pr-4 text-sm text-charcoal-900 placeholder:text-charcoal-400 focus:border-burgundy-500 focus:outline-none dark:border-charcoal-700 dark:bg-charcoal-900 dark:text-white"
        />
      </label>

      <div className="mt-4 overflow-x-auto rounded-2xl border-2 border-gold-500/60 bg-white shadow-[0_0_18px_-6px_rgba(201,162,39,0.45)] dark:border-gold-400/50 dark:bg-charcoal-900 dark:shadow-[0_0_18px_-6px_rgba(212,185,106,0.35)]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-charcoal-100 text-xs uppercase tracking-wide text-charcoal-500 dark:border-charcoal-800 dark:text-charcoal-400">
            <tr>
              <th className="px-5 py-3">Invoice</th>
              <th className="px-5 py-3">Date paid</th>
              <th className="px-5 py-3">Customer</th>
              <th className="px-5 py-3">Vehicle</th>
              <th className="px-5 py-3 text-right">Amount</th>
              <th className="px-5 py-3">M-Pesa receipt</th>
              <th className="px-5 py-3">Emailed</th>
              <th className="px-5 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-charcoal-100 dark:divide-charcoal-800">
            {shown.map((inv) => {
              const pdfHref = `/kifaruadmin/invoices/${inv.paymentId}/pdf`;
              return (
                <tr key={inv.paymentId}>
                  <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs font-medium text-charcoal-950 dark:text-white">
                    {inv.number}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-charcoal-700 dark:text-charcoal-300">
                    {new Date(inv.issuedAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      timeZone: "Africa/Nairobi",
                    })}
                  </td>
                  <td className="px-5 py-3.5 font-medium text-charcoal-950 dark:text-white">
                    {inv.customer || "—"}
                    <span className="block text-xs font-normal text-charcoal-500 dark:text-charcoal-400">{inv.kind}</span>
                  </td>
                  <td className="px-5 py-3.5 text-charcoal-700 dark:text-charcoal-300">
                    {inv.vehicle || "—"}
                    {inv.period ? (
                      <span className="block text-xs text-charcoal-500 dark:text-charcoal-400">{inv.period}</span>
                    ) : null}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right font-medium text-charcoal-950 dark:text-white">
                    {formatKes(inv.amount)}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-charcoal-700 dark:text-charcoal-300">
                    {inv.mpesaReceipt ?? "—"}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-xs">
                    {inv.emailedAt ? (
                      <span className="rounded-full bg-green-50 px-2.5 py-1 font-medium text-green-700 dark:bg-green-500/10 dark:text-green-400">
                        Sent
                      </span>
                    ) : (
                      <span className="rounded-full bg-charcoal-100 px-2.5 py-1 font-medium text-charcoal-500 dark:bg-charcoal-800 dark:text-charcoal-400">
                        Not sent
                      </span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right">
                    <a
                      href={`${pdfHref}?view=1`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View invoice ${inv.number}`}
                      className="mr-2 inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium text-charcoal-600 hover:text-burgundy-700 dark:text-charcoal-300 dark:hover:text-burgundy-400"
                    >
                      <ExternalLink size={13} /> View
                    </a>
                    <a
                      href={pdfHref}
                      download
                      aria-label={`Download invoice ${inv.number} as PDF`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/70 px-3 py-1.5 text-xs font-medium text-charcoal-900 hover:border-burgundy-600 hover:text-burgundy-700 dark:border-gold-400/60 dark:text-white dark:hover:border-burgundy-400 dark:hover:text-burgundy-400"
                    >
                      <Download size={13} /> PDF
                    </a>
                  </td>
                </tr>
              );
            })}
            {shown.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-5 py-10 text-center text-charcoal-500 dark:text-charcoal-400">
                  {invoices.length === 0 ? "No invoices yet. They appear here once a payment is paid." : "No invoices match your search."}
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
