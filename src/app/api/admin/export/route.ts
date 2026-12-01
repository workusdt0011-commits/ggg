import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  if (!(await auth())) return new Response("unauthorized", { status: 401 });

  const rows = await db.application.findMany({
    orderBy: { createdAt: "desc" },
    include: { grant: { select: { email: true, dead: true } } }
  });

  const head = [
    "id",
    "createdAt",
    "firstName",
    "lastName",
    "channelName",
    "channelUrl",
    "subs",
    "email",
    "phone",
    "country",
    "address1",
    "address2",
    "status",
    "grantEmail",
    "dead",
    "orderNumber"
  ];

  const csv = [
    head.join(","),
    ...rows.map((r) =>
      [
        r.id,
        r.createdAt.toISOString(),
        r.firstName,
        r.lastName,
        r.channelName,
        r.channelUrl,
        r.subscriberCount,
        r.email,
        r.phone,
        r.shippingCountry,
        r.addressLine1,
        r.addressLine2,
        r.status,
        r.grant?.email,
        r.grant?.dead,
        r.orderNumber
      ]
        .map((v) => '"' + String(v ?? "").replace(/"/g, '""') + '"')
        .join(",")
    )
  ].join("\n");

  return new Response(csv, {
    headers: {
      "content-type": "text/csv",
      "content-disposition": "attachment; filename=applications.csv"
    }
  });
}
