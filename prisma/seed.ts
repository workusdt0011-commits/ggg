import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

const ROWS: [string, string, string, number, string, string, string][] = [
  ["Marco", "Delgado", "MarcoToneLab", 18400, "marco@example.com", "US", "token_live"],
  ["Priya", "Raman", "PriyaPlays", 9200, "priya@example.com", "IN", "verified"],
  ["Tom", "Becker", "BeckerAudio", 41000, "tom@example.com", "DE", "shipped"]
];

async function main() {
  for (const [firstName, lastName, channelName, subscriberCount, email, cc, status] of ROWS) {
    await db.application.create({
      data: {
        firstName,
        lastName,
        channelId: "UC_" + Math.random().toString(36).slice(2, 12),
        channelName,
        channelUrl: "https://youtube.com/@" + channelName,
        subscriberCount,
        videoCount: 120,
        email,
        phone: "+1 5550100",
        shippingCountry: cc,
        addressLine1: "1 Example St",
        status: status as never,
        orderNumber: "SH-" + Math.random().toString(36).slice(2, 9).toUpperCase(),
        ip: "203.0.113.5",
        userAgent: "seed"
      }
    });
  }
}

main().finally(() => db.$disconnect());
