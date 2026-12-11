import { NextResponse } from "next/server";
import { COMPANY } from "@/data/company";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const fullName = String(body.fullName ?? "").trim();
    const company = String(body.company ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const countryCity = String(body.countryCity ?? "").trim();
    const orderVolume = String(body.orderVolume ?? "").trim();
    const productCode = String(body.productCode ?? "").trim();
    const details = String(body.details ?? "").trim();

    if (!fullName || !company || !email || !email.includes("@") || !details) {
      return NextResponse.json(
        { error: "Invalid inquiry fields" },
        { status: 400 }
      );
    }

    const rand = Math.floor(100000 + Math.random() * 900000);
    const referenceId = `ACL-${rand}`;

    const subject = encodeURIComponent(
      `[${referenceId}] Acelya Outdoor Quotation - ${company}`
    );
    const mailBody = encodeURIComponent(
      [
        `Reference ID: ${referenceId}`,
        `Full Name: ${fullName}`,
        `Company: ${company}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Destination: ${countryCity}`,
        `Order Scale: ${orderVolume}`,
        `Target SKU / Model: ${productCode || "-"}`,
        "",
        "Specification & Quantity Details:",
        details,
      ].join("\n")
    );

    const mailtoHref = `mailto:${COMPANY.contact.emailExport}?subject=${subject}&body=${mailBody}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        mailtoHref,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Malformed request payload" },
      { status: 400 }
    );
  }
}
