import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendConfirmation(to: string, name: string, orderNumber: string) {
  return resend.emails.send({
    from: process.env.MAIL_FROM!,
    to,
    subject: "Application approved — " + orderNumber,
    html: [
      '<div style="font-family:Helvetica,Arial,sans-serif;max-width:560px;margin:0 auto">',
      '<h2 style="letter-spacing:-.02em">SHURE CREATORS</h2>',
      "<p>Hi " + name + ",</p>",
      "<p>Your creator application has been approved. Your gear is being packed and ships in 3-5 business days.</p>",
      '<p style="font:600 18px/1.4 monospace;background:#111;color:#d4ff00;padding:14px 18px;border-radius:8px">' + orderNumber + "</p>",
      "<p>Keep the product. Post your review. That is it.</p>",
      '<p style="color:#666;font-size:12px">Questions? privacy@shure.com</p>',
      "</div>"
    ].join("")
  });
}
