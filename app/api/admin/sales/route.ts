import { NextResponse } from "next/server";
import { isAdminRequest } from "../../../lib/admin-auth";
import { recordManualSale, SaleError, type ManualSaleInput } from "../../../lib/manual-sale";

/** Records a sale made outside the website, such as on WhatsApp or in person. */
export async function POST(request: Request) {
  if (!(await isAdminRequest(request.headers))) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  try {
    const { order, emailed } = await recordManualSale((await request.json()) as ManualSaleInput);
    return NextResponse.json({ ok: true, number: order.number, deliveryCode: order.deliveryCode, emailed });
  } catch (error) {
    if (error instanceof SaleError) return NextResponse.json({ error: error.message }, { status: 400 });
    console.error("Manual sale failed", error);
    return NextResponse.json({ error: "Could not record the sale. Try again." }, { status: 500 });
  }
}
