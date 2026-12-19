import { NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/admin/dal";
import { buildInvoicePdf } from "@/lib/invoices/pdf";
import { getPaymentInvoice } from "@/lib/payments/settle";

// Staff-only: the PDF invoice for one paid payment, built on demand by the
// same code that emails it to the customer. Downloads by default;
// ?view=1 opens it in the browser instead.
export async function GET(
  request: Request,
  { params }: RouteContext<"/kifaruadmin/invoices/[paymentId]/pdf">
) {
  await verifyAdmin();
  const { paymentId } = await params;

  const invoice = await getPaymentInvoice(paymentId);
  if (!invoice) {
    return NextResponse.json({ error: "No invoice for this payment" }, { status: 404 });
  }

  const pdf = await buildInvoicePdf(invoice);
  const view = new URL(request.url).searchParams.get("view") === "1";
  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${view ? "inline" : "attachment"}; filename="${invoice.invoiceNumber}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
