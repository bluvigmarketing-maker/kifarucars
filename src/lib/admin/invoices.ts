import "server-only";
import { listAllPayments } from "@/lib/admin/data";
import { formatDisplayDate } from "@/lib/booking-dates";
import { invoiceNumber } from "@/lib/payments/settle";
import { vehicleTitle } from "@/lib/vehicle-display";

// One row of the admin Invoices tab (and of its CSV export): every paid
// car-hire payment — bookings and leases — has an invoice. Kifaru Liquor's
// own shop orders aren't car-hire payments and live in the liquor admin.
export type InvoiceRow = {
  paymentId: string;
  number: string;
  issuedAt: string;
  kind: "Booking" | "Lease";
  customer: string;
  phone: string | null;
  email: string | null;
  vehicle: string;
  period: string;
  amount: number;
  mpesaReceipt: string | null;
  emailedAt: string | null;
};

export async function listInvoices(): Promise<InvoiceRow[]> {
  const payments = await listAllPayments();
  return payments
    .filter((p) => p.status === "paid" && (p.booking || p.lease))
    .map((p) => {
      const b = p.booking;
      const l = p.lease;
      const start = b?.start_date ?? l?.start_date;
      const end = b?.end_date ?? l?.end_date;
      return {
        paymentId: p.id,
        number: invoiceNumber(p),
        issuedAt: p.paid_at ?? p.created_at,
        kind: b ? "Booking" : "Lease",
        customer: b?.full_name ?? l?.client.full_name ?? "",
        phone: b?.phone ?? l?.client.phone ?? p.phone ?? null,
        email: b?.email ?? l?.client.email ?? null,
        vehicle: b ? vehicleTitle(b.vehicle) : l ? vehicleTitle(l.vehicle) : "",
        period: start && end ? `${formatDisplayDate(start)} to ${formatDisplayDate(end)}` : "",
        amount: Number(p.amount),
        mpesaReceipt: p.mpesa_receipt,
        emailedAt: p.invoice_sent_at,
      } satisfies InvoiceRow;
    })
    .sort((a, b) => b.issuedAt.localeCompare(a.issuedAt));
}
