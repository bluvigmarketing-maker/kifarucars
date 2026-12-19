import { verifyAdmin } from "@/lib/admin/dal";
import { listInvoices } from "@/lib/admin/invoices";

// Staff-only: every invoice as a CSV register (opens in Excel / Google
// Sheets), for bookkeeping.
export async function GET() {
  await verifyAdmin();
  const invoices = await listInvoices();

  const header = [
    "Invoice number",
    "Date paid",
    "Type",
    "Customer",
    "Phone",
    "Email",
    "Vehicle",
    "Hire period",
    "Amount paid (KES)",
    "M-Pesa receipt",
    "Emailed to customer",
  ];
  const rows = invoices.map((i) => [
    i.number,
    nairobiDateTime(i.issuedAt),
    i.kind,
    i.customer,
    i.phone ?? "",
    i.email ?? "",
    i.vehicle,
    i.period,
    String(i.amount),
    i.mpesaReceipt ?? "",
    i.emailedAt ? nairobiDateTime(i.emailedAt) : "No",
  ]);

  // BOM so Excel reads it as UTF-8; CRLF line endings per RFC 4180.
  const csv = "﻿" + [header, ...rows].map((r) => r.map(csvCell).join(",")).join("\r\n") + "\r\n";
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Nairobi" });
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="kifaru-invoices-${today}.csv"`,
      "Cache-Control": "private, no-store",
    },
  });
}

function nairobiDateTime(iso: string) {
  return new Date(iso).toLocaleString("en-GB", { timeZone: "Africa/Nairobi", dateStyle: "medium", timeStyle: "short" });
}

// Quote every cell; neutralise spreadsheet formulas in typed-in text
// (a customer name starting with "=" would otherwise run in Excel).
// Plain numbers such as "+254 721 478316" are left alone.
function csvCell(value: string) {
  const isNumber = /^[+-]?[\d\s.]+$/.test(value);
  const safe = !isNumber && /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}
